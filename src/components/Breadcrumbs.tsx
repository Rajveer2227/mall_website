"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { site } from "@/content/site";
import { Mark, Chevron, Arrow } from "./Icons";
import s from "./Breadcrumbs.module.css";

export type Crumb = { label: string; href?: string };

/**
 * Wayfinding at the top of inner pages: a back button, then the trail as a quiet pill
 * (the mall's mark for Home, fine chevrons between, the current page in ink).
 * Also publishes the trail to search engines as BreadcrumbList data.
 */
export default function Breadcrumbs({ items, dark }: { items: Crumb[]; dark?: boolean }) {
  const router = useRouter();
  const trail: Crumb[] = [{ label: "Home", href: "/" }, ...items];
  const parent = [...trail].reverse().find((c, i) => i > 0 && c.href)?.href ?? "/";

  const back = () => {
    // go back if they came from within the site, otherwise up one level
    const fromHere = typeof document !== "undefined" && document.referrer.startsWith(window.location.origin);
    if (fromHere && window.history.length > 1) router.back();
    else router.push(parent);
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: `${site.url}${c.href}` } : {}),
    })),
  };

  return (
    <div className={s.wrap} data-dark={dark}>
      <button type="button" className={s.back} onClick={back} aria-label="Go back">
        <Arrow className={s.backIcon} />
      </button>
      <nav aria-label="Breadcrumb" className={s.pill}>
        <ol className={s.list}>
          {trail.map((c, i) => {
            const last = i === trail.length - 1;
            return (
              <li key={`${c.label}-${i}`} className={s.item}>
                {i > 0 && <Chevron className={s.sep} />}
                {last || !c.href ? (
                  <span className={s.current} aria-current="page">{c.label}</span>
                ) : (
                  <Link href={c.href} className={s.link}>
                    {i === 0 && <Mark className={s.mark} />}
                    <span>{c.label}</span>
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </div>
  );
}
