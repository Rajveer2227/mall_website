import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { site } from "@/content/site";
import { Phone, WhatsApp, Mail, Pin } from "@/components/Icons";
import p from "@/components/Pages.module.css";

export const metadata: Metadata = { title: "Contact", description: "Call, WhatsApp or email Kronic City, Kolhapur." };

export default function Page() {
  const rows = [
    { icon: <Phone />, label: "Call the concierge", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { icon: <WhatsApp />, label: "WhatsApp", value: site.whatsapp, href: `https://wa.me/${site.whatsapp.replace(/\D/g, "")}` },
    { icon: <Mail />, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: <Pin />, label: "Visit", value: `${site.address.street}, ${site.address.city} ${site.address.postcode}`, href: `https://www.google.com/maps/search/?api=1&query=${site.geo.lat},${site.geo.lng}` },
  ];
  return (
    <>
      <PageHero title="Contact us" lede="The concierge desk is open whenever the mall is, and answers WhatsApp until midnight." />
      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="wrap">
          <ul className={p.rows}>
            {rows.map((r) => (
              <li key={r.label}>
                <a href={r.href} className={p.rowLink} target={r.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                  <span className={p.rowTitle}>{r.label}</span>
                  <span className={p.rowText}>{r.value}</span>
                  <span className={p.rowMeta} style={{ width: 22, color: "var(--bronze)" }}>{r.icon}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
