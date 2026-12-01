import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import OutletCard from "@/components/OutletCard";
import { events, stories } from "@/content/events";
import { outlets } from "@/content/outlets";
import p from "@/components/Pages.module.css";

export const metadata: Metadata = { title: "What's New", description: "Events, new openings and stories from Kronic City, Kolhapur." };

export default function Page() {
  const openings = ["burmaburma", "uniqlo", "smaaash", "tiffany"].map((s) => outlets.find((o) => o.slug === s)!);
  return (
    <>
      <PageHero title="What's new" lede="Festivals under the dome, runway nights, rooftop music and the latest stores to open their doors." image="event_festival" imageAlt="Lanterns hanging under the glass dome" />
      <section className="section" id="events">
        <div className="wrap">
          <div className="section-head"><h2 data-lines><span className="line"><span>Events this month</span></span></h2></div>
          {events.filter((e) => e.tag !== "Art").map((e, i) => (
            <div key={e.slug} id={e.slug} className={`${p.feature} ${i % 2 ? p.flip : ""}`}>
              <div data-clip><Photo name={e.image} alt={e.title} ratio="3 / 2" sizes="(max-width: 900px) 100vw, 55vw" label={e.title} /></div>
              <div className={p.featureText}>
                <span className="mono" style={{ color: "var(--bronze)" }}>{e.when}</span>
                <h2>{e.title}</h2>
                <p>{e.text}</p>
                <ul className={p.facts}><li><span>Where</span><span>{e.where}</span></li><li><span>Entry</span><span>Free</span></li></ul>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="section" id="art" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="section-head"><h2 data-lines><span className="line"><span>Art in the atrium</span></span></h2></div>
          {events.filter((e) => e.tag === "Art").map((e) => (
            <div key={e.slug} id={e.slug} className={p.feature}>
              <div data-clip><Photo name={e.image} alt={e.title} ratio="3 / 2" sizes="(max-width: 900px) 100vw, 55vw" label={e.title} /></div>
              <div className={p.featureText}>
                <span className="mono" style={{ color: "var(--bronze)" }}>{e.when}</span>
                <h3 style={{ fontSize: "var(--step-3)" }}>{e.title}</h3>
                <p>{e.text}</p>
                <ul className={p.facts}><li><span>Where</span><span>{e.where}</span></li><li><span>Entry</span><span>Free</span></li></ul>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="section" id="openings" style={{ background: "var(--stone)" }}>
        <div className="wrap">
          <div className="section-head"><h2 data-lines><span className="line"><span>New openings</span></span></h2></div>
          <div className={p.trio} style={{ gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))" }} data-rise>
            {openings.map((o) => <OutletCard key={o.slug} o={o} />)}
          </div>
        </div>
      </section>
      <section className="section" id="stories">
        <div className="wrap">
          <div className="section-head"><h2 data-lines><span className="line"><span>Kronic Stories</span></span></h2></div>
          <div className={p.trio} data-rise>
            {stories.map((s) => (
              <Link key={s.title} href={s.href}>
                <Photo name={s.image} alt={s.title} ratio="4 / 3" sizes="(max-width: 900px) 100vw, 33vw" label={s.title} />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
