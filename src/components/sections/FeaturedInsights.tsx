"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { MicroBadge, SplitPillButton } from "@/components/ui/Primitives";
import { FadeInUp } from "@/components/ui/RevealText";
import { TiltCard } from "@/components/ui/TiltCard";
import { INSIGHTS } from "@/data/homepage";

export function FeaturedInsights({ showCta = true }: { showCta?: boolean }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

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

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3 md:items-start">
        {INSIGHTS.map((item, idx) => {
          const isExpanded = expandedId === item.id;
          return (
            <FadeInUp key={item.id} delay={idx * 0.06}>
              <TiltCard maxTilt={4} glare className="group h-full rounded-[24px]">
                <article className="flex h-full flex-col overflow-hidden rounded-[24px] border border-[#E8EBEB] bg-[#FAFAFA] transition-colors duration-300 hover:border-[#C5EFBD] hover:bg-white">
                  <div className="vc-shimmer relative aspect-[16/10] w-full overflow-hidden border-b border-[#EFEFEF] bg-[#F3F5F5]">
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
                      <MicroBadge>{item.category}</MicroBadge>
                      <h3 className="mt-3.5 text-[18px] font-medium leading-[1.3] tracking-[-0.015em] text-[#111111]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[13.5px] font-light leading-relaxed text-[#5E6266]">
                        {item.summary}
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

                    <div className="mt-5 border-t border-[#EFEFEF] pt-4">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId((curr) =>
                            curr === item.id ? null : item.id,
                          )
                        }
                        aria-expanded={isExpanded}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#111111] border border-[#E4E4E4] transition-colors hover:border-[#C5EFBD]"
                      >
                        <span>
                          {isExpanded ? "Hide takeaways" : "Read key takeaways"}
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </FadeInUp>
          );
        })}
      </div>
    </section>
  );
}
