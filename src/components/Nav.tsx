"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { nav, site, type NavItem } from "@/content/site";
import { outlets } from "@/content/outlets";
import Photo from "./Photo";
import OpenStatus from "./OpenStatus";
import SearchOverlay, { SearchHint } from "./SearchOverlay";
import { Search, Menu, Close, Chevron, Arrow, Mark, WhatsApp, Phone, Pin } from "./Icons";
import s from "./Nav.module.css";

const waHref = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`;
const mapsHref = `https://www.google.com/maps/search/?api=1&query=${site.geo.lat},${site.geo.lng}`;

/** spotlight for a hovered link: outlets get their own photo and one-line story */
function spotFor(href: string) {
  const m = href.match(/^\/(shop|dine|fun)\/([a-z0-9-]+)$/);
  const o = m ? outlets.find((x) => x.kind === m[1] && x.slug === m[2]) : undefined;
  return o ? { title: o.name, text: o.blurb, href, image: `${o.slug}_1` } : null;
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`${s.logo} ${className}`} aria-label={`${site.name}, home`}>
      <Mark className={s.mark} />
      <span className={s.word}>Kronic City</span>
    </Link>
  );
}

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState<number | null>(null);
  /** the menu whose content is on show: survives closing, so the panel folds away with it */
  const [shown, setShown] = useState<number | null>(null);
  const [spots, setSpots] = useState<Record<number, NavItem["spotlight"] | null | undefined>>({});
  const [hover, setHover] = useState<number | null>(null);
  const [megaH, setMegaH] = useState(0);
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  const itemsRef = useRef<HTMLUListElement>(null);
  const [bar, setBar] = useState<{ x: number; w: number; on: boolean }>({ x: 0, w: 0, on: false });
  const [mobile, setMobile] = useState(false);
  const [acc, setAcc] = useState<number | null>(null);
  const [search, setSearch] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const openedAt = useRef(0);
  const header = useRef<HTMLElement>(null);

  // close everything on route change
  useEffect(() => {
    setOpen(null);
    setMobile(false);
    setSearch(false);
  }, [pathname]);

  // The header is CSS-sticky (see Nav.module.css): the browser scrolls the utility strip away and
  // pins the bar natively, so no script moves it. JS only notes when the strip has gone, for the shadow.
  useEffect(() => {
    let last: boolean | null = null;
    const update = () => {
      const c = window.scrollY > 36;
      if (c === last) return;
      last = c;
      // written straight to the DOM: a React state change here re-rendered the whole navbar
      // (every menu panel) right as the strip disappeared, causing a visible hitch
      header.current?.setAttribute("data-compact", String(c));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // ⌘K / Ctrl+K opens search, Escape closes menus
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearch(true); }
      if (e.key === "Escape") { setOpen(null); setMobile(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  // hover intent: a short delay before the first open, instant switching once a menu is open,
  // and a forgiving delay before closing so a diagonal mouse path into the panel never drops it
  const show = useCallback((i: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => { setOpen(i); setShown(i); openedAt.current = Date.now(); }, open === null ? 110 : 0);
  }, [open]);
  const hide = useCallback(() => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(null), 220);
  }, []);

  // the panel height follows whichever menu is on show, so switching menus morphs instead of jumping
  useEffect(() => {
    if (shown === null) return;
    const el = panels.current[shown];
    if (!el) return;
    const measure = () => setMegaH(el.offsetHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [shown]);

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.split("?")[0].split("#")[0]));
  const current = nav.findIndex((n) => active(n.href));

  // one underline that glides between items: follows the pointer, rests on the current section
  const target = open ?? hover ?? (current >= 0 ? current : null);
  useEffect(() => {
    const ul = itemsRef.current;
    if (!ul) return;
    const place = () => {
      if (target === null) { setBar((b) => ({ ...b, on: false })); return; }
      const a = ul.children[target]?.querySelector("a, button");
      if (!a) return;
      const r = a.getBoundingClientRect(), u = ul.getBoundingClientRect();
      setBar({ x: r.left - u.left, w: r.width, on: true });
    };
    place();
    // the display font can land after first paint and shift the items: measure again then
    document.fonts?.ready.then(place);
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [target]);

  return (
    <>
      <header
        ref={header}
        className={s.header}
        data-open={open !== null}
      >
        {/* utility strip */}
        <div className={s.strip}>
          <div className={`wrap ${s.stripIn}`}>
            <OpenStatus variant="badge" className={s.status} />
            <ul className={s.util}>
              <li><a href={mapsHref} target="_blank" rel="noopener noreferrer" className={s.utilLink}><span className={s.uiWrap}><Pin className={s.ui} /></span><span>Get directions</span></a></li>
              <li><a href={waHref} target="_blank" rel="noopener noreferrer" className={s.utilLink}><span className={s.uiWrap}><WhatsApp className={s.ui} /></span><span>WhatsApp</span></a></li>
            </ul>
          </div>
        </div>

        {/* main bar */}
        <div className={s.bar}>
          <div className={`wrap ${s.barIn}`}>
            <Logo />
            <nav aria-label="Main" className={s.main} onMouseLeave={() => { hide(); setHover(null); }}>
              <ul ref={itemsRef} className={s.items} data-hovering={hover !== null || open !== null}>
                {nav.map((n, i) => (
                  <li key={n.label} onMouseEnter={() => { setHover(i); if (n.columns) show(i); else hide(); }}>
                    {n.columns ? (
                      // Opens its menu (hover, click, tap or keyboard) and never navigates on its own:
                      // every menu ends in a button to that section's page.
                      <button
                        type="button"
                        className={s.item}
                        data-active={active(n.href)}
                        data-current={target === i}
                        aria-expanded={open === i}
                        aria-haspopup="true"
                        onClick={() => {
                          window.clearTimeout(timer.current);
                          const byHover = Date.now() - openedAt.current < 400;
                          if (open === i && !byHover) setOpen(null);
                          else { setOpen(i); setShown(i); setHover(i); }
                        }}
                        onFocus={() => show(i)}
                      >
                        {n.label}
                        <Chevron className={s.caret} />
                      </button>
                    ) : (
                      <Link href={n.href} className={s.item} data-active={active(n.href)} data-current={target === i}>
                        {n.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
              <span
                className={s.glide}
                aria-hidden="true"
                data-on={bar.on}
                data-accent={target === current && open === null}
                style={{ left: Math.round(bar.x), width: Math.round(bar.w) }}
              />
            </nav>
            <div className={s.actions}>
              <button type="button" className={s.searchBtn} onClick={() => setSearch(true)} aria-label="Search stores, food and events">
                <Search className={s.icon} />
                <span className={s.searchText}>
                  <span className={s.searchWord}>Search</span>
                  <SearchHint className={s.searchHint} />
                </span>
              </button>
              <Link href="/shop" className={`btn btn-solid ${s.cta}`}>Find a store</Link>
              <button type="button" className={s.burger} onClick={() => setMobile(true)} aria-label="Open menu" aria-expanded={mobile}>
                <Menu className={s.icon} />
              </button>
            </div>
          </div>
        </div>

        {/* mega panel: every menu stays mounted; the shown one fades in while the panel height morphs */}
        <div
          className={s.mega}
          data-open={open !== null}
          style={{ height: open !== null ? megaH : 0 }}
          onMouseEnter={() => window.clearTimeout(timer.current)}
          onClick={(e) => {
            // any link chosen in a menu closes it at once, even when it only jumps within the same page
            if ((e.target as HTMLElement).closest("a")) {
              window.clearTimeout(timer.current);
              setOpen(null);
              setHover(null);
              (document.activeElement as HTMLElement | null)?.blur();
            }
          }}
          onMouseLeave={hide}
          aria-hidden={open === null}
        >
          {nav.map((item, i) => {
            if (!item.columns) return null;
            const on = shown === i;
            const live = open === i;
            const spot = spots[i] === undefined ? item.spotlight ?? null : spots[i];
            const pick = (href: string) => setSpots((m) => ({ ...m, [i]: spotFor(href) ?? item.spotlight ?? null }));
            return (
              <div
                key={item.label}
                ref={(el) => { panels.current[i] = el; }}
                className={s.panel}
                data-on={on}
                data-live={live}
              >
                <div className={`wrap ${s.megaIn}`} data-cols={item.columns.length}>
                  <div className={s.intro}>
                    <p className={s.introTitle}>{item.label}</p>
                    {item.intro && <p className={s.introText}>{item.intro}</p>}
                    {item.all && (
                      <Link href={item.all.href} className={`btn btn-solid ${s.introBtn}`} tabIndex={live ? 0 : -1}>
                        {item.all.label} <Arrow className={s.allIcon} />
                      </Link>
                    )}
                  </div>
                  {item.columns.map((col, c) => (
                    <div key={col.title} className={s.col} style={{ ["--i" as string]: c }}>
                      <p className={s.colTitle}>{col.title}</p>
                      <ul>
                        {col.links.map((l) => (
                          <li key={l.label}>
                            <Link href={l.href} className={s.megaLink} onMouseEnter={() => pick(l.href)} onFocus={() => pick(l.href)} tabIndex={live ? 0 : -1}>
                              {l.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <div className={s.side} style={{ ["--i" as string]: item.columns.length }}>
                  {spot && (
                      <Link href={spot.href} className={s.spot} tabIndex={live ? 0 : -1}>
                        <div className={s.spotImg}>
                          <Photo key={spot.image} name={spot.image} alt={spot.title} ratio="4 / 3" sizes="200px" label={spot.title} />
                        </div>
                        <p className={s.spotTitle}>{spot.title}</p>
                        <p className={s.spotText}>{spot.text}</p>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </header>
      <div className={s.scrim} data-open={open !== null} aria-hidden="true" onClick={() => setOpen(null)} />

      {/* mobile menu */}
      <div className={s.sheet} data-open={mobile} role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!mobile}>
        <div className={s.sheetTop}>
          <Logo />
          <button type="button" className={s.burger} onClick={() => setMobile(false)} aria-label="Close menu" tabIndex={mobile ? 0 : -1}>
            <Close className={s.icon} />
          </button>
        </div>
        <div className={s.sheetBody} onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setMobile(false); }}>
          <button type="button" className={s.sheetSearch} onClick={() => { setMobile(false); setSearch(true); }} tabIndex={mobile ? 0 : -1}>
            <Search className={s.icon} /> Search stores, food, events
          </button>
          <ul className={s.acc}>
            {nav.map((n, i) => (
              <li key={n.label} className={s.accItem} data-open={acc === i} style={{ ["--i" as string]: i }}>
                {n.columns ? (
                  <>
                    <button type="button" className={s.accHead} onClick={() => setAcc(acc === i ? null : i)} aria-expanded={acc === i} tabIndex={mobile ? 0 : -1}>
                      {n.label}
                      <Chevron className={s.accIcon} />
                    </button>
                    <div className={s.accBody}>
                      <div>
                        <Link href={n.href} className={s.accAll} tabIndex={mobile && acc === i ? 0 : -1}>All of {n.label}</Link>
                        {n.columns.map((col) => (
                          <div key={col.title} className={s.accCol}>
                            <p className={s.colTitle}>{col.title}</p>
                            <ul>
                              {col.links.map((l) => (
                                <li key={l.label}><Link href={l.href} tabIndex={mobile && acc === i ? 0 : -1}>{l.label}</Link></li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <Link href={n.href} className={s.accHead} tabIndex={mobile ? 0 : -1}>{n.label}</Link>
                )}
              </li>
            ))}
          </ul>
          <OpenStatus className={s.sheetStatus} />
        </div>
        <div className={s.sheetBar}>
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} tabIndex={mobile ? 0 : -1}><Phone className={s.icon} />Call</a>
          <a href={waHref} target="_blank" rel="noopener noreferrer" tabIndex={mobile ? 0 : -1}><WhatsApp className={s.icon} />WhatsApp</a>
          <a href={mapsHref} target="_blank" rel="noopener noreferrer" tabIndex={mobile ? 0 : -1}><Pin className={s.icon} />Directions</a>
        </div>
      </div>

      <SearchOverlay open={search} onClose={() => setSearch(false)} />
    </>
  );
}
