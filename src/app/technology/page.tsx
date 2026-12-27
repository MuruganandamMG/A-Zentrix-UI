import type { Metadata } from "next";
import { HairlineSweep } from "@/app/_components/RouteMotion";
import { PageHero } from "@/components/layout/PageHero";
import { MarqueeBand } from "@/components/sections/MarqueeBand";
import { TechnologyExpertise } from "@/components/sections/TechnologyExpertise";
import { MicroBadge, SplitPillButton } from "@/components/ui/Primitives";
import { FadeInUp } from "@/components/ui/RevealText";
import { EcosystemOrbitalShowcase } from "@/components/visuals/EcosystemOrbitalShowcase";

export const metadata: Metadata = {
  title: "Technology & Expertise",
  description:
    "Structured capability domains spanning AI, automation, analytics, custom software, cloud infrastructure, cybersecurity, and privacy direction.",
};

const ARCHITECTURE_MATRIX = [
  {
    index: "01",
    layer: "Intelligence & Orchestration",
    principle:
      "Constrain model outputs behind typed schemas, retrieval grounding, and explicit human-review checkpoints.",
    boundary: "Deterministic validation before downstream state changes",
  },
  {
    index: "02",
    layer: "Application & API Contracts",
    principle:
      "Separate frontend presentation from service logic using versioned REST boundaries and predictable error envelopes.",
    boundary: "Independent deployment across web and backend services",
  },
  {
    index: "03",
    layer: "Data & Persistence",
    principle:
      "Model relational schemas for auditability first, keeping operational metrics and raw event logs cleanly partitioned.",
    boundary: "Traceable lineage from raw ingestion to analytics views",
  },
  {
    index: "04",
    layer: "Infrastructure & Privacy",
    principle:
      "Standardize containerized runtime environments with least-privilege access, TLS termination, and transparent data-handling controls.",
    boundary: "Reproducible deployments & DPDP-aligned technical readiness",
  },
] as const;

export default function TechnologyPage() {
  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
      <PageHero
        eyebrow="Technology & Expertise"
        title="Production stack & capability domains."
        highlightWord="domains."
        description="Interactive stack specification and engineering principles powering A Zentrix systems across AI, web platforms, cloud infrastructure, and privacy engineering."
      />

      <MarqueeBand />

      {/* Centerpiece Interactive Architecture Reel */}
      <div className="py-1 sm:py-2">
        <EcosystemOrbitalShowcase />
      </div>

      {/* Non-redundant Architecture Principles & Delivery Matrix */}
      <section
        aria-label="Architecture principles and delivery matrix"
        className="rounded-[28px] border border-white/80 bg-white px-6 py-12 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-14 md:px-14"
      >
        <div className="flex flex-col justify-between gap-4 border-b border-[#EFEFEF] pb-7 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <MicroBadge>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                Engineering Standards
              </span>
            </MicroBadge>
            <h2 className="mt-4 text-[26px] font-normal leading-[1.16] tracking-[-0.025em] text-[#111111] sm:text-[32px]">
              Architecture principles &amp; delivery matrix.
            </h2>
          </div>
          <p className="max-w-md text-[13.5px] font-light leading-relaxed text-[#5E6266]">
            How we connect intelligence, application boundaries, persistence,
            and infrastructure into maintainable systems.
          </p>
        </div>

        <div>
          {ARCHITECTURE_MATRIX.map((row, idx) => (
            <div key={row.index}>
              {idx > 0 && <HairlineSweep delay={idx * 0.06} />}
              <FadeInUp delay={idx * 0.04}>
                <div className="grid grid-cols-1 gap-4 py-6 lg:grid-cols-12 lg:items-baseline lg:gap-8">
                  <div className="flex items-baseline gap-3 lg:col-span-4">
                    <span className="font-mono text-[11px] font-medium text-[#7A7E82] vc-tabular">
                      {row.index}
                    </span>
                    <h3 className="text-[17px] font-medium tracking-[-0.015em] text-[#111111]">
                      {row.layer}
                    </h3>
                  </div>
                  <p className="text-[14px] font-light leading-relaxed text-[#5E6266] lg:col-span-5">
                    {row.principle}
                  </p>
                  <div className="lg:col-span-3 lg:text-right">
                    <span className="inline-block font-mono text-[11px] text-[#252525]">
                      {row.boundary}
                    </span>
                  </div>
                </div>
              </FadeInUp>
            </div>
          ))}
        </div>
      </section>

      <TechnologyExpertise showCta={false} />

      {/* Bottom CTA */}
      <FadeInUp>
        <section className="flex flex-col items-start justify-between gap-6 rounded-[28px] border border-white/80 bg-[#F3F5F5] px-6 py-10 vc-shadow-soft sm:flex-row sm:items-center sm:rounded-[32px] sm:px-10 md:px-14">
          <div className="max-w-xl">
            <MicroBadge variant="gradient">Architecture Enquiry</MicroBadge>
            <h2 className="mt-3 text-[21px] font-normal tracking-[-0.02em] text-[#111111]">
              Planning an AI, software, or cloud initiative?
            </h2>
            <p className="mt-1.5 text-[14px] font-light text-[#5E6266]">
              Explore how these domains align with our services or start a
              technical conversation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <SplitPillButton
              label="Explore Services"
              href="/services"
              variant="light"
              accentArrow
            />
            <SplitPillButton
              label="Contact Us"
              href="/contact"
              variant="dark"
            />
          </div>
        </section>
      </FadeInUp>
    </div>
  );
}
