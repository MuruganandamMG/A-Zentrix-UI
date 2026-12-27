"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUp, Check, Layers, Link2, RotateCcw, ShieldCheck } from "lucide-react";
import { useSiteShell } from "@/components/layout/SiteShell";
import { DynamicGradientWaveShader } from "@/components/three/ClientScenes";
import {
  AzentrixLogo,
  ContourPattern,
  FloatingInfoCard,
  SplitPillButton,
} from "@/components/ui/Primitives";
import { FadeInUp } from "@/components/ui/RevealText";
import { AZENTRIX_IMAGES, NAV_ITEMS, SITE_INFO } from "@/data/homepage";

interface MosaicPhotoProps {
  src: string;
  alt: string;
  aspectClass: string;
}

function MosaicPhoto({ src, alt, aspectClass }: MosaicPhotoProps) {
  return (
    <div
      className={`group relative overflow-hidden rounded-[22px] ${aspectClass} bg-[#E5E7E7] ring-1 ring-inset ring-black/[0.04] transition-shadow duration-500 hover:shadow-[0_18px_36px_-16px_rgba(17,17,17,0.22)]`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 768px) 32vw, 50vw"
        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.05]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.2)_0%,transparent_48%,rgba(198,252,157,0.16)_100%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
    </div>
  );
}

type DomainFeedback = "idle" | "copied" | "top";

