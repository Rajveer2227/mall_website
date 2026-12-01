import { site } from "@/content/site";
import type { Hours } from "@/content/outlets";

export type DayHours = { day: number; open: string; close: string };

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

/** "09:00" -> "9 am", "20:30" -> "8:30 pm", "00:00" -> "midnight". */
export function to12(t: string) {
  const [h, m] = t.split(":").map(Number);
  if (h === 0 && m === 0) return "midnight";
  const suffix = h >= 12 ? "pm" : "am";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return m ? `${h12}:${String(m).padStart(2, "0")} ${suffix}` : `${h12} ${suffix}`;
}

const DAY_KEYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Expands "Mon – Thu" / "Fri – Sun" / "Every day" rows into a seven-day table. */
export function expand(hours: Hours): DayHours[] {
  const out: DayHours[] = [];
  for (const row of hours) {
    let days: number[];
    if (/every/i.test(row.days)) days = [0, 1, 2, 3, 4, 5, 6];
    else {
      const [a, b] = row.days.split(/\s*[–-]\s*/).map((d) => DAY_KEYS.indexOf(d.slice(0, 3)));
      days = [];
      for (let d = a; ; d = (d + 1) % 7) {
        days.push(d);
        if (d === (b ?? a)) break;
      }
    }
    for (const day of days) out.push({ day, open: row.open, close: row.close });
  }
  return out;
}

function nowIn(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: site.timeZone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "0";
  return { day: DAY_KEYS.indexOf(get("weekday")), min: Number(get("hour")) * 60 + Number(get("minute")) };
}

export type Status = { open: boolean; headline: string; detail: string; label: string };

/** Open/closed for a weekly table, including late closes that run past midnight. */
export function getStatus(week: readonly DayHours[] = site.hours, date = new Date()): Status {
  const { day, min } = nowIn(date);
  const make = (open: boolean, headline: string, detail: string): Status => ({ open, headline, detail, label: `${headline} · ${detail}` });
  const span = (h: DayHours) => {
    const o = toMin(h.open);
    let c = toMin(h.close);
    if (c <= o) c += 1440;
    return [o, c] as const;
  };

  // still inside yesterday's late session?
  const y = week.find((h) => h.day === (day + 6) % 7);
  if (y) {
    const [, c] = span(y);
    if (c > 1440 && min < c - 1440) return make(true, "Open now", `closes at ${to12(y.close)}`);
  }
  const t = week.find((h) => h.day === day);
  if (t) {
    const [o, c] = span(t);
    if (min >= o && min < c) return make(true, "Open now", `closes at ${to12(t.close)}`);
    if (min < o) return make(false, "Closed", `opens at ${to12(t.open)}`);
  }
  const next = week.find((h) => h.day === (day + 1) % 7);
  return make(false, "Closed", next ? `opens tomorrow at ${to12(next.open)}` : "back soon");
}
