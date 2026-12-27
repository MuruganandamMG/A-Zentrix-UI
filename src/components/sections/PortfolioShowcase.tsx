"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useSiteShell } from "@/components/layout/SiteShell";
import { ConceptualDashboard } from "@/components/sections/ConceptualDashboard";
import { DynamicAIGlassOrb3D } from "@/components/three/ClientScenes";
import {
  MicroBadge,
  SplitPillButton,
} from "@/components/ui/Primitives";
import { FadeInUp } from "@/components/ui/RevealText";
import { TiltCard } from "@/components/ui/TiltCard";
import { EcosystemOrbitalShowcase } from "@/components/visuals/EcosystemOrbitalShowcase";
import {
  AiModelWorkbenchMockup,
  ConsentGovernanceMockup,
  CybersecurityPostureMockup,
} from "@/components/visuals/ProductMockups";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_SHOWCASE_ITEMS,
  type PortfolioCategoryId,
} from "@/data/homepage";

export function PortfolioShowcase() {
  const { openEnquiry } = useSiteShell();
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategoryId>("all");
  const [activeAiStage, setActiveAiStage] = useState(0);
  const [orbPulse, setOrbPulse] = useState(0);

  const visibleItems =
    selectedCategory === "all"
      ? PORTFOLIO_SHOWCASE_ITEMS
      : PORTFOLIO_SHOWCASE_ITEMS.filter(
          (item) => item.categoryId === selectedCategory,
        );

  const handleAiStage = (idx: number) => {
    setActiveAiStage(idx);
    setOrbPulse((n) => n + 1);
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Interactive category filter bar */}
      <section className="rounded-[28px] border border-white/80 bg-white px-6 py-8 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-10 md:px-14">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#5E6266]">
                Interactive Showcase Filter
              </p>
              <span className="rounded-full border border-[#E4E4E4] bg-[#F3F5F5] px-2.5 py-0.5 font-mono text-[10px] tabular-nums text-[#111111]">
                {visibleItems.length} / {PORTFOLIO_SHOWCASE_ITEMS.length}
              </span>
            </div>
            <p className="mt-1.5 text-[14px] font-light text-[#5E6266]">
              Explore reference Solution Blueprints and internal R&amp;D
              prototypes built by A Zentrix.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter conceptual portfolio items"
            className="inline-flex shrink-0 flex-wrap gap-1 rounded-full border border-[#E4E4E4] bg-[#F3F5F5] p-1 lg:flex-nowrap"
          >
            {PORTFOLIO_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12px] transition-colors ${
                    active
                      ? "font-medium text-[#111111]"
                      : "text-[#5E6266] hover:text-[#111111]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="az-portfolio-filter"
                      aria-hidden="true"
                      transition={{ type: "spring", stiffness: 440, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-white shadow-[0_2px_10px_-2px_rgba(17,17,17,0.12)]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filtered conceptual items */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item) => {
              const colClass = item.spanFull ? "lg:col-span-12" : "lg:col-span-6";

              if (item.kind === "ecosystem") {
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
                    className={colClass}
                  >
                    <div className="mb-3 flex flex-wrap items-end justify-between gap-3 px-1">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#5E6266]">
                            {item.category}
                          </span>
                          <MicroBadge variant="gradient">{item.label}</MicroBadge>
                        </div>
                        <h2 className="mt-1.5 text-[22px] font-normal tracking-[-0.02em] text-[#111111]">
                          {item.title}
                        </h2>
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <p className="max-w-md text-[13.5px] font-light text-[#5E6266]">
                          {item.summary}
                        </p>
                        <button
                          type="button"
                          onClick={() => openEnquiry(item.title)}
                          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#E4E4E4] bg-[#F8F9F9] px-3.5 py-1.5 text-[12px] font-medium text-[#111111] transition-colors hover:border-[#C5EFBD] hover:bg-white"
                        >
                          <span>Discuss Architecture</span>
                          <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.75]" />
                        </button>
                      </div>
                    </div>
                    <EcosystemOrbitalShowcase />
                  </motion.div>
                );
              }

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
                  className={colClass}
                >
                  <TiltCard
                    maxTilt={item.spanFull ? 2 : 4}
                    glare={item.kind === "image"}
                    className="group h-full rounded-[26px]"
                  >
                    <article
                      className={`overflow-hidden rounded-[26px] border border-[#E8EBEB] bg-white vc-shadow-soft ${
                        item.spanFull
                          ? "grid grid-cols-1 items-center lg:grid-cols-12"
                          : "flex h-full flex-col"
                      }`}
                    >
                      <div
                        className={
                          item.spanFull
                            ? "bg-[#F3F5F5] p-6 sm:p-8 lg:col-span-8"
                            : "p-4 pb-0"
                        }
                      >
                        {item.kind === "consent" && <ConsentGovernanceMockup />}
                        {item.kind === "security" && <CybersecurityPostureMockup />}
                        {item.kind === "ai-orb" && (
                          <div className="grid grid-cols-1 items-center gap-5 xl:grid-cols-12">
                            <div className="xl:col-span-7">
                              <AiModelWorkbenchMockup
                                compact
                                activeStage={activeAiStage}
                                onSelectStage={handleAiStage}
                              />
                            </div>
                            <div className="flex flex-col items-center justify-center xl:col-span-5">
                              <div className="relative aspect-square w-full max-w-[230px]">
                                <DynamicAIGlassOrb3D
                                  pulseTrigger={orbPulse}
                                  className="h-full w-full"
                                />
                              </div>
                              <span className="mt-2 whitespace-nowrap rounded-full border border-[#E4E4E4] bg-white/90 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] tabular-nums text-[#5E6266]">
                                Stage 0{activeAiStage + 1} · Click Stage
                              </span>
                            </div>
                          </div>
                        )}
                        {item.kind === "image" && item.image && (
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
                          item.spanFull
                            ? "flex h-full flex-col justify-between p-6 sm:p-8 lg:col-span-4"
                            : "flex flex-1 flex-col justify-between p-6"
                        }
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#5E6266]">
                              {item.category}
                            </span>
                            <MicroBadge
                              variant={item.spanFull ? "gradient" : "neutral"}
                            >
                              {item.label}
                            </MicroBadge>
                          </div>
                          <h2 className="mt-3.5 text-[21px] font-normal leading-[1.24] tracking-[-0.02em] text-[#111111]">
                            {item.title}
                          </h2>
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

                          <div>
                            <button
                              type="button"
                              onClick={() => openEnquiry(item.title)}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E4E4E4] bg-[#F8F9F9] px-3.5 py-1.5 text-[12px] font-medium text-[#111111] transition-colors hover:border-[#C5EFBD] hover:bg-white"
                            >
                              <span>Start a Project</span>
                              <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.75]" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Interactive Enterprise Workbench Panel */}
      <FadeInUp>
        <section className="rounded-[28px] border border-white/80 bg-[#F3F5F5] px-6 py-10 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-12 md:px-14">
          <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <MicroBadge className="bg-white/90">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                  Solution Blueprint
                </span>
              </MicroBadge>
              <h2 className="mt-3 text-[26px] font-normal tracking-[-0.025em] text-[#111111] sm:text-[32px]">
                Enterprise Platform Control Plane
              </h2>
            </div>
            <p className="max-w-md text-[13.5px] font-light text-[#5E6266]">
              Switch between topology, governance, and release gates to inspect
              how architectural boundaries are organized.
            </p>
          </div>
          <ConceptualDashboard />
        </section>
      </FadeInUp>

      {/* Custom Solution Callout */}
      <FadeInUp>
        <section className="flex flex-col items-start justify-between gap-6 rounded-[28px] border border-white/80 bg-white px-6 py-10 vc-shadow-soft sm:flex-row sm:items-center sm:rounded-[32px] sm:px-10 md:px-14">
          <div>
            <MicroBadge variant="gradient">Custom Engineering</MicroBadge>
            <h2 className="mt-3 text-[22px] font-normal tracking-[-0.02em] text-[#111111]">
              Need a blueprint tailored to your workflow?
            </h2>
            <p className="mt-1.5 max-w-xl text-[14px] font-light text-[#5E6266]">
              We scope every engagement as a Custom Quote—starting with a focused
              Discovery &amp; Architecture Sprint or end-to-end build.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <SplitPillButton
              label="Start a Project"
              variant="dark"
              onClick={() => openEnquiry("Start a Project")}
            />
            <SplitPillButton
              label="Contact Page"
              variant="light"
              href="/contact"
              accentArrow
            />
          </div>
        </section>
      </FadeInUp>
    </div>
  );
}
