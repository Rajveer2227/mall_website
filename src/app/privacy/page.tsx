import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";

export const metadata: Metadata = { title: "Privacy" };

export default function Page() {
  return (
    <InfoPage title="Privacy" lede="What we collect, and why.">
      <p>This website uses privacy-friendly, cookie-free analytics to count visits and measure page speed. We do not sell personal data.</p>
      <h2>Contacting stores</h2>
      <p>Call, WhatsApp and email links open your own apps and go directly to the store or concierge; this website does not store those messages.</p>
      <h2>Newsletter</h2>
      <p>If you sign up for updates, we use your email only to send news about Kronic City, and you can unsubscribe at any time.</p>
    </InfoPage>
  );
}
