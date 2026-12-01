"use client";

import { useEffect, useRef, useState } from "react";
import { frames } from "@/lib/frames";
import { markReady } from "@/lib/motion";
import s from "./Preloader.module.css";

/**
 * The mall's elevation drawn as a blueprint while the first frames of the film load,
 * then the sheet lifts like a curtain. Shown once per visit, only on the home page.
 */
export default function Preloader() {
  const [skip, setSkip] = useState(false);
  const [pct, setPct] = useState(0);
  const [gone, setGone] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (document.documentElement.dataset.ready === "true") { setSkip(true); return; }
    frames.start();
    const started = performance.now();
    let shown = 0, raf = 0, done = false;

    const tick = () => {
      // ease the visible number toward real progress, never faster than ~1.6s overall
      const elapsed = performance.now() - started;
      // never hold the visitor hostage on a slow connection: give up waiting after 9s
      const target = elapsed > 9000 ? 1 : Math.min(frames.progress, elapsed / 1600);
      shown += (target - shown) * 0.12;
      if (target >= 1 && shown > 0.995) shown = 1;
      setPct(shown);
      if (shown >= 1 && !done) {
        done = true;
        root.current?.setAttribute("data-out", "true");
        setTimeout(markReady, 350);
        setTimeout(() => setGone(true), 1500);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (skip || gone) return null;
  const n = Math.round(pct * 100);

  return (
    <div ref={root} className={s.pre} data-preloader role="status" aria-label={`Loading Kronic City, ${n}%`} style={{ ["--p" as string]: pct }}>
      <svg className={s.draw} viewBox="0 0 600 260" fill="none" aria-hidden="true">
        {/* ground and lake line */}
        <path pathLength={1} d="M10 230H590" />
        <path pathLength={1} className={s.thin} d="M40 246H220M300 246H560" />
        {/* building body with fins */}
        <path pathLength={1} d="M120 230V120H480V230" />
        <path pathLength={1} className={s.thin} d="M150 120V230M180 120V230M210 120V230M390 120V230M420 120V230M450 120V230" />
        <path pathLength={1} className={s.thin} d="M240 150H360M240 180H360M240 210H360M240 120V230M360 120V230" />
        {/* the dome and its diagrid */}
        <path pathLength={1} d="M130 120C160 52 440 52 470 120" />
        <path pathLength={1} className={s.thin} d="M170 120 250 66M230 120 330 60M290 120 395 64M350 120 440 82M430 120 350 60M370 120 270 60M310 120 210 66M250 120 160 96" />
      </svg>
      <div className={s.meta}>
        <span className={s.name}>Kronic City</span>
      </div>
    </div>
  );
}
