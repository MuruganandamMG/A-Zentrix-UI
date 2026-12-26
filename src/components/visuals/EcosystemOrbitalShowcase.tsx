"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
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
  { number: string; leftPct: number; topPct: number; summary: string }
> = {
  "ai-genai": {
    number: "01",
    leftPct: 50,
    topPct: 16,
    summary:
      "Generative AI, LLM orchestration, multi-agent systems, RAG pipelines, and computer vision toolkits.",
  },
  languages: {
    number: "02",
    leftPct: 82,
    topPct: 50,
    summary:
      "Core systems, backend, query, and frontend languages powering reliable digital platforms.",
  },
  "frameworks-web": {
    number: "03",
    leftPct: 20,
    topPct: 50,
    summary:
      "Modern API, dashboard, and styling frameworks for fast, maintainable web engineering.",
  },
  "database-infra": {
    number: "04",
    leftPct: 50,
    topPct: 84,
    summary:
      "Relational stores, containers, version control, virtualization, and self-hosted server infrastructure.",
  },
};

export function EcosystemOrbitalShowcase({
  compact = false,
  className = "",
}: EcosystemOrbitalShowcaseProps) {
  const [previewId, setPreviewId] = useState<TechStackCategoryId>("ai-genai");
  const [modalId, setModalId] = useState<TechStackCategoryId | null>(null);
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
                ? "min-h-[300px] sm:min-h-[340px] lg:col-span-7"
                : "min-h-[340px] sm:min-h-[410px] lg:col-span-8"
            }`}
          >
            <DynamicOrbitalHub3D className="absolute inset-0 h-full w-full" />

            {/* Centered A-Zentrix core badge */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="vc-glass rounded-full px-5 py-2.5 shadow-[0_12px_36px_-12px_rgba(17,17,17,0.16)]">
                <AzentrixLogo size={compact ? "sm" : "md"} />
              </div>
            </div>

            {/* Desktop orbital interactive tech-stack pills */}
            <div className="hidden md:block">
              {TECH_STACK_CATEGORIES.map((category) => {
                const meta = ORBIT_META[category.id];
                const isSelected = category.id === previewCategory.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onMouseEnter={() => setPreviewId(category.id)}
                    onFocus={() => setPreviewId(category.id)}
                    onClick={() => handleOpenCategory(category.id)}
                    aria-haspopup="dialog"
                    aria-expanded={modalId === category.id}
                    style={{
                      left: `${meta.leftPct}%`,
                      top: `${meta.topPct}%`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer whitespace-nowrap rounded-full border px-4 py-1.5 text-[12px] tracking-[-0.01em] transition-all duration-200 active:scale-[0.96] ${
                      isSelected
                        ? "border-[#111111] bg-[#111111] font-medium text-white shadow-[0_10px_24px_-8px_rgba(17,17,17,0.38)]"
                        : "vc-glass text-[#111111] hover:border-[#C5EFBD] hover:bg-white"
                    }`}
                  >
                    <span className="mr-1.5 font-mono text-[10px] opacity-70">
                      {meta.number}
                    </span>
                    <span>{category.label}</span>
                    <span className="ml-1.5 font-mono text-[10px] opacity-65">
                      ({category.items.length})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pointer-events-none absolute left-4 top-4">
              <MicroBadge className="bg-white/85">
                Interactive Tech Stack Map
              </MicroBadge>
            </div>
          </div>

          {/* Right Preview Panel + Mobile Category Selector */}
          <div
            className={`flex flex-col justify-between border-t border-[#EFEFEF] bg-[#FAFAFA]/85 p-6 sm:p-7 lg:border-l lg:border-t-0 ${
              compact ? "lg:col-span-5" : "lg:col-span-4"
            }`}
          >
            <div>
              {/* Mobile pill selector */}
              <div
                className="mb-5 flex flex-wrap gap-2 md:hidden"
                role="group"
                aria-label="Open tech stack category"
              >
                {TECH_STACK_CATEGORIES.map((category) => {
                  const isSelected = category.id === previewCategory.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => handleOpenCategory(category.id)}
                      aria-haspopup="dialog"
                      className={`cursor-pointer rounded-full border px-3 py-1.5 text-[11.5px] transition-colors ${
                        isSelected
                          ? "border-[#111111] bg-[#111111] text-white"
                          : "border-[#E4E4E4] bg-white text-[#252525]"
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
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10.5px] font-medium text-[#111111]">
                      {previewMeta.number}
                    </span>
                    <span className="text-[#D4D7DA]">/</span>
                    <MicroBadge variant="gradient">
                      {previewCategory.items.length} Tools
                    </MicroBadge>
                  </div>

                  <h3 className="mt-4 text-[21px] font-medium leading-[1.22] tracking-[-0.02em] text-[#111111]">
                    {previewCategory.label}
                  </h3>

                  <p className="mt-2.5 text-[13.5px] font-light leading-relaxed text-[#5E6266]">
                    {previewMeta.summary}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {previewCategory.items.slice(0, 6).map((item) => {
                      const Icon = TECH_ICONS[item.icon];
                      return (
                        <li
                          key={item.name}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4E4] bg-white px-2.5 py-1 text-[11.5px] text-[#252525]"
                        >
                          <Icon
                            className="h-3 w-3 shrink-0 stroke-[1.75]"
                            style={{ color: item.accent }}
                          />
                          <span>{item.name}</span>
                        </li>
                      );
                    })}
                    {previewCategory.items.length > 6 && (
                      <li className="rounded-full bg-[#F3F5F5] px-2.5 py-1 font-mono text-[10.5px] text-[#5E6266]">
                        +{previewCategory.items.length - 6} more
                      </li>
                    )}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E4E4]/80 pt-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#7A7E82]">
                Click any node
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
