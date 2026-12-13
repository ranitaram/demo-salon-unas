import { site } from "@/config/site";
import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import FeatureStrip from "@/components/sections/FeatureStrip";
import Services from "@/components/sections/Services";
import Gallery from "@/components/sections/Gallery";
import Reviews from "@/components/sections/Reviews";
import Pricing from "@/components/sections/Pricing";
import HoursLocation from "@/components/sections/HoursLocation";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import { FloatingThemeToggle } from "@/components/ThemeToggle";
import StructuredData from "@/components/StructuredData";

export default function Home() {
  return (
    <div id="top" className="flex min-h-full flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <FeatureStrip />
        <Services />
        <Gallery />
        <Reviews />
        <Pricing />
        <HoursLocation />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFab />
      <FloatingThemeToggle />
      <StructuredData />
      <span className="sr-only">{site.description}</span>
    </div>
  );
}
