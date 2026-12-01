"use client";

/**
 * Hero frame engine.
 *
 * All frames are fetched as compressed blobs (~30 MB total), but only a moving window
 * around the playhead is decoded, into ImageBitmaps, off the main thread. Painting an
 * ImageBitmap never triggers a decode, so scrolling never stalls. Keeping all 333 frames
 * decoded would need ~1.2 GB, which browsers refuse to hold, and their silent re-decodes
 * mid-scroll were the stutter.
 *
 * Keyframes (every Nth) are fetched first and kept decoded permanently, so a fast fling
 * always has a near frame to show while the window catches up.
 */
import film from "./film.json";

export const FRAME_COUNT = film.count;
export const FILM = film;
/** Bump whenever the frames are re-encoded (they're cached immutably for a year). */
export const FRAMES_VERSION = "4";

const PRIORITY_STEP = 16;
const FETCH_CONCURRENCY = 6;
const DECODE_CONCURRENCY = 4;
const AHEAD = 48; // frames decoded ahead of the playhead, in the direction of travel
const BEHIND = 16;
const WARM = 16; // frames from the start that must be decoded before the preloader lifts

type Listener = () => void;
type Frame = ImageBitmap | HTMLImageElement;

const hasBitmap = typeof window !== "undefined" && "createImageBitmap" in window;

class FrameStore {
  blobs: (Blob | null)[] = new Array(FRAME_COUNT).fill(null);
  frames: (Frame | null)[] = new Array(FRAME_COUNT).fill(null);
  set: "d" | "m" = "d";
  loaded = 0;
  priorityTotal = 0;
  priorityLoaded = 0;
  private keyframe = new Set<number>();
  private decoding = new Set<number>();
  private focus = 0;
  private dir = 1;
  private started = false;
  private listeners = new Set<Listener>();

  src(i: number) {
    return `/frames/${this.set}/${String(i + 1).padStart(3, "0")}.webp?v=${FRAMES_VERSION}`;
  }

  subscribe(fn: Listener) {
    this.listeners.add(fn);
    return () => void this.listeners.delete(fn);
  }
  private notify() {
    this.listeners.forEach((l) => l());
  }

  /** 0..1, what the preloader waits for: keyframes fetched and the opening shots decoded. */
  get progress() {
    if (!this.priorityTotal) return 0;
    let warm = 0;
    for (let i = 0; i < WARM; i++) if (this.frames[i]) warm++;
    return Math.min(1, (this.priorityLoaded / this.priorityTotal) * 0.75 + (warm / WARM) * 0.25);
  }

  start() {
    if (this.started || typeof window === "undefined") return;
    this.started = true;
    this.set = window.matchMedia("(max-aspect-ratio: 1/1)").matches ? "m" : "d";

    const priority: number[] = [];
    const rest: number[] = [];
    for (let i = 0; i < FRAME_COUNT; i++) (i % PRIORITY_STEP === 0 || i === FRAME_COUNT - 1 ? priority : rest).push(i);
    priority.forEach((i) => this.keyframe.add(i));
    this.priorityTotal = priority.length;
    // keyframes first, then the opening shots, then everything else in film order
    const warm = rest.filter((i) => i < WARM);
    const queue = [...priority, ...warm, ...rest.filter((i) => i >= WARM)];
    let cursor = 0;

    const next = () => {
      if (cursor >= queue.length) return;
      const i = queue[cursor++];
      fetch(this.src(i))
        .then((r) => (r.ok ? r.blob() : Promise.reject()))
        .then((b) => {
          this.blobs[i] = b;
          if (this.keyframe.has(i)) this.priorityLoaded++;
          this.loaded++;
          this.pump();
        })
        .catch(() => {
          if (this.keyframe.has(i)) this.priorityLoaded++;
          this.loaded++;
        })
        .finally(next);
    };
    for (let k = 0; k < FETCH_CONCURRENCY; k++) next();
  }

  private inWindow(i: number) {
    if (this.keyframe.has(i)) return true;
    const lo = this.dir > 0 ? this.focus - BEHIND : this.focus - AHEAD;
    const hi = this.dir > 0 ? this.focus + AHEAD : this.focus + BEHIND;
    return i >= lo && i <= hi;
  }

  /** Tell the engine where the playhead is; it decodes ahead and frees what's behind. */
  setFocus(f: number) {
    const i = Math.round(f);
    if (i === this.focus) return;
    this.dir = i > this.focus ? 1 : -1;
    this.focus = i;
    for (let k = 0; k < FRAME_COUNT; k++) {
      const fr = this.frames[k];
      if (fr && !this.inWindow(k) && Math.abs(k - i) > AHEAD + 8) {
        if ("close" in fr) fr.close();
        this.frames[k] = null;
      }
    }
    this.pump();
  }

  /** Decode the most urgent missing frames: keyframes, then nearest-ahead first. */
  private pump() {
    if (this.decoding.size >= DECODE_CONCURRENCY) return;
    const wanted: number[] = [];
    for (let k = 0; k < FRAME_COUNT; k++) {
      if (!this.frames[k] && !this.decoding.has(k) && this.blobs[k] && this.inWindow(k)) wanted.push(k);
    }
    const cost = (k: number) => {
      if (this.keyframe.has(k) && Math.abs(k - this.focus) > AHEAD) return 1000 + k;
      const d = (k - this.focus) * this.dir;
      return d >= 0 ? d : BEHIND + -d * 2;
    };
    wanted.sort((a, b) => cost(a) - cost(b));
    while (this.decoding.size < DECODE_CONCURRENCY && wanted.length) this.decode(wanted.shift()!);
  }

  private decode(i: number) {
    const blob = this.blobs[i]!;
    this.decoding.add(i);
    const done = (fr: Frame | null) => {
      this.decoding.delete(i);
      if (fr) {
        if (this.inWindow(i)) this.frames[i] = fr;
        else if ("close" in fr) fr.close();
      }
      this.notify();
      this.pump();
    };
    if (hasBitmap) {
      createImageBitmap(blob).then(done, () => done(null));
    } else {
      const img = new Image();
      img.src = URL.createObjectURL(blob);
      img.decode().then(() => done(img), () => done(null));
    }
  }

  /** Exactly frame i, decoded, or null. */
  exact(i: number): Frame | null {
    return this.frames[i] ?? null;
  }

  /** Nearest decoded frame to i (falls back to keyframes during a fast fling). */
  get(i: number): Frame | null {
    if (this.frames[i]) return this.frames[i];
    for (let d = 1; d < FRAME_COUNT; d++) {
      const a = this.frames[i - d];
      if (a) return a;
      const b = this.frames[i + d];
      if (b) return b;
    }
    return null;
  }
}

export const frames = new FrameStore();
export const frameSize = (f: Frame) => ("naturalWidth" in f ? [f.naturalWidth, f.naturalHeight] : [f.width, f.height]);
