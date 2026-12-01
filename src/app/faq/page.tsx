import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { Chevron } from "@/components/Icons";
import p from "@/components/Pages.module.css";

export const metadata: Metadata = { title: "FAQs", description: "Opening hours, parking, accessibility and more at Kronic City, Kolhapur." };

const QA = [
  ["What are the opening hours?", "10:30 am to 10 pm Monday to Thursday, and until 11 pm Friday to Sunday. Restaurants on Level 3 and the Sky Terrace stay open until midnight, and PVR INOX until the last show."],
  ["How much is parking?", "The first hour is free. After that it's ₹40 an hour for cars and ₹20 for two-wheelers, capped at ₹200 a day. Kronic Club members park free on weekdays."],
  ["Is the mall accessible?", "Yes. Every entrance is step-free, all floors are served by lifts, and wheelchairs and strollers are free to borrow at the concierge desk."],
  ["Can I bring my pet?", "Small pets in carriers are welcome in the common areas; individual stores and restaurants set their own rules."],
  ["Where can I leave my shopping?", "Use Shop & Drop at the concierge: we'll hold your bags or send them to your car."],
  ["Do you have EV charging?", "Forty fast chargers on parking level P1, payable by app."],
];

export default function Page() {
  return (
    <>
      <PageHero title="FAQs" lede="Can't find your answer? Message the concierge on WhatsApp." />
      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="wrap">
          <div className={p.faq}>
            {QA.map(([q, a]) => (
              <details key={q}>
                <summary>{q}<Chevron /></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
