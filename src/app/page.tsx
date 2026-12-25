import { BusinessEnquiryCta } from "@/components/sections/BusinessEnquiryCta";
import { CompanyIntroduction } from "@/components/sections/CompanyIntroduction";
import { FeaturedInsights } from "@/components/sections/FeaturedInsights";
import { FeaturedPortfolio } from "@/components/sections/FeaturedPortfolio";
import { HeroSection } from "@/components/sections/HeroSection";
import { MarqueeBand } from "@/components/sections/MarqueeBand";
import { ServicesCapabilities } from "@/components/sections/ServicesCapabilities";
import { TechnologyExpertise } from "@/components/sections/TechnologyExpertise";
import { WhyAzentrix } from "@/components/sections/WhyAzentrix";

export default function HomePage() {
  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
      <HeroSection />
      <CompanyIntroduction />
      <ServicesCapabilities />
      <MarqueeBand />
      <FeaturedPortfolio />
      <TechnologyExpertise />
      <WhyAzentrix />
      <FeaturedInsights />
      <BusinessEnquiryCta />
    </div>
  );
}
