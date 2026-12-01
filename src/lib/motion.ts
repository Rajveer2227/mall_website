"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);
// Default: no 3D promotion (a 3D->2D swap at the end re-rasterises glyphs). Text reveals opt in
// with force3D + clearProps, which glides on the GPU and then lands back on plain, sharp text.
gsap.config({ force3D: false });

export { gsap, ScrollTrigger };

/** Shared house easing: a long, soft exponential settle. */
export const EASE = "expo.out";
export const EASE_IO = "power3.inOut";

let lenis: Lenis | null = null;
export const setLenis = (l: Lenis | null) => (lenis = l);
export const getLenis = () => lenis;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Scroll to a target with Lenis when present, native otherwise. */
export function scrollToTarget(target: string | HTMLElement | number) {
  const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
  if (el == null) return;
  if (lenis) {
    lenis.scrollTo(el as HTMLElement | number, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
  } else if (typeof el === "number") {
    window.scrollTo({ top: el, behavior: "smooth" });
  } else {
    el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }
}

/** Fired once the preloader has torn open. */
export const READY_EVENT = "site:ready";

/** Marks the site ready (used by the preloader, and directly on pages without one). */
export function markReady() {
  const el = document.documentElement;
  if (el.dataset.ready === "true") return;
  el.dataset.ready = "true";
  window.dispatchEvent(new Event(READY_EVENT));
}
export const isSiteReady = () =>
  typeof document !== "undefined" && document.documentElement.dataset.ready === "true";
export function onSiteReady(fn: () => void) {
  if (isSiteReady()) {
    fn();
    return () => {};
  }
  window.addEventListener(READY_EVENT, fn, { once: true });
  return () => window.removeEventListener(READY_EVENT, fn);
}

/**
 * Fires once the opening (tear + intro text) has finished. Below-the-fold scroll setup waits for
 * this so its main-thread work never lands on the frames of the intro animation. All queued
 * setups run together, followed by a single ScrollTrigger.refresh().
 */
/** after the home preloader the intro needs ~1.9s; other pages settle almost at once */
const settleMs = () => (typeof document !== "undefined" && document.documentElement.dataset.intro === "true" ? 1900 : 120);
let settled = false;
let scheduled = false;
const settledQueue = new Set<() => void>();
export function onSiteSettled(fn: () => void) {
  if (settled) {
    fn();
    ScrollTrigger.refresh();
    return () => {};
  }
  settledQueue.add(fn);
  if (!scheduled) {
    scheduled = true;
    onSiteReady(() =>
      setTimeout(() => {
        settled = true;
        settledQueue.forEach((f) => f());
        settledQueue.clear();
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      }, settleMs()),
    );
  }
  return () => void settledQueue.delete(fn);
}

/**
 * Text reveal as a wipe: the glyphs never move (moving text snaps between pixels and reads as
 * shaking); a clip edge rises over them instead. Insets overscan so tall glyphs are never cut.
 */
export const WIPE = {
  shown: "inset(-20% -10% -20% -10%)",
  below: "inset(100% -10% -20% -10%)", // hidden, will be uncovered bottom-up
  above: "inset(-20% -10% 100% -10%)", // hidden, will be uncovered top-down
};
