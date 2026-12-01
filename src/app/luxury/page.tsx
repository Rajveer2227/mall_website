import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import OutletCard from "@/components/OutletCard";
import { outlets } from "@/content/outlets";
import { site } from "@/content/site";
import { WhatsApp, Phone } from "@/components/Icons";
import p from "@/components/Pages.module.css";

export const metadata: Metadata = {
  title: "Luxury",
  description: "Louis Vuitton, Gucci, Rolex, Tiffany & Co. and Tanishq in the luxury wing of Kronic City, Kolhapur.",
};

export default function Page() {
  const list = outlets.filter((o) => o.luxury || o.slug === "tanishq");
  const wa = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hello, I'd like to book a private appointment in the luxury wing.")}`;
  return (
    <div className="dark">
      <PageHero dark title="The luxury wing" lede="Five maisons around the fountain, with private salons, client advisors and valet at the door." image="luxury_hero" imageAlt="The luxury gallery at Kronic City" />
      <section className="section">
        <div className="wrap">
          <div className="section-head"><h2 data-lines><span className="line"><span>The maisons</span></span></h2></div>
          <div className={p.trio} data-rise style={{ gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
            {list.map((o) => <OutletCard key={o.slug} o={o} />)}
          </div>
        </div>
      </section>
      <section className="section" id="services" style={{ paddingTop: 0 }}>
        <div className={`wrap ${p.feature}`}>
          <div data-clip><Photo name="luxury_watch" alt="A watch in the private salon" ratio="4 / 5" dark sizes="(max-width: 900px) 100vw, 50vw" label="The private salon" /></div>
          <div className={p.featureText}>
            <h2>Book an appointment</h2>
            <p>Tell us what you&apos;re looking for and we&apos;ll open a salon, bring the pieces to you and have your car waiting at the end.</p>
            <ul className={p.facts}>
              <li id="personal-shopper"><span>Personal shopper</span><span>Free, by appointment</span></li>
              <li id="private-suite"><span>Private suite</span><span>Ground floor, luxury wing</span></li>
              <li><span>Valet</span><span>Main entrance</span></li>
              <li><span>Shop &amp; Drop</span><span>Bags sent to your car</span></li>
            </ul>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-solid"><WhatsApp /> Book on WhatsApp</a>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="btn btn-line"><Phone /> {site.phone}</a>
            </div>
          </div>
        </div>
      </section>
      <div className="wrap" style={{ paddingBottom: "4rem" }}><Link href="/shop" className="link">Browse every shop</Link></div>
    </div>
  );
}
