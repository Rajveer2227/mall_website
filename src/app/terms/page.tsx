import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";

export const metadata: Metadata = { title: "Terms of use" };

export default function Page() {
  return (
    <InfoPage title="Terms of use" lede="The rules for using this website.">
      <p>This website is provided by Kronic City for information about the mall, its stores, restaurants, events and services. Store details, offers, prices and hours are provided by each outlet and may change without notice.</p>
      <h2>Brands and trademarks</h2>
      <p>Brand names shown belong to their respective owners and are used to identify outlets at Kronic City.</p>
      <h2>Offers</h2>
      <p>Offers are run by individual stores under their own terms. Please confirm details in store before purchase.</p>
    </InfoPage>
  );
}
