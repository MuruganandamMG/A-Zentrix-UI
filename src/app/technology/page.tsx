import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { TechnologyExpertise } from "@/components/sections/TechnologyExpertise";
import { EcosystemOrbitalShowcase } from "@/components/visuals/EcosystemOrbitalShowcase";

export const metadata: Metadata = {
  title: "Technology & Expertise | A-Zentrix",
  description:
    "Structured capability domains spanning AI, automation, analytics, custom software, cloud infrastructure, cybersecurity, and privacy direction.",
};

export default function TechnologyPage() {
  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
      <PageHero
        eyebrow="Technology & Expertise"
        title="Structured capability domains."
        highlightWord="domains."
        description="Interactive ecosystem overview spanning A-Zentrix's services — kept concise and honest until specific stack certifications are confirmed."
      />
      <EcosystemOrbitalShowcase />
      <TechnologyExpertise showCta={false} />
    </div>
  );
}
