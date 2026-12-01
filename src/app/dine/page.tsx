import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import Directory from "@/components/Directory";
import { ofKind } from "@/content/outlets";

export const metadata: Metadata = {
  title: "Dine",
  description: "Forty restaurants and cafés on Level 3 and the Sky Terrace, open until midnight.",
  alternates: { canonical: "/dine" },
};

export default function Page() {
  return (
    <>
      <PageHero title="Dine" lede="Forty restaurants and cafés on Level 3 and the Sky Terrace, open until midnight." image="floor_3_dine" imageAlt="The food floor at Kronic City" />
      <section className="section" style={{ paddingTop: "clamp(2.5rem, 5vw, 4rem)" }}>
        <div className="wrap">
          <Suspense>
            <Directory kind="dine" items={ofKind("dine")} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
