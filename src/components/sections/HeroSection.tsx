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
  priority = false,
}: {
  card: HeroMarqueeCard;
  onSelect: (tag: string) => void;
  priority?: boolean;
}) {
  const mobileLabel = MOBILE_SHORT_LABELS[card.tag] ?? card.tag;

  return (
    <TiltCard maxTilt={5} glare className={`group w-full shrink-0 ${card.heightClass}`}>
      <div className="vc-shimmer relative h-full w-full overflow-hidden rounded-[22px] border border-white/65 bg-[#ECEEEF] shadow-[0_18px_40px_-20px_rgba(17,17,17,0.2)] ring-1 ring-inset ring-white/40">
        <Image
          src={card.image}
          alt={card.alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 22vw, 48vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/15"
        />

        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-black/40 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-white backdrop-blur-md">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[#C6FC9D]"
          />
          {card.tag}
        </span>

        <button
          type="button"
          onClick={() => onSelect(card.tag)}
          aria-label={`Discuss ${card.tag} concept`}
          className="absolute inset-x-2 bottom-2 flex cursor-pointer items-center justify-between gap-1.5 rounded-full border border-white/15 bg-[#0D0D0D]/88 py-1.5 pl-3 pr-1.5 text-left text-white backdrop-blur-md transition-all duration-200 hover:bg-[#111111] active:scale-[0.97] sm:inset-x-2.5 sm:bottom-2.5 sm:gap-2 sm:pl-3.5"
        >
          <span className="min-w-0 truncate text-[11px] font-normal tracking-[-0.01em] sm:text-[11.5px]">
            <span className="sm:hidden">{mobileLabel}</span>
            <span className="hidden sm:inline">{card.title}</span>
          </span>
          <span className="inline-flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-full bg-white text-[#111111] transition-transform duration-300 group-hover:scale-105 sm:h-7 sm:w-7">
            <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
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
      className="relative overflow-hidden rounded-[28px] border border-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] vc-shadow-soft sm:rounded-[32px]"
    >
      <DynamicGradientWaveShader
        variant="hero"
        className="absolute inset-0 h-full w-full"
      />
      <ContourPattern
        strokeColor="#FFFFFF"
        opacity={0.34}
        className="absolute -left-24 -top-20 h-[520px] w-[720px]"
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-8 px-5 py-7 sm:gap-10 sm:px-10 sm:py-10 lg:grid-cols-12 lg:gap-10 lg:px-14 lg:py-0">
        {/* Left editorial hero copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 lg:py-10 xl:py-14"
        >
          <div className="flex flex-wrap items-center gap-2">
            {HERO_TAGS.map((tag) => (
              <MicroBadge
                key={tag}
                className="border-white/85 bg-white/82 text-[#111111] shadow-[0_2px_10px_-4px_rgba(17,17,17,0.08)] backdrop-blur-md"
              >
                {tag}
              </MicroBadge>
            ))}
          </div>

          <p className="mt-5 inline-flex items-center gap-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#111111]/75 sm:mt-6">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#111111]"
            />
            Intelligence, Engineered.
          </p>

          <h1 className="mt-3 text-[28px] font-normal leading-[1.08] tracking-[-0.036em] text-[#111111] sm:text-[42px] lg:text-[46px] xl:text-[52px]">
            We don&apos;t just build platforms; we design{" "}
            <GradientHighlight
              variant="speechBubble"
              className="my-1 whitespace-nowrap"
            >
              digital ecosystems.
            </GradientHighlight>
          </h1>

          <p className="mt-4 max-w-[500px] text-[14.5px] font-light leading-[1.62] text-[#111111]/85 sm:mt-5 sm:text-[15.5px] xl:text-[16px]">
            Production-grade AI, custom software, intelligent automation, cloud
            architecture, cybersecurity, and DPDP privacy engineering — built to
            turn operational complexity into lasting advantage.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-3.5">
            <SplitPillButton
              label="Explore Portfolio"
              variant="dark"
              href="/portfolio"
            />
            <SplitPillButton
              label="Start a Project"
              variant="light"
              accentArrow
              onClick={() => openEnquiry("Start a Project")}
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3.5 sm:mt-7">
            <IconOrbTrio size="sm" />
            <span className="rounded-full border border-white/60 bg-white/50 px-3 py-1 text-[12px] font-normal text-[#111111]/82 backdrop-blur-sm">
              A Zentrix · Enterprise AI Engineering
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
          className="vc-marquee-pause relative h-[410px] overflow-hidden sm:h-[500px] lg:col-span-6 lg:h-[clamp(510px,calc(100svh-124px),610px)]"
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
                      priority={idx < 2}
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
                      priority={idx < 2}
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
