"use client";

import Link from "next/link";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { outlets, outletHref, hoursOf, categories, type Outlet } from "@/content/outlets";
import { floors } from "@/content/site";
import { getStatus, expand } from "@/lib/hours";
import Photo from "./Photo";
import { navigate } from "./RouteVeil";
import { Search, Close, Arrow } from "./Icons";
import s from "./SearchOverlay.module.css";

type Hit = { key: string; kind: "shop" | "dine" | "fun" | "page"; name: string; meta: string; href: string; image?: string; outlet?: Outlet; score: number };

const PAGES = [
  { name: "Opening hours", meta: "Plan your visit", href: "/visit#hours", words: "hours timing open close time" },
  { name: "Parking", meta: "Plan your visit", href: "/visit#parking", words: "parking car valet ev charging" },
  { name: "Getting here", meta: "Plan your visit", href: "/visit#getting-here", words: "directions map location address route" },
  { name: "Mall map", meta: "Find your way", href: "/map", words: "map floor plan directory where" },
  { name: "Offers", meta: "Save", href: "/offers", words: "offers deals discount sale" },
  { name: "Gift card", meta: "Save", href: "/gift-card", words: "gift card voucher present" },
  { name: "Kronic City Hotel", meta: "Hospitality", href: "/hospitality", words: "hotel stay room spa pool wedding banquet" },
  { name: "Events", meta: "What's new", href: "/whats-new#events", words: "events music fashion week festival art" },
  { name: "Services", meta: "Help", href: "/visit#services", words: "wheelchair stroller baby concierge help services" },
];

/** everyday words people type, mapped to what we call things */
const SYNONYMS: Record<string, string> = {
  movie: "cinema", movies: "cinema", film: "cinema", theatre: "cinema", theater: "cinema",
  food: "dine", eat: "dine", restaurant: "dine", restaurants: "dine", dinner: "dine", lunch: "dine",
  coffee: "cafe", cafe: "cafe", bakery: "cafe", cake: "cafe", dessert: "dessert", icecream: "dessert",
  shoes: "sneakers", sneaker: "sneakers", trainers: "sneakers", clothes: "fashion", clothing: "fashion",
  makeup: "beauty", perfume: "beauty", watch: "jewellery", watches: "jewellery", jewelry: "jewellery", gold: "jewellery",
  phone: "tech", iphone: "tech", laptop: "tech", games: "gaming", game: "gaming", arcade: "gaming", kids: "kids", children: "kids",
  chinese: "asian", burmese: "asian", pizza: "italian", bbq: "grill", barbeque: "grill",
};

const POPULAR = ["Zara", "PVR INOX", "Burma Burma", "Apple", "Tanishq", "Rooftop dinner", "Parking"];
const HINTS = ["Zara", "a movie tonight", "Burma Burma", "rooftop dinner", "sneakers", "parking", "Tanishq", "coffee"];
const RECENT_KEY = "kc-recent-search";

const catLabel = (o: Outlet) => categories[o.kind].find((c) => c.key === o.category)?.label ?? "";
const floorName = (f: string) => (f === "G" ? "Ground" : `Level ${f.slice(1)}`);

function search(q: string): Hit[] {
  const raw = q.trim().toLowerCase();
  if (!raw) return [];
  const terms = raw.split(/\s+/).map((t) => SYNONYMS[t] ?? t);
  const hits: Hit[] = [];
  for (const o of outlets) {
    const name = o.name.toLowerCase();
    const hay = [o.name, o.label, o.category, catLabel(o), o.kind, o.blurb, ...(o.exp ?? []), ...(o.occasions ?? []), o.floor === "L5" ? "rooftop sky terrace" : ""].join(" ").toLowerCase();
    let score = 0;
    for (const t of terms) {
      if (name.startsWith(t)) score += 10;
      else if (name.includes(t)) score += 6;
      else if (hay.includes(t)) score += 2;
      else { score = 0; break; }
    }
    if (score) hits.push({ key: o.slug, kind: o.kind, name: o.name, meta: `${o.label} · ${floorName(o.floor)}`, href: outletHref(o), image: `${o.slug}_1`, outlet: o, score });
  }
  for (const p of PAGES) {
    const hay = `${p.name} ${p.words}`.toLowerCase();
    if (terms.every((t) => hay.includes(t))) hits.push({ key: p.href, kind: "page", name: p.name, meta: p.meta, href: p.href, score: p.name.toLowerCase().startsWith(terms[0]) ? 8 : 3 });
  }
  return hits.sort((a, b) => b.score - a.score);
}

