import PageHero from "./PageHero";
import p from "./Pages.module.css";

/** Plain text pages (legal, leasing, careers): a hero and a readable column. */
export default function InfoPage({ title, lede, children }: { title: string; lede?: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero title={title} lede={lede} />
      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="wrap">
          <div className={p.prose}>{children}</div>
        </div>
      </section>
    </>
  );
}
