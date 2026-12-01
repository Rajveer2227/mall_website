import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Leasing", description: "Retail, dining and kiosk spaces at Kronic City, Kolhapur." };

export default function Page() {
  return (
    <InfoPage title="Leasing" lede="Retail, dining, kiosk and pop-up spaces in Kolhapur's busiest address.">
      <p>Kronic City welcomes national and international brands as well as Kolhapur&apos;s own names. Units range from 20 m² kiosks around the atrium to double-height flagships on the ground floor.</p>
      <h2>Spaces available</h2>
      <p>Ground floor luxury units facing the fountain; fashion units on Level 1; lifestyle and technology on Level 2; restaurant and food-hall kitchens on Level 3; entertainment boxes on Level 4; and rooftop venues on the Sky Terrace.</p>
      <h2>Talk to us</h2>
      <p>Write to <a href={`mailto:leasing@kroniccity.in`}>leasing@kroniccity.in</a> or call {site.phone} and ask for the leasing team.</p>
    </InfoPage>
  );
}
