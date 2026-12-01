"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger, setLenis, getLenis, prefersReducedMotion, onSiteReady, scrollToTarget } from "@/lib/motion";

/**
 * Lenis drives wheel scrolling on desktop; touch devices keep native
 * momentum scrolling (syncTouch off), which is the smoothest option on iOS.
 */
export default function SmoothScroll() {
  const pathname = usePathname();
  // every route starts at the top, with Lenis in sync
  useEffect(() => {
    if (window.location.hash) return;
    getLenis()?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    // Comparison switch: ?native turns smooth scrolling off (remembered for the visit), ?smooth turns it back on
    let native = false;
    try {
      const q = new URLSearchParams(window.location.search);
      if (q.has("native")) sessionStorage.setItem("kc-native-scroll", "1");
      if (q.has("smooth")) sessionStorage.removeItem("kc-native-scroll");
      native = sessionStorage.getItem("kc-native-scroll") === "1";
    } catch { /* storage unavailable */ }
    const lenis = reduced || native
      ? null
      : new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true, syncTouch: false, autoRaf: false });

    let tick: ((time: number) => void) | null = null;
    if (lenis) {
      setLenis(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick, false, true); // first in the frame, so everything after sees this frame's scroll
      gsap.ticker.lagSmoothing(0);
      lenis.stop();
    }
    const off = onSiteReady(() => {
      // sync Lenis to the top before it starts, so it never glides back to a stale position
      lenis?.scrollTo(0, { immediate: true, force: true });
      lenis?.start();
    });

    // In-page anchors go through the same eased scroll.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!;
      if (id.length < 2) return;
      const el = document.querySelector<HTMLElement>(id);
      if (!el) return;
      e.preventDefault();
      scrollToTarget(el);
      history.replaceState(null, "", id);
    };
    document.addEventListener("click", onClick);

    // iOS address-bar resizes: only refresh on width changes to avoid jumps.
    let w = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth !== w) {
        w = window.innerWidth;
        ScrollTrigger.refresh();
      }
    };
    window.addEventListener("resize", onResize);
    ScrollTrigger.config({ ignoreMobileResize: true });

    return () => {
      off();
      document.removeEventListener("click", onClick);
      window.removeEventListener("resize", onResize);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
