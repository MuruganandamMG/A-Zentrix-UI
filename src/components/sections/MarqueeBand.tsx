"use client";

import { useCallback, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { ArrowRight } from "lucide-react";
import { TechStackModal } from "@/components/ui/TechStackModal";
import {
  TECH_STACK_CATEGORIES,
  type TechStackCategoryId,
} from "@/data/homepage";

function MarqueeSequence({
  prefix,
  activeId,
  onSelect,
}: {
  prefix: string;
  activeId: TechStackCategoryId | null;
  onSelect: (id: TechStackCategoryId) => void;
}) {
  return (
    <div className="flex shrink-0 items-center">
      {Array.from({ length: 2 }).map((_, repeatIdx) =>
        TECH_STACK_CATEGORIES.map((category) => {
          const isSelected = activeId === category.id;
          return (
            <span
              key={`${prefix}-${repeatIdx}-${category.id}`}
              className="flex shrink-0 items-center"
            >
              <button
                type="button"
                onClick={() => onSelect(category.id)}
                aria-haspopup="dialog"
                aria-expanded={isSelected}
                className={`group inline-flex cursor-pointer items-baseline gap-2 rounded-full border px-4 py-1.5 transition-all duration-200 active:scale-[0.97] ${
                  isSelected
                    ? "vc-gradient-highlight border-white/80 text-[#111111] shadow-[0_4px_14px_-6px_rgba(17,17,17,0.14)]"
                    : "border-transparent hover:border-[#E4E4E4] hover:bg-white/95 hover:shadow-[0_4px_14px_-6px_rgba(17,17,17,0.1)]"
                }`}
              >
                <span
                  className={`text-[19px] font-normal uppercase tracking-[0.055em] transition-colors sm:text-[24px] md:text-[27px] ${
                    isSelected
                      ? "text-[#111111]"
                      : "text-[#6D7175] group-hover:text-[#111111]"
                  }`}
                >
                  {category.marqueeLabel}
                </span>
                <span className="vc-tabular font-mono text-[11px] font-normal text-[#7A7E82] transition-colors group-hover:text-[#111111]">
                  ({category.items.length})
                </span>
              </button>
              <ArrowRight
                aria-hidden="true"
                className="mx-3.5 h-5 w-5 shrink-0 stroke-[1.15] text-[#8A8E92] sm:mx-5 sm:h-5.5 sm:w-5.5 md:mx-7"
              />
            </span>
          );
        }),
      )}
    </div>
  );
}

export function MarqueeBand() {
  const shouldReduceMotion = useReducedMotion();
  const [selected, setSelected] = useState<TechStackCategoryId | null>(null);
  const handleClose = useCallback(() => setSelected(null), []);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    stiffness: 220,
    damping: 34,
    mass: 0.45,
  });
  const skewX = useTransform(smoothVelocity, [-1800, 0, 1800], [3, 0, -3], {
    clamp: true,
  });

  const activeCategory = selected
    ? (TECH_STACK_CATEGORIES.find((cat) => cat.id === selected) ?? null)
    : null;

  return (
    <>
      <section
        id="tech-stack"
        aria-label="A-Zentrix Technology Stack"
        className="overflow-clip rounded-[24px] border border-white/85 bg-[#F3F5F5] vc-shadow-soft sm:rounded-[28px]"
      >
        <div
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
          }}
          className="vc-marquee-pause relative overflow-clip py-5 focus-within:[&_.vc-marquee-left]:[animation-play-state:paused] sm:py-6 md:py-7"
        >
          <motion.div
            className="will-change-transform"
            style={shouldReduceMotion ? undefined : { skewX }}
          >
            <div
              className="vc-marquee-left flex w-max items-center"
              style={{ ["--vc-marquee-duration" as string]: "34s" }}
            >
              <MarqueeSequence
                prefix="a"
                activeId={selected}
                onSelect={setSelected}
              />
              <MarqueeSequence
                prefix="b"
                activeId={selected}
                onSelect={setSelected}
              />
            </div>
          </motion.div>
        </div>
      </section>

      <TechStackModal category={activeCategory} onClose={handleClose} />
    </>
  );
}
