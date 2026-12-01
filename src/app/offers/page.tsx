import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { outlets, outletHref, type Outlet } from "@/content/outlets";
import p from "@/components/Pages.module.css";

export const metadata: Metadata = { title: "Offers", description: "This month's offers at Kronic City, Kolhapur: fashion, dining, beauty and entertainment." };

function Grid({ list }: { list: Outlet[] }) {
  return (
    <div className={p.offerGrid} data-rise>
      {list.map((o) => (
        <Link key={o.slug} href={outletHref(o)} className={p.offerCard}>
          <span className={p.offerBrand}>{o.name}</span>
          <span className={p.offerTitle}>{o.offer!.title}</span>
          <span className={p.offerText}>{o.offer!.detail}</span>
          <span className={p.offerWhere}>{o.floor === "G" ? "Ground" : o.floor} · {o.unit}</span>
        </Link>
      ))}
    </div>
  );
}

export default function Page() {
  const shop = outlets.filter((o) => o.offer && o.kind === "shop");
  const rest = outlets.filter((o) => o.offer && o.kind !== "shop");
  return (
    <>
      <PageHero title="Offers" lede="Every offer below is open to all visitors; Kronic Club members also park free on weekdays." />
      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="wrap" style={{ display: "grid", gap: "clamp(3.5rem, 7vw, 6rem)" }}>
          <div id="shop"><h2 className={p.h2} style={{ marginBottom: "2rem" }}>Store offers</h2><Grid list={shop} /></div>
          <div id="dine"><h2 className={p.h2} style={{ marginBottom: "2rem" }}>Dining &amp; fun offers</h2><Grid list={rest} /></div>
          <p className={p.lead}>
            Offers are set by each store and may change. Looking for a present instead?{" "}
            <Link href="/gift-card" className="link" style={{ color: "var(--ink)" }}>Give a Kronic City Gift Card</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
