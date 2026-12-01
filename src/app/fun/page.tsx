import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import Directory from "@/components/Directory";
import { ofKind } from "@/content/outlets";

export const metadata: Metadata = {
  title: "Fun",
  description: "Cinema, bowling, VR, the arcade and a play zone for little ones, all on Level 4.",
  alternates: { canonical: "/fun" },
};

export default function Page() {
  return (
    <>
      <PageHero title="Fun" lede="Cinema, bowling, VR, the arcade and a play zone for little ones, all on Level 4." image="floor_4_play" imageAlt="The entertainment level at Kronic City" />
      <section className="section" style={{ paddingTop: "clamp(2.5rem, 5vw, 4rem)" }}>
        <div className="wrap">
          <Suspense>
            <Directory kind="fun" items={ofKind("fun")} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
