"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { DynamicAIGlassOrb3D } from "@/components/three/ClientScenes";
import {
  ContourPattern,
  GradientHighlight,
  MicroBadge,
  SplitPillButton,
} from "@/components/ui/Primitives";
import { RevealText } from "@/components/ui/RevealText";
import { TiltCard } from "@/components/ui/TiltCard";
import {
  AiModelWorkbenchMockup,
  CybersecurityPostureMockup,
} from "@/components/visuals/ProductMockups";
import { SERVICES, type ServiceItem } from "@/data/homepage";

function useIsMdUp(): boolean {
  const [isMdUp, setIsMdUp] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setIsMdUp(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return isMdUp;
}

function ServiceSplitCard({
  service,
  index,
  isMdUp,
  prefersReducedMotion,
}: {
  service: ServiceItem;
  index: number;
  isMdUp: boolean;
  prefersReducedMotion: boolean;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [activeAiStage, setActiveAiStage] = useState(0);
  const [orbPulse, setOrbPulse] = useState(0);

  const shouldLift = !prefersReducedMotion;
  const shouldUnfold = isMdUp && !prefersReducedMotion;
  const visualFirst = index % 2 === 1;

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 0.98", "start 0.56"],
  });

  const { scrollYProgress: parallaxProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [16, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.988, 1]);
  const unfoldClip = useTransform(
    scrollYProgress,
    [0.0, 0.72],
    visualFirst
      ? ["inset(0 100% 0 0%)", "inset(0 0% 0 0%)"]
      : ["inset(0 0% 0 100%)", "inset(0 0% 0 0%)"],
  );
  const contentX = useTransform(
    scrollYProgress,
    [0.02, 0.72],
    [visualFirst ? -22 : 22, 0],
  );
  const contentOpacity = useTransform(scrollYProgress, [0.02, 0.48], [0, 1]);
  const contourY = useTransform(parallaxProgress, [0, 1], [-18, 18]);

  const handleAiStage = (idx: number) => {
    setActiveAiStage(idx);
    setOrbPulse((n) => n + 1);
  };

  return (
    <motion.div
      ref={cardRef}
      style={shouldLift ? { y, scale } : undefined}
      className="will-change-transform"
    >
      <article className="group overflow-hidden rounded-[26px] border border-[#E8EBEB] bg-white vc-shadow-soft transition-shadow duration-300 hover:shadow-[0_24px_64px_-22px_rgba(24,36,42,0.14)]">
        <div className="grid grid-cols-1 items-stretch md:grid-cols-12">
          {/* Text Half */}
          <motion.div
            style={shouldUnfold ? { clipPath: unfoldClip } : undefined}
            className={`relative z-10 flex flex-col justify-center bg-white p-6 will-change-[clip-path] sm:p-8 md:col-span-5 lg:p-10 ${
              visualFirst ? "md:order-2" : "md:order-1"
            }`}
          >
            <motion.div
              style={
                shouldUnfold
                  ? { x: contentX, opacity: contentOpacity }
                  : undefined
              }
              className="will-change-transform"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#111111] font-mono text-[10px] font-medium text-white">
                  {service.number}
                </span>
                <MicroBadge
                  variant={service.isExpandedDirection ? "gradient" : "neutral"}
                >
                  {service.category}
                </MicroBadge>
              </div>

              <h3 className="mt-4 text-[22px] font-normal leading-[1.2] tracking-[-0.025em] text-[#111111] sm:text-[26px]">
                {service.title}
              </h3>

              <p className="mt-3 text-[14px] font-light leading-[1.6] text-[#5E6266]">
                {service.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {service.highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#E4E4E4] bg-[#F7F8F8] px-3 py-1 text-[11.5px] text-[#252525]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Visual Half */}
          <div
            className={`relative overflow-hidden bg-[#F3F5F5] p-5 sm:p-7 md:col-span-7 md:p-8 ${
              visualFirst ? "md:order-1" : "md:order-2"
            }`}
          >
            <motion.div
              aria-hidden="true"
              style={shouldLift ? { y: contourY } : undefined}
              className="pointer-events-none absolute -inset-y-6 inset-x-0 will-change-transform"
            >
              <ContourPattern
                className="h-full w-full"
                strokeColor="#FFFFFF"
                opacity={0.9}
              />
            </motion.div>

            <div className="relative z-10 h-full">
              {service.mockup === "ai" && (
                <div className="grid grid-cols-1 items-center gap-5 xl:grid-cols-12">
                  <div className="xl:col-span-7">
                    <AiModelWorkbenchMockup
                      compact
                      activeStage={activeAiStage}
                      onSelectStage={handleAiStage}
                    />
                  </div>
                  <div className="flex flex-col items-center justify-center xl:col-span-5">
                    <div className="relative aspect-square w-full max-w-[208px]">
                      <DynamicAIGlassOrb3D
                        pulseTrigger={orbPulse}
                        className="h-full w-full"
                      />
                    </div>
                    <span className="mt-2 whitespace-nowrap rounded-full border border-white/80 bg-white/88 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#5E6266] backdrop-blur-sm">
                      Stage 0{activeAiStage + 1} · Click Stage
                    </span>
                  </div>
                </div>
              )}

              {service.mockup === "cybersecurity" && (
                <TiltCard maxTilt={3} className="rounded-[22px]">
                  <CybersecurityPostureMockup />
                </TiltCard>
              )}

              {service.image && (
                <TiltCard maxTilt={4} glare className="rounded-[22px]">
                  <div className="vc-shimmer overflow-hidden rounded-[22px] border border-white/80 bg-white vc-shadow-soft">
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.imageAlt ?? service.title}
                        fill
                        sizes="(min-width: 1024px) 52vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                </TiltCard>
              )}
            </div>
          </div>
        </div>
      </article>
    </motion.div>
  );
}

export function ServicesCapabilities({
  showCta = true,
}: {
  showCta?: boolean;
}) {
  const isMdUp = useIsMdUp();
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section
      id="capabilities"
      className="rounded-[28px] border border-white/80 bg-white px-6 py-12 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-16 md:px-14"
    >
      <div className="flex flex-col justify-between gap-6 border-b border-[#EFEFEF] pb-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <MicroBadge>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
              02 / Services &amp; Capabilities
            </span>
          </MicroBadge>
          <h2 className="mt-4 text-[28px] font-normal leading-[1.15] tracking-[-0.028em] text-[#111111] sm:text-[36px]">
            Core engineering capabilities &amp;{" "}
            <GradientHighlight variant="pill">privacy direction.</GradientHighlight>
          </h2>
          <RevealText
            text="Six core capabilities paired with high-level DPDP technology readiness support."
            className="mt-3 text-[15px] font-light leading-relaxed sm:text-[16px]"
          />
        </div>
        {showCta && (
          <SplitPillButton
            label="Full Services Overview"
            href="/services"
            variant="light"
            accentArrow
            size="sm"
          />
        )}
      </div>

      <div className="mt-8 space-y-5 sm:space-y-6">
        {SERVICES.map((service, idx) => (
          <ServiceSplitCard
            key={service.id}
            service={service}
            index={idx}
            isMdUp={isMdUp}
            prefersReducedMotion={prefersReducedMotion}
          />
        ))}
      </div>
    </section>
  );
}