/** wraps the typed text inside a result name in <mark> */
function Highlight({ text, q }: { text: string; q: string }) {
  const t = q.trim();
  if (!t) return <>{text}</>;
  const i = text.toLowerCase().indexOf(t.toLowerCase());
  if (i < 0) return <>{text}</>;
  return <>{text.slice(0, i)}<mark>{text.slice(i, i + t.length)}</mark>{text.slice(i + t.length)}</>;
}

/** the nav button's rotating example, crossfading (opacity only, so the text never blurs) */
export function SearchHint({ className }: { className?: string }) {
  const [i, setI] = useState(0);
  const [on, setOn] = useState(true);
  useEffect(() => {
    const id = setInterval(() => {
      setOn(false);
      setTimeout(() => { setI((x) => (x + 1) % HINTS.length); setOn(true); }, 280);
    }, 2800);
    return () => clearInterval(id);
  }, []);
  return <span className={className} style={{ opacity: on ? 1 : 0, transition: "opacity 0.28s ease" }} aria-hidden="true">{HINTS[i]}</span>;
}

const GROUPS: { kind: Hit["kind"]; label: string }[] = [
  { kind: "shop", label: "Shops" },
  { kind: "dine", label: "Food & drink" },
  { kind: "fun", label: "Entertainment" },
  { kind: "page", label: "Visit & services" },
];

