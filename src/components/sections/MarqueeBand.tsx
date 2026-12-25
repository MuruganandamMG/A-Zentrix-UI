"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { ArrowRight } from "lucide-react";

const MARQUEE_WORDS = [
  "DIGITAL ARCHITECTURE",
  "INTELLIGENCE, ENGINEERED",
  "PRIVACY BY DESIGN",
] as const;

function MarqueeSequence({ prefix }: { prefix: string }) {
  return (
    <div className="flex shrink-0 items-center">
      {Array.from({ length: 2 }).map((_, repeatIdx) =>
        MARQUEE_WORDS.map((word) => {
          const isAccent = word === "INTELLIGENCE, ENGINEERED";
          return (
            <span
              key={`${prefix}-${repeatIdx}-${word}`}
              className="flex shrink-0 items-center"
            >
              <span
                className={`text-[20px] font-light uppercase tracking-[0.06em] sm:text-[26px] md:text-[30px] ${
                  isAccent ? "text-[#111111]" : "text-[#8A8E92]"
                }`}
              >
                {word}
              </span>
              <ArrowRight
                aria-hidden="true"
                className="mx-6 h-5 w-5 shrink-0 stroke-[1.15] text-[#8A8E92] sm:mx-8 sm:h-6 sm:w-6 md:mx-10"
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

  return (
    <div
      aria-label="Digital Architecture, Intelligence Engineered, Privacy By Design"
      className="vc-marquee-pause relative overflow-hidden rounded-[24px] border border-white/80 bg-[#F3F5F5] py-5 vc-shadow-soft sm:py-6 md:py-7"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#F3F5F5] to-transparent sm:w-16"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#F3F5F5] to-transparent sm:w-16"
      />
      <motion.div
        className="will-change-transform"
        style={shouldReduceMotion ? undefined : { skewX }}
      >
        <div
          className="vc-marquee-left flex w-max items-center"
          style={{ ["--vc-marquee-duration" as string]: "32s" }}
        >
          <MarqueeSequence prefix="a" />
          <MarqueeSequence prefix="b" />
        </div>
      </motion.div>
    </div>
  );
}
