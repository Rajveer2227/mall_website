"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import Photo from "../Photo";
import { Arrow } from "../Icons";
import { prefersReducedMotion } from "@/lib/motion";
import s from "./FunSlider.module.css";

const SLIDES = [
  {
    image: "play_cinema", alt: "A luxury cinema hall with navy velvet recliners",
    tag: "Cinema", title: "The big screen, done properly.",
    text: "Seven screens at PVR INOX, with IMAX and recliner-only LUXE.", href: "/fun/pvrinox", cta: "See PVR INOX",
  },
  {
    image: "play_bowling", alt: "A boutique bowling lounge with glowing lanes",
    tag: "Bowling", title: "Strike, then a booth by the lane.",
    text: "Twelve glowing lanes and a lounge at Blu O, for birthdays and late nights.", href: "/fun/bluo", cta: "See Blu O",
  },
  {
    image: "play_gaming", alt: "A young player in a VR headset in an arcade lit amber and indigo",
    tag: "VR & arcade", title: "Step into another world.",
    text: "VR, cricket simulators at Smaaash and the full arcade at Timezone next door.", href: "/fun/smaaash", cta: "See Smaaash",
  },
  {
    image: "play_kids", alt: "A bright kids' play zone with soft climbing shapes",
    tag: "Kids", title: "A floor for the little ones.",
    text: "Funcity's soft play and rides for ages two to twelve, with seats for parents.", href: "/fun/funcity", cta: "See Funcity",
  },
];
const HOLD = 4000;

/**
 * Level 4 as a slideshow: each photograph cross-fades in with its own heading and line.
 * Opacity only (no clip sweeps or moving text), so the picture and the type never shimmer.
 */
export default function FunSlider() {
  const [i, setI] = useState(0);
  const [still, setStill] = useState(false);
  const go = useCallback((n: number) => setI((n + SLIDES.length) % SLIDES.length), []);
  // one clock: the active bar fills over HOLD and its animation's end advances the slide,
  // so the bar and the picture can never drift apart (it keeps running on hover)
  useEffect(() => { setStill(prefersReducedMotion()); }, []);

  return (
    <div
      className={s.slider}
      style={{ ["--hold" as string]: `${HOLD}ms` }}
    >
      <div className={s.frame}>
        {SLIDES.map((sl, k) => (
          <div key={sl.image} className={s.slide} data-on={k === i} aria-hidden={k !== i}>
            <Photo name={sl.image} alt={sl.alt} ratio="21 / 9" dark sizes="(max-width: 900px) 100vw, 92vw" label={sl.tag} />
          </div>
        ))}
        <div className={s.shade} aria-hidden="true" />

        <div className={s.copy}>
          <p className={s.eyebrow}>Level 4 · Play</p>
          <h2 id="fun-title" className="sr-only">Level 4 is for play.</h2>
          <div className={s.texts} aria-live="polite">
            {SLIDES.map((sl, k) => (
              <div key={sl.image} className={s.text} data-on={k === i} aria-hidden={k !== i}>
                <p className={s.tag}>{sl.tag}</p>
                <p className={s.title}>{sl.title}</p>
                <p className={s.line}>{sl.text}</p>
                <Link href={sl.href} className="btn btn-solid" tabIndex={k === i ? 0 : -1}>{sl.cta} <Arrow /></Link>
              </div>
            ))}
          </div>
        </div>

        <div className={s.controls}>
          <div className={s.ticks} role="tablist" aria-label="Choose a slide">
            {SLIDES.map((sl, k) => (
              <button key={sl.image} type="button" role="tab" aria-selected={k === i} aria-label={sl.tag}
                className={s.tick} data-on={k === i} onClick={() => go(k)}>
                <span className={s.tickLabel}>{sl.tag}</span>
                <i className={s.tickBar}><b key={k === i ? `on-${i}` : "off"} onAnimationEnd={k === i && !still ? () => go(i + 1) : undefined} /></i>
              </button>
            ))}
          </div>
          <div className={s.arrows}>
            <button type="button" className={s.arrow} onClick={() => go(i - 1)} aria-label="Previous slide"><Arrow className={s.back} /></button>
            <button type="button" className={s.arrow} onClick={() => go(i + 1)} aria-label="Next slide"><Arrow /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
