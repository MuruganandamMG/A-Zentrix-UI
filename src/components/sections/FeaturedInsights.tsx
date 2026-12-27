"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { MicroBadge, SplitPillButton } from "@/components/ui/Primitives";
import { FadeInUp } from "@/components/ui/RevealText";
import { TiltCard } from "@/components/ui/TiltCard";
import { INSIGHTS } from "@/data/homepage";

const INSIGHT_CATEGORIES = [
  "All",
  ...Array.from(new Set(INSIGHTS.map((item) => item.category))),
] as const;

export function FeaturedInsights({ showCta = true }: { showCta?: boolean }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const visibleInsights =
    selectedCategory === "All"
      ? INSIGHTS
      : INSIGHTS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="insights"
      className="rounded-[28px] border border-white/80 bg-white px-6 py-12 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-16 md:px-14"
    >
      <div className="flex flex-col justify-between gap-6 border-b border-[#EFEFEF] pb-8 lg:flex-row lg:items-end">
        <div className="max-w-xl">
          <MicroBadge>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
              06 / Insights
            </span>
          </MicroBadge>
          <h2 className="mt-4 text-[28px] font-normal leading-[1.15] tracking-[-0.028em] text-[#111111] sm:text-[36px]">
            Perspectives on architecture, data, and privacy.
          </h2>
        </div>

        {showCta && (
          <SplitPillButton
            label="View All Insights"
            href="/insights"
            variant="light"
            accentArrow
            size="sm"
          />
        )}
      </div>

      {/* Category filter pills */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Filter insight perspectives by topic"
          className="inline-flex flex-wrap gap-1 rounded-full border border-[#E4E4E4] bg-[#F3F5F5] p-1"
        >
          {INSIGHT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`relative cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12px] transition-colors ${
                  active
                    ? "font-medium text-[#111111]"
                    : "text-[#5E6266] hover:text-[#111111]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="az-insights-filter"
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 440, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-white shadow-[0_2px_10px_-2px_rgba(17,17,17,0.12)]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] tabular-nums text-[#5E6266]">
          {visibleInsights.length} of {INSIGHTS.length} briefs
        </span>
      </div>

      <motion.div
        layout
        className={`mt-6 grid grid-cols-1 gap-6 ${
          visibleInsights.length === 1
            ? "md:grid-cols-1 lg:max-w-2xl"
            : visibleInsights.length === 2
              ? "md:grid-cols-2"
              : "md:grid-cols-3"
        }`}
      >
        <AnimatePresence mode="popLayout">
          {visibleInsights.map((item, idx) => {
            const isExpanded = expandedId === item.id;
            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                className="h-full"
              >
                <FadeInUp delay={idx * 0.05} className="h-full">
                  <TiltCard
                    maxTilt={4}
                    glare
                    className="group h-full rounded-[24px]"
                  >
                    <article className="flex h-full flex-col overflow-hidden rounded-[24px] border border-[#E8EBEB] bg-[#FAFAFA] transition-colors duration-300 hover:border-[#C5EFBD] hover:bg-white">
                      <div className="vc-shimmer relative aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-[#EFEFEF] bg-[#F3F5F5]">
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          sizes="(min-width: 768px) 32vw, 100vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <MicroBadge>{item.category}</MicroBadge>
                            <span className="font-mono text-[10px] text-[#7A7E82]">
                              {item.date} · {item.readTime}
                            </span>
                          </div>
                          <h3 className="mt-3.5 text-[18px] font-medium leading-[1.3] tracking-[-0.015em] text-[#111111]">
                            {item.title}
                          </h3>
                          <p className="mt-2.5 text-[13.5px] font-light leading-relaxed text-[#5E6266]">
                            {item.summary}
                          </p>
                          <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#7A7E82]">
                            {item.author}
                          </p>

                          <AnimatePresence initial={false}>
                            {isExpanded && (
                              <motion.ul
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{
                                  duration: 0.26,
                                  ease: [0.23, 1, 0.32, 1],
                                }}
                                className="mt-4 space-y-2 overflow-hidden border-t border-[#EFEFEF] pt-4"
                              >
                                {item.keyPoints.map((pt) => (
                                  <li
                                    key={pt}
                                    className="flex items-start gap-2 text-[12.5px] font-light leading-relaxed text-[#252525]"
                                  >
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111111]" />
                                    <span>{pt}</span>
                                  </li>
                                ))}
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </div>

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#EFEFEF] pt-4">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedId((curr) =>
                                curr === item.id ? null : item.id,
                              )
                            }
                            aria-expanded={isExpanded}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E4E4E4] bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#111111] transition-colors hover:border-[#C5EFBD]"
                          >
                            <span>
                              {isExpanded
                                ? "Hide takeaways"
                                : "Read key takeaways"}
                            </span>
                            <ChevronDown
                              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          {showCta && (
                            <Link
                              href="/insights"
                              className="inline-flex items-center gap-1 text-[12px] font-medium text-[#5E6266] transition-colors hover:text-[#111111]"
                            >
                              <span>Insights</span>
                              <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.75]" />
                            </Link>
                          )}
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
    </section>
  );
}
