import Breadcrumbs from "./Breadcrumbs";
import Photo from "./Photo";
import s from "./PageHero.module.css";

type Props = {
  title: string;
  lede?: string;
  crumb?: string;
  image?: string;
  imageAlt?: string;
  /** CSS object-position for the photo, e.g. "60% 0%" to keep the top of a tall subject in frame */
  imagePosition?: string;
  dark?: boolean;
  children?: React.ReactNode;
};

/** Inner-page opener: breadcrumb, a large serif title, one line of lede, and a full-bleed photograph. */
export default function PageHero({ title, lede, crumb, image, imageAlt = "", imagePosition, dark, children }: Props) {
  return (
    <header className={`${s.hero} ${dark ? "dark" : ""}`}>
      <div className={`wrap ${s.text}`}>
        <Breadcrumbs items={[{ label: crumb ?? title }]} dark={dark} />
        <h1 className={s.title} data-lines>
          <span className="line"><span>{title}</span></span>
        </h1>
        {lede && <p className={s.lede}>{lede}</p>}
        {children}
      </div>
      {image && (
        <div className={s.img}>
          {/* an anchored photo (imagePosition) sits still with no overscan, so its framing holds */}
          <div
            className={`${s.imgIn} ${imagePosition ? s.imgFixed : ""}`}
            data-parallax={imagePosition ? undefined : "0.08"}
            style={imagePosition ? ({ ["--pos" as string]: imagePosition } as React.CSSProperties) : undefined}
          >
            <Photo name={image} alt={imageAlt} priority sizes="100vw" dark={dark} label={imageAlt || title} />
          </div>
        </div>
      )}
    </header>
  );
}
