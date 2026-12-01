"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { floors } from "@/content/site";
import Photo from "../Photo";
import { ScrollTrigger, onSiteSettled, prefersReducedMotion } from "@/lib/motion";
import { Arrow } from "../Icons";
import s from "./Floors.module.css";

const LAST = floors.length - 1; // floors run L5 (0) … G (LAST)
const floorName = (code: string) => (code === "G" ? "Ground floor" : `Level ${code.slice(1)}`);

/**
 * Six floors, one screen. As you scroll, the building is walked from the ground up:
 * the list on the left opens one floor at a time, the large photograph on the right
 * cross-fades to that floor, and a small isometric stack in its corner lights the level you're on.
 * Hovering a floor previews it; clicking goes there.
 */
export default function Floors() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(LAST); // start on Ground
  const [hover, setHover] = useState<number | null>(null);
  const current = hover ?? active;
  const f = floors[current];

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let st: ScrollTrigger | null = null;
    const off = onSiteSettled(() => {
      if (!window.matchMedia("(min-width: 900px)").matches) return;
      st = ScrollTrigger.create({
        trigger: section.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          // ground floor first, rising through the building to the Sky Terrace
          const k = Math.min(LAST, Math.floor((self.progress / 0.96) * floors.length));
          setActive(LAST - k);
        },
        // leaving upward resets to the ground floor, so coming back in from above starts there
        onLeaveBack: () => setActive(LAST),
      });
    });
    // rows sliding under a still mouse during a scroll are not a hover
    const onScroll = () => setHover(null);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { off(); st?.kill(); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <section ref={section} id="floors" className={s.floors} aria-labelledby="floors-title">
      <div className={s.stage}>
        <div className={`wrap ${s.grid}`}>
          <div className={s.text}>
            <h2 id="floors-title" className={s.title}>
              <span className={s.titleLine}>Six floors,</span>
              <span className={s.titleLine}>one for every mood.</span>
            </h2>
            <ol className={s.list} onPointerLeave={() => setHover(null)}>
              {floors.map((fl, i) => (
                <li key={fl.code} data-on={i === current} onPointerMove={() => hover !== i && setHover(i)}>
                  <Link href={fl.href} className={s.row} onFocus={() => setHover(i)} onBlur={() => setHover(null)}>
                    <span className={s.code}>{fl.code}</span>
                    <span className={s.name}>{fl.name}</span>
                    <Arrow className={s.go} />
                  </Link>
                </li>
              ))}
            </ol>
            {/* one fixed-height box: the floor's line cross-fades in place, so nothing above it moves */}
            <div className={s.detail} aria-live="polite">
              {floors.map((fl, i) => (
                <p key={fl.code} className={s.detailLine} data-on={i === current} aria-hidden={i !== current}>
                  <span className={s.detailCode}>{floorName(fl.code)}</span>
                  {fl.line}
                </p>
              ))}
            </div>
          </div>

          <div className={s.visual}>
            <Link href={f.href} className={s.card} aria-label={`${f.name}, ${floorName(f.code)}`}>
              {floors.map((fl, i) => (
                <div key={fl.code} className={s.photo} data-on={i === current} aria-hidden={i !== current}>
                  <Photo name={fl.image} alt={`${fl.name} at Kronic City`} sizes="(max-width: 900px) 100vw, 50vw" label={fl.name} />
                </div>
              ))}
              <div className={s.shade} aria-hidden="true" />
              <div className={s.caption}>
                <span className={s.chip}>{floorName(f.code)}</span>
                <span className={s.capName}>{f.name}</span>
              </div>

              {/* the building in miniature: which level you're on */}
              <div className={s.mini} aria-hidden="true">
                <div className={s.stack}>
                  {floors.map((fl, i) => (
                    <span key={fl.code} className={s.slab} data-on={i === current} style={{ ["--i" as string]: LAST - i }}>
                      <b>{fl.code}</b>
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
