import Link from "next/link";
import { site, footerLinks } from "@/content/site";
import { to12 } from "@/lib/hours";
import Photo from "./Photo";
import Newsletter from "./Newsletter";
import { Mark, Phone, Mail, WhatsApp, Pin } from "./Icons";
import s from "./Footer.module.css";

const waHref = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`;
const mapsHref = `https://www.google.com/maps/search/?api=1&query=${site.geo.lat},${site.geo.lng}`;
const weekday = site.hours.find((h) => h.day === 1)!;
const weekend = site.hours.find((h) => h.day === 6)!;

export default function Footer() {
  return (
    <footer className={`dark ${s.footer}`}>
      <div className={`wrap ${s.top}`}>
        <div className={s.news}>
          <h2 className={s.newsTitle}>First to know about new openings, offers and nights at the Sky Terrace.</h2>
          <Newsletter />
        </div>

        <div className={s.cols}>
          {footerLinks.map((col) => (
            <div key={col.title}>
              <p className={s.colTitle}>{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}><Link href={l.href} className="link">{l.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className={s.colTitle}>Hours</p>
            <ul className={s.hours}>
              <li><span>Mon – Thu</span><span className="tnum">{to12(weekday.open)} – {to12(weekday.close)}</span></li>
              <li><span>Fri – Sun</span><span className="tnum">{to12(weekend.open)} – {to12(weekend.close)}</span></li>
              <li className={s.note}>{site.diningHoursNote}</li>
            </ul>
          </div>
        </div>
      </div>

      <div className={`wrap ${s.contact}`}>
        <a href={mapsHref} target="_blank" rel="noopener noreferrer" className={s.addr}>
          <Pin className={s.ic} />
          <span>{site.address.street}, {site.address.city}, {site.address.state} {site.address.postcode}</span>
        </a>
        <a href={`tel:${site.phone.replace(/\s/g, "")}`}><Phone className={s.ic} />{site.phone}</a>
        <a href={waHref} target="_blank" rel="noopener noreferrer"><WhatsApp className={s.ic} />WhatsApp concierge</a>
        <a href={`mailto:${site.email}`}><Mail className={s.ic} />{site.email}</a>
      </div>

      <div className={s.mark}>
        <div className={s.markImg} aria-hidden="true">
          <Photo name="footer_night" alt="" dark label="The mall at night across the reflecting pool" />
        </div>
        <p className={s.giant} aria-hidden="true">Kronic City</p>
      </div>

      <div className={`wrap ${s.base}`}>
        <span className={s.brand}><Mark className={s.baseMark} /> © {new Date().getFullYear()} Kronic City, Kolhapur</span>
        <ul className={s.social}>
          {site.socials.map((x) => (
            <li key={x.label}><a href={x.href} target="_blank" rel="noopener noreferrer" className="link">{x.label}</a></li>
          ))}
        </ul>
        <ul className={s.legal}>
          <li><Link href="/terms" className="link">Terms</Link></li>
          <li><Link href="/privacy" className="link">Privacy</Link></li>
          <li><Link href="/faq" className="link">FAQs</Link></li>
        </ul>
      </div>
    </footer>
  );
}
