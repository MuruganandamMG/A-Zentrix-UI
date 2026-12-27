"use client";

import Image from "next/image";
import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Layers } from "lucide-react";
import { useSiteShell } from "@/components/layout/SiteShell";
import { MicroBadge, SplitPillButton } from "@/components/ui/Primitives";
import { TECH_ICONS, TechStackModal } from "@/components/ui/TechStackModal";
import { TiltCard } from "@/components/ui/TiltCard";
import {
  EXPERTISE_DOMAINS,
  TECH_STACK_CATEGORIES,
  type TechStackCategoryId,
} from "@/data/homepage";

const DOMAIN_STACK_MAP: Record<string, TechStackCategoryId> = {
  "01": "ai-genai",
  "02": "frameworks-web",
  "03": "database-infra",
};

export function TechnologyExpertise({
  showCta = true,
}: {
  showCta?: boolean;
}) {
  const { openEnquiry } = useSiteShell();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [selectedDomain, setSelectedDomain] = useState<string>("01");
  const [activeStackId, setActiveStackId] =
    useState<TechStackCategoryId>("ai-genai");
  const [modalId, setModalId] = useState<TechStackCategoryId | null>(null);

  const stackTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const closeModal = useCallback(() => setModalId(null), []);

  const activeStack =
    TECH_STACK_CATEGORIES.find((c) => c.id === activeStackId) ??
    TECH_STACK_CATEGORIES[0];
  const modalCategory = modalId
    ? (TECH_STACK_CATEGORIES.find((c) => c.id === modalId) ?? null)
    : null;

  const handleSelectDomain = (domainNumber: string) => {
    setSelectedDomain(domainNumber);
    const mappedStack = DOMAIN_STACK_MAP[domainNumber];
    if (mappedStack) {
      setActiveStackId(mappedStack);
    }
  };

  const handleStackTabKeyDown = (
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
      setActiveStackId(nextCat.id);
      stackTabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <>
      <section
        id="technology"
        className="rounded-[28px] border border-white/80 bg-white px-6 py-12 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-16 md:px-14"
      >
        <div className="flex flex-col justify-between gap-6 border-b border-[#EFEFEF] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <MicroBadge>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                04 / Technology &amp; Expertise
              </span>
            </MicroBadge>
            <h2 className="mt-4 text-[28px] font-normal leading-[1.15] tracking-[-0.028em] text-[#111111] sm:text-[36px]">
              Structured domains, built to work together.
            </h2>
          </div>

          {showCta && (
            <SplitPillButton
              label="Explore Technology Map"
              href="/technology"
              variant="light"
              accentArrow
              size="sm"
            />
          )}
        </div>

        {/* Interactive Domain Cards */}
        <div
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3"
          role="group"
          aria-label="Technology expertise domains"
        >
          {EXPERTISE_DOMAINS.map((domain) => {
            const isSelected = selectedDomain === domain.number;
            return (
              <TiltCard
                key={domain.number}
                maxTilt={5}
                glare
                className="group h-full rounded-[24px]"
              >
                <article
                  onClick={() => handleSelectDomain(domain.number)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleSelectDomain(domain.number);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isSelected}
                  className={`flex h-full cursor-pointer flex-col overflow-hidden rounded-[24px] border transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                    isSelected
                      ? "border-[#111111] bg-white shadow-[0_18px_48px_-20px_rgba(17,17,17,0.18)] ring-2 ring-[#C5EFBD]/70"
                      : "border-[#E8EBEB] bg-[#FAFAFA] hover:border-[#C5EFBD] hover:bg-white"
                  }`}
                >
                  {domain.image && (
                    <div className="vc-shimmer relative aspect-[16/10] w-full overflow-hidden border-b border-[#EFEFEF] bg-[#F3F5F5]">
                      <Image
                        src={domain.image}
                        alt={domain.imageAlt ?? domain.title}
                        fill
                        sizes="(min-width: 768px) 32vw, 100vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <span
                        className={`absolute left-3.5 top-3.5 inline-flex h-7 w-7 items-center justify-center rounded-full font-mono text-[10.5px] font-medium shadow-2xs backdrop-blur-sm transition-colors ${
                          isSelected
                            ? "bg-[#111111] text-[#C6FC9D]"
                            : "bg-white/92 text-[#111111]"
                        }`}
                      >
                        {domain.number}
                      </span>
                      {isSelected && (
                        <span className="absolute right-3.5 top-3.5 rounded-full vc-gradient px-2.5 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.08em] text-[#111111] shadow-2xs">
                          Active Domain
                        </span>
                      )}
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="text-[18px] font-medium tracking-[-0.015em] text-[#111111]">
                        {domain.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] font-light leading-relaxed text-[#4A4E52]">
                        {domain.caption}
                      </p>
                    </div>

                    <ul className="mt-5 flex flex-wrap gap-2 border-t border-[#EFEFEF] pt-4">
                      {domain.focus.map((item) => (
                        <li
                          key={item}
                          className={`rounded-full border px-3 py-1 text-[11.5px] transition-colors ${
                            isSelected
                              ? "border-[#C5EFBD] bg-[#F6FBF5] font-medium text-[#111111]"
                              : "border-[#E4E4E4] bg-white text-[#252525]"
                          }`}
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </TiltCard>
            );
          })}
        </div>

        {/* Connected Tech Stack Explorer & Modal Trigger Panel */}
        <div className="mt-8 overflow-hidden rounded-[24px] border border-[#E4E7EA] bg-[#F8FAFA] p-5 sm:p-7">
          <div className="flex flex-col gap-4 border-b border-[#E6E9EC] pb-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full vc-gradient text-[#111111]">
                <Layers className="h-4 w-4 stroke-[1.75]" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#5E6266]">
                  Connected Stack Explorer
                </p>
                <p className="text-[14px] font-medium text-[#111111]">
                  Select a category to inspect tools or open the full stack tree
                </p>
              </div>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Technology stack categories"
            >
              {TECH_STACK_CATEGORIES.map((category, idx) => {
                const isActive = category.id === activeStack.id;
                return (
                  <button
                    key={category.id}
                    ref={(el) => {
                      stackTabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStackId(category.id)}
                    onKeyDown={(e) => handleStackTabKeyDown(e, idx)}
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[12px] font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                      isActive
                        ? "border-[#111111] bg-[#111111] text-white shadow-[0_8px_20px_-8px_rgba(17,17,17,0.38)]"
                        : "border-[#E4E4E4] bg-white text-[#252525] hover:border-[#C5EFBD]"
                    }`}
                  >
                    <span>{category.label}</span>
                    <span
                      className={`ml-1.5 font-mono text-[10px] ${
                        isActive ? "text-[#C6FC9D]" : "text-[#7A7E82]"
                      }`}
                    >
                      ({category.items.length})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStack.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="pt-5"
            >
              <div className="flex flex-wrap gap-2">
                {activeStack.items.map((item) => {
                  const Icon = TECH_ICONS[item.icon];
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => setModalId(activeStack.id)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E4E4E4] bg-white px-3 py-1.5 text-[12px] text-[#111111] transition-all duration-150 hover:border-[#C5EFBD] hover:shadow-2xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                    >
                      <Icon
                        className="h-3.5 w-3.5 shrink-0 stroke-[1.75]"
                        style={{ color: item.accent }}
                      />
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E9EC] pt-4">
                <span className="font-mono text-[10.5px] text-[#5E6266]">
                  Showing {activeStack.items.length} technologies in{" "}
                  <strong className="font-medium text-[#111111]">
                    {activeStack.label}
                  </strong>
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => openEnquiry(`Technology: ${activeStack.label}`)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E4E4E4] bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#111111] transition-colors hover:border-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                  >
                    <span>Discuss Stack</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <SplitPillButton
                    label={`Inspect ${activeStack.label}`}
                    size="sm"
                    variant="dark"
                    onClick={() => setModalId(activeStack.id)}
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <TechStackModal category={modalCategory} onClose={closeModal} />
    </>
  );
}
