"use client";

import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { DynamicOrbitalHub3D } from "@/components/three/ClientScenes";
import {
  AzentrixLogo,
  MicroBadge,
  SplitPillButton,
} from "@/components/ui/Primitives";
import { TECH_ICONS, TechStackModal } from "@/components/ui/TechStackModal";
import {
  TECH_STACK_CATEGORIES,
  type TechStackCategoryId,
} from "@/data/homepage";

interface EcosystemOrbitalShowcaseProps {
  compact?: boolean;
  className?: string;
}

const ORBIT_META: Record<
  TechStackCategoryId,
  {
    number: string;
    leftPct: number;
    topPct: number;
    summary: string;
    focusLabel: string;
  }
> = {
  "ai-genai": {
    number: "01",
    leftPct: 50,
    topPct: 14,
    focusLabel: "Intelligence & Agents",
    summary:
      "Generative AI, LLM orchestration, multi-agent systems, RAG pipelines, and computer vision toolkits.",
  },
  languages: {
    number: "02",
    leftPct: 80,
    topPct: 37,
    focusLabel: "Core Engineering",
    summary:
      "Core systems, backend, query, and frontend languages powering reliable digital platforms.",
  },
  "frameworks-web": {
    number: "03",
    leftPct: 20,
    topPct: 63,
    focusLabel: "APIs & Interfaces",
    summary:
      "Modern API, dashboard, and styling frameworks for fast, maintainable web engineering.",
  },
  "database-infra": {
    number: "04",
    leftPct: 50,
    topPct: 86,
    focusLabel: "Data & Self-Hosted Infra",
    summary:
      "Relational stores, containers, version control, virtualization, and self-hosted server infrastructure.",
  },
};

