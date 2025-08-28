import HeroSection from "@/components/homepage/HeroSection";
import FeaturesSection from "@/components/homepage/FeaturesSection";
import ProcessSection from "@/components/homepage/ProcessSection";
import PricingSection from "@/components/homepage/PricingSection";

export const dynamic = "force-dynamic";

export default async function Index() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <FeaturesSection />
      <ProcessSection />
      <PricingSection />
    </div>
  );
}
