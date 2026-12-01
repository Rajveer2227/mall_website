"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { frames, frameSize, FRAME_COUNT, FILM } from "@/lib/frames";
import { gsap, ScrollTrigger, onSiteReady, prefersReducedMotion, scrollToTarget, getLenis } from "@/lib/motion";
import { Arrow } from "../Icons";
import s from "./Hero.module.css";

/**
 * Scroll progress → film frame. The approach over the lake gets the longest stretch,
 * the dive through the glass is quicker, and the atrium descent settles at the fountain.
 */
const LAST = FRAME_COUNT - 1;
const FRAME_MAP: [number, number][] = [
  [0, 0],
  [0.44, FILM.join1],
  [0.64, FILM.join2],
  [0.97, LAST],
  [1, LAST],
];
const frameAt = (p: number) => {
  for (let k = 1; k < FRAME_MAP.length; k++) {
    const [p1, f1] = FRAME_MAP[k];
    if (p <= p1) {
      const [p0, f0] = FRAME_MAP[k - 1];
      return f0 + ((p - p0) / (p1 - p0 || 1)) * (f1 - f0);
    }
  }
  return LAST;
};

/**
 * Headline beats, back to back across the whole flight so the screen is never without words.
 * Each one swaps in place: lines rise out of a mask, a champagne rule draws, the line beneath fades up.
 */
type Beat = { from: number; to: number; title: string[]; sub: string; h1?: boolean; cta?: boolean };
const BEATS: Beat[] = [
  { from: 0, to: 0.2, h1: true, title: ["Kronic City"], sub: "Kolhapur's landmark for fashion, food and fun, glowing on the edge of Rankala Lake." },
  { from: 0.2, to: 0.42, title: ["A lantern", "on the lake"], sub: "Six floors beneath one glass dome, lit every evening over Rankala." },
  { from: 0.42, to: 0.62, title: ["Under one", "glass sky"], sub: "Daylight pours through the dome to every floor, from the rooftop to the fountain." },
  { from: 0.62, to: 0.84, title: ["Step into", "the light"], sub: "Fashion, dining and cinema, rising around a single fountain." },
  { from: 0.84, to: 1.01, title: ["Welcome to", "Kronic City"], sub: "200+ brands, 40 restaurants and a night out,\nall under one roof.", cta: true },
];

