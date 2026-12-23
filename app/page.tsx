import CTABand from "@/components/CTABand";
import FAQSection from "@/components/FAQSection";
import FeaturesSection from "@/components/FeaturesSection";
import HeroSection from "@/components/HeroSection";
import ProductTabsSection from "@/components/ProductTabsSection";
import SourcesMarquee from "@/components/SourcesMarquee";
import ToolSection from "@/components/ToolSection";
import TrustSection from "@/components/TrustSection";

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="flex flex-1 flex-col bg-background">
      <HeroSection />
      <ToolSection />
      <SourcesMarquee />
      <FeaturesSection />
      <ProductTabsSection />
      <TrustSection />
      <FAQSection />
      <CTABand />
    </main>
  );
}