export function EcosystemOrbitalShowcase({
  compact = false,
  className = "",
}: EcosystemOrbitalShowcaseProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [previewId, setPreviewId] = useState<TechStackCategoryId>("ai-genai");
  const [modalId, setModalId] = useState<TechStackCategoryId | null>(null);
  const nodeRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const closeModal = useCallback(() => setModalId(null), []);

  const previewCategory =
    TECH_STACK_CATEGORIES.find((cat) => cat.id === previewId) ??
    TECH_STACK_CATEGORIES[0];
  const previewMeta = ORBIT_META[previewCategory.id];
  const modalCategory = modalId
    ? (TECH_STACK_CATEGORIES.find((cat) => cat.id === modalId) ?? null)
    : null;

  const handleOpenCategory = (id: TechStackCategoryId) => {
    setPreviewId(id);
    setModalId(id);
  };

  const handleOrbitalKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    const count = TECH_STACK_CATEGORIES.length;
    let nextIdx: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIdx = (idx + 1) % count;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIdx = (idx - 1 + count) % count;
    }
    if (nextIdx !== null) {
      event.preventDefault();
      const nextCat = TECH_STACK_CATEGORIES[nextIdx];
      setPreviewId(nextCat.id);
      nodeRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <>
      <div
        className={`overflow-hidden rounded-[28px] border border-[#E4E4E4] bg-white vc-shadow-soft ${className}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Interactive Orbital WebGL Stage */}
          <div
            className={`relative overflow-hidden bg-[radial-gradient(circle_at_50%_50%,#FFFFFF_0%,#F6F8F8_62%,#EFF3F5_100%)] ${
              compact
                ? "min-h-[250px] sm:min-h-[320px] md:min-h-[360px] lg:col-span-7"
                : "min-h-[270px] sm:min-h-[360px] md:min-h-[420px] lg:col-span-8"
            }`}
          >
            <DynamicOrbitalHub3D className="absolute inset-0 h-full w-full" />

            {/* Subtle orbital guide ring for desktop/tablet */}
            <svg
              aria-hidden="true"
              viewBox="0 0 400 400"
              className="pointer-events-none absolute inset-0 hidden h-full w-full opacity-45 md:block"
            >
              <circle
                cx="200"
                cy="200"
                r="142"
                fill="none"
                stroke="#CFD6DC"
                strokeWidth="1"
                strokeDasharray="4 6"
              />
            </svg>

            {/* Centered A-Zentrix core badge */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="vc-glass rounded-full border border-white/90 px-4 py-2 shadow-[0_12px_36px_-12px_rgba(17,17,17,0.16)] sm:px-5 sm:py-2.5">
                <AzentrixLogo size={compact ? "sm" : "md"} />
              </div>
            </div>

            {/* Desktop & tablet orbital interactive tech-stack pills */}
            <div
              className="hidden md:block"
              role="group"
              aria-label="Orbital technology categories"
            >
              {TECH_STACK_CATEGORIES.map((category, idx) => {
                const meta = ORBIT_META[category.id];
                const isSelected = category.id === previewCategory.id;
                return (
                  <motion.div
                    key={category.id}
                    style={{
                      left: `${meta.leftPct}%`,
                      top: `${meta.topPct}%`,
                    }}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { y: [-2.5, 2.5, -2.5] }
                    }
                    transition={
                      prefersReducedMotion
                        ? undefined
                        : {
                            duration: 5.2 + idx * 0.65,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }
                    }
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                  >
                    <button
                      ref={(el) => {
                        nodeRefs.current[idx] = el;
                      }}
                      type="button"
                      onMouseEnter={() => setPreviewId(category.id)}
                      onFocus={() => setPreviewId(category.id)}
                      onClick={() => handleOpenCategory(category.id)}
                      onKeyDown={(e) => handleOrbitalKeyDown(e, idx)}
                      aria-haspopup="dialog"
                      aria-expanded={modalId === category.id}
                      aria-current={isSelected ? "true" : undefined}
                      className={`group/node flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[11.5px] tracking-[-0.01em] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] active:scale-[0.96] lg:px-4 lg:text-[12px] ${
                        isSelected
                          ? "border-[#111111] bg-[#111111] font-medium text-white shadow-[0_12px_28px_-8px_rgba(17,17,17,0.42)]"
                          : "vc-glass border-[#DCE1E5] text-[#111111] hover:border-[#C5EFBD] hover:bg-white"
                      }`}
                    >
                      <span
                        className={`font-mono text-[10px] ${
                          isSelected ? "text-[#C6FC9D]" : "text-[#7A7E82]"
                        }`}
                      >
                        {meta.number}
                      </span>
                      <span>{category.label}</span>
                      <span
                        className={`rounded-full px-1.5 py-0.5 font-mono text-[9.5px] ${
                          isSelected
                            ? "bg-white/15 text-white"
                            : "bg-[#F3F5F5] text-[#5E6266]"
                        }`}
                      >
                        {category.items.length}
                      </span>
                    </button>
                  </motion.div>
                );
              })}
            </div>

            <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2">
              <MicroBadge className="bg-white/90 backdrop-blur-sm">
                Interactive Tech Stack Map
              </MicroBadge>
            </div>
          </div>

          {/* Right Preview Panel + Mobile Category Selector */}
          <div
            className={`flex flex-col justify-between border-t border-[#EFEFEF] bg-[#FAFAFA]/90 p-5 sm:p-7 lg:border-l lg:border-t-0 ${
              compact ? "lg:col-span-5" : "lg:col-span-4"
            }`}
          >
            <div>
              {/* Mobile pill selector */}
              <div
                className="mb-5 flex flex-wrap gap-2 md:hidden"
                role="group"
                aria-label="Select tech stack category"
              >
                {TECH_STACK_CATEGORIES.map((category) => {
                  const isSelected = category.id === previewCategory.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => setPreviewId(category.id)}
                      aria-pressed={isSelected}
                      className={`cursor-pointer rounded-full border px-3 py-1.5 text-[11.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                        isSelected
                          ? "border-[#111111] bg-[#111111] text-white"
                          : "border-[#E4E4E4] bg-white text-[#252525] hover:border-[#C5EFBD]"
                      }`}
                    >
                      {category.label} ({category.items.length})
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={previewCategory.id}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 8 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion ? undefined : { opacity: 0, y: -6 }
                  }
                  transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#111111] font-mono text-[10px] font-medium text-white">
                      {previewMeta.number}
                    </span>
                    <MicroBadge variant="gradient">
                      {previewCategory.items.length} Tools
                    </MicroBadge>
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#5E6266]">
                      {previewMeta.focusLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 text-[21px] font-medium leading-[1.22] tracking-[-0.02em] text-[#111111]">
                    {previewCategory.label}
                  </h3>

                  <p className="mt-2.5 text-[13.5px] font-light leading-relaxed text-[#4A4E52]">
                    {previewMeta.summary}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {previewCategory.items.slice(0, 6).map((item) => {
                      const Icon = TECH_ICONS[item.icon];
                      return (
                        <li key={item.name}>
                          <button
                            type="button"
                            onClick={() => setModalId(previewCategory.id)}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E4E4E4] bg-white px-2.5 py-1 text-[11.5px] text-[#111111] transition-colors hover:border-[#C5EFBD] hover:bg-[#F7FBF6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                          >
                            <Icon
                              className="h-3 w-3 shrink-0 stroke-[1.75]"
                              style={{ color: item.accent }}
                            />
                            <span>{item.name}</span>
                          </button>
                        </li>
                      );
                    })}
                    {previewCategory.items.length > 6 && (
                      <li>
                        <button
                          type="button"
                          onClick={() => setModalId(previewCategory.id)}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-transparent bg-[#EFEFEF] px-2.5 py-1 font-mono text-[10.5px] text-[#252525] transition-colors hover:border-[#C5EFBD] hover:bg-white"
                        >
                          +{previewCategory.items.length - 6} more
                          <ArrowUpRight className="h-3 w-3" />
                        </button>
                      </li>
                    )}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E4E4]/80 pt-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#5E6266]">
                Click node to inspect
              </span>
              <SplitPillButton
                label="View Stack"
                size="sm"
                variant="dark"
                onClick={() => setModalId(previewCategory.id)}
              />
            </div>
          </div>
        </div>
      </div>

      <TechStackModal category={modalCategory} onClose={closeModal} />
    </>
  );
}
