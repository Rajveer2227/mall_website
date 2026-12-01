import Link from "next/link";
import { type Outlet, outlets, hoursOf, waOf, emailOf, categories } from "@/content/outlets";
import { expand, to12 } from "@/lib/hours";
import { site } from "@/content/site";
import Gallery from "./Gallery";
import { hasPhoto } from "../Photo";
import Breadcrumbs from "../Breadcrumbs";
import FloorMap from "./FloorMap";
import ShareButton from "./ShareButton";
import OpenStatus from "../OpenStatus";
import OutletCard from "../OutletCard";
import { Phone, WhatsApp, Mail, Instagram, Globe, Pin, Door, Car, Clock, Arrow } from "../Icons";
import s from "./OutletPage.module.css";

const KIND_LABEL = { shop: "Shop", dine: "Dine", fun: "Fun" } as const;
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const floorName = (f: string) => (f === "G" ? "Ground floor" : `Level ${f.slice(1)}`);

export default function OutletPage({ o }: { o: Outlet }) {
  // real photos first (shot 4, the portrait cover, leads), then any still to come
  const shotNames = [4, 1, 2, 3, 5].map((n) => `${o.slug}_${n}`);
  const photos = [...shotNames.filter(hasPhoto), ...[1, 2, 3, 4, 5].map((n) => `${o.slug}_${n}`).filter((n) => !hasPhoto(n))];
  const week = expand(hoursOf(o)).sort((a, b) => ((a.day + 6) % 7) - ((b.day + 6) % 7));
  const tel = `tel:${o.phone.replace(/\s/g, "")}`;
  const wa = `https://wa.me/${waOf(o).replace(/\D/g, "")}?text=${encodeURIComponent(`Hi ${o.name} at Kronic City, I'd like to ask…`)}`;
  const mail = `mailto:${emailOf(o)}`;
  const cat = categories[o.kind].find((c) => c.key === o.category)?.label;
  const related = outlets
    .filter((x) => x.slug !== o.slug && (x.floor === o.floor || x.category === o.category))
    .slice(0, 4);
  const book = o.kind === "dine" ? "Reserve a table" : o.luxury ? "Book an appointment" : o.kind === "fun" ? "Book tickets" : null;

  return (
    <article className={s.page}>
      <div className="wrap">
        <Breadcrumbs items={[{ label: KIND_LABEL[o.kind], href: `/${o.kind}` }, { label: o.name }]} />

        <header className={s.head}>
          <div className={s.headMain}>
            <h1 className={s.name}>{o.name}</h1>
            <p className={s.label}>{o.label}</p>
          </div>
          <div className={s.meta}>
            <span className={s.chip}>{floorName(o.floor)} · {o.unit}</span>
            {cat && <Link href={`/${o.kind}?cat=${o.category}`} className={s.chip}>{cat}</Link>}
            {o.price && <span className={s.chip}>{o.price}</span>}
            <OpenStatus hours={hoursOf(o)} className={s.status} />
          </div>
        </header>
      </div>

      <div className={`wrap ${s.body}`}>
        <div className={s.main}>
          <Gallery names={photos} title={o.name} />

          <section className={s.block} aria-labelledby="about">
            <h2 id="about" className={s.h2}>{o.blurb}</h2>
            <div className={s.about}>
              {o.about.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
            <ul className={s.highlights}>
              {o.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
          </section>

          {o.offer && (
            <section className={s.offer} aria-label="Current offer">
              <p className={s.offerTitle}><span className="dot" data-open="true" aria-hidden="true" /> {o.offer.title}</p>
              <p>{o.offer.detail}</p>
            </section>
          )}

          {o.extra && (
            <section className={s.block} aria-labelledby="extras" id="extras">
              <h2 id="extras" className={s.h3}>{o.extra.title}</h2>
              <ul className={s.extras}>
                {o.extra.items.map((it) => (
                  <li key={it.name}>
                    <span className={s.exName}>{it.name}</span>
                    <span className={s.exNote}>{it.note}</span>
                    <span className={s.exPrice}>{it.price}</span>
                  </li>
                ))}
              </ul>
              <p className={s.small}>Prices are indicative and may change. Ask the team for today&apos;s {o.kind === "dine" ? "menu" : "range"}.</p>
            </section>
          )}

          <section className={s.block} aria-labelledby="find">
            <h2 id="find" className={s.h3}>Finding {o.name}</h2>
            <div className={s.find}>
              <FloorMap floor={o.floor} unit={o.unit} name={o.name} />
              <ul className={s.findList}>
                <li><Pin /><span><b>{floorName(o.floor)}, unit {o.unit}</b>Kronic City, {site.address.street}</span></li>
                <li><Door /><span><b>Nearest entrance</b>{o.entrance}</span></li>
                <li><Car /><span><b>Parking</b>{o.parking}</span></li>
              </ul>
            </div>
          </section>
        </div>

        <aside className={s.side} aria-label={`Contact ${o.name}`}>
          <div className={s.card}>
            <p className={s.cardTitle}>Contact {o.name}</p>
            <div className={s.primary}>
              <a href={tel} className="btn btn-solid"><Phone /> Call</a>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-line"><WhatsApp /> WhatsApp</a>
            </div>
            {book && <a href={wa} target="_blank" rel="noopener noreferrer" className={`btn btn-line ${s.book}`}>{book}</a>}
            <ul className={s.links}>
              <li><a href={tel}><Phone /><span>{o.phone}</span></a></li>
              <li><a href={mail}><Mail /><span>{emailOf(o)}</span></a></li>
              {o.instagram && <li><a href={o.instagram} target="_blank" rel="noopener noreferrer"><Instagram /><span>Instagram</span><Arrow className={s.out} /></a></li>}
              {o.website && <li><a href={o.website} target="_blank" rel="noopener noreferrer"><Globe /><span>Official website</span><Arrow className={s.out} /></a></li>}
              <li><Link href={`/map?unit=${o.unit}`}><Pin /><span>Show on mall map</span><Arrow className={s.out} /></Link></li>
            </ul>
            <ShareButton title={`${o.name} at Kronic City`} className={s.share} />
          </div>

          <div className={s.card}>
            <p className={s.cardTitle}><Clock className={s.inline} /> Opening hours</p>
            <table className={s.hours}>
              <tbody>
                {week.map((d) => (
                  <tr key={d.day} data-day={d.day}>
                    <th scope="row">{DAYS[d.day]}</th>
                    <td className="tnum">{to12(d.open)} – {to12(d.close)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className={`section ${s.related}`} aria-labelledby="related">
          <div className="wrap">
            <div className="head-row" style={{ marginBottom: "2.5rem" }}>
              <h2 id="related" className={s.relTitle}>More on {floorName(o.floor)}</h2>
              <Link href={`/${o.kind}`} className="btn btn-line">All of {KIND_LABEL[o.kind]} <Arrow /></Link>
            </div>
            <div className={s.relGrid}>
              {related.map((x) => <OutletCard key={x.slug} o={x} />)}
            </div>
          </div>
        </section>
      )}

      {/* mobile: contact always one thumb away */}
      <div className={s.dock} data-outlet-dock>
        <a href={tel}><Phone />Call</a>
        <a href={wa} target="_blank" rel="noopener noreferrer"><WhatsApp />WhatsApp</a>
        <Link href={`/map?unit=${o.unit}`}><Pin />Map</Link>
      </div>
    </article>
  );
}
