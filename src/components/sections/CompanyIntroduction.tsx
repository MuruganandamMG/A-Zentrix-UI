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
      className="relative overflow-hidden rounded-[28px] border border-white/80 bg-white px-6 py-12 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-16 md:px-14"
    >
      <ContourPattern
        strokeColor="#E8ECEE"
        opacity={0.7}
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
              </div>
              <figcaption className="flex items-center justify-between border-t border-[#EFEFEF] bg-white px-5 py-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[#7A7E82]">
                <span>Digital Architecture</span>
                <span>A-Zentrix</span>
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
            className="mt-5 text-[28px] font-normal leading-[1.16] tracking-[-0.028em] sm:text-[34px] lg:text-[36px]"
          />

          <FadeInUp delay={0.08}>
            <div className="mt-8 divide-y divide-[#EFEFEF] border-y border-[#EFEFEF]">
              {BRAND_THEMES.map((theme) => (
                <div
                  key={theme.number}
                  className="flex items-baseline gap-4 py-4"
                >
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F3F5F5] font-mono text-[10px] font-medium text-[#111111]">
                    {theme.number}
                  </span>
                  <div>
                    <h3 className="text-[14.5px] font-medium tracking-[-0.01em] text-[#111111]">
                      {theme.title}
                    </h3>
                    <p className="mt-0.5 text-[13px] font-light text-[#5E6266]">
                      {theme.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>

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