export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState<"all" | Hit["kind"]>("all");
  const [active, setActive] = useState(0);
  const [recent, setRecent] = useState<string[]>([]);
  const [ph, setPh] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);

  // open: focus, load recent searches; close: reset
  useEffect(() => {
    if (open) {
      try { setRecent(JSON.parse(localStorage.getItem(RECENT_KEY) || "[]")); } catch { setRecent([]); }
      const t = setTimeout(() => input.current?.focus(), 80);
      return () => clearTimeout(t);
    }
    setQ(""); setTab("all"); setActive(0);
  }, [open]);

  // typewriter placeholder: types an example, pauses, erases, moves on
  useEffect(() => {
    if (!open || q) return;
    let i = 0, n = 0, dir = 1, t: number;
    const step = () => {
      const word = HINTS[i];
      n += dir;
      setPh(`Search ${word.slice(0, n)}`);
      if (dir > 0 && n >= word.length) { dir = -1; t = window.setTimeout(step, 1500); return; }
      if (dir < 0 && n <= 0) { dir = 1; i = (i + 1) % HINTS.length; t = window.setTimeout(step, 300); return; }
      t = window.setTimeout(step, dir > 0 ? 70 : 35);
    };
    t = window.setTimeout(step, 400);
    return () => clearTimeout(t);
  }, [open, q]);

  const all = useMemo(() => search(q), [q]);
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: all.length };
    for (const h of all) c[h.kind] = (c[h.kind] ?? 0) + 1;
    return c;
  }, [all]);
  const results = useMemo(() => (tab === "all" ? all : all.filter((h) => h.kind === tab)).slice(0, 12), [all, tab]);
  const ordered = useMemo(() => GROUPS.flatMap((g) => results.filter((r) => r.kind === g.kind)), [results]);
  useEffect(() => setActive(0), [q, tab]);

  const remember = (term: string) => {
    const t = term.trim();
    if (!t) return;
    const next = [t, ...recent.filter((r) => r.toLowerCase() !== t.toLowerCase())].slice(0, 5);
    setRecent(next);
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(next)); } catch { /* private mode */ }
  };
  const go = (h: Hit) => { remember(q); onClose(); navigate(h.href); };

  // keyboard: arrows move, enter opens, escape closes
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (!ordered.length) return;
      if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => (a + 1) % ordered.length); }
      if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => (a - 1 + ordered.length) % ordered.length); }
      if (e.key === "Enter" && document.activeElement === input.current) { e.preventDefault(); go(ordered[active]); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  useEffect(() => {
    list.current?.querySelector<HTMLElement>(`[data-idx="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const now = useMemo(() => new Date(), [open]); // eslint-disable-line react-hooks/exhaustive-deps
  const tabs: { key: "all" | Hit["kind"]; label: string }[] = [{ key: "all", label: "All" }, ...GROUPS.map((g) => ({ key: g.kind, label: g.label }))];

  return (
    <div className={s.overlay} data-open={open} role="dialog" aria-modal="true" aria-label="Search Kronic City" aria-hidden={!open} onClick={onClose}>
      <div className={s.panel} onClick={(e) => e.stopPropagation()}>
        <div className={`wrap ${s.inner}`}>
          <div className={s.field} data-filled={!!q}>
            <Search className={s.icon} />
            <input
              ref={input}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={ph || "Search"}
              aria-label="Search brands, food, movies and more"
              aria-controls="search-results"
              aria-activedescendant={ordered[active] ? `sr-${ordered[active].key}` : undefined}
              autoComplete="off"
              spellCheck={false}
              tabIndex={open ? 0 : -1}
            />
            {q && (
              <button type="button" className={s.clear} onClick={() => { setQ(""); input.current?.focus(); }} tabIndex={open ? 0 : -1}>Clear</button>
            )}
            <button type="button" onClick={onClose} aria-label="Close search" className={s.close} tabIndex={open ? 0 : -1}>
              <Close className={s.icon} />
            </button>
          </div>

          {q.trim() === "" ? (
            <div className={s.idle}>
              {recent.length > 0 && (
                <section className={s.block}>
                  <p className={s.hint}>Recent</p>
                  <ul className={s.chips}>
                    {recent.map((t) => (
                      <li key={t}><button type="button" className={s.chip} data-recent onClick={() => setQ(t)} tabIndex={open ? 0 : -1}>{t}</button></li>
                    ))}
                  </ul>
                </section>
              )}
              <section className={s.block}>
                <p className={s.hint}>Popular right now</p>
                <ul className={s.chips}>
                  {POPULAR.map((t) => (
                    <li key={t}><button type="button" className={s.chip} onClick={() => setQ(t)} tabIndex={open ? 0 : -1}>{t}</button></li>
                  ))}
                </ul>
              </section>
              <section className={s.block}>
                <p className={s.hint}>Browse by floor</p>
                <ul className={s.floors}>
                  {[...floors].reverse().map((f) => (
                    <li key={f.code}>
                      <Link href={f.href} onClick={onClose} className={s.floor} tabIndex={open ? 0 : -1}>
                        <span className={s.floorCode}>{f.code}</span>
                        <span className={s.floorName}>{f.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          ) : (
            <>
              <div className={s.tabs} role="tablist" aria-label="Filter results">
                {tabs.map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    role="tab"
                    aria-selected={tab === t.key}
                    className={s.tab}
                    disabled={t.key !== "all" && !counts[t.key]}
                    onClick={() => setTab(t.key)}
                    tabIndex={open ? 0 : -1}
                  >
                    {t.label}<span className={s.count}>{counts[t.key] ?? 0}</span>
                  </button>
                ))}
              </div>

              {ordered.length ? (
                <div ref={list} id="search-results" className={s.results} role="listbox">
                  {GROUPS.map((g) => {
                    const rows = ordered.filter((r) => r.kind === g.kind);
                    if (!rows.length) return null;
                    return (
                      <Fragment key={g.kind}>
                        <p className={s.group}>{g.label}</p>
                        {rows.map((r) => {
                          const idx = ordered.indexOf(r);
                          const st = r.outlet ? getStatus(expand(hoursOf(r.outlet)), now) : null;
                          return (
                            <Link
                              key={r.key}
                              id={`sr-${r.key}`}
                              href={r.href}
                              role="option"
                              aria-selected={idx === active}
                              data-idx={idx}
                              className={s.row}
                              onMouseEnter={() => setActive(idx)}
                              onClick={() => { remember(q); onClose(); }}
                              tabIndex={open ? 0 : -1}
                            >
                              <span className={s.thumb} data-page={!r.image}>
                                {r.image ? <Photo name={r.image} alt="" ratio="1 / 1" sizes="56px" label={r.name.slice(0, 1)} /> : <Arrow />}
                              </span>
                              <span className={s.text}>
                                <span className={s.name}><Highlight text={r.name} q={q} /></span>
                                <span className={s.meta}>{r.meta}</span>
                              </span>
                              {st && (
                                <span className={s.status}><span className="dot" data-open={st.open} aria-hidden="true" />{st.open ? "Open" : "Closed"}</span>
                              )}
                              <Arrow className={s.go} />
                            </Link>
                          );
                        })}
                      </Fragment>
                    );
                  })}
                </div>
              ) : (
                <div className={s.empty}>
                  <p className={s.emptyTitle}>Nothing for &ldquo;{q}&rdquo; yet.</p>
                  <p>Try a brand, a cuisine, &ldquo;movies&rdquo; or &ldquo;parking&rdquo;.</p>
                </div>
              )}
              <p className={s.keys} aria-hidden="true">
                <span><kbd>↑</kbd><kbd>↓</kbd> to move</span>
                <span><kbd>Enter</kbd> to open</span>
                <span><kbd>Esc</kbd> to close</span>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
