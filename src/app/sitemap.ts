import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { outlets, outletHref } from "@/content/outlets";

const PAGES = ["", "/shop", "/dine", "/fun", "/luxury", "/hospitality", "/whats-new", "/offers", "/gift-card", "/visit", "/map", "/about", "/leasing", "/careers", "/contact", "/faq", "/terms", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...PAGES.map((p) => ({ url: `${site.url}${p}`, lastModified: now, priority: p === "" ? 1 : 0.7 })),
    ...outlets.map((o) => ({ url: `${site.url}${outletHref(o)}`, lastModified: now, priority: 0.6 })),
  ];
}
