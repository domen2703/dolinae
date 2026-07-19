import { FilmProvider } from "@/components/FilmProvider";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Preloader from "@/components/Preloader";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import Ingredients from "@/components/Ingredients";
import Flavours from "@/components/Flavours";
import Benefits from "@/components/Benefits";
import Craft from "@/components/Craft";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <FilmProvider>
      <SmoothScroll />
      <Cursor />
      <Preloader />
      <Navigation />
      <main id="top">
        <Hero />
        <Philosophy />
        <Ingredients />
        <Flavours />
        <Benefits />
        <Craft />
      </main>
      <Footer />
    </FilmProvider>
  );
}
