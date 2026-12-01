import Link from "next/link";
import PageHero from "@/components/PageHero";

export default function NotFound() {
  return (
    <PageHero title="This door leads nowhere" lede="The page you're looking for has moved or never existed. The fountain is still where you left it.">
      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "0.5rem", paddingBottom: "4rem" }}>
        <Link href="/" className="btn btn-solid">Back to the atrium</Link>
        <Link href="/shop" className="btn btn-line">Find a store</Link>
      </div>
    </PageHero>
  );
}
