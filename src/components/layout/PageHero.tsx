"use client";

import { motion, useReducedMotion } from "motion/react";
import { HairlineRule } from "@/components/motion/Reveal";
import { DynamicGradientWaveShader } from "@/components/three/ClientScenes";
import {
  ContourPattern,
  GradientHighlight,
  MicroBadge,
} from "@/components/ui/Primitives";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  highlightWord?: string;
  children?: React.ReactNode;
}

function renderTitle(title: string, highlightWord?: string) {
  if (!highlightWord) return title;
  const idx = title.toLowerCase().indexOf(highlightWord.toLowerCase());
  if (idx === -1) return title;
  const before = title.slice(0, idx);
  const match = title.slice(idx, idx + highlightWord.length);
  const after = title.slice(idx + highlightWord.length);
  return (
    <>
      {before}
      <GradientHighlight variant="pill" className="mx-0.5 py-0.5">
        {match}
      </GradientHighlight>
      {after}
    </>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
  highlightWord,
  children,
}: PageHeroProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden rounded-[28px] border border-white/85 ring-1 ring-inset ring-black/[0.05] vc-shadow-soft sm:rounded-[32px]">
      <DynamicGradientWaveShader
        variant="hero"
        className="absolute inset-0 h-full w-full"
      />
      <ContourPattern
        strokeColor="#FFFFFF"
        opacity={0.44}
        className="absolute -right-28 -top-20 h-[420px] w-[620px]"
      />

      <div className="relative z-10 px-6 py-12 sm:px-10 sm:py-16 md:px-14 lg:py-18">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <MicroBadge className="border-white/85 bg-white/82 text-[#111111] shadow-[0_2px_10px_-4px_rgba(17,17,17,0.08)]">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
              {eyebrow}
            </span>
          </MicroBadge>
          <h1 className="mt-5 text-[30px] font-normal leading-[1.12] tracking-[-0.03em] text-[#111111] sm:text-[42px] lg:text-[48px]">
            {renderTitle(title, highlightWord)}
          </h1>
          <HairlineRule
            delay={0.14}
            duration={0.72}
            className="mt-5 h-px w-full max-w-md bg-[#111111]/14"
          />
          <p className="mt-4 max-w-2xl text-[15px] font-light leading-relaxed text-[#111111]/85 sm:text-[16.5px]">
            {description}
          </p>
          {children && <div className="mt-6">{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}
