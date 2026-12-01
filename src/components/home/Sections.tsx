import Link from "next/link";
import Photo, { hasPhoto } from "../Photo";
import OutletCard from "../OutletCard";
import OpenStatus from "../OpenStatus";
import FunSlider from "./FunSlider";
import { Arrow, ArrowUpRight, Pin, Phone, Car } from "../Icons";
import { site, services } from "@/content/site";
import { outlets, ofKind, outletHref } from "@/content/outlets";
import { events } from "@/content/events";
import { to12 } from "@/lib/hours";
import s from "./Home.module.css";

const mapsHref = `https://www.google.com/maps/search/?api=1&query=${site.geo.lat},${site.geo.lng}`;

export function Luxury() {
  const maisons = outlets.filter((o) => o.luxury).concat(outlets.filter((o) => o.slug === "tanishq"));
  return (
    <section className={`dark ${s.lux}`} aria-labelledby="lux-title">
      <div className={s.luxHero}>
        <div className={s.luxHeroImg} data-parallax="0.12">
          <Photo name="luxury_hero" alt="The luxury gallery of boutiques around the fountain" dark sizes="100vw" label="The luxury wing" />
        </div>
        <div className={`wrap ${s.luxHeroText}`}>
          <h2 id="lux-title" className={s.luxTitle} data-lines>
            <span className="line"><span>The luxury wing.</span></span>
          </h2>
          <p data-fade>Ground floor, around the fountain. Walk in, or let a client advisor open the salon for you.</p>
        </div>
      </div>
      <div className={`wrap ${s.luxBody}`}>
        <ul className={s.maisons} data-rise>
          {maisons.map((o) => (
            <li key={o.slug}>
              <Link href={outletHref(o)} className={s.maison}>
                <span className={s.maisonName}>{o.name}</span>
                <span className={s.maisonLabel}>{o.label}</span>
                <ArrowUpRight className={s.maisonIcon} />
              </Link>
            </li>
          ))}
        </ul>
        <div className={s.luxPics}>
          <div data-clip><Photo name="luxury_watch" alt="A mechanical watch on navy velvet" ratio="4 / 5" dark sizes="(max-width: 900px) 50vw, 22vw" label="Watches" /></div>
          <div data-clip className={s.luxPicLow}><Photo name="luxury_jewel" alt="A diamond necklace on a travertine bust" ratio="4 / 5" dark sizes="(max-width: 900px) 50vw, 22vw" label="High jewellery" /></div>
        </div>
        <div className={s.luxServices} data-fade>
          <p>Personal shopping, a private suite and valet are free with any appointment.</p>
          <Link href="/luxury#services" className="btn btn-line">Book an appointment</Link>
        </div>
      </div>
    </section>
  );
}

export function Dine() {
  const list = ofKind("dine");
  return (
    <section className={`section ${s.dine}`} aria-labelledby="dine-title">
      <div className="wrap">
        <div className={`head-row ${s.headRow}`}>
          <div className="section-head">
            <h2 id="dine-title" data-lines><span className="line"><span>Forty kitchens, from tea house to rooftop.</span></span></h2>
            <p data-fade>Level 3 is the food floor; the Sky Terrace above it stays open until midnight.</p>
          </div>
          <Link href="/dine" className="btn btn-line" data-fade>All restaurants <Arrow /></Link>
        </div>
        <div className={s.dineHero} data-clip>
          <Photo name="dine_hero" alt="An intimate dining room with indigo banquettes and brass lights" ratio="21 / 9" sizes="100vw" label="Dinner at Kronic City" />
        </div>
        <div className={s.cards} data-rise>
          {list.slice(0, 8).map((o) => <OutletCard key={o.slug} o={o} sizes="(max-width: 700px) 80vw, (max-width: 1100px) 45vw, 24vw" />)}
        </div>
      </div>
    </section>
  );
}

// until each venue's own photos arrive, its row borrows the matching Level 4 slide
const VENUE_STILL: Record<string, string> = {
  pvrinox: "play_cinema", bluo: "play_bowling", smaaash: "play_gaming", timezone: "play_gaming", funcity: "play_kids",
};

