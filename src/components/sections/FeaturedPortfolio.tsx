"use client";

import Image from "next/image";
import { DynamicOrbitalHub3D } from "@/components/three/ClientScenes";
import {
  ContourPattern,
  GradientHighlight,
  MicroBadge,
  SplitPillButton,
} from "@/components/ui/Primitives";
import { FadeInUp } from "@/components/ui/RevealText";
import { TiltCard } from "@/components/ui/TiltCard";
import { ConsentGovernanceMockup } from "@/components/visuals/ProductMockups";
import { PORTFOLIO_PREVIEWS } from "@/data/homepage";

export function FeaturedPortfolio() {
  // Put the lead DPDP card first full-width so the remaining 2 cards sit balanced side-by-side
  const orderedPreviews = [
    PORTFOLIO_PREVIEWS[1],
    PORTFOLIO_PREVIEWS[0],
    PORTFOLIO_PREVIEWS[2],
  ];

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden rounded-[28px] border border-white/80 bg-[#F3F5F5] px-6 py-12 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-16 md:px-14"
    >
      <ContourPattern
        strokeColor="#FFFFFF"
        opacity={0.75}
        className="absolute -left-32 -top-24 h-[440px] w-[620px]"
      />

      <div className="relative z-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E4E4E4] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <MicroBadge className="bg-white/90">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                03 / Conceptual Portfolio
              </span>
            </MicroBadge>
            <h2 className="mt-4 text-[28px] font-normal leading-[1.15] tracking-[-0.028em] text-[#111111] sm:text-[36px]">
              Visual demonstrations &amp;{" "}
              <GradientHighlight variant="pill">system concepts.</GradientHighlight>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <p className="text-[12.5px] font-normal text-[#5E6266]">
              All items below are conceptual demonstrations — not completed
              client projects.
            </p>
            <SplitPillButton
              label="Explore Portfolio Showcase"
              href="/portfolio"
              variant="dark"
              size="sm"
            />
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {orderedPreviews.map((item, idx) => {
            const isLead = idx === 0;
            return (
              <FadeInUp
                key={item.id}
                delay={idx * 0.06}
                className={isLead ? "lg:col-span-12" : "lg:col-span-6"}
              >
                <TiltCard
                  maxTilt={isLead ? 2.5 : 4}
                  glare
                  className="group h-full rounded-[26px]"
                >
                  <article
                    className={`overflow-hidden rounded-[26px] border border-white/80 bg-white vc-shadow-soft ${
                      isLead
                        ? "grid grid-cols-1 items-center lg:grid-cols-12"
                        : "flex h-full flex-col"
                    }`}
                  >
                    <div
                      className={
                        isLead
                          ? "bg-[linear-gradient(125deg,rgba(198,252,157,0.2)_0%,rgba(197,239,189,0.22)_48%,rgba(195,219,236,0.24)_100%)] p-6 sm:p-8 lg:col-span-7"
                          : "p-4 pb-0"
                      }
                    >
                      {item.mockup === "consent" && <ConsentGovernanceMockup />}

                      {item.mockup === "ecosystem" && item.image && (
                        <div className="vc-shimmer relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-[#E4E4E4] bg-[#F3F5F5]">
                          <Image
                            src={item.image}
                            alt={item.imageAlt ?? item.title}
                            fill
                            sizes="(min-width: 1024px) 44vw, 100vw"
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.68)_0%,rgba(255,255,255,0.18)_55%,rgba(17,17,17,0.16)_100%)]" />
                          <DynamicOrbitalHub3D className="absolute inset-0 h-full w-full opacity-95" />
                        </div>
                      )}

                      {!item.mockup && item.image && (
                        <div className="vc-shimmer relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-[#E4E4E4] bg-[#F3F5F5]">
                          <Image
                            src={item.image}
                            alt={item.imageAlt ?? item.title}
                            fill
                            sizes="(min-width: 1024px) 44vw, 100vw"
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          />
                        </div>
                      )}
                    </div>

                    <div
                      className={
                        isLead
                          ? "p-6 sm:p-8 lg:col-span-5"
                          : "flex flex-1 flex-col justify-between p-6"
                      }
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#5E6266]">
                            {item.category}
                          </span>
                          <MicroBadge variant={isLead ? "gradient" : "neutral"}>
                            {item.label}
                          </MicroBadge>
                        </div>
                        <h3 className="mt-3.5 text-[21px] font-normal leading-[1.24] tracking-[-0.02em] text-[#111111]">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-[14px] font-light leading-[1.6] text-[#5E6266]">
                          {item.summary}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-2 border-t border-[#EFEFEF] pt-4">
                        {item.highlights.map((h) => (
                          <span
                            key={h}
                            className="rounded-full bg-[#F3F5F5] px-3 py-1 text-[11.5px] text-[#252525]"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </FadeInUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
