"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, onSiteSettled, prefersReducedMotion, WIPE, markReady } from "@/lib/motion";

/**
 * Page-wide scroll choreography, declared in markup and re-armed on every route:
 *  [data-lines]       .line > span children wipe up from their baseline
 *  [data-fade]        fades in once, in place
 *  [data-rise]        children fade and rise 24px, staggered (cards, lists)
 *  [data-clip]        image uncovers from the bottom edge while settling from 1.12x
 *  [data-parallax=n]  drifts n * 100% of its height across the viewport
 * Everything is visible without JS; hidden states are only applied here.
 */
export default function Reveals() {
  const pathname = usePathname();

  // pages without the home preloader are ready immediately
  useEffect(() => {
    if (pathname !== "/") markReady();
  }, [pathname]);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    let ctx: gsap.Context | null = null;
    const below = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.92;

    const setup = () => {
      ctx = gsap.context(() => {
        if (reduced) return;

        gsap.utils.toArray<HTMLElement>("[data-lines]").filter(below).forEach((el) => {
          const lines = el.querySelectorAll(".line > span");
          gsap.set(lines, { clipPath: WIPE.below, autoAlpha: 0 });
          ScrollTrigger.create({
            trigger: el, start: "top 88%", once: true,
            onEnter: () => gsap.to(lines, { clipPath: WIPE.shown, autoAlpha: 1, duration: 1.2, stagger: 0.1, ease: "power2.out", clearProps: "clipPath" }),
          });
        });

        const fades = gsap.utils.toArray<HTMLElement>("[data-fade]").filter(below);
        gsap.set(fades, { autoAlpha: 0 });
        ScrollTrigger.batch(fades, {
          start: "top 90%", once: true,
          onEnter: (els) => gsap.to(els, { autoAlpha: 1, duration: 1, stagger: 0.1, ease: "power2.out" }),
        });

        gsap.utils.toArray<HTMLElement>("[data-rise]").filter(below).forEach((group) => {
          const kids = Array.from(group.children);
          gsap.set(kids, { autoAlpha: 0, y: 24 });
          ScrollTrigger.batch(kids, {
            start: "top 92%", once: true,
            onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.08, ease: "expo.out", clearProps: "transform" }),
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-clip]").filter(below).forEach((el) => {
          const img = el.querySelector("img");
          gsap.set(el, { clipPath: "inset(100% 0% 0% 0%)" });
          if (img) gsap.set(img, { scale: 1.12 });
          ScrollTrigger.create({
            trigger: el, start: "top 88%", once: true,
            onEnter: () => {
              gsap.to(el, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut", clearProps: "clipPath" });
              if (img) gsap.to(img, { scale: 1, duration: 2, ease: "expo.out", clearProps: "transform" });
            },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amt = parseFloat(el.dataset.parallax || "0.1");
          gsap.fromTo(el, { yPercent: -amt * 50 }, {
            yPercent: amt * 50, ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          });
        });
      });
    };

    const off = onSiteSettled(setup);
    return () => {
      off();
      ctx?.revert();
    };
  }, [pathname]);

  return null;
}