export function Fun() {
  const list = ofKind("fun");
  return (
    <section className={`dark-indigo section ${s.fun}`} aria-labelledby="fun-title">
      <div className="wrap">
        <div className={s.funTop} data-fade>
          <FunSlider />
        </div>
        <div className={s.venuesHead} data-fade>
          <p className={s.venuesKicker}>Everything on Level 4</p>
          <p className={s.venuesCount}>{String(list.length).padStart(2, "0")} venues</p>
        </div>
        <ul className={s.venues} data-rise>
          {list.map((o, k) => (
            <li key={o.slug}>
              <Link href={outletHref(o)} className={s.venue}>
                <span className={s.venueIdx}>{String(k + 1).padStart(2, "0")}</span>
                <span className={s.venueThumb}>
                  <Photo name={hasPhoto(`${o.slug}_1`) ? `${o.slug}_1` : (VENUE_STILL[o.slug] ?? "play_cinema")} alt="" ratio="3 / 2" dark sizes="220px" label={o.name} />
                </span>
                <span className={s.venueMain}>
                  <span className={s.venueName}>{o.name}</span>
                  <span className={s.venueLabel}>{o.label}</span>
                </span>
                <span className={s.venueOpen}><OpenStatus hours={o.hours} short /></span>
                <span className={s.venueGo} aria-hidden="true"><Arrow /></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Hospitality() {
  const parts = [
    { title: "Rooms & suites", text: "112 rooms over the lake, each with a window wall facing the hills.", image: "hotel_room", href: "/hospitality#rooms" },
    { title: "Spa & sky pool", text: "A candle-lit spa and an infinity pool on the roof.", image: "hotel_spa", href: "/hospitality#spa" },
    { title: "Weddings & banquets", text: "A grand ballroom for 800 guests, with the mall below for everything else.", image: "hotel_banquet", href: "/hospitality#banquets" },
  ];
  return (
    <section className={s.hosp} aria-labelledby="hosp-title">
      <div className={s.hospHero}>
        <div className={s.hospImg}>
          <Photo name="hotel_hero" alt="Kronic City Hotel tower with its rooftop pool at dusk" dark sizes="100vw" label="Kronic City Hotel" />
        </div>
        <div className={`wrap ${s.hospText}`}>
          <h2 id="hosp-title" data-lines>
            <span className="line"><span>Stay the night</span></span>
            <span className="line"><span>at Kronic City Hotel.</span></span>
          </h2>
          <Link href="/hospitality" className="btn btn-solid" data-fade>Discover the hotel <Arrow /></Link>
        </div>
      </div>
      <div className={`wrap ${s.hospParts}`} data-rise>
        {parts.map((p) => (
          <Link key={p.title} href={p.href} className={s.hospPart}>
            <Photo name={p.image} alt={p.title} ratio="3 / 2" sizes="(max-width: 900px) 100vw, 33vw" label={p.title} />
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function WhatsOn() {
  return (
    <section className="section" aria-labelledby="on-title">
      <div className="wrap">
        <div className={`head-row ${s.headRow}`}>
          <div className="section-head">
            <h2 id="on-title" data-lines><span className="line"><span>This season at Kronic City.</span></span></h2>
          </div>
          <Link href="/whats-new" className="btn btn-line" data-fade>Everything that&apos;s on <Arrow /></Link>
        </div>
        <ul className={s.events}>
          {events.map((e) => (
            <li key={e.slug} data-fade>
              <Link href={`/whats-new#${e.slug}`} className={s.event}>
                <span className={s.eventWhen}>{e.when}</span>
                <span className={s.eventMain}>
                  <span className={s.eventTitle}>{e.title}</span>
                  <span className={s.eventText}>{e.text}</span>
                </span>
                <span className={s.eventWhere}>{e.where}</span>
                <span className={s.eventImg}><Photo name={e.image} alt="" ratio="3 / 2" sizes="320px" label={e.title} /></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Offers() {
  const list = outlets.filter((o) => o.offer);
  return (
    <section className={`dark section ${s.offers}`} aria-labelledby="offers-title">
      <div className="wrap">
        <div className={`head-row ${s.headRow}`}>
          <div className="section-head">
            <h2 id="offers-title" data-lines><span className="line"><span>Worth the trip this month.</span></span></h2>
            <p data-fade>Kronic Club members get every offer below, plus free parking on weekdays.</p>
          </div>
          <Link href="/offers" className="btn btn-line" data-fade>All offers <Arrow /></Link>
        </div>
      </div>
      <div className={s.offerRow} data-rise>
        {list.map((o) => (
          <Link key={o.slug} href={outletHref(o)} className={s.offer}>
            <span className={s.offerBrand}>{o.name}</span>
            <span className={s.offerTitle}>{o.offer!.title}</span>
            <span className={s.offerText}>{o.offer!.detail}</span>
            <span className={s.offerFloor}>{o.floor === "G" ? "Ground" : o.floor} · {o.unit}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="section" aria-labelledby="svc-title" id="services">
      <div className={`wrap ${s.svc}`}>
        <div className="section-head">
          <h2 id="svc-title" data-lines><span className="line"><span>Here to help.</span></span></h2>
          <p data-fade>Ask at the concierge desk by the fountain, or message us on WhatsApp.</p>
        </div>
        <dl className={s.svcList} data-rise>
          {services.map((x) => (
            <div key={x.title} className={s.svcItem}>
              <dt>{x.title}</dt>
              <dd>{x.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Visit() {
  const weekday = site.hours[1], weekend = site.hours[6];
  return (
    <section className={`section ${s.visit}`} aria-labelledby="visit-title" id="visit">
      <div className={`wrap ${s.visitGrid}`}>
        <div className={s.visitMain}>
          <h2 id="visit-title" className={s.visitTitle} data-lines>
            <span className="line"><span>Plan your visit.</span></span>
          </h2>
          <OpenStatus className={s.visitStatus} />
          <dl className={s.visitHours}>
            <div><dt>Mon – Thu</dt><dd className="tnum">{to12(weekday.open)} – {to12(weekday.close)}</dd></div>
            <div><dt>Fri – Sun</dt><dd className="tnum">{to12(weekend.open)} – {to12(weekend.close)}</dd></div>
            <div><dt>Dining &amp; cinema</dt><dd>Until midnight</dd></div>
          </dl>
          <p className={s.visitAddr}><Pin className={s.ic} />{site.address.street}, {site.address.city} {site.address.postcode}</p>
          <div className={s.visitBtns}>
            <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="btn btn-solid"><Pin /> Get directions</a>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="btn btn-line"><Phone /> {site.phone}</a>
          </div>
        </div>
        <div className={s.visitSide}>
          <div data-clip><Photo name="visit_entrance" alt="The main entrance at blue hour" ratio="16 / 10" sizes="(max-width: 900px) 100vw, 50vw" label="Main entrance" /></div>
          <table className={s.travel}>
            <caption className="sr-only">Travel times to Kronic City</caption>
            <tbody>
              {site.travel.map((t) => (
                <tr key={t.from}>
                  <th scope="row">{t.from}<span>{t.how}</span></th>
                  <td className="tnum">{t.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={s.parking}><Car className={s.ic} />{site.stats.parking.toLocaleString("en-IN")} spaces over three levels · valet at the main entrance · EV charging on P1</p>
        </div>
      </div>
    </section>
  );
}
