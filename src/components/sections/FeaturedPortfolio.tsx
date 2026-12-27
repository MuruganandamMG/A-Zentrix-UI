"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useSiteShell } from "@/components/layout/SiteShell";
import { DynamicOrbitalHub3D } from "@/components/three/ClientScenes";
import {
  ContourPattern,
  GradientHighlight,
  MicroBadge,
  SplitPillButton,
} from "@/components/ui/Primitives";
import { FadeInUp } from "@/components/ui/RevealText";
import { TiltCard } from "@/components/ui/TiltCard";
import { ConsentGovernanceMockup } from "@/components/visuals/ProductMockups";
import { PORTFOLIO_PREVIEWS } from "@/data/homepage";

const FEATURED_TABS = [
  { id: "all", label: "All Concepts" },
  { id: "privacy-consent-concept", label: "Privacy & DPDP" },
  { id: "intelligence-analytics-concept", label: "AI & Analytics" },
  { id: "custom-platform-concept", label: "Software & Cloud" },
] as const;

type FeaturedTabId = (typeof FEATURED_TABS)[number]["id"];

export function FeaturedPortfolio() {
  const { openEnquiry } = useSiteShell();
  const [activeTab, setActiveTab] = useState<FeaturedTabId>("all");

  // Put the lead DPDP card first full-width so the remaining 2 cards sit balanced side-by-side
  const orderedPreviews = [
    PORTFOLIO_PREVIEWS[1],
    PORTFOLIO_PREVIEWS[0],
    PORTFOLIO_PREVIEWS[2],
  ];

  const visiblePreviews =
    activeTab === "all"
      ? orderedPreviews
      : orderedPreviews.filter((item) => item.id === activeTab);

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden rounded-[28px] border border-white/80 bg-[#F3F5F5] px-6 py-12 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-16 md:px-14"
    >
      <ContourPattern
        strokeColor="#FFFFFF"
        opacity={0.75}
        className="absolute -left-32 -top-24 h-[440px] w-[620px]"
      />

      <div className="relative z-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E4E4E4] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <MicroBadge className="bg-white/90">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                03 / Conceptual Portfolio
              </span>
            </MicroBadge>
            <h2 className="mt-4 text-[28px] font-normal leading-[1.15] tracking-[-0.028em] text-[#111111] sm:text-[36px]">
              Visual demonstrations &amp;{" "}
              <GradientHighlight variant="pill">system concepts.</GradientHighlight>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <p className="text-[12.5px] font-normal text-[#5E6266]">
              All items below are conceptual demonstrations — not completed
              client projects.
            </p>
            <SplitPillButton
              label="Explore Portfolio Showcase"
              href="/portfolio"
              variant="dark"
              size="sm"
            />
          </div>
        </div>

        {/* Interactive category filter bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Filter featured conceptual portfolio items"
            className="inline-flex flex-wrap gap-1 rounded-full border border-[#E4E4E4] bg-white/80 p-1 backdrop-blur-xs"
          >
            {FEATURED_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12px] transition-colors ${
                    active
                      ? "font-medium text-[#111111]"
                      : "text-[#5E6266] hover:text-[#111111]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="az-featured-portfolio-tab"
                      aria-hidden="true"
                      transition={{ type: "spring", stiffness: 440, damping: 34 }}
                      className="absolute inset-0 rounded-full vc-gradient shadow-[0_2px_10px_-2px_rgba(17,17,17,0.12)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] tabular-nums text-[#5E6266]">
            {visiblePreviews.length} of {orderedPreviews.length} concepts
          </span>
        </div>

        <motion.div layout className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {visiblePreviews.map((item, idx) => {
              const isLead = activeTab !== "all" || idx === 0;
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.26, ease: [0.23, 1, 0.32, 1] }}
                  className={isLead ? "lg:col-span-12" : "lg:col-span-6"}
                >
                  <FadeInUp delay={idx * 0.05} className="h-full">
                    <TiltCard
                      maxTilt={isLead ? 2.5 : 4}
                      glare
                      className="group h-full rounded-[26px]"
                    >
                      <article
                        className={`overflow-hidden rounded-[26px] border border-white/80 bg-white vc-shadow-soft ${
                          isLead
                            ? "grid grid-cols-1 items-center lg:grid-cols-12"
                            : "flex h-full flex-col"
                        }`}
                      >
                        <div
                          className={
                            isLead
                              ? "bg-[linear-gradient(125deg,rgba(198,252,157,0.2)_0%,rgba(197,239,189,0.22)_48%,rgba(195,219,236,0.24)_100%)] p-6 sm:p-8 lg:col-span-7"
                              : "p-4 pb-0"
                          }
                        >
                          {item.mockup === "consent" && (
                            <ConsentGovernanceMockup />
                          )}

                          {item.mockup === "ecosystem" && item.image && (
                            <div className="vc-shimmer relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-[#E4E4E4] bg-[#F3F5F5]">
                              <Image
                                src={item.image}
                                alt={item.imageAlt ?? item.title}
                                fill
                                sizes="(min-width: 1024px) 44vw, 100vw"
                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                              />
                              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.68)_0%,rgba(255,255,255,0.18)_55%,rgba(17,17,17,0.16)_100%)]" />
                              <DynamicOrbitalHub3D className="absolute inset-0 h-full w-full opacity-95" />
                            </div>
                          )}

                          {!item.mockup && item.image && (
                            <div className="vc-shimmer relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-[#E4E4E4] bg-[#F3F5F5]">
                              <Image
                                src={item.image}
                                alt={item.imageAlt ?? item.title}
                                fill
                                sizes="(min-width: 1024px) 44vw, 100vw"
                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                              />
                            </div>
                          )}
                        </div>

                        <div
                          className={
                            isLead
                              ? "flex h-full flex-col justify-between p-6 sm:p-8 lg:col-span-5"
                              : "flex flex-1 flex-col justify-between p-6"
                          }
                        >
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#5E6266]">
                                {item.category}
                              </span>
                              <MicroBadge variant={isLead ? "gradient" : "neutral"}>
                                {item.label}
                              </MicroBadge>
                            </div>
                            <h3 className="mt-3.5 text-[21px] font-normal leading-[1.24] tracking-[-0.02em] text-[#111111]">
                              {item.title}
                            </h3>
                            <p className="mt-2.5 text-[14px] font-light leading-[1.6] text-[#5E6266]">
                              {item.summary}
                            </p>
                          </div>

                          <div className="mt-5 space-y-4 border-t border-[#EFEFEF] pt-4">
                            <div className="flex flex-wrap gap-2">
                              {item.highlights.map((h) => (
                                <span
                                  key={h}
                                  className="rounded-full bg-[#F3F5F5] px-3 py-1 text-[11.5px] text-[#252525]"
                                >
                                  {h}
                                </span>
                              ))}
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-3">
                              <Link
                                href="/portfolio"
                                className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#111111] transition-colors hover:text-[#252525]"
                              >
                                <span>Inspect in Showcase</span>
                                <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.75]" />
                              </Link>
                              <button
                                type="button"
                                onClick={() => openEnquiry(item.title)}
                                className="cursor-pointer rounded-full border border-[#E4E4E4] bg-[#F8F9F9] px-3.5 py-1.5 text-[12px] font-medium text-[#111111] transition-colors hover:border-[#C5EFBD] hover:bg-white"
                              >
                                Discuss Concept
                              </button>
                            </div>
                          </div>
                        </div>
                      </article>
                    </TiltCard>
                  </FadeInUp>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
