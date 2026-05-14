import { FeaturedProducts } from "@/components/FeaturedProducts";
import { HeroSection } from "@/components/HeroSection";
import { HowWeDoItSection } from "@/components/HowWeDoItSection";
import { NewsSection } from "@/components/NewsSection";
import { OurSolutionSection } from "@/components/OurSolutionSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StatsBar } from "@/components/StatsBar";

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0052cc] focus:shadow-lg"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <FeaturedProducts />
        <OurSolutionSection />
        <HowWeDoItSection />
        <StatsBar />
        <NewsSection />
      </main>
      <SiteFooter />
    </>
  );
}