export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const bloom = useRef<HTMLDivElement>(null);
  const [beat, setBeat] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => onSiteReady(() => setReady(true)), []);

  useEffect(() => {
    const cvs = canvas.current!;
    const ctx2d = cvs.getContext("2d", { alpha: false })!;
    // target = where the scroll says we should be; current = where the film actually is
    const state = { target: 0, current: 0 };
    let drawnKey = "";
    let drawnA: object | null = null, drawnB: object | null = null;


    /**
     * Paints the film at a fractional frame. Each frame is held sharp for most of its span and
     * only dissolves into the next over the middle 40%, so motion flows without the double-image
     * blur a full cross-fade gives.
     */
    const draw = () => {
      const f = Math.max(0, Math.min(LAST, state.current));
      const i = Math.floor(f);
      const a = frames.get(i);
      if (!a) return;
      const b = i + 1 < FRAME_COUNT && frames.exact(i) ? frames.exact(i + 1) : null;
      // at 30 fps neighbouring frames are nearly identical, so a plain linear dissolve reads as
      // continuous motion; holding then dissolving made small scrolls pulse
      const mix = b ? f - i : 0;
      const key = `${i}|${Math.round(mix * 32)}`;
      if (key === drawnKey && a === drawnA && b === drawnB) return;
      drawnKey = key; drawnA = a; drawnB = b;

      const cw = cvs.width, ch = cvs.height;
      const [iw, ih] = frameSize(a);
      const ir = iw / ih, cr = cw / ch;
      // cover-fit, centred (the mobile set is already a centre square)
      let dw = cw, dh = ch, dx = 0, dy = 0;
      if (cr > ir) { dh = cw / ir; dy = (ch - dh) / 2; } else { dw = ch * ir; dx = (cw - dw) / 2; }
      ctx2d.globalAlpha = 1;
      ctx2d.drawImage(mix > 0.98 && b ? b : a, dx, dy, dw, dh);
      // reveal the canvas only once it holds a real frame (until then the poster behind it shows)
      if (cvs.dataset.painted !== "1") cvs.dataset.painted = "1";
      if (b && mix > 0.02 && mix <= 0.98) {
        ctx2d.globalAlpha = mix;
        ctx2d.drawImage(b, dx, dy, dw, dh);
        ctx2d.globalAlpha = 1;
      }
    };

    const size = () => {
      const { clientWidth: w, clientHeight: h } = cvs;
      // ~1.5x the 1280px source is all the detail there is; more only costs fill-rate per frame
      const dpr = Math.min(window.devicePixelRatio || 1, 2, Math.max(1, 1920 / w));
      cvs.width = Math.round(w * dpr);
      cvs.height = Math.round(h * dpr);
      ctx2d.imageSmoothingEnabled = true;
      ctx2d.imageSmoothingQuality = "high";
      drawnKey = "";
      draw();
    };

    frames.start();
    const unsub = frames.subscribe(() => { drawnKey = ""; draw(); });
    const ro = new ResizeObserver(size);
    ro.observe(cvs);
    size();

    const reduced = prefersReducedMotion();
    let lastBeat = 0, progress = 0;

    const overlays = () => {
      const f = state.current;
      // through-the-glass bloom, centred on the second join (opacity only: cheap to composite)
      const k = Math.max(0, 1 - Math.abs(f - FILM.join2) / 18);
      if (bloom.current) bloom.current.style.opacity = (k * 0.85).toFixed(3);

      // which headline is on screen (beats tile the whole scroll, so there is always one)
      const nb = BEATS.findIndex((x) => progress >= x.from && progress < x.to);
      if (nb !== lastBeat) { lastBeat = nb; setBeat(nb); }
    };

    // Scroll only sets the target; the film glides toward it on every animation frame,
    // so it keeps flowing between scroll events instead of jumping with them.
    const st = ScrollTrigger.create({
      trigger: section.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        progress = self.progress;
        state.target = frameAt(progress);
        if (reduced) state.current = state.target;
      },
    });
    const tick = (_t: number, dt: number) => {
      const gap = state.target - state.current;
      if (Math.abs(gap) < 0.002) {
        if (state.current !== state.target) { state.current = state.target; draw(); overlays(); }
        return;
      }
      // Lenis already glides the page on desktop, so the film follows it almost directly
      // (a second slow ease made small scrolls feel late). Touch scrolling is native,
      // so there the film adds a short glide of its own.
      const tau = getLenis() ? 0.018 : 0.07;
      state.current += gap * (1 - Math.exp(-(dt / 1000) / tau));
      frames.setFocus(state.current);
      draw();
      overlays();
    };
    gsap.ticker.add(tick);

    return () => {
      st.kill();
      gsap.ticker.remove(tick);
      unsub();
      ro.disconnect();
    };
  }, []);

  return (
    <section ref={section} className={s.hero} aria-label="Fly into Kronic City" data-ready={ready}>
      <div className={s.stage}>
        <canvas ref={canvas} className={s.canvas} aria-hidden="true" />
        <div ref={bloom} className={s.bloom} aria-hidden="true" />
        <div className={s.shade} aria-hidden="true" />

        <div className={`wrap ${s.copy}`}>
          {BEATS.map((x, i) => {
            const Title = x.h1 ? "h1" : "h2";
            return (
              <div key={i} className={s.beat} data-on={beat === i} aria-hidden={beat !== i && !x.h1}>
                <Title className={s.title}>
                  {x.title.map((l, k) => (
                    <span key={l} className={s.l} style={{ ["--k" as string]: k }}><span>{l}</span></span>
                  ))}
                </Title>
                <span className={s.rule} aria-hidden="true" />
                <p className={s.sub}>
                  {x.sub.split("\n").map((part, k) => (
                    <span key={k} className={s.subLine}>{part}</span>
                  ))}
                </p>
                {x.cta && (
                  <div className={s.ctas}>
                    <button type="button" className="btn btn-solid" onClick={() => scrollToTarget("#floors")} tabIndex={beat === i ? 0 : -1}>Explore the floors <Arrow /></button>
                    <Link href="/shop" className="btn btn-line" tabIndex={beat === i ? 0 : -1}>Find a store</Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className={s.cue} data-on={beat === 0} aria-hidden="true">
          <span>Scroll</span>
          <i />
        </div>
      </div>
    </section>
  );
}
