"use client";

import { useEffect, useState } from "react";
import { getStatus, expand, type Status } from "@/lib/hours";
import type { Hours } from "@/content/outlets";

/**
 * Live open/closed line. Renders a stable shell until mounted (no hydration mismatch).
 * variant="badge" is the navbar's version: a soft pill with a breathing light and the
 * useful half of the sentence ("until 10 pm") set apart.
 */
export default function OpenStatus({ hours, className = "", short, variant }: { hours?: Hours; className?: string; short?: boolean; variant?: "badge" }) {
  const [status, setStatus] = useState<Status | null>(null);
  useEffect(() => {
    const week = hours ? expand(hours) : undefined;
    const tick = () => setStatus(getStatus(week));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, [hours]);

  if (variant === "badge") {
    const open = status?.open ?? false;
    // "closes at 10 pm" reads better as "until 10 pm" next to the word Open
    const detail = status ? (open ? status.detail.replace(/^closes at /, "until ") : status.detail) : "";
    return (
      <span className={`status-badge ${className}`} data-open={open} data-ready={!!status} aria-live="polite">
        <span className="status-badge__pill">
          <span className="status-badge__light" aria-hidden="true" />
          {status ? (open ? "Open now" : "Closed") : " "}
        </span>
        {status && <span className="status-badge__detail">{detail}</span>}
      </span>
    );
  }

  return (
    <span className={className} style={{ display: "inline-flex", alignItems: "center", gap: "0.55em" }} aria-live="polite">
      <span className="dot" data-open={status?.open ?? false} aria-hidden="true" />
      <span>
        {status ? (short ? status.headline : <><b style={{ fontWeight: 600 }}>{status.headline}</b> · {status.detail}</>) : " "}
      </span>
    </span>
  );
}
