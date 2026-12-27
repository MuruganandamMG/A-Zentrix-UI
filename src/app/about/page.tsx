import type { Metadata } from "next";
import Image from "next/image";
import { Compass, Layers, ShieldCheck } from "lucide-react";
import {
  HairlineSweep,
  SplitEdge,
} from "@/app/_components/RouteMotion";
import { PageHero } from "@/components/layout/PageHero";
import { WhyAzentrix } from "@/components/sections/WhyAzentrix";
import { MicroBadge, SplitPillButton } from "@/components/ui/Primitives";
import { FadeInUp, RevealText } from "@/components/ui/RevealText";
import { TiltCard } from "@/components/ui/TiltCard";
import { AZENTRIX_IMAGES, BRAND_THEMES } from "@/data/homepage";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Intelligence, Engineered. Learn about A-Zentrix's focus on digital architecture, software ecosystems, AI, cloud, cybersecurity, and privacy technology.",
};

const DELIVERY_PILLARS = [
  {
    step: "01",
    title: "Architecture & Discovery",
    description:
      "We map operational workflows, data boundaries, and integration points before writing application code.",
    Icon: Compass,
  },
  {
    step: "02",
    title: "Connected Engineering",
    description:
      "Custom software, AI workflows, analytics, and cloud foundations are built as one cohesive digital ecosystem.",
    Icon: Layers,
  },
  {
    step: "03",
    title: "Security & Privacy Alignment",
    description:
      "Security-aware design and DPDP-aligned transparency concepts are embedded early rather than bolted on.",
    Icon: ShieldCheck,
  },
] as const;

