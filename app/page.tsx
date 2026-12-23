import FAQSection from "@/components/FAQSection";
import FeaturesSection from "@/components/FeaturesSection";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import SolutionSection from "@/components/SolutionSection";
import ToolSection from "@/components/ToolSection";
import TrustSection from "@/components/TrustSection";

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="flex flex-1 flex-col bg-background">
      <HeroSection />
      <ToolSection />
      <ProblemSection />
      <SolutionSection />
      <TrustSection />
      <FeaturesSection />
      <FAQSection />
    </main>
  );
}
