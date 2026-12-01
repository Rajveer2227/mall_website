import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";

export const metadata: Metadata = { title: "Careers", description: "Work at Kronic City, Kolhapur." };

export default function Page() {
  return (
    <InfoPage title="Careers" lede="Guest services, operations, marketing and events at Kolhapur's landmark mall.">
      <p>We look for people who love hosting: concierge and guest services, security and facilities, events and marketing, and the retail teams of our brands.</p>
      <h2>Open roles</h2>
      <p>Guest experience associate · Events coordinator · Facilities technician · Digital marketing executive.</p>
      <p>Send your CV to <a href="mailto:careers@kroniccity.in">careers@kroniccity.in</a> with the role in the subject line.</p>
    </InfoPage>
  );
}