export function SiteFooter() {
  const { openEnquiry, replayIntro } = useSiteShell();
  const shouldReduceMotion = useReducedMotion();
  const footerCardRef = useRef<HTMLDivElement | null>(null);
  const mosaicRef = useRef<HTMLDivElement | null>(null);
  const feedbackTimerRef = useRef<number | null>(null);
  const [domainFeedback, setDomainFeedback] = useState<DomainFeedback>("idle");
  const currentYear = useSyncExternalStore(
    () => () => {},
    () => String(new Date().getFullYear()),
    () => "2026",
  );

  const { scrollYProgress: footerLiftProgress } = useScroll({
    target: footerCardRef,
    offset: ["start end", "start 0.72"],
  });

  const smoothFooterLift = useSpring(footerLiftProgress, {
    stiffness: 130,
    damping: 26,
    mass: 0.35,
  });

  const footerLiftY = useTransform(smoothFooterLift, [0, 1], [26, 0]);
  const footerLiftScale = useTransform(smoothFooterLift, [0, 1], [0.98, 1]);

  const { scrollYProgress } = useScroll({
    target: mosaicRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.35,
  });

  const colSlowY = useTransform(smoothProgress, [0, 1], [30, -18]);
  const colMedY = useTransform(smoothProgress, [0, 1], [44, -32]);
  const colFastY = useTransform(smoothProgress, [0, 1], [18, -38]);
  const badgeY = useTransform(smoothProgress, [0, 1], [20, -14]);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current !== null) {
        window.clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

  const handleDomainClick = async (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    event.preventDefault();
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText("https://azentrix.app");
        copied = true;
      }
    } catch {
      copied = false;
    }

    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? "auto" : "smooth",
    });
    setDomainFeedback(copied ? "copied" : "top");

    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
    }
    feedbackTimerRef.current = window.setTimeout(() => {
      setDomainFeedback("idle");
    }, 2200);
  };

  return (
    <footer className="mx-auto w-full max-w-[1440px] px-2.5 pb-5 sm:px-4 lg:px-5">
      <motion.div
        ref={footerCardRef}
        style={
          shouldReduceMotion
            ? undefined
            : { y: footerLiftY, scale: footerLiftScale }
        }
        className="overflow-hidden rounded-[28px] border border-white/85 bg-white ring-1 ring-inset ring-black/[0.05] vc-shadow-soft sm:rounded-[32px]"
      >
        {/* Rounded GradientWaveShader CTA Stage */}
        <div className="relative overflow-hidden border-b border-[#E4E4E4]/70">
          <DynamicGradientWaveShader
            variant="pro"
            className="absolute inset-0 h-full w-full"
          />
          <ContourPattern
            strokeColor="#FFFFFF"
            opacity={0.42}
            className="absolute -right-24 -top-24 h-[420px] w-[560px]"
          />

          <div className="relative z-10 flex flex-col gap-8 px-6 pt-12 pb-10 sm:px-10 sm:pt-16 md:px-14 lg:flex-row lg:items-start lg:justify-between">
            <FadeInUp className="max-w-[660px]">
              <h2 className="text-[32px] font-normal leading-[1.12] tracking-[-0.03em] text-[#111111] sm:text-[42px] md:text-[48px]">
                <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span>Intelligence,</span>
                  <span className="inline-flex items-center gap-1.5 align-middle">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/80 bg-white/85 text-[#111111] sm:h-9 sm:w-9"
                    >
                      <Layers className="h-4 w-4 stroke-[1.55]" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/80 bg-white/85 text-[#111111] sm:h-9 sm:w-9"
                    >
                      <ShieldCheck className="h-4 w-4 stroke-[1.55]" />
                    </span>
                  </span>
                </span>
                <br />
                Engineered for clarity
                <br />— A Zentrix.
              </h2>
            </FadeInUp>

            <FadeInUp
              delay={0.1}
              className="flex max-w-[360px] flex-col items-start gap-5 lg:pt-2"
            >
              <p className="text-[14.5px] font-normal leading-[1.58] text-[#111111]/82">
                We don&apos;t just build platforms; we design digital
                ecosystems across AI, custom software, cloud, security, and
                privacy-aware workflows.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <SplitPillButton
                  variant="dark"
                  label="Start a Conversation"
                  onClick={() => openEnquiry("Footer CTA")}
                />
                <SplitPillButton
                  variant="light"
                  label="Contact Page"
                  href="/contact"
                  accentArrow
                />
              </div>
            </FadeInUp>
          </div>

          {/* 3-Column Scroll-Parallax Mosaic using A-Zentrix's existing images */}
          <div
            ref={mosaicRef}
            className="relative h-[280px] overflow-hidden px-4 pt-2 sm:h-[340px] sm:px-8 md:h-[380px] md:px-12"
          >
            <div className="grid h-full grid-cols-2 items-start gap-3 sm:grid-cols-3 sm:gap-4">
              <motion.div
                style={shouldReduceMotion ? undefined : { y: colSlowY }}
                className="flex flex-col gap-3 pt-10 sm:gap-4 md:pt-12"
              >
                <MosaicPhoto
                  src={AZENTRIX_IMAGES.digitalArchitecture}
                  alt="Sunlit architectural engineering space"
                  aspectClass="aspect-[4/3]"
                />
                <MosaicPhoto
                  src={AZENTRIX_IMAGES.aiAnalytics}
                  alt="Minimalist white and navy analytics columns"
                  aspectClass="aspect-[16/10]"
                />
              </motion.div>

              <motion.div
                style={shouldReduceMotion ? undefined : { y: colMedY }}
                className="flex flex-col gap-3 pt-24 sm:gap-4 md:pt-28"
              >
                <MosaicPhoto
                  src={AZENTRIX_IMAGES.softwareDevelopment}
                  alt="Engineering workspace with laptop wireframes"
                  aspectClass="aspect-[16/10]"
                />
                <MosaicPhoto
                  src={AZENTRIX_IMAGES.privacyGovernance}
                  alt="Translucent frosted glass planes symbolizing privacy"
                  aspectClass="aspect-[4/3]"
                />
              </motion.div>

              <motion.div
                style={shouldReduceMotion ? undefined : { y: colFastY }}
                className="hidden flex-col gap-3 pt-6 sm:flex sm:gap-4 md:pt-8"
              >
                <MosaicPhoto
                  src={AZENTRIX_IMAGES.cloudInfrastructure}
                  alt="Minimalist cloud infrastructure hall"
                  aspectClass="aspect-[4/3]"
                />
                <MosaicPhoto
                  src={AZENTRIX_IMAGES.aiAutomation}
                  alt="Precision curved tracks guiding aligned spheres"
                  aspectClass="aspect-[16/10]"
                />
              </motion.div>
            </div>

            <motion.div
              style={shouldReduceMotion ? undefined : { y: badgeY }}
              className="absolute left-1/2 top-8 z-20 -translate-x-1/2 sm:left-[34%] sm:translate-x-0 md:top-10"
            >
              <FloatingInfoCard
                icon={<Layers className="h-4.5 w-4.5 stroke-[1.6]" />}
                title="Digital Ecosystems"
                subtitle="Enterprise AI & Solution Blueprints"
              />
            </motion.div>
          </div>
        </div>

        {/* Structured Footer Links */}
        <div className="grid grid-cols-1 gap-10 px-6 py-12 sm:px-10 md:px-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div>
              <AzentrixLogo size="lg" />
              <p className="mt-2.5 font-mono text-[10px] tracking-[0.12em] text-[#5E6266]">
                ENGINEERING TOMORROW&apos;S TECHNOLOGY TODAY
              </p>
            </div>
            <p className="mt-4 max-w-sm text-[13.5px] font-light leading-relaxed text-[#5E6266]">
              {SITE_INFO.legalEntity} · Founded {SITE_INFO.foundedYear}. Designing
              intelligent software systems, enterprise automation, and
              privacy-first technology solutions.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-[#5E6266]">
              <span className="rounded-full border border-[#E4E4E4] bg-[#F8F9F9] px-2.5 py-1">
                Startup India
              </span>
              <span className="rounded-full border border-[#E4E4E4] bg-[#F8F9F9] px-2.5 py-1">
                StartupTN
              </span>
              <span className="rounded-full border border-[#E4E4E4] bg-[#F8F9F9] px-2.5 py-1">
                MSME Udyam
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#5E6266]">
                Navigation
              </p>
              <ul className="mt-4 space-y-2.5 text-[13.5px]">
                <li>
                  <Link
                    href="/"
                    className="text-[#252525] transition-colors hover:text-[#111111] hover:underline hover:underline-offset-4"
                  >
                    Home
                  </Link>
                </li>
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[#252525] transition-colors hover:text-[#111111] hover:underline hover:underline-offset-4"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#5E6266]">
                Capabilities
              </p>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#252525]">
                <li>
                  <Link href="/services#service-ai-machine-learning" className="transition-colors hover:text-[#111111] hover:underline hover:underline-offset-4">
                    AI &amp; Machine Learning
                  </Link>
                </li>
                <li>
                  <Link href="/services#service-custom-software" className="transition-colors hover:text-[#111111] hover:underline hover:underline-offset-4">
                    Custom Software
                  </Link>
                </li>
                <li>
                  <Link href="/services#service-ai-automation" className="transition-colors hover:text-[#111111] hover:underline hover:underline-offset-4">
                    AI-Powered Automation
                  </Link>
                </li>
                <li>
                  <Link href="/services#service-ai-analytics" className="transition-colors hover:text-[#111111] hover:underline hover:underline-offset-4">
                    AI-Powered Analytics
                  </Link>
                </li>
                <li>
                  <Link href="/services#service-cloud-solutions" className="transition-colors hover:text-[#111111] hover:underline hover:underline-offset-4">
                    Cloud Solutions
                  </Link>
                </li>
                <li>
                  <Link href="/services#service-cybersecurity" className="transition-colors hover:text-[#111111] hover:underline hover:underline-offset-4">
                    Cybersecurity Services
                  </Link>
                </li>
                <li>
                  <Link href="/services#service-privacy-dpdp" className="transition-colors hover:text-[#111111] hover:underline hover:underline-offset-4">
                    Privacy &amp; DPDP Support
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#5E6266]">
                Connect
              </p>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#252525]">
                <li>
                  <a
                    href={`mailto:${SITE_INFO.businessEmail}`}
                    className="font-medium text-[#111111] transition-colors hover:underline hover:underline-offset-4"
                  >
                    {SITE_INFO.businessEmail}
                  </a>
                </li>
                <li>
                  <Link href="/contact" className="transition-colors hover:text-[#111111] hover:underline hover:underline-offset-4">
                    Business Enquiry Form
                  </Link>
                </li>
                <li>
                  <a
                    href={SITE_INFO.linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#111111] hover:underline hover:underline-offset-4"
                  >
                    LinkedIn
                  </a>
                </li>
                <li className="text-[12px] text-[#5E6266]">
                  {SITE_INFO.businessHours}
                </li>
                <li className="text-[12px] text-[#5E6266]">
                  Replies {SITE_INFO.responseTime.toLowerCase()}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Minimal Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#EFEFEF] px-6 py-5 text-[12.5px] text-[#5E6266] sm:flex-row sm:px-10 md:px-14">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 sm:justify-start">
            <p>&copy; {currentYear} {SITE_INFO.name}. All rights reserved.</p>
            <span className="hidden h-3.5 w-px bg-[#E4E4E4] sm:inline-block" aria-hidden="true" />
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#111111] hover:underline hover:underline-offset-4"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-[#111111] hover:underline hover:underline-offset-4"
            >
              Terms &amp; Conditions
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handleDomainClick}
              title="Copy azentrix.app and scroll to top"
              className="relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[#111111] transition-colors hover:bg-[#F3F5F5]"
            >
              <span>azentrix.app</span>
              <Link2 className="h-3.5 w-3.5 stroke-[1.75] text-[#7A7E82]" />
              <AnimatePresence>
                {domainFeedback !== "idle" && (
                  <motion.span
                    key={domainFeedback}
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: 6, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.94 }}
                    transition={{ type: "spring", stiffness: 460, damping: 28 }}
                    className="pointer-events-none absolute -top-9 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full border border-[#C5EFBD] bg-white/95 px-2.5 py-0.5 text-[11px] font-medium text-[#111111] shadow-[0_10px_24px_-10px_rgba(17,17,17,0.2)] backdrop-blur-md"
                  >
                    {domainFeedback === "copied" ? (
                      <>
                        <Check className="h-3 w-3 stroke-[2.2] text-emerald-600" />
                        <span>Copied · Top</span>
                        <ArrowUp className="h-2.5 w-2.5 stroke-[2.2]" />
                      </>
                    ) : (
                      <>
                        <ArrowUp className="h-3 w-3 stroke-[2.2]" />
                        <span>Top</span>
                      </>
                    )}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <span className="h-3.5 w-px bg-[#E4E4E4]" aria-hidden="true" />

            <button
              type="button"
              onClick={replayIntro}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E4E4E4] bg-[#F8F9F9] px-3 py-1 text-[12px] text-[#252525] transition-all duration-200 hover:border-[#C5EFBD] hover:bg-white active:scale-[0.97]"
            >
              <RotateCcw className="h-3 w-3 stroke-[1.75]" />
              <span>Replay Intro</span>
            </button>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
