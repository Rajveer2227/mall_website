"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { onSiteReady } from "@/lib/motion";
import s from "./Floating.module.css";

const GREETING = `Hi ${site.name}! I'd like to ask about…`;
const NUDGE_AFTER_MS = 6000;
const NUDGE_KEY = "rk-wa-nudged";
const number = site.whatsapp.replace(/\D/g, "");
const href = `https://wa.me/${number}?text=${encodeURIComponent(GREETING)}`;

/** The WhatsApp glyph, filled. */
function WaLogo() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor">
      <path d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.3.6 4.53 1.74 6.5L3 29l6.68-1.75A12.95 12.95 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3Zm0 23.63c-2 0-3.95-.54-5.65-1.55l-.4-.24-3.96 1.04 1.06-3.86-.26-.4A10.6 10.6 0 0 1 5.4 16c0-5.86 4.77-10.63 10.64-10.63 5.86 0 10.6 4.77 10.6 10.63 0 5.87-4.75 10.63-10.6 10.63Zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.3-.1-.5-.16-.72.16-.21.32-.82 1.04-1 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59a9.62 9.62 0 0 1-1.78-2.2c-.19-.32-.02-.5.14-.65.14-.15.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.53-.72-.54h-.61c-.21 0-.56.08-.85.4-.3.32-1.12 1.1-1.12 2.67s1.15 3.1 1.31 3.31c.16.21 2.26 3.45 5.47 4.84.77.33 1.36.53 1.83.68.77.24 1.47.21 2.02.13.62-.09 1.89-.77 2.16-1.52.27-.74.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  );
}

function Cross({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

/** Floating click-to-chat: a green bubble bottom-right that opens a small chat card. */
export default function WhatsAppChat() {
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState(false);
  const [nudge, setNudge] = useState(false);
  const [time, setTime] = useState("");
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => onSiteReady(() => setShown(true)), []);

  // a one-time "need help?" nudge per visit
  useEffect(() => {
    if (!shown) return;
    try {
      if (sessionStorage.getItem(NUDGE_KEY) === "1") return;
    } catch {}
    const t = window.setTimeout(() => {
      setNudge(true);
      try {
        sessionStorage.setItem(NUDGE_KEY, "1");
      } catch {}
    }, NUDGE_AFTER_MS);
    return () => window.clearTimeout(t);
  }, [shown]);

  // close on Escape or a click elsewhere
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const toggle = () => {
    setNudge(false);
    setTime(new Date().toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", timeZone: site.timeZone }));
    setOpen((o) => !o);
  };

  return (
    <div ref={root} className={`${s.wa} ${shown ? "" : s.hidden}`}>
      <div className={s.card} data-open={open} role="dialog" aria-label="Chat with us on WhatsApp" aria-hidden={!open}>
        <div className={s.head}>
          <span className={s.avatar}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icon.svg" alt="" width={32} height={32} />
            <span className={s.online} />
          </span>
          <div className={s.who}>
            <p className={s.name}>{site.name}</p>
            <p className={s.sub}>Concierge · replies within minutes</p>
          </div>
          <button type="button" className={s.close} onClick={() => setOpen(false)} aria-label="Close chat" tabIndex={open ? 0 : -1}>
            <Cross />
          </button>
        </div>

        <div className={s.chat}>
          <div className={s.bubble}>
            <p className={s.from}>{site.name}</p>
            <p className={s.msg}>
              Hi there 👋
              <br />
              Looking for a store, a table or tonight&apos;s movie? Ask the concierge.
            </p>
            <p className={s.time}>{time}</p>
          </div>
        </div>

        <div className={s.action}>
          <a className={s.start} href={href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            <WaLogo /> Start chat
          </a>
        </div>
      </div>

      <div className={s.row}>
        {nudge && !open && (
          <button type="button" className={s.nudge} onClick={toggle}>
            Need help? <em>Chat with us</em>
            <span
              className={s.dismiss}
              role="button"
              tabIndex={-1}
              aria-label="Dismiss"
              onClick={(e) => {
                e.stopPropagation();
                setNudge(false);
              }}
            >
              ✕
            </span>
          </button>
        )}

        <button
          type="button"
          className={s.bubbleBtn}
          onClick={toggle}
          aria-expanded={open}
          aria-label={open ? "Close WhatsApp chat" : "Chat with us on WhatsApp"}
          tabIndex={shown ? 0 : -1}
        >
          {!open && <span className={s.pulse} aria-hidden="true" />}
          <span key={open ? "x" : "wa"} className={s.icon}>
            {open ? <Cross className={s.x} /> : <WaLogo />}
          </span>
          {nudge && !open && <span className={s.badge} aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
