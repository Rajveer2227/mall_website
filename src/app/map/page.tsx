import type { Metadata } from "next";
import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import MallMap from "@/components/MallMap";

export const metadata: Metadata = { title: "Mall map", description: "Find any store, restaurant or venue at Kronic City, floor by floor." };

export default function Page() {
  return (
    <>
      <PageHero title="Mall map" lede="Six floors around one fountain. Choose a level, then hover a name to find its unit." />
      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="wrap">
          <Suspense>
            <MallMap />
          </Suspense>
        </div>
      </section>
    </>
  );
}
