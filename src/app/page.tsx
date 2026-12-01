import Preloader from "@/components/home/Preloader";
import Hero from "@/components/home/Hero";
import Floors from "@/components/home/Floors";
import Lookbook from "@/components/home/Lookbook";
import Welcome from "@/components/home/Welcome";
import { Luxury, Dine, Fun, Hospitality, WhatsOn, Offers, Services, Visit } from "@/components/home/Sections";

export default function Home() {
  return (
    <>
      <link rel="preload" as="image" href="/frames/d/001.webp?v=4" media="(min-aspect-ratio: 1/1)" />
      <link rel="preload" as="image" href="/frames/m/001.webp?v=4" media="(max-aspect-ratio: 1/1)" />
      <Preloader />
      <Hero />
      <Welcome />
      <Floors />
      <Lookbook />
      <Luxury />
      <Dine />
      <Fun />
      <Hospitality />
      <WhatsOn />
      <Offers />
      <Services />
      <Visit />
    </>
  );
}