export default function AboutPage() {
  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
      <PageHero
        eyebrow="About A-Zentrix"
        title="Intelligence, Engineered."
        highlightWord="Engineered."
        description="We don't just build platforms; we design digital ecosystems — complexity distilled into clarity."
      />

      {/* Brand Focus Split Section */}
      <section className="rounded-[28px] border border-white/80 bg-white px-6 py-12 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-16 md:px-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <SplitEdge direction="left" className="lg:col-span-6">
            <TiltCard maxTilt={4} glare className="group rounded-[26px]">
              <div className="vc-shimmer relative aspect-[16/10] w-full overflow-hidden rounded-[26px] border border-[#E4E4E4] bg-[#F3F5F5] vc-shadow-soft">
                <Image
                  src={AZENTRIX_IMAGES.digitalArchitecture}
                  alt="Sunlit architectural engineering space"
                  fill
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </TiltCard>
          </SplitEdge>

          <SplitEdge direction="right" delay={0.06} className="lg:col-span-6">
            <MicroBadge>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                01 / Brand Focus
              </span>
            </MicroBadge>
            <RevealText
              as="h2"
              text="Cohesive technology across core digital disciplines."
              className="mt-4 text-[28px] font-normal leading-[1.16] tracking-[-0.025em] sm:text-[34px]"
            />
            <FadeInUp delay={0.08}>
              <p className="mt-4 text-[15px] font-light leading-[1.65] text-[#5E6266]">
                A-Zentrix works across AI &amp; Machine Learning, Custom
                Software Development, AI-Powered Automation, AI-Powered
                Analytics, Cloud Solutions, and Cybersecurity Services —
                alongside an expanding direction in privacy-focused DPDP
                compliance technology.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <SplitPillButton
                  label="Explore Services"
                  href="/services"
                  variant="dark"
                  size="sm"
                />
                <SplitPillButton
                  label="Technology Stack"
                  href="/technology"
                  variant="light"
                  accentArrow
                  size="sm"
                />
              </div>
            </FadeInUp>
          </SplitEdge>
        </div>
      </section>

      {/* Core Brand Themes */}
      <section className="rounded-[28px] border border-white/80 bg-[#F3F5F5] px-6 py-12 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-16 md:px-14">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#E4E4E4] pb-6 sm:flex-row sm:items-end">
          <div>
            <MicroBadge className="bg-white">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                02 / Design Philosophy
              </span>
            </MicroBadge>
            <h2 className="mt-3 text-[26px] font-normal tracking-[-0.025em] text-[#111111] sm:text-[32px]">
              Three themes that shape every system.
            </h2>
          </div>
          <p className="max-w-md text-[13.5px] font-light text-[#5E6266]">
            Practical engineering balanced with calm, readable interfaces.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {BRAND_THEMES.map((theme, idx) => (
            <FadeInUp key={theme.number} delay={idx * 0.06}>
              <TiltCard maxTilt={5} glare className="h-full rounded-[24px]">
                <div className="flex h-full flex-col rounded-[24px] border border-white/80 bg-white p-7 vc-shadow-soft">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#111111] font-mono text-[10.5px] font-medium text-white">
                    {theme.number}
                  </span>
                  <div className="mt-7">
                    <h3 className="text-[19px] font-medium tracking-[-0.015em] text-[#111111]">
                      {theme.title}
                    </h3>
                    <p className="mt-2 text-[14px] font-light leading-relaxed text-[#5E6266]">
                      {theme.caption}
                    </p>
                  </div>
                </div>
              </TiltCard>
            </FadeInUp>
          ))}
        </div>
      </section>

      {/* Dark contrast section from homepage system */}
      <WhyAzentrix />

      {/* Delivery Approach */}
      <section className="rounded-[28px] border border-white/80 bg-white px-6 py-12 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-14 md:px-14">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#EFEFEF] pb-6 sm:flex-row sm:items-end">
          <div>
            <MicroBadge>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                03 / How We Work
              </span>
            </MicroBadge>
            <h2 className="mt-3 text-[26px] font-normal tracking-[-0.025em] text-[#111111] sm:text-[32px]">
              Structured delivery from blueprint to operation.
            </h2>
          </div>
          <SplitPillButton
            label="View Conceptual Work"
            href="/portfolio"
            variant="light"
            accentArrow
            size="sm"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {DELIVERY_PILLARS.map(({ step, title, description, Icon }, idx) => (
            <FadeInUp key={step} delay={idx * 0.06}>
              <div className="flex h-full flex-col justify-between rounded-[22px] border border-[#E8EBEB] bg-[#FAFAFA] p-6 transition-colors duration-300 hover:border-[#C5EFBD] hover:bg-white">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl vc-gradient text-[#111111]">
                      <Icon className="h-4.5 w-4.5 stroke-[1.75]" />
                    </span>
                    <span className="font-mono text-[11px] font-medium text-[#7A7E82]">
                      {step}
                    </span>
                  </div>
                  <HairlineSweep delay={idx * 0.08} className="mt-5" />
                </div>
                <div className="mt-5">
                  <h3 className="text-[18px] font-medium tracking-[-0.015em] text-[#111111]">
                    {title}
                  </h3>
                  <p className="mt-2 text-[13.5px] font-light leading-relaxed text-[#5E6266]">
                    {description}
                  </p>
                </div>
              </div>
            </FadeInUp>
          ))}
        </div>
      </section>

      {/* Honest Transparency & CTA Band */}
      <FadeInUp>
        <section className="flex flex-col items-start justify-between gap-6 rounded-[28px] border border-white/80 bg-[#F3F5F5] px-6 py-10 vc-shadow-soft sm:flex-row sm:items-center sm:rounded-[32px] sm:px-10 md:px-14">
          <div className="max-w-2xl">
            <MicroBadge variant="gradient">Transparent Scope</MicroBadge>
            <h2 className="mt-3 text-[21px] font-normal tracking-[-0.02em] text-[#111111]">
              Ready to discuss your digital ecosystem?
            </h2>
            <p className="mt-1.5 text-[14px] font-light leading-relaxed text-[#5E6266]">
              Verified company milestones and leadership profiles will be
              published once confirmed. In the meantime, explore our services or
              start an engineering conversation directly.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <SplitPillButton label="Contact Us" href="/contact" variant="dark" />
          </div>
        </section>
      </FadeInUp>
    </div>
  );
}
