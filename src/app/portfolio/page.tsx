import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PortfolioShowcase } from "@/components/sections/PortfolioShowcase";

export const metadata: Metadata = {
  title: "Portfolio | A-Zentrix",
  description:
    "Conceptual visual demonstrations across analytics, DPDP consent interfaces, AI pipelines, cybersecurity posture views, and digital ecosystem architectures.",
};

export default function PortfolioPage() {
  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
      <PageHero
        eyebrow="Portfolio"
        title="Conceptual visual demonstrations."
        highlightWord="Conceptual"
        description="Every interface, interactive mockup, and architectural preview on this page is a conceptual demonstration — no fictional clients or unverified completed projects."
      />
      <PortfolioShowcase />
    </div>
  );
}
