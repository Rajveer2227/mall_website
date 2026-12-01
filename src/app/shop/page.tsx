import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import Directory from "@/components/Directory";
import { ofKind } from "@/content/outlets";

export const metadata: Metadata = {
  title: "Shop",
  description: "Two hundred brands across four floors, from Zara and Uniqlo on Level 1 to Louis Vuitton by the fountain.",
  alternates: { canonical: "/shop" },
};

export default function Page() {
  return (
    <>
      <PageHero title="Shop" lede="Two hundred brands across four floors, from Zara and Uniqlo on Level 1 to Louis Vuitton by the fountain." image="floor_1_fashion" imageAlt="The fashion floor of Kronic City" />
      <section className="section" style={{ paddingTop: "clamp(2.5rem, 5vw, 4rem)" }}>
        <div className="wrap">
          <Suspense>
            <Directory kind="shop" items={ofKind("shop")} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
