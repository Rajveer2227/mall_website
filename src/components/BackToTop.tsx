"use client";

import { useEffect, useRef, useState } from "react";
import { onSiteReady, scrollToTarget } from "@/lib/motion";
import s from "./Floating.module.css";

const SHOW_AFTER = 600; // px scrolled before the button appears
const R = 27; // progress ring radius in the 60×60 box
const C = 2 * Math.PI * R;

/** Bottom-left twin of the WhatsApp button: an up arrow inside a ring that fills as you scroll. */
export default function BackToTop() {
  const [ready, setReady] = useState(false);
  const [past, setPast] = useState(false);
  const ring = useRef<SVGCircleElement>(null);

  useEffect(() => onSiteReady(() => setReady(true)), []);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      setPast(y > SHOW_AFTER);
      const p = max > 0 ? Math.min(1, y / max) : 0;
      ring.current?.setAttribute("stroke-dashoffset", String(C * (1 - p)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const shown = ready && past;

  return (
    <button
      type="button"
      onClick={() => scrollToTarget(0)}
      aria-label="Back to top"
      tabIndex={shown ? 0 : -1}
      aria-hidden={!shown}
      className={`${s.top} ${shown ? "" : s.hidden}`}
    >
      <svg viewBox="0 0 60 60" className={s.ring} aria-hidden="true">
        <circle cx="30" cy="30" r={R} className={s.ringTrack} />
        <circle ref={ring} cx="30" cy="30" r={R} className={s.ringFill} strokeDasharray={C} strokeDashoffset={C} />
      </svg>
      <svg viewBox="0 0 24 24" className={s.arrow} aria-hidden="true">
        <path d="M12 19V5M6 11l6-6 6 6" />
      </svg>
    </button>
  );
}
