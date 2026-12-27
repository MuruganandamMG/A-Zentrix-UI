import type { Metadata } from "next";
import { ApertureReveal, SplitEdge } from "@/app/_components/RouteMotion";
import { PageHero } from "@/components/layout/PageHero";
import { PortfolioShowcase } from "@/components/sections/PortfolioShowcase";
import { MicroBadge, SplitPillButton } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Portfolio & Solution Blueprints",
  description:
    "Solution Blueprints and internal R&D prototypes across analytics, DPDP consent interfaces, AI pipelines, cybersecurity posture views, and cloud architectures.",
};

export default function PortfolioPage() {
  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
      <PageHero
        eyebrow="Portfolio"
        title="Solution blueprints & internal R&D."
        highlightWord="blueprints"
        description="Reference architectures and working prototypes engineered by A Zentrix across AI systems, DPDP privacy interfaces, cloud infrastructure, and security controls."
      />

      <ApertureReveal>
        <PortfolioShowcase />
      </ApertureReveal>

      <SplitEdge direction="left">
        <section className="flex flex-col items-start justify-between gap-6 rounded-[28px] border border-white/80 bg-[#F3F5F5] px-6 py-10 vc-shadow-soft sm:flex-row sm:items-center sm:rounded-[32px] sm:px-10 md:px-14">
          <div className="max-w-xl">
            <MicroBadge className="bg-white">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                Continue Exploring
              </span>
            </MicroBadge>
            <h2 className="mt-3 text-[21px] font-normal tracking-[-0.02em] text-[#111111]">
              Explore the capabilities and production stack behind these builds.
            </h2>
            <p className="mt-1.5 text-[14px] font-light text-[#5E6266]">
              Review our core service areas or inspect our full technology
              specification.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <SplitPillButton
              label="Services Overview"
              href="/services"
              variant="light"
              accentArrow
            />
            <SplitPillButton
              label="Technology Map"
              href="/technology"
              variant="dark"
            />
          </div>
        </section>
      </SplitEdge>
    </div>
  );
}
