import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OutletPage from "@/components/outlet/OutletPage";
import { bySlug, ofKind } from "@/content/outlets";

export const dynamicParams = false;
export function generateStaticParams() {
  return ofKind("shop").map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const o = bySlug("shop", (await params).slug);
  if (!o) return {};
  return {
    title: `${o.name} · ${o.floor === "G" ? "Ground floor" : `Level ${o.floor.slice(1)}`}`,
    description: `${o.name} at Kronic City, Kolhapur. ${o.blurb}`,
    alternates: { canonical: `/shop/${o.slug}` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const o = bySlug("shop", (await params).slug);
  if (!o) notFound();
  return <OutletPage o={o} />;
}
