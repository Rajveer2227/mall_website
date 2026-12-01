"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Photo from "../Photo";
import { Arrow, Close, Expand } from "../Icons";
import s from "./Gallery.module.css";

/**
 * Outlet gallery: a swipeable, snap-scrolling strip with arrows, a counter, thumbnails,
 * keyboard support and a fullscreen viewer.
 */
export default function Gallery({ names, title }: { names: string[]; title: string }) {
  const strip = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [full, setFull] = useState(false);
  const n = names.length;

  const go = useCallback((k: number) => {
    const el = strip.current;
    if (!el) return;
    const idx = (k + n) % n;
    el.scrollTo({ left: idx * el.clientWidth, behavior: "smooth" });
  }, [n]);

  useEffect(() => {
    const el = strip.current!;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setI(Math.round(el.scrollLeft / el.clientWidth)));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => { el.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    if (!full) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFull(false);
      if (e.key === "ArrowRight") setI((x) => (x + 1) % n);
      if (e.key === "ArrowLeft") setI((x) => (x - 1 + n) % n);
    };
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.documentElement.style.overflow = ""; };
  }, [full, n]);

  // keep the strip in step with the fullscreen viewer
  useEffect(() => { if (!full) go(i); }, [full]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={s.gallery} aria-roledescription="carousel" aria-label={`${title} photos`}>
      <div className={s.stage}>
        <div
          ref={strip}
          className={s.strip}
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === "ArrowRight") go(i + 1); if (e.key === "ArrowLeft") go(i - 1); }}
        >
          {names.map((name, k) => (
            <div key={name} className={s.slide} aria-roledescription="slide" aria-label={`${k + 1} of ${n}`}>
              <Photo name={name} alt={`${title}, photo ${k + 1}`} sizes="(max-width: 900px) 100vw, 70vw" priority={k === 0} label={`${title} · photo ${k + 1}`} />
            </div>
          ))}
        </div>
        <div className={s.hud}>
          <span className={s.count}><b>{String(i + 1).padStart(2, "0")}</b> / {String(n).padStart(2, "0")}</span>
          <div className={s.btns}>
            <button type="button" onClick={() => go(i - 1)} aria-label="Previous photo"><Arrow className={s.prev} /></button>
            <button type="button" onClick={() => go(i + 1)} aria-label="Next photo"><Arrow /></button>
            <button type="button" onClick={() => setFull(true)} aria-label="View fullscreen"><Expand /></button>
          </div>
        </div>
      </div>
      <div className={s.thumbs} role="tablist" aria-label="Choose a photo">
        {names.map((name, k) => (
          <button key={name} type="button" role="tab" aria-selected={k === i} className={s.thumb} onClick={() => go(k)} aria-label={`Photo ${k + 1}`}>
            <Photo name={name} alt="" ratio="3 / 2" sizes="160px" label={String(k + 1)} />
          </button>
        ))}
      </div>

      {full && (
        <div className={s.viewer} role="dialog" aria-modal="true" aria-label={`${title} photos, fullscreen`}>
          <button type="button" className={s.vClose} onClick={() => setFull(false)} aria-label="Close"><Close /></button>
          <div className={s.vImg}>
            <Photo key={names[i]} name={names[i]} alt={`${title}, photo ${i + 1}`} sizes="100vw" dark label={`${title} · photo ${i + 1}`} />
          </div>
          <div className={s.vBar}>
            <button type="button" onClick={() => setI((x) => (x - 1 + n) % n)} aria-label="Previous photo"><Arrow className={s.prev} /></button>
            <span className={s.count}><b>{String(i + 1).padStart(2, "0")}</b> / {String(n).padStart(2, "0")}</span>
            <button type="button" onClick={() => setI((x) => (x + 1) % n)} aria-label="Next photo"><Arrow /></button>
          </div>
        </div>
      )}
    </div>
  );
}
