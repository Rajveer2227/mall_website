import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import p from "@/components/Pages.module.css";

export const metadata: Metadata = { title: "About", description: "The story of Kronic City, Kolhapur's landmark mall on the edge of Rankala Lake." };

export default function Page() {
  return (
    <>
      <PageHero title="About Kronic City" lede="A lantern on the lake, designed around one idea: that Kolhapur's evenings by the lake deserved a place to gather." image="manifesto_wide" imageAlt="The atrium of Kronic City under its glass dome" />
      <section className="section">
        <div className={`wrap ${p.split}`}>
          <h2 className={p.h2}>Built for the city, at the city&apos;s favourite view.</h2>
          <div className={p.prose}>
            <p>Rankala Lake has been where Kolhapur goes at sunset for generations. Kronic City sits on its western edge, with a glass dome that glows like a lantern after dark and a rooftop terrace that looks straight across the water to the Sahyadri hills.</p>
            <p>Inside, six floors wrap around a single oval atrium and a fountain at its heart. Fashion fills the first floor, food the third, cinema and play the fourth, and the luxury wing circles the fountain at ground level.</p>
            <p>The dome is made of 2,400 glass panes in a diamond diagrid, so daylight reaches every floor and the atrium changes colour with the sky.</p>
            <h2>What we care about</h2>
            <p>A building that is easy to visit: step-free from every entrance, wheelchairs and strollers free to borrow, baby care on every floor, and a concierge who will help with anything.</p>
            <p>Local craft alongside global brands, from Kolhapuri chappal makers in our festive markets to artists who light the atrium.</p>
            <p><Link href="/leasing">Lease a space</Link>, <Link href="/careers">work with us</Link> or <Link href="/contact">get in touch</Link>.</p>
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className={`wrap ${p.duo}`}>
          <div data-clip><Photo name="stills/dome" alt="The glass dome from above" ratio="16 / 10" sizes="(max-width: 900px) 100vw, 50vw" /></div>
          <div data-clip><Photo name="stills/fountain" alt="The fountain at the heart of the atrium" ratio="16 / 10" sizes="(max-width: 900px) 100vw, 50vw" /></div>
        </div>
      </section>
    </>
  );
}
