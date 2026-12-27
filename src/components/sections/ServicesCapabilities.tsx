"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight, ChevronDown, Layers } from "lucide-react";
import { useSiteShell } from "@/components/layout/SiteShell";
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

type ServiceFilterId = "all" | "ai-data" | "platforms-cloud" | "security-privacy";

const SERVICE_FILTERS: readonly {
  id: ServiceFilterId;
  label: string;
  serviceIds?: readonly string[];
}[] = [
  { id: "all", label: "All Capabilities" },
  {
    id: "ai-data",
    label: "AI & Analytics",
    serviceIds: ["ai-machine-learning", "ai-automation", "ai-analytics"],
  },
  {
    id: "platforms-cloud",
    label: "Software & Cloud",
    serviceIds: ["custom-software", "cloud-solutions"],
  },
  {
    id: "security-privacy",
    label: "Security & Privacy",
    serviceIds: ["cybersecurity", "privacy-dpdp"],
  },
];

const SERVICE_ARCHITECTURE_SPECS: Record<
  string,
  { scopeTag: string; layers: readonly { label: string; detail: string }[] }
> = {
  "ai-machine-learning": {
    scopeTag: "Predictive & Decision Systems",
    layers: [
      { label: "Data Readiness", detail: "Structured schema & validation" },
      { label: "Model Layer", detail: "Evaluation & confidence boundaries" },
      { label: "Human Review", detail: "Clear oversight checkpoints" },
    ],
  },
  "custom-software": {
    scopeTag: "Tailored Enterprise Platforms",
    layers: [
      { label: "Interface Layer", detail: "Role-based web workflows" },
      { label: "Domain Core", detail: "Modular API & service logic" },
      { label: "Data Store", detail: "Maintainable relational schemas" },
    ],
  },
  "ai-automation": {
    scopeTag: "Connected Operational Flows",
    layers: [
      { label: "Trigger Events", detail: "Clean intake & routing rules" },
      { label: "Orchestration", detail: "Deterministic + AI-assisted steps" },
      { label: "Audit Trail", detail: "Traceable execution logs" },
    ],
  },
  "ai-analytics": {
    scopeTag: "Clarity Over Noise",
    layers: [
      { label: "Signal Aggregation", detail: "Unified operational sources" },
      { label: "Visual Hierarchy", detail: "Decision-focused views" },
      { label: "Reporting", detail: "Structured stakeholder exports" },
    ],
  },
  "cloud-solutions": {
    scopeTag: "Resilient Infrastructure",
    layers: [
      { label: "Foundation", detail: "Containerized & reproducible setup" },
      { label: "Scaling", detail: "Predictable workload allocation" },
      { label: "Observability", detail: "Health & uptime visibility" },
    ],
  },
  cybersecurity: {
    scopeTag: "Proactive Defense Posture",
    layers: [
      { label: "Identity & Access", detail: "Least-privilege boundaries" },
      { label: "Threat Detection", detail: "Anomaly & posture monitoring" },
      { label: "Verification", detail: "Security-aware release checks" },
    ],
  },
  "privacy-dpdp": {
    scopeTag: "Engineering Support · Not Legal Advice",
    layers: [
      { label: "Notice Clarity", detail: "Plain-language user disclosures" },
      { label: "Consent Controls", detail: "Granular preference interfaces" },
      { label: "Data Minimization", detail: "Purpose-scoped system design" },
    ],
  },
};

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
  isArrived,
  onEnquire,
}: {
  service: ServiceItem;
  index: number;
  isMdUp: boolean;
  prefersReducedMotion: boolean;
  isArrived: boolean;
  onEnquire: (context: string) => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [activeAiStage, setActiveAiStage] = useState(0);
  const [orbPulse, setOrbPulse] = useState(0);
  const [selectedHighlight, setSelectedHighlight] = useState<string>(
    service.highlights[0] ?? "",
  );
  const [specOpen, setSpecOpen] = useState(false);

  const shouldLift = !prefersReducedMotion;
  const shouldUnfold = isMdUp && !prefersReducedMotion;
  const visualFirst = index % 2 === 1;
  const spec = SERVICE_ARCHITECTURE_SPECS[service.id];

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
      id={`service-${service.id}`}
      style={shouldLift ? { y, scale } : undefined}
      className="scroll-mt-24 will-change-transform"
    >
      <article
        className={`group overflow-hidden rounded-[26px] border bg-white transition-all duration-500 ${
          isArrived
            ? "border-[#8CE878]/70 ring-2 ring-[#8CE878]/85 shadow-[0_24px_64px_-18px_rgba(140,232,120,0.35)]"
            : "border-[#E4E7EA] vc-shadow-soft hover:border-[#C5EFBD] hover:shadow-[0_24px_64px_-22px_rgba(24,36,42,0.14)]"
        }`}
      >
        <div className="grid grid-cols-1 items-stretch md:grid-cols-12">
          {/* Text Half */}
          <motion.div
            style={shouldUnfold ? { clipPath: unfoldClip } : undefined}
            className={`relative z-10 flex flex-col justify-between bg-white p-6 will-change-[clip-path] sm:p-8 md:col-span-5 lg:p-10 ${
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
                {spec && (
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#5E6266]">
                    {spec.scopeTag}
                  </span>
                )}
              </div>

              <h3 className="mt-4 text-[22px] font-normal leading-[1.2] tracking-[-0.025em] text-[#111111] sm:text-[26px]">
                {service.title}
              </h3>

              <p className="mt-3 text-[14px] font-light leading-[1.6] text-[#4A4E52]">
                {service.summary}
              </p>

              {/* Interactive capability highlight pills */}
              <div
                className="mt-5 flex flex-wrap gap-2"
                role="group"
                aria-label={`${service.title} focus areas`}
              >
                {service.highlights.map((item) => {
                  const isActive = selectedHighlight === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setSelectedHighlight(item)}
                      aria-pressed={isActive}
                      className={`cursor-pointer rounded-full border px-3 py-1 text-[11.5px] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                        isActive
                          ? "border-[#111111] bg-[#111111] font-medium text-white shadow-[0_6px_16px_-8px_rgba(17,17,17,0.38)]"
                          : "border-[#E4E4E4] bg-[#F7F8F8] text-[#252525] hover:border-[#C5EFBD] hover:bg-white"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>

              {/* Expandable architecture scope drawer */}
              {spec && (
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => setSpecOpen((prev) => !prev)}
                    aria-expanded={specOpen}
                    className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.09em] text-[#111111] transition-colors hover:text-[#4A4E52] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
                  >
                    <Layers className="h-3.5 w-3.5 text-[#4A4E52]" />
                    <span>{specOpen ? "Hide Architecture Scope" : "Inspect Architecture Scope"}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        specOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {specOpen && (
                      <motion.div
                        initial={
                          prefersReducedMotion
                            ? false
                            : { opacity: 0, height: 0 }
                        }
                        animate={{ opacity: 1, height: "auto" }}
                        exit={
                          prefersReducedMotion
                            ? undefined
                            : { opacity: 0, height: 0 }
                        }
                        transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-3 grid grid-cols-1 gap-2 rounded-2xl border border-[#E8EBEB] bg-[#F8FAFA] p-3">
                          {spec.layers.map((layer, lIdx) => (
                            <div
                              key={layer.label}
                              className="flex items-center justify-between gap-3 rounded-xl bg-white px-3 py-2 text-[12px] shadow-[0_1px_2px_rgba(17,17,17,0.03)]"
                            >
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-[10px] text-[#7A7E82]">
                                  0{lIdx + 1}
                                </span>
                                <span className="font-medium text-[#111111]">
                                  {layer.label}
                                </span>
                              </div>
                              <span className="text-right font-light text-[#5E6266]">
                                {layer.detail}
                              </span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>

            {/* Card Action Row */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#EFEFEF] pt-4">
              <span className="text-[11.5px] font-light text-[#5E6266]">
                Focus:{" "}
                <strong className="font-medium text-[#111111]">
                  {selectedHighlight}
                </strong>
              </span>
              <button
                type="button"
                onClick={() => onEnquire(service.title)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#111111] bg-[#111111] px-3.5 py-1.5 text-[11.5px] font-medium text-white transition-all duration-200 hover:bg-[#252525] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] active:scale-[0.97]"
              >
                <span>Discuss Capability</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#C6FC9D]" />
              </button>
            </div>
          </motion.div>

          {/* Visual Half */}
          <div
            className={`relative flex items-center overflow-hidden bg-[#F3F5F5] p-5 sm:p-7 md:col-span-7 md:p-8 ${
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

            <div className="relative z-10 w-full">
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
                    <span className="mt-2 whitespace-nowrap rounded-full border border-white/80 bg-white/92 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#4A4E52] shadow-2xs backdrop-blur-sm">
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
                  <div className="vc-shimmer overflow-hidden rounded-[22px] border border-white/90 bg-white ring-1 ring-black/[0.04] vc-shadow-soft">
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECEFF2]">
                      <Image
                        src={service.image}
                        alt={service.imageAlt ?? service.title}
                        fill
                        sizes="(min-width: 1024px) 52vw, 100vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/45 via-black/15 to-transparent px-4 pb-3 pt-8">
                        <span className="rounded-full bg-white/92 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#111111] backdrop-blur-sm">
                          {service.number} · {service.title}
                        </span>
                      </div>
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
  const { openEnquiry, scrollToId } = useSiteShell();
  const isMdUp = useIsMdUp();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeFilter, setActiveFilter] = useState<ServiceFilterId>("all");
  const [arrivedServiceId, setArrivedServiceId] = useState<string | null>(null);
  const arriveTimerRef = useRef<number | null>(null);

  const filteredServices = useMemo(() => {
    const filter = SERVICE_FILTERS.find((f) => f.id === activeFilter);
    if (!filter || !filter.serviceIds) return SERVICES;
    return SERVICES.filter((s) => filter.serviceIds?.includes(s.id));
  }, [activeFilter]);

  const scrollToService = (id: string) => {
    const targetId = `service-${id}`;
    if (activeFilter !== "all") {
      setActiveFilter("all");
    }
    let attempts = 0;
    const attemptScroll = () => {
      if (document.getElementById(targetId)) {
        scrollToId(targetId);
        return;
      }
      attempts += 1;
      if (attempts < 30) {
        requestAnimationFrame(attemptScroll);
      }
    };
    requestAnimationFrame(attemptScroll);
  };

  useEffect(() => {
    const onArrive = (event: Event) => {
      const customEvent = event as CustomEvent<{ id?: string }>;
      const targetId = customEvent.detail?.id;
      if (!targetId) return;

      setArrivedServiceId(targetId);
      if (arriveTimerRef.current !== null) {
        window.clearTimeout(arriveTimerRef.current);
      }
      arriveTimerRef.current = window.setTimeout(() => {
        setArrivedServiceId(null);
        arriveTimerRef.current = null;
      }, 900);
    };

    window.addEventListener("azentrix:service-arrive", onArrive);
    return () => {
      window.removeEventListener("azentrix:service-arrive", onArrive);
      if (arriveTimerRef.current !== null) {
        window.clearTimeout(arriveTimerRef.current);
        arriveTimerRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const ensureTargetVisible = () => {
      if (window.location.hash.startsWith("#service-")) {
        setActiveFilter("all");
      }
    };
    ensureTargetVisible();
    window.addEventListener("hashchange", ensureTargetVisible);
    return () => window.removeEventListener("hashchange", ensureTargetVisible);
  }, []);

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

      {/* Interactive Filter & Quick-Jump Bar */}
      <div className="mt-6 flex flex-col gap-4 border-b border-[#EFEFEF] pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter service capabilities"
        >
          {SERVICE_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            const count = filter.serviceIds
              ? filter.serviceIds.length
              : SERVICES.length;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`relative cursor-pointer rounded-full border px-4 py-1.5 text-[12px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
                  isActive
                    ? "border-[#111111] text-white"
                    : "border-[#E4E4E4] bg-[#F8F9F9] text-[#252525] hover:border-[#C5EFBD] hover:bg-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="services-filter-pill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 30 }
                    }
                    className="absolute inset-0 -z-0 rounded-full bg-[#111111]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <span>{filter.label}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? "text-[#C6FC9D]" : "text-[#7A7E82]"
                    }`}
                  >
                    {count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Quick-Jump Capability Index */}
        <div
          className="flex flex-wrap items-center gap-1.5"
          aria-label="Jump to capability"
        >
          <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.08em] text-[#7A7E82]">
            Jump:
          </span>
          {SERVICES.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => scrollToService(service.id)}
              title={service.title}
              className="cursor-pointer rounded-full border border-[#E4E4E4] bg-white px-2.5 py-1 font-mono text-[10px] text-[#252525] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
            >
              {service.number}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeFilter}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
          className="mt-8 space-y-5 sm:space-y-6"
        >
          {filteredServices.map((service, idx) => (
            <ServiceSplitCard
              key={service.id}
              service={service}
              index={idx}
              isMdUp={isMdUp}
              prefersReducedMotion={prefersReducedMotion}
              isArrived={
                arrivedServiceId === `service-${service.id}` ||
                arrivedServiceId === service.id
              }
              onEnquire={openEnquiry}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
