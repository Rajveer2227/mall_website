import manifest from "@/content/images.json";
import s from "./Photo.module.css";

type Entry = { w: number; h: number; single?: boolean };
const M = manifest as Record<string, Entry>;

/**
 * Interim art direction: until the generated photography arrives, these slots borrow
 * real stills from the hero film rather than showing an empty frame.
 */
const INTERIM: Record<string, string> = {
  floor_g_luxury: "stills/fountain",
  floor_1_fashion: "stills/atrium",
  floor_2_lifestyle: "stills/escalator",
  floor_3_dine: "stills/glass",
  floor_4_play: "stills/dome",
  floor_5_terrace: "stills/exterior",
  manifesto_wide: "stills/atrium",
  manifesto_detail: "stills/approach",
  footer_night: "stills/exterior",
  visit_entrance: "stills/approach",
  hotel_hero: "stills/exterior",
  luxury_hero: "stills/fountain",
  event_festival: "stills/dome",
};

export function resolve(name: string): { src: string; srcSet?: string; ratio: number } | null {
  const key = M[name] ? name : INTERIM[name];
  const e = key ? M[key] : undefined;
  if (!key || !e) return null;
  if (e.single) return { src: `/img/${key}.webp`, ratio: e.w / e.h };
  return {
    src: `/img/${key}-1200.webp`,
    srcSet: `/img/${key}-1200.webp 1200w, /img/${key}-2400.webp 2400w`,
    ratio: e.w / e.h,
  };
}

export const hasPhoto = (name: string) => resolve(name) !== null;

type Props = {
  name: string;
  alt: string;
  /** CSS aspect-ratio of the frame, e.g. "4 / 5". Omit to fill the parent. */
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** label shown on the placeholder: what will go here */
  label?: string;
  dark?: boolean;
};

export default function Photo({ name, alt, ratio, sizes = "100vw", priority, className = "", label, dark }: Props) {
  const r = resolve(name);
  return (
    <figure className={`${s.frame} ${className}`} style={ratio ? { aspectRatio: ratio } : undefined} data-photo>
      {r ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={r.src}
          srcSet={r.srcSet}
          sizes={r.srcSet ? sizes : undefined}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : undefined}
          className={s.img}
        />
      ) : (
        <div className={`${s.ph} ${dark ? s.phDark : ""}`} role="img" aria-label={alt}>
          <span className={s.phLabel}>{label ?? alt}</span>
          <span className={s.phFile}>{name}</span>
        </div>
      )}
    </figure>
  );
}
