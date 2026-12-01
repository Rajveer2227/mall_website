import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import OpenStatus from "@/components/OpenStatus";
import { Pin, Phone, WhatsApp } from "@/components/Icons";
import { site, services } from "@/content/site";
import { to12 } from "@/lib/hours";
import p from "@/components/Pages.module.css";

export const metadata: Metadata = { title: "Plan your visit", description: "Opening hours, getting here, parking, services and accessibility at Kronic City, Kolhapur." };

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const mapsHref = `https://www.google.com/maps/search/?api=1&query=${site.geo.lat},${site.geo.lng}`;
const waHref = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`;

/** Each section heading is exactly the name used for it in the menu and footer. */
export default function Page() {
  const byDay = DAYS.map((d, i) => ({ d, h: site.hours.find((x) => x.day === (i + 1) % 7)! }));
  return (
    <>
      <PageHero title="Plan your visit" lede="Open every day from 10:30 am. Restaurants and the cinema stay open until midnight." image="visit_entrance" imageAlt="The main entrance of Kronic City at dusk" />

      <section className="section" id="hours">
        <div className={`wrap ${p.split}`}>
          <div className={p.stack}>
            <h2 className={p.h2}>Opening hours</h2>
            <OpenStatus variant="badge" />
            <p className={p.lead}>{site.diningHoursNote}.</p>
          </div>
          <ul className={p.facts}>
            {byDay.map(({ d, h }) => (
              <li key={d}><span>{d}</span><span className="tnum">{to12(h.open)} – {to12(h.close)}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="getting-here" style={{ background: "var(--stone)" }}>
        <div className={`wrap ${p.split}`}>
          <div className={p.stack}>
            <h2 className={p.h2}>Getting here</h2>
            <p className={p.lead}>{site.address.street}, {site.address.city}, {site.address.state} {site.address.postcode}.</p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <a href={mapsHref} target="_blank" rel="noopener noreferrer" className="btn btn-solid"><Pin /> Get directions</a>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="btn btn-line"><Phone /> {site.phone}</a>
            </div>
          </div>
          <ul className={p.facts}>
            {site.travel.map((t) => (
              <li key={t.from}><span>{t.from} <span style={{ color: "var(--text-3)", fontSize: "0.85rem" }}>· {t.how}</span></span><span className="tnum">{t.time}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="parking">
        <div className={`wrap ${p.feature}`}>
          <div data-clip><Photo name="visit_parking" alt="The underground car park with amber wayfinding lights" ratio="16 / 10" sizes="(max-width: 900px) 100vw, 55vw" label="Parking" /></div>
          <div className={p.featureText}>
            <h2>Parking</h2>
            <p>{site.stats.parking.toLocaleString("en-IN")} spaces over three underground levels, with lifts straight up to every floor.</p>
            <ul className={p.facts}>
              <li><span>First hour</span><span>Free</span></li>
              <li><span>Cars, after that</span><span>₹40 an hour, ₹200 a day max</span></li>
              <li><span>Two-wheelers</span><span>₹20 an hour</span></li>
              <li><span>Valet</span><span>Main entrance, until midnight</span></li>
              <li><span>EV charging</span><span>40 fast chargers on P1</span></li>
              <li><span>Kronic Club members</span><span>Free on weekdays</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="services" style={{ background: "var(--stone)" }}>
        <div className="wrap">
          <div className={p.split} style={{ marginBottom: "clamp(2rem, 4vw, 3rem)" }}>
            <h2 className={p.h2}>Services &amp; amenities</h2>
            <div className={p.stack}>
              <p className={p.lead}>Ask at the concierge desk by the fountain, or message us any time the mall is open.</p>
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn-line"><WhatsApp /> WhatsApp the concierge</a>
            </div>
          </div>
          <ul className={p.trio} data-rise style={{ gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "0" }}>
            {services.map((x) => (
              <li key={x.title} style={{ padding: "1.3rem 1.25rem 1.3rem 0", borderTop: "1px solid var(--rule)" }}>
                <h3 style={{ fontSize: "1.45rem", marginTop: 0 }}>{x.title}</h3>
                <p>{x.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="accessibility">
        <div className={`wrap ${p.split}`}>
          <div className={p.stack}>
            <h2 className={p.h2}>Accessibility</h2>
            <p className={p.lead}>Every part of Kronic City is designed to be easy to reach and comfortable to visit.</p>
          </div>
          <ul className={p.facts}>
            <li><span>Entrances</span><span>All step-free, with automatic doors</span></li>
            <li><span>Lifts</span><span>To every floor and parking level</span></li>
            <li><span>Wheelchairs &amp; strollers</span><span>Free to borrow at the concierge</span></li>
            <li><span>Accessible toilets</span><span>On every floor</span></li>
            <li><span>Assistance dogs</span><span>Always welcome</span></li>
            <li><span>Quiet hour</span><span>Tuesdays 10:30 – 11:30 am, softer lights and music</span></li>
          </ul>
        </div>
      </section>
    </>
  );
}
