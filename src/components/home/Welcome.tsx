"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import Photo from "../Photo";
import { Arrow } from "../Icons";
import { site } from "@/content/site";
import { to12 } from "@/lib/hours";
import s from "./Welcome.module.css";

const SLIDES = [
  { image: "manifesto_wide", caption: "The oval atrium", alt: "The oval atrium rising five levels under the glass dome" },
  { image: "floor_g_luxury", caption: "The fountain court", alt: "The fountain at the heart of the ground floor" },
  { image: "floor_4_play", caption: "Under the glass dome", alt: "The diamond-grid glass dome seen from above" },
  { image: "floor_2_lifestyle", caption: "The crossing escalators", alt: "Bronze escalators crossing between the floors" },
];
const EVERY = 5200;

/** the four things that make the place, each a short, readable line */
const POINTS = [
  { title: "One glass dome", text: `${site.stats.brands}+ brands across ${site.stats.floors} floors, all under 2,400 panes of daylight.` },
  { title: "Forty kitchens", text: "From tea house to rooftop, with dinner on the Sky Terrace until midnight." },
  { title: "A night out on Level 4", text: "A seven-screen PVR INOX, bowling, VR and the arcade." },
  { title: "Easy to get to", text: `Parking for ${site.stats.parking.toLocaleString("en-IN")} cars, valet at the door, open until ${to12(site.hours[5].close)} on weekends.` },
];

/**
 * The welcome: a slow cross-fading slideshow of the building, a clear statement, four short
 * points instead of a wall of text, and a second photograph that arrives later as you scroll,
 * all over a faint gold diagrid.
 */
export default function Welcome() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const n = SLIDES.length;

  const go = useCallback((k: number) => setI(((k % n) + n) % n), [n]);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = window.setTimeout(() => go(i + 1), EVERY);
    return () => window.clearTimeout(timer.current);
  }, [i, paused, go]);

  return (
    <section className={s.welcome} aria-labelledby="welcome-title">
      <div className={`wrap ${s.grid}`}>
        <h2 id="welcome-title" className={s.title} data-lines>
          <span className="line"><span>A landmark on the lake,</span></span>
          <span className="line"><span>built for Kolhapur&apos;s evenings.</span></span>
        </h2>

        <div
          className={s.slider}
          data-clip
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          aria-roledescription="carousel"
          aria-label="Inside Kronic City"
        >
          <div className={s.frames}>
            {SLIDES.map((sl, k) => (
              <div key={sl.image} className={s.slide} data-on={k === i} aria-hidden={k !== i}>
                <Photo name={sl.image} alt={sl.alt} sizes="(max-width: 900px) 100vw, 60vw" priority={k === 0} label={sl.caption} />
              </div>
            ))}
          </div>
          <div className={s.hud}>
            <p className={s.caption} aria-live="polite">
              <span className={s.count}>{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
              {SLIDES[i].caption}
            </p>
            <div className={s.controls}>
              <div className={s.ticks} role="tablist" aria-label="Choose a photo">
                {SLIDES.map((sl, k) => (
                  <button
                    key={sl.image}
                    type="button"
                    role="tab"
                    aria-selected={k === i}
                    aria-label={sl.caption}
                    className={s.tick}
                    onClick={() => go(k)}
                  >
                    <span style={k === i && !paused ? { animationDuration: `${EVERY}ms` } : undefined} data-run={k === i && !paused} />
                  </button>
                ))}
              </div>
              <button type="button" className={s.arrow} onClick={() => go(i - 1)} aria-label="Previous photo"><Arrow className={s.prev} /></button>
              <button type="button" className={s.arrow} onClick={() => go(i + 1)} aria-label="Next photo"><Arrow /></button>
            </div>
          </div>
        </div>

        <div className={s.text}>
          <p className={s.lede} data-fade>
            <span className={s.phrase}>Under one glass dome</span>
            <span className={s.phrase}>on the edge of Rankala Lake:</span>
            <span className={s.phrase}>Kolhapur&apos;s fashion, food and fun,</span>
            <span className={s.phrase}>open every day from {to12(site.hours[1].open)}.</span>
          </p>
          <ul className={s.points} data-rise>
            {POINTS.map((pt) => (
              <li key={pt.title} className={s.point}>
                <span className={s.diamond} aria-hidden="true" />
                <span>
                  <span className={s.pointTitle}>{pt.title}</span>
                  <span className={s.pointText}>{pt.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <Link href="/about" className={s.more} data-fade>
            <span>The story of Kronic City</span>
            <Arrow className={s.moreIcon} />
          </Link>
        </div>

        {/* the quote card and the second photograph share one row, centred against each other;
            the photograph arrives later, revealing as you scroll on */}
        <div className={s.pair}>
          <div className={s.quote} data-fade>
            <span className={s.quoteMark} aria-hidden="true">&ldquo;</span>
            <blockquote className={s.quoteText}>
              <span className={s.phrase}>Where Kolhapur meets after sunset:</span>
              <span className={s.phrase}>the lake on one side,</span>
              <span className={s.phrase}>the city&apos;s favourite brands on the other.</span>
            </blockquote>
            <p className={s.quoteBy}>Kronic City, Rankala Lake</p>
            <div className={s.quoteActions}>
              <Link href="/visit" className="btn btn-solid">Plan your visit <Arrow /></Link>
              <a href="#floors" className="btn btn-line">Explore the floors</a>
            </div>
          </div>

          <figure className={s.late} data-clip>
            <Photo name="manifesto_detail" alt="Kronic City glowing at dusk from across the plaza" ratio="4 / 5" sizes="(max-width: 900px) 60vw, 24vw" label="At dusk" />
            <figcaption className={s.lateCap}>Lit every evening over Rankala</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
