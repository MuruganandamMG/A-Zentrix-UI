import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { FeaturedInsights } from "@/components/sections/FeaturedInsights";

export const metadata: Metadata = {
  title: "Insights | A-Zentrix",
  description:
    "Technical briefings and engineering perspectives on DPDP readiness, applied AI workflows, and maintainable data architectures.",
};

export default function InsightsPage() {
  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
      <PageHero
        eyebrow="Insights & Briefings"
        title="Engineering perspectives on AI, data, software, and privacy."
        highlightWord="perspectives"
        description="Concise technical notes and architectural briefings from A-Zentrix."
      />
      <FeaturedInsights showCta={false} />
    </div>
  );
}
