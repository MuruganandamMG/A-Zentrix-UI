"use client";

import Image from "next/image";
import {
  ContourPattern,
  MicroBadge,
  SplitPillButton,
} from "@/components/ui/Primitives";
import { FadeInUp, RevealText } from "@/components/ui/RevealText";
import { TiltCard } from "@/components/ui/TiltCard";
import { AZENTRIX_IMAGES, BRAND_THEMES } from "@/data/homepage";

export function CompanyIntroduction() {
  return (
    <section
      id="introduction"
      className="relative overflow-hidden rounded-[28px] border border-white/85 bg-white px-5 py-10 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-16 md:px-14 lg:py-[72px]"
    >
      <ContourPattern
        strokeColor="#E8ECEE"
        opacity={0.75}
        className="absolute -right-40 -top-24 h-[420px] w-[580px]"
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Architectural image in TiltCard */}
        <FadeInUp className="lg:col-span-6">
          <TiltCard maxTilt={4} glare className="group rounded-[26px]">
            <figure className="vc-shimmer overflow-hidden rounded-[26px] border border-[#E4E4E4] bg-[#F3F5F5] vc-shadow-soft">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={AZENTRIX_IMAGES.digitalArchitecture}
                  alt="Sunlit modern architectural engineering studio reflecting digital architecture"
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/22 via-transparent to-transparent"
                />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-white/85 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#111111] backdrop-blur-md">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#111111]"
                  />
                  Studio Architecture
                </span>
              </div>
              <figcaption className="grid grid-cols-3 divide-x divide-[#EFEFEF] border-t border-[#EFEFEF] bg-white px-4 py-3 font-mono text-[10px] uppercase tracking-[0.1em] text-[#7A7E82] sm:px-5">
                <span className="truncate pr-2 text-[#111111]">
                  Digital Architecture
                </span>
                <span className="vc-tabular truncate px-2 text-center">
                  03 Core Pillars
                </span>
                <span className="truncate pl-2 text-right">A-Zentrix</span>
              </figcaption>
            </figure>
          </TiltCard>
        </FadeInUp>

        {/* Scroll-linked RevealText editorial copy + 3 brand themes */}
        <div className="lg:col-span-6">
          <MicroBadge>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
              01 / About A-Zentrix
            </span>
          </MicroBadge>

          <RevealText
            as="h2"
            text="Complexity distilled into clarity across software, intelligence, and privacy-aware systems."
            className="mt-5 text-[27px] font-normal leading-[1.15] tracking-[-0.03em] sm:text-[34px] lg:text-[36px]"
          />

          <div className="mt-8 divide-y divide-[#EFEFEF] border-y border-[#EFEFEF]">
            {BRAND_THEMES.map((theme, index) => (
              <FadeInUp key={theme.number} delay={0.05 + index * 0.05} distance={14}>
                <div className="group/pillar -mx-2 flex items-baseline gap-4 rounded-xl px-2 py-4 transition-colors duration-200 hover:bg-[#F8FAFA]">
                  <span className="vc-tabular inline-flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-full bg-[#F3F5F5] font-mono text-[10px] font-medium text-[#111111] transition-all duration-300 group-hover/pillar:scale-105 group-hover/pillar:vc-gradient">
                    {theme.number}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[14.5px] font-medium tracking-[-0.01em] text-[#111111] transition-transform duration-200 group-hover/pillar:translate-x-0.5">
                      {theme.title}
                    </h3>
                    <p className="mt-0.5 text-[13px] font-light leading-[1.55] text-[#5E6266]">
                      {theme.caption}
                    </p>
                  </div>
                </div>
              </FadeInUp>
            ))}
          </div>

          <FadeInUp delay={0.18} distance={12}>
            <div className="mt-7">
              <SplitPillButton
                label="More about A-Zentrix"
                href="/about"
                variant="light"
                accentArrow
                size="sm"
              />
            </div>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}
