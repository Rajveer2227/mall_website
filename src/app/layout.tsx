import type { Metadata, Viewport } from "next";
import { Instrument_Serif } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { site } from "@/content/site";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import Reveals from "@/components/Reveals";
import BackToTop from "@/components/BackToTop";
import WhatsAppChat from "@/components/WhatsAppChat";
import RouteVeil from "@/components/RouteVeil";
import "./globals.css";

const display = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-instrument", display: "swap" });

const title = `${site.name}, Kolhapur · Fashion, dining & entertainment on Rankala Lake`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s · ${site.name}, Kolhapur` },
  description: site.description,
  applicationName: site.name,
  keywords: ["Kolhapur mall", "shopping mall Kolhapur", "Rankala", "PVR INOX Kolhapur", "restaurants Kolhapur", "luxury brands Kolhapur"],
  alternates: { canonical: "/" },
  icons: { icon: "/icon.svg" },
  openGraph: {
    type: "website", url: "/", siteName: site.name, title, description: site.description, locale: site.locale,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Kronic City glowing at dusk beside Rankala Lake" }],
  },
  twitter: { card: "summary_large_image", title, description: site.description, images: ["/og.jpg"] },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ShoppingCenter",
  name: site.name,
  description: site.description,
  url: site.url,
  image: `${site.url}/og.jpg`,
  telephone: site.phone,
  email: site.email,
  address: {
    "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: site.address.city,
    addressRegion: site.address.state, postalCode: site.address.postcode, addressCountry: site.address.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  openingHoursSpecification: site.hours.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: days[h.day], opens: h.open, closes: h.close })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${GeistSans.variable} ${GeistMono.variable}`} data-ready="false" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{history.scrollRestoration='manual'}catch(e){}if(location.pathname==='/'){document.documentElement.dataset.intro='true';if(location.hash){history.replaceState(null,'',location.pathname+location.search)}window.scrollTo(0,0)}",
          }}
        />
        <noscript>
          <style>{`[data-preloader]{display:none!important}html[data-ready="false"] body{overflow:auto!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </head>
      <body>
        <a href="#main" className="sr-only">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <BackToTop />
        <WhatsAppChat />
        <RouteVeil />
        <SmoothScroll />
        <Reveals />
        {/* these only work on Vercel; elsewhere (e.g. Hostinger) they 404 and log errors */}
        {process.env.VERCEL && <Analytics />}
        {process.env.VERCEL && <SpeedInsights />}
      </body>
    </html>
  );
}
