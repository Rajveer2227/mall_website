"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { type Kind, type Outlet, categories, hoursOf } from "@/content/outlets";
import { getStatus, expand } from "@/lib/hours";
import OutletCard from "./OutletCard";
import { Search, Grid, List, Close } from "./Icons";
import Link from "next/link";
import s from "./Directory.module.css";

const FLOORS = ["G", "L1", "L2", "L3", "L4", "L5"] as const;

/** Filterable directory. Filters live in the URL, so mega-menu links land pre-filtered. */
export default function Directory({ kind, items }: { kind: Kind; items: Outlet[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const cat = params.get("cat") ?? "";
  const floor = params.get("floor") ?? "";
  const occasion = params.get("occasion") ?? "";
  const exp = params.get("exp") ?? "";
  const [q, setQ] = useState("");
  const [openNow, setOpenNow] = useState(false);
  const [offers, setOffers] = useState(false);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);

  const set = (key: string, val: string) => {
    const p = new URLSearchParams(params.toString());
    if (val) p.set(key, val); else p.delete(key);
    router.replace(`${pathname}${p.toString() ? `?${p}` : ""}`, { scroll: false });
  };

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return items
      .filter((o) => !cat || o.category === cat)
      .filter((o) => !floor || o.floor === floor)
      .filter((o) => !occasion || o.occasions?.includes(occasion))
      .filter((o) => !exp || o.exp?.includes(exp))
      .filter((o) => !offers || o.offer)
      .filter((o) => !openNow || !now || getStatus(expand(hoursOf(o)), now).open)
      .filter((o) => !t || `${o.name} ${o.label} ${o.blurb}`.toLowerCase().includes(t))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [items, cat, floor, occasion, exp, offers, openNow, q, now]);

  const floorsHere = FLOORS.filter((f) => items.some((o) => o.floor === f));
  const active = [cat, floor, occasion, exp].some(Boolean) || offers || openNow || q;

  return (
    <div className={s.dir}>
      <div className={s.bar}>
        <div className={s.search}>
          <Search className={s.ic} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${kind === "dine" ? "restaurants" : kind === "fun" ? "venues" : "brands"}`} aria-label="Search the directory" />
        </div>
        <div className={s.chips} role="group" aria-label="Category">
          <button type="button" className={s.chip} aria-pressed={!cat} onClick={() => set("cat", "")}>All</button>
          {categories[kind].map((c) => (
            <button key={c.key} type="button" className={s.chip} aria-pressed={cat === c.key} onClick={() => set("cat", cat === c.key ? "" : c.key)}>{c.label}</button>
          ))}
        </div>
        <div className={s.row}>
          <label className={s.select}>
            <span className="sr-only">Floor</span>
            <select value={floor} onChange={(e) => set("floor", e.target.value)}>
              <option value="">All floors</option>
              {floorsHere.map((f) => <option key={f} value={f}>{f === "G" ? "Ground floor" : `Level ${f.slice(1)}`}</option>)}
            </select>
          </label>
          <label className={s.toggle}><input type="checkbox" checked={openNow} onChange={(e) => setOpenNow(e.target.checked)} /> Open now</label>
          <label className={s.toggle}><input type="checkbox" checked={offers} onChange={(e) => setOffers(e.target.checked)} /> With offers</label>
          {(occasion || exp) && (
            <button type="button" className={s.pill} onClick={() => { set("occasion", ""); set("exp", ""); }}>
              {occasion || exp} <Close className={s.pillX} />
            </button>
          )}
          <span className={s.count} aria-live="polite">{list.length} {list.length === 1 ? "result" : "results"}</span>
          <div className={s.views} role="group" aria-label="View">
            <button type="button" aria-pressed={view === "grid"} onClick={() => setView("grid")} aria-label="Grid view"><Grid /></button>
            <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")} aria-label="List view"><List /></button>
          </div>
        </div>
      </div>

      <div key={`${cat}|${floor}|${occasion}|${exp}|${offers}|${openNow}|${view}`} className={s.results}>
      {list.length === 0 ? (
        <div className={s.empty}>
          <p className={s.emptyTitle}>Nothing matches those filters.</p>
          <p>Try another floor or category, or <button type="button" className="link" onClick={() => { setQ(""); setOpenNow(false); setOffers(false); router.replace(pathname, { scroll: false }); }}>clear all filters</button>.</p>
        </div>
      ) : view === "grid" ? (
        <div className={s.grid}>
          {list.map((o) => <OutletCard key={o.slug} o={o} />)}
        </div>
      ) : (
        <ul className={s.list}>
          {list.map((o) => (
            <li key={o.slug}>
              <Link href={`/${o.kind}/${o.slug}`} className={s.item}>
                <span className={s.itemName}>{o.name}</span>
                <span className={s.itemLabel}>{o.label}</span>
                <span className={s.itemFloor}>{o.floor} · {o.unit}</span>
                <span className={s.itemTel}>{o.phone}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      </div>
      {active && list.length > 0 && (
        <p className={s.clear}><button type="button" className="link" onClick={() => { setQ(""); setOpenNow(false); setOffers(false); router.replace(pathname, { scroll: false }); }}>Clear filters</button></p>
      )}
    </div>
  );
}
