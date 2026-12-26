"use client";

import Image from "next/image";
import { MicroBadge, SplitPillButton } from "@/components/ui/Primitives";
import { FadeInUp } from "@/components/ui/RevealText";
import { TiltCard } from "@/components/ui/TiltCard";
import { EXPERTISE_DOMAINS } from "@/data/homepage";

export function TechnologyExpertise({
  showCta = true,
}: {
  showCta?: boolean;
}) {
  return (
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

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {EXPERTISE_DOMAINS.map((domain, idx) => (
          <FadeInUp key={domain.number} delay={idx * 0.06}>
            <TiltCard maxTilt={5} glare className="group h-full rounded-[24px]">
              <article className="flex h-full flex-col overflow-hidden rounded-[24px] border border-[#E8EBEB] bg-[#FAFAFA] transition-colors duration-300 hover:border-[#C5EFBD] hover:bg-white">
                {domain.image && (
                  <div className="vc-shimmer relative aspect-[16/10] w-full overflow-hidden border-b border-[#EFEFEF] bg-[#F3F5F5]">
                    <Image
                      src={domain.image}
                      alt={domain.imageAlt ?? domain.title}
                      fill
                      sizes="(min-width: 768px) 32vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-3.5 top-3.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/92 font-mono text-[10.5px] font-medium text-[#111111] shadow-2xs backdrop-blur-sm">
                      {domain.number}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-[18px] font-medium tracking-[-0.015em] text-[#111111]">
                      {domain.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] font-light leading-relaxed text-[#5E6266]">
                      {domain.caption}
                    </p>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2 border-t border-[#EFEFEF] pt-4">
                    {domain.focus.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-[#E4E4E4] bg-white px-3 py-1 text-[11.5px] text-[#252525]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </TiltCard>
          </FadeInUp>
        ))}
      </div>
    </section>
  );
}
