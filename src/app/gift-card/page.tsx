import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { site } from "@/content/site";
import { Mark, WhatsApp } from "@/components/Icons";
import p from "@/components/Pages.module.css";

export const metadata: Metadata = { title: "Kronic City Gift Card", description: "One card for 200 brands, 40 restaurants and PVR INOX at Kronic City, Kolhapur." };

export default function Page() {
  const wa = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hello, I'd like to buy a Kronic City Gift Card.")}`;
  return (
    <>
      <PageHero title="Kronic City Gift Card" lede="One card for two hundred brands, forty restaurants and a night at the movies." />
      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className={`wrap ${p.split}`} style={{ alignItems: "center" }}>
          <div className={p.giftCard} role="img" aria-label="Kronic City Gift Card">
            <div className={p.giftTop}><span>Kronic City</span><Mark /></div>
            <div>
              <p className={p.giftNum}>KRONIC · GIFT · CARD</p>
              <p style={{ fontSize: "0.85rem", marginTop: "0.4rem" }}>₹500 to ₹50,000</p>
            </div>
          </div>
          <div className={p.stack}>
            <ul className={p.facts}>
              <li><span>Values</span><span>₹500 to ₹50,000</span></li>
              <li><span>Accepted at</span><span>Most stores, restaurants and PVR INOX</span></li>
              <li><span>Valid for</span><span>12 months from purchase</span></li>
              <li><span>Buy at</span><span>Concierge desk, ground floor</span></li>
              <li><span>Corporate orders</span><span>Bulk and branded cards</span></li>
            </ul>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-solid"><WhatsApp /> Order on WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
