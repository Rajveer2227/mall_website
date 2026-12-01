"use client";

import { useState } from "react";
import { Share } from "../Icons";

/** Native share sheet where available, copy-link everywhere else. */
export default function ShareButton({ title, className }: { title: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={className}
      onClick={async () => {
        const url = window.location.href;
        try {
          if (navigator.share) await navigator.share({ title, url });
          else { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); }
        } catch { /* dismissed */ }
      }}
    >
      <Share />
      <span aria-live="polite">{copied ? "Link copied" : "Share"}</span>
    </button>
  );
}
