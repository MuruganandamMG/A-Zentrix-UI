"use client";

import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useSiteShell } from "@/components/layout/SiteShell";
import { TECH_ICONS, TechStackModal } from "@/components/ui/TechStackModal";
import {
  TECH_STACK_CATEGORIES,
  type TechStackCategoryId,
} from "@/data/homepage";

export interface EcosystemOrbitalShowcaseProps {
  compact?: boolean;
  className?: string;
}

const DOMAIN_NOTES: Record<
  TechStackCategoryId,
  {
    headline: string;
    description: string;
  }
> = {
  "ai-genai": {
    headline: "Applied intelligence, engineered with guardrails.",
    description:
      "We pair modern foundation models with retrieval pipelines, multi-agent orchestration, and deterministic validation so AI behaves predictably in production.",
  },
  languages: {
    headline: "Typed foundations built for long-term clarity.",
    description:
      "A focused set of backend, query, systems, and interface languages chosen for maintainability, clear contracts, and predictable runtime performance.",
  },
  "frameworks-web": {
    headline: "Fast interfaces backed by clean service layers.",
    description:
      "Minimal, composable web and API frameworks that keep UI rendering responsive while preserving clean separation between presentation and logic.",
  },
  "database-infra": {
    headline: "Reproducible infrastructure and traceable data.",
    description:
      "Relational persistence, containerization, version control, and self-hosted server foundations designed for operational calm and clear auditability.",
  },
};

export function EcosystemOrbitalShowcase({
  compact = false,
  className = "",
}: EcosystemOrbitalShowcaseProps) {
  const { openEnquiry } = useSiteShell();
  const prefersReducedMotion = Boolean(useReducedMotion());

  const [activeId, setActiveId] = useState<TechStackCategoryId>("ai-genai");
  const [modalId, setModalId] = useState<TechStackCategoryId | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const closeModal = useCallback(() => setModalId(null), []);

  const activeCategory =
    TECH_STACK_CATEGORIES.find((cat) => cat.id === activeId) ??
    TECH_STACK_CATEGORIES[0];
  const note = DOMAIN_NOTES[activeCategory.id];
  const modalCategory = modalId
    ? (TECH_STACK_CATEGORIES.find((cat) => cat.id === modalId) ?? null)
    : null;

  const totalTools = TECH_STACK_CATEGORIES.reduce(
    (sum, cat) => sum + cat.items.length,
    0,
  );

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    const count = TECH_STACK_CATEGORIES.length;
    let nextIdx: number | null = null;
    if (event.key === "ArrowRight") nextIdx = (idx + 1) % count;
    else if (event.key === "ArrowLeft") nextIdx = (idx - 1 + count) % count;
    else if (event.key === "Home") nextIdx = 0;
    else if (event.key === "End") nextIdx = count - 1;

    if (nextIdx !== null) {
      event.preventDefault();
      setActiveId(TECH_STACK_CATEGORIES[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <>
      <section
        aria-label="Technology Stack Specification"
        className={`rounded-[28px] bg-white px-6 py-8 sm:rounded-[32px] sm:px-10 sm:py-10 lg:px-14 lg:py-12 ${className}`}
      >
        {/* Top segmented underline navigation */}
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.65,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{ transformOrigin: "0% 50%" }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#E8EBEE]"
          />
          <div
            role="tablist"
            aria-label="Technology stack domains"
            className="-mb-px flex gap-6 overflow-x-auto sm:gap-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {TECH_STACK_CATEGORIES.map((category, idx) => {
              const isActive = category.id === activeCategory.id;
              return (
                <button
                  key={category.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`stack-panel-${category.id}`}
                  id={`stack-tab-${category.id}`}
                  onClick={() => setActiveId(category.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`relative shrink-0 cursor-pointer pb-4 text-left text-[14px] tracking-[-0.01em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] sm:text-[15px] ${
                    isActive
                      ? "font-medium text-[#111111]"
                      : "font-normal text-[#6C7176] hover:text-[#111111]"
                  }`}
                >
                  <span>{category.label}</span>
                  <span className="vc-tabular ml-1.5 font-mono text-[11px] text-[#8E9398]">
                    {category.items.length}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="az-spec-underline"
                      aria-hidden="true"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : {
                              type: "spring",
                              stiffness: 420,
                              damping: 36,
                              mass: 0.7,
                            }
                      }
                      className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#111111]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <p className="vc-tabular hidden pb-4 font-mono text-[11px] text-[#7A7E82] lg:block">
            {totalTools} technologies · {TECH_STACK_CATEGORIES.length} domains
          </p>
        </div>

        {/* Editorial split spec canvas */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            role="tabpanel"
            id={`stack-panel-${activeCategory.id}`}
            aria-labelledby={`stack-tab-${activeCategory.id}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className={`grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 ${
              compact ? "pt-8" : "pt-9 sm:pt-12"
            }`}
          >
            {/* Left: Quiet editorial statement */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="vc-tabular text-[56px] font-light leading-none tracking-[-0.04em] text-[#111111] sm:text-[68px]">
                    {String(activeCategory.items.length).padStart(2, "0")}
                  </span>
                  <span className="text-[13px] font-normal text-[#6C7176]">
                    {activeCategory.label}
                  </span>
                </div>

                <h3 className="mt-6 text-[24px] font-normal leading-[1.2] tracking-[-0.025em] text-[#111111] sm:text-[28px]">
                  {note.headline}
                </h3>

                <p className="mt-4 max-w-[44ch] text-[14.5px] font-light leading-[1.65] text-[#555A5F]">
                  {note.description}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => setModalId(activeCategory.id)}
                  className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-[13px] font-medium tracking-[-0.01em] text-white transition-colors duration-200 hover:bg-[#252525] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] active:scale-[0.98]"
                >
                  <span>Inspect full stack</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    openEnquiry(`Architecture: ${activeCategory.label}`)
                  }
                  className="group inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-medium text-[#111111] transition-colors hover:text-[#4A4E52] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
                >
                  <span>Discuss architecture</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Right: Clean hairline-ruled typographic tool index (zero pill clutter) */}
            <div className="lg:col-span-7">
              <ul className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                {activeCategory.items.map((item, idx) => {
                  const Icon = TECH_ICONS[item.icon];
                  return (
                    <motion.li
                      key={item.name}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, x: -6 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.22,
                        delay: prefersReducedMotion
                          ? 0
                          : Math.min(idx * 0.016, 0.22),
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="border-b border-[#ECEFF2]"
                    >
                      <button
                        type="button"
                        onClick={() => setModalId(activeCategory.id)}
                        className="group flex w-full cursor-pointer items-center justify-between gap-3 py-3.5 text-left transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:translate-x-1 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#111111]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <Icon
                            className="h-4 w-4 shrink-0 stroke-[1.6] text-[#6C7176] transition-colors duration-200 group-hover:text-[#111111]"
                          />
                          <span className="truncate text-[14.5px] font-normal tracking-[-0.01em] text-[#111111]">
                            {item.name}
                          </span>
                        </div>
                        <div className="flex shrink-0 items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[#C6FC9D] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                          />
                          <span className="vc-tabular font-mono text-[10.5px] text-[#9AA0A6] transition-colors group-hover:text-[#111111]">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                        </div>
                      </button>
                    </motion.li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      <TechStackModal category={modalCategory} onClose={closeModal} />
    </>
  );
}
