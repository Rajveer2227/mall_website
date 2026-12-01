"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import Photo from "../Photo";
import { gsap, ScrollTrigger, onSiteSettled, prefersReducedMotion } from "@/lib/motion";
import { Arrow } from "../Icons";
import s from "./Lookbook.module.css";

const LOOKS = [
  { image: "fashion_01", title: "Camel, sculpted", shop: "Zara", href: "/shop/zara" },
  { image: "fashion_02", title: "Indigo after dark", shop: "Uniqlo", href: "/shop/uniqlo" },
  { image: "fashion_03", title: "Tonal, together", shop: "H&M", href: "/shop/hm" },
  { image: "fashion_04", title: "The bag of the season", shop: "Louis Vuitton", href: "/shop/lv" },
  { image: "fashion_05", title: "Amber, flowing", shop: "Fabindia", href: "/shop/fabindia" },
  { image: "fashion_06", title: "Floating feet", shop: "Nike", href: "/shop/nike" },
  { image: "fashion_07", title: "Charcoal, double-breasted", shop: "Levi's", href: "/shop/levis" },
];

/**
 * Fashion as a horizontal lookbook: vertical scroll drives the strip sideways on desktop.
 * Built with CSS sticky (the section is made as tall as the strip is wide) rather than GSAP's
 * pin, which re-parents the section into a spacer and makes React crash when the page unmounts.
 */
export default function Lookbook() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let st: ScrollTrigger | null = null;
    let to: ((v: number) => void) | null = null;
    const sec = section.current!;
    const el = track.current!;
    const dist = () => Math.max(0, el.scrollWidth - window.innerWidth);
    // ramp: the strip eases in from rest as the section settles (the heading drifts slowly
    // while it's read) and eases out before release. No dead stop, no sudden start.
    // Each ramp covers R px of scroll and R/2 px of travel, so its speed meets the linear middle exactly.
    const ramp = () => Math.min(Math.round(window.innerHeight * 0.5), dist() / 2);
    const fit = () => { sec.style.height = `${window.innerHeight + dist() + ramp()}px`; };
    const travel = (y: number) => {
      const D = dist(), R = ramp(), L = D + R; // y: px scrolled into the pinned span (0…L)
      if (y <= 0) return 0;
      if (y >= L) return D;
      if (y < R) return (y * y) / (2 * R);                 // accelerate from rest
      if (y > L - R) { const u = L - y; return D - (u * u) / (2 * R); } // settle to rest
      return y - R / 2;                                     // steady
    };

    const off = onSiteSettled(() => {
      if (!window.matchMedia("(min-width: 900px)").matches) return;
      fit();
      to = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
      st = ScrollTrigger.create({
        trigger: sec, start: "top top", end: "bottom bottom",
        onRefreshInit: fit,
        onUpdate: (self) => to?.(-travel(self.scroll() - self.start)),
        onRefresh: (self) => gsap.set(el, { x: -travel(self.scroll() - self.start) }),
      });
      ScrollTrigger.refresh();
    });
    return () => {
      off();
      st?.kill();
      sec.style.height = "";
      gsap.set(el, { clearProps: "transform" });
    };
  }, []);

  return (
    <section ref={section} className={s.look} aria-labelledby="look-title">
      <div className={s.stage}>
      <div ref={track} className={s.track}>
        <div className={s.intro}>
          <h2 id="look-title" className={s.title}>The new season, on Level One.</h2>
          <p className={s.lede}>Zara, H&amp;M, Uniqlo, Levi&apos;s and Fabindia, a hundred labels in all, a single escalator ride up from the fountain.</p>
          <Link href="/shop" className="btn btn-solid">Shop all fashion <Arrow /></Link>
        </div>
        {LOOKS.map((l) => (
          <Link key={l.image} href={l.href} className={s.item}>
            <div className={s.img}>
              <Photo name={l.image} alt={`${l.title}, at ${l.shop}`} ratio="4 / 5" sizes="(max-width: 900px) 80vw, 40vw" label={l.title} />
            </div>
            <div className={s.cap}>
              <span className={s.capTitle}>{l.title}</span>
              <span className={s.capShop}>{l.shop} <Arrow /></span>
            </div>
          </Link>
        ))}
      </div>
      </div>
    </section>
  );
}
