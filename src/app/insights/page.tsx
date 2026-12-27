import type { Metadata } from "next";
import { BookOpen, Cpu, ShieldCheck } from "lucide-react";
import { DarkElevation, HairlineSweep } from "@/app/_components/RouteMotion";
import { PageHero } from "@/components/layout/PageHero";
import { FeaturedInsights } from "@/components/sections/FeaturedInsights";
import { MicroBadge, SplitPillButton } from "@/components/ui/Primitives";
import { FadeInUp } from "@/components/ui/RevealText";
import { INSIGHT_TOPICS } from "@/data/homepage";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Executive briefings and engineering perspectives from the A Zentrix Engineering Team on Enterprise AI, Agentic AI, LLMs, RAG, automation, and DPDP privacy engineering.",
};

const BRIEFING_TOPICS = [
  {
    index: "01",
    topic: "Enterprise & Agentic AI",
    headline: "Unified AI architecture over fragmented point tools.",
    takeaway:
      "Designing clean API contracts, RAG grounding, and shared cloud foundations early prevents integration debt as automation grows.",
    href: "/services",
    cta: "View Software & Cloud",
    Icon: BookOpen,
  },
  {
    index: "02",
    topic: "AI Product Engineering",
    headline: "Calm operational views tied to real decisions.",
    takeaway:
      "AI-powered analytics works best when interfaces surface high-signal metrics without overwhelming operators.",
    href: "/portfolio",
    cta: "Explore Blueprints",
    Icon: Cpu,
  },
  {
    index: "03",
    topic: "Privacy & AI Security",
    headline: "Plain-language consent & preference engineering.",
    takeaway:
      "DPDP-aligned interface patterns support user transparency and auditability alongside formal legal counsel.",
    href: "/contact",
    cta: "Discuss DPDP Support",
    Icon: ShieldCheck,
  },
] as const;

export default function InsightsPage() {
  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
      <PageHero
        eyebrow="Insights & Briefings"
        title="Executive briefings on AI, software, and privacy."
        highlightWord="briefings"
        description="Concise technical notes authored by the A Zentrix Engineering Team. Expand any card below to read key takeaways."
      />

      {/* Core Coverage Topics */}
      <section className="rounded-[28px] border border-white/80 bg-[#F3F5F5] px-6 py-7 vc-shadow-soft sm:rounded-[32px] sm:px-10 md:px-14">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#5E6266]">
          Topics We Cover
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {INSIGHT_TOPICS.map((topic) => (
            <span
              key={topic}
              className="rounded-full border border-white/90 bg-white px-3.5 py-1.5 text-[12.5px] text-[#111111] shadow-[0_2px_8px_-4px_rgba(17,17,17,0.08)]"
            >
              {topic}
            </span>
          ))}
        </div>
      </section>

      <FeaturedInsights showCta={false} />

      {/* Dark Contrast Architectural Briefings */}
      <section className="relative overflow-hidden rounded-[28px] border border-white/12 bg-[#0C0D0E] px-6 py-12 text-white shadow-[0_28px_72px_-24px_rgba(17,17,17,0.42)] sm:rounded-[32px] sm:px-10 sm:py-14 md:px-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -bottom-24 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(195,219,236,0.18)_0%,rgba(198,252,157,0.08)_50%,transparent_72%)] blur-2xl"
        />
        <div className="relative z-10">
          <div className="flex flex-col justify-between gap-4 border-b border-white/12 pb-7 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center rounded-full border border-white/16 bg-white/8 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C6FC9D]">
                Core Themes
              </span>
              <h2 className="mt-4 text-[26px] font-normal leading-[1.16] tracking-[-0.025em] text-white sm:text-[32px]">
                Where our engineering notes connect to practice.
              </h2>
            </div>
            <p className="max-w-sm text-[13.5px] font-light text-white/70">
              Each perspective maps directly to the systems and Solution
              Blueprints engineered at A Zentrix.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
            {BRIEFING_TOPICS.map(
              ({ index, topic, headline, takeaway, href, cta, Icon }, idx) => (
                <DarkElevation key={index} delay={idx * 0.06}>
                  <div className="vc-glass-dark flex h-full flex-col justify-between rounded-[22px] p-6">
                    <div>
                      <HairlineSweep
                        delay={idx * 0.08}
                        className="mb-5 bg-white/15"
                      />
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-[#C6FC9D]">
                          <Icon className="h-4.5 w-4.5 stroke-[1.75]" />
                        </span>
                        <span className="font-mono text-[10.5px] text-white/60">
                          {index} / {topic}
                        </span>
                      </div>
                      <h3 className="mt-5 text-[18px] font-normal leading-snug tracking-[-0.015em] text-white">
                        {headline}
                      </h3>
                      <p className="mt-2.5 text-[13.5px] font-light leading-relaxed text-white/72">
                        {takeaway}
                      </p>
                    </div>
                    <div className="mt-6 border-t border-white/10 pt-4">
                      <SplitPillButton
                        label={cta}
                        href={href}
                        variant="light"
                        accentArrow
                        size="sm"
                      />
                    </div>
                  </div>
                </DarkElevation>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <FadeInUp>
        <section className="flex flex-col items-start justify-between gap-6 rounded-[28px] border border-white/80 bg-[#F3F5F5] px-6 py-10 vc-shadow-soft sm:flex-row sm:items-center sm:rounded-[32px] sm:px-10 md:px-14">
          <div className="max-w-xl">
            <MicroBadge variant="gradient">Start a Discussion</MicroBadge>
            <h2 className="mt-3 text-[21px] font-normal tracking-[-0.02em] text-[#111111]">
              Want to explore any of these topics for your team?
            </h2>
            <p className="mt-1.5 text-[14px] font-light text-[#5E6266]">
              Reach out with your technical questions across AI, software
              architecture, automation, or DPDP readiness.
            </p>
          </div>
          <SplitPillButton
            label="Start a Project"
            href="/contact"
            variant="dark"
          />
        </section>
      </FadeInUp>
    </div>
  );
}
