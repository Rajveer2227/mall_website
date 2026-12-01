"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { scrollToTarget } from "@/lib/motion";
import s from "./RouteVeil.module.css";

export const NAVIGATE_EVENT = "kc:navigate";
/** navigate from code with the site's page transition */
export const navigate = (href: string) => window.dispatchEvent(new CustomEvent(NAVIGATE_EVENT, { detail: href }));

const IN_MS = 280;
const OUT_MS = 220;

/**
 * Page-to-page transitions, as a true two-step crossfade:
 * - light to light: the old page fades out (0.22s) while the next one is prefetched, then the
 *   new page fades in (app/template.tsx);
 * - to or from Home (dark): a night-ink veil fades over the page, the route changes beneath it,
 *   and the veil lifts off the new page.
 * The navbar stays put above both. Only opacity changes, so text never blurs.
 */
export default function RouteVeil() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<"idle" | "in" | "out">("idle");
  const pending = useRef<string | null>(null);

  useEffect(() => {
    /** runs the transition for a destination; returns false if it should be left to the browser */
    const go = (href: string): boolean => {
      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin) return false;

      // same page: a section link glides there; a filter change is handled by the page itself
      if (url.pathname === window.location.pathname) {
        if (url.hash && url.search === window.location.search) {
          const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
          if (!el) return false;
          history.replaceState(null, "", url.hash);
          scrollToTarget(el);
          return true;
        }
        return false;
      }
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
      if (pending.current) return true; // a transition is already under way
      const dest = url.pathname + url.search + url.hash;
      pending.current = dest;
      router.prefetch(dest); // fetch while the old page is fading, so the new one is ready at once
      const touchesHome = url.pathname === "/" || window.location.pathname === "/";
      if (touchesHome) {
        // light <-> dark: cross through the night-ink veil
        setPhase("in");
      } else {
        // light <-> light: the old page simply fades away first (the new one fades in via template.tsx)
        document.documentElement.dataset.leaving = "true";
      }
      window.setTimeout(() => {
        if (pending.current) router.push(pending.current);
      }, touchesHome ? IN_MS : OUT_MS);
      // safety net: if the navigation never lands, never leave the page faded or veiled
      window.setTimeout(() => {
        if (pending.current !== dest) return;
        pending.current = null;
        delete document.documentElement.dataset.leaving;
        setPhase("idle");
      }, 4000);
      return true;
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("http") && !href.startsWith(window.location.origin)) return;
      if (go(href)) e.preventDefault();
    };
    // code-driven navigation (e.g. choosing a search result with Enter) uses the same transition
    const onNavigate = (e: Event) => {
      const href = (e as CustomEvent<string>).detail;
      if (!go(href)) router.push(href);
    };
    // capture phase: runs before Next's Link handler, so it can hold the navigation for the transition
    document.addEventListener("click", onClick, true);
    window.addEventListener(NAVIGATE_EVENT, onNavigate);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener(NAVIGATE_EVENT, onNavigate);
    };
  }, [router]);

  // new page mounted: let it paint once under the veil, then lift
  useEffect(() => {
    if (!pending.current) return;
    pending.current = null;
    delete document.documentElement.dataset.leaving;
    // a short timer (not animation frames, which a backgrounded tab can stall) so the veil always lifts
    const lift = window.setTimeout(() => setPhase("out"), 60);
    const done = window.setTimeout(() => setPhase("idle"), 760);
    return () => { clearTimeout(lift); clearTimeout(done); };
  }, [pathname]);

  return <div className={s.veil} data-phase={phase} aria-hidden="true" />;
}
