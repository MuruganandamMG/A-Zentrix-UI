"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useSiteShell } from "@/components/layout/SiteShell";
import { DynamicGradientWaveShader } from "@/components/three/ClientScenes";
import {
  ContourPattern,
  GradientHighlight,
  IconOrbTrio,
  MicroBadge,
  SplitPillButton,
} from "@/components/ui/Primitives";
import { TiltCard } from "@/components/ui/TiltCard";
import {
  HERO_MARQUEE_CARDS,
  HERO_TAGS,
  type HeroMarqueeCard,
} from "@/data/homepage";

const LEFT_COLUMN_CARDS = HERO_MARQUEE_CARDS.slice(0, 3);
const RIGHT_COLUMN_CARDS = HERO_MARQUEE_CARDS.slice(3, 6);

const MOBILE_SHORT_LABELS: Record<string, string> = {
  "Digital Architecture": "Architecture",
  "AI Analytics": "AI Analytics",
  "Custom Software": "Software",
  "AI Automation": "Automation",
  "Cloud Solutions": "Cloud",
  "Privacy & DPDP": "Privacy",
};

function HeroMarqueeTile({
  card,
  onSelect,
}: {
  card: HeroMarqueeCard;
  onSelect: (tag: string) => void;
}) {
  const mobileLabel = MOBILE_SHORT_LABELS[card.tag] ?? card.tag;

  return (
    <TiltCard maxTilt={5} glare className={`group w-full shrink-0 ${card.heightClass}`}>
      <div className="vc-shimmer relative h-full w-full overflow-hidden rounded-[22px] border border-white/55 bg-[#ECEEEF] shadow-[0_18px_40px_-20px_rgba(17,17,17,0.18)]">
        <Image
          src={card.image}
          alt={card.alt}
          fill
          sizes="(min-width: 1024px) 22vw, 48vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/48 via-black/10 to-black/10"
        />

        <span className="absolute left-3 top-3 rounded-full border border-white/40 bg-black/38 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-white backdrop-blur-md">
          Conceptual Preview
        </span>

        <button
          type="button"
          onClick={() => onSelect(card.tag)}
          aria-label={`Discuss ${card.tag} concept`}
          className="absolute inset-x-2 bottom-2 flex cursor-pointer items-center justify-between gap-1.5 rounded-full bg-[#0D0D0D]/88 py-1.5 pl-3 pr-1.5 text-left text-white backdrop-blur-md transition-all duration-200 hover:bg-[#111111] active:scale-[0.97] sm:inset-x-2.5 sm:bottom-2.5 sm:gap-2 sm:pl-3.5"
        >
          <span className="min-w-0 truncate text-[11px] font-normal tracking-[-0.01em] sm:text-[11.5px]">
            <span className="sm:hidden">{mobileLabel}</span>
            <span className="hidden sm:inline">{card.title}</span>
          </span>
          <span className="inline-flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-full bg-white text-[#111111] transition-transform duration-300 group-hover:scale-105 sm:h-7 sm:w-7">
            <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.75]" />
          </span>
        </button>
      </div>
    </TiltCard>
  );
}

export function HeroSection() {
  const { openEnquiry, isIntroOpen } = useSiteShell();
  const isReady = !isIntroOpen;

  return (
    <section
      id="top"
      className="relative overflow-hidden rounded-[28px] border border-white/80 vc-shadow-soft sm:rounded-[32px]"
    >
      <DynamicGradientWaveShader
        variant="hero"
        className="absolute inset-0 h-full w-full"
      />
      <ContourPattern
        strokeColor="#FFFFFF"
        opacity={0.42}
        className="absolute -left-24 -top-20 h-[520px] w-[720px]"
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-10 px-6 py-10 sm:px-10 sm:py-12 lg:grid-cols-12 lg:gap-10 lg:px-14 lg:py-0">
        {/* Left editorial hero copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 lg:py-16 xl:py-20"
        >
          <div className="flex flex-wrap items-center gap-2">
            {HERO_TAGS.map((tag) => (
              <MicroBadge
                key={tag}
                className="border-white/80 bg-white/80 text-[#111111]"
              >
                {tag}
              </MicroBadge>
            ))}
          </div>

          <p className="mt-6 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#111111]/72">
            Intelligence, Engineered.
          </p>

          <h1 className="mt-3 text-[29px] font-normal leading-[1.1] tracking-[-0.035em] text-[#111111] sm:text-[44px] lg:text-[50px]">
            We don&apos;t just build platforms; we design{" "}
            <GradientHighlight
              variant="speechBubble"
              className="my-1 whitespace-nowrap"
            >
              digital ecosystems.
            </GradientHighlight>
          </h1>

          <p className="mt-5 max-w-lg text-[15px] font-light leading-[1.6] text-[#111111]/82 sm:text-[16px]">
            AI, custom software, automation, analytics, cloud, cybersecurity,
            and privacy-focused DPDP technology — complexity distilled into
            clarity.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <SplitPillButton
              label="Explore Portfolio"
              variant="dark"
              href="/portfolio"
            />
            <SplitPillButton
              label="Discuss a Project"
              variant="light"
              accentArrow
              onClick={() => openEnquiry("Hero CTA")}
            />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <IconOrbTrio size="sm" />
            <span className="text-[12.5px] font-normal text-[#111111]/82">
              Conceptual showcase · Zero fabricated clients or metrics
            </span>
          </div>
        </motion.div>

        {/* Right dual-column infinite vertical marquee with true alpha mask fade */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 11%, black 89%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 11%, black 89%, transparent 100%)",
          }}
          className="vc-marquee-pause relative h-[430px] overflow-hidden sm:h-[520px] lg:col-span-6 lg:h-[600px]"
        >
          <div className="grid h-full grid-cols-2 gap-3.5 sm:gap-4">
            <div className="overflow-hidden">
              <div
                className="vc-marquee-up flex flex-col gap-3.5 pb-3.5 sm:gap-4 sm:pb-4"
                style={{ ["--vc-marquee-duration" as string]: "26s" }}
              >
                {[...LEFT_COLUMN_CARDS, ...LEFT_COLUMN_CARDS].map(
                  (card, idx) => (
                    <HeroMarqueeTile
                      key={`left-${card.id}-${idx}`}
                      card={card}
                      onSelect={(tag) => openEnquiry(tag)}
                    />
                  ),
                )}
              </div>
            </div>

            <div className="overflow-hidden">
              <div
                className="vc-marquee-down flex flex-col gap-3.5 pb-3.5 sm:gap-4 sm:pb-4"
                style={{ ["--vc-marquee-duration" as string]: "30s" }}
              >
                {[...RIGHT_COLUMN_CARDS, ...RIGHT_COLUMN_CARDS].map(
                  (card, idx) => (
                    <HeroMarqueeTile
                      key={`right-${card.id}-${idx}`}
                      card={card}
                      onSelect={(tag) => openEnquiry(tag)}
                    />
                  ),
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
