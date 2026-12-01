import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import { site } from "@/content/site";
import { WhatsApp, Phone } from "@/components/Icons";
import p from "@/components/Pages.module.css";

export const metadata: Metadata = {
  title: "Kronic City Hotel",
  description: "112 rooms over Rankala Lake, a rooftop pool, spa and a ballroom for 800 guests, directly above Kronic City mall in Kolhapur.",
};

const wa = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hello, I'd like to enquire about Kronic City Hotel.")}`;

const parts = [
  { id: "rooms", title: "Rooms & suites", image: "hotel_room", flip: false,
    text: "112 rooms and 14 suites, each with a window wall facing the lake or the Sahyadri hills. Guests step straight from the lobby into the mall.",
    facts: [["Rooms", "112"], ["Suites", "14"], ["Check-in", "2 pm"], ["Check-out", "12 noon"]] },
  { id: "spa", title: "Spa & sky pool", image: "hotel_pool", flip: true,
    text: "A candle-lit spa of six treatment rooms, and an infinity pool on the roof that seems to pour into the lake at sunset.",
    facts: [["Spa", "10 am – 10 pm"], ["Pool", "7 am – 9 pm"], ["Fitness", "Open 24 hours"]] },
  { id: "banquets", title: "Weddings & banquets", image: "hotel_banquet", flip: false,
    text: "The Grand Ballroom seats 800 for a reception, with three smaller halls for mehendi, sangeet and private dinners, and the mall below for every last-minute errand.",
    facts: [["Grand Ballroom", "800 guests"], ["Lake Hall", "250 guests"], ["Private dining", "12 – 40 guests"]] },
];

export default function Page() {
  return (
    <>
      <PageHero title="Kronic City Hotel" lede="Stay above the lake, with Kolhapur's best shopping and dining an elevator ride away." image="hotel_hero" imageAlt="Kronic City Hotel and its rooftop pool at dusk" imagePosition="60% 0%" />
      <section className="section">
        <div className="wrap">
          {parts.map((x) => (
            <div key={x.id} id={x.id} className={`${p.feature} ${x.flip ? p.flip : ""}`}>
              <div data-clip><Photo name={x.image} alt={x.title} ratio="4 / 3" sizes="(max-width: 900px) 100vw, 55vw" label={x.title} /></div>
              <div className={p.featureText}>
                <h2>{x.title}</h2>
                <p>{x.text}</p>
                <ul className={p.facts}>{x.facts.map(([a, b]) => <li key={a}><span>{a}</span><span>{b}</span></li>)}</ul>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="section dark">
        <div className={`wrap ${p.split}`}>
          <h2 className={p.h2}>Plan a stay or a celebration.</h2>
          <div className={p.stack}>
            <p className={p.lead}>Our reservations team answers on WhatsApp from 8 am to 11 pm.</p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-solid"><WhatsApp /> Enquire on WhatsApp</a>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="btn btn-line"><Phone /> {site.phone}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
