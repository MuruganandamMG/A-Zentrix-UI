import type { Metadata } from "next";
import Image from "next/image";
import { Award, Compass, ExternalLink, Layers, ShieldCheck, Target, Telescope } from "lucide-react";
import { HairlineSweep, SplitEdge } from "@/app/_components/RouteMotion";
import { PageHero } from "@/components/layout/PageHero";
import { WhyAzentrix } from "@/components/sections/WhyAzentrix";
import { MicroBadge, SplitPillButton } from "@/components/ui/Primitives";
import { FadeInUp, RevealText } from "@/components/ui/RevealText";
import { TiltCard } from "@/components/ui/TiltCard";
import {
  AZENTRIX_IMAGES,
  BRAND_THEMES,
  COMPANY_MILESTONES,
  LEADERSHIP,
  SITE_INFO,
} from "@/data/homepage";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "A Zentrix is an MSME Udyam Registered, Startup India & StartupTN recognized AI engineering company building enterprise AI systems, automation, and scalable digital ecosystems.",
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
        eyebrow={`About ${SITE_INFO.name}`}
        title="Intelligence, Engineered."
        highlightWord="Engineered."
        description={SITE_INFO.tagline}
      />

      {/* Company Bio Split Section */}
      <section className="rounded-[28px] border border-white/80 bg-white px-6 py-12 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-16 md:px-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <SplitEdge direction="left" className="lg:col-span-6">
            <TiltCard maxTilt={4} glare className="group rounded-[26px]">
              <div className="vc-shimmer relative aspect-[16/10] w-full overflow-hidden rounded-[26px] border border-[#E4E4E4] bg-[#F3F5F5] vc-shadow-soft">
                <Image
                  src={AZENTRIX_IMAGES.digitalArchitecture}
                  alt="Modern architectural engineering space"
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
                01 / Who We Are · Est. {SITE_INFO.foundedYear}
              </span>
            </MicroBadge>
            <RevealText
              as="h2"
              text="Practical AI engineering for modern organizations."
              className="mt-4 text-[28px] font-normal leading-[1.16] tracking-[-0.025em] sm:text-[34px]"
            />
            <FadeInUp delay={0.08}>
              <p className="mt-4 text-[15px] font-light leading-[1.68] text-[#5E6266]">
                {SITE_INFO.bio}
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

      {/* Mission & Vision */}
      <section className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:gap-6">
        <FadeInUp>
          <div className="flex h-full flex-col justify-between rounded-[28px] border border-white/80 bg-white p-8 vc-shadow-soft sm:rounded-[32px] sm:p-10">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl vc-gradient text-[#111111]">
                <Target className="h-5 w-5 stroke-[1.75]" />
              </span>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#5E6266]">
                Our Mission
              </span>
            </div>
            <p className="mt-6 text-[20px] font-normal leading-[1.35] tracking-[-0.02em] text-[#111111] sm:text-[22px]">
              {SITE_INFO.mission}
            </p>
          </div>
        </FadeInUp>

        <FadeInUp delay={0.06}>
          <div className="flex h-full flex-col justify-between rounded-[28px] border border-white/12 bg-[#0C0D0E] p-8 text-white shadow-[0_24px_60px_-20px_rgba(17,17,17,0.38)] sm:rounded-[32px] sm:p-10">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-[#C6FC9D]">
                <Telescope className="h-5 w-5 stroke-[1.75]" />
              </span>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#C6FC9D]">
                Our Vision
              </span>
            </div>
            <p className="mt-6 text-[20px] font-normal leading-[1.35] tracking-[-0.02em] text-white sm:text-[22px]">
              {SITE_INFO.vision}
            </p>
          </div>
        </FadeInUp>
      </section>

      {/* Leadership & Milestones */}
      <section className="rounded-[28px] border border-white/80 bg-[#F3F5F5] px-6 py-12 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-16 md:px-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <MicroBadge className="bg-white">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                02 / Leadership
              </span>
            </MicroBadge>
            <h2 className="mt-4 text-[26px] font-normal tracking-[-0.025em] text-[#111111] sm:text-[32px]">
              Founder-led engineering.
            </h2>

            <div className="mt-6 space-y-4">
              {LEADERSHIP.map((member) => (
                <div
                  key={member.name}
                  className="flex flex-col gap-5 rounded-[24px] border border-white/85 bg-white p-6 vc-shadow-soft sm:flex-row sm:items-center"
                >
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl vc-gradient font-mono text-[20px] font-semibold tracking-tight text-[#111111]">
                    {member.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-[19px] font-medium tracking-[-0.015em] text-[#111111]">
                          {member.name}
                        </h3>
                        <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#5E6266]">
                          {member.role}
                        </p>
                      </div>
                      <a
                        href={member.linkedIn}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4E4] bg-[#F8F9F9] px-3 py-1 text-[11.5px] font-medium text-[#111111] transition-colors hover:border-[#111111] hover:bg-white"
                      >
                        <span>LinkedIn</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                    <p className="mt-2.5 text-[14px] font-light leading-relaxed text-[#5E6266]">
                      {member.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <MicroBadge className="bg-white">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                03 / Recognition &amp; Milestones
              </span>
            </MicroBadge>
            <h2 className="mt-4 text-[26px] font-normal tracking-[-0.025em] text-[#111111] sm:text-[32px]">
              Verified credentials.
            </h2>

            <ul className="mt-6 space-y-2.5">
              {COMPANY_MILESTONES.map((milestone) => (
                <li
                  key={milestone}
                  className="flex items-center gap-3.5 rounded-[18px] border border-white/85 bg-white px-5 py-3.5 text-[14px] font-medium text-[#111111] vc-shadow-soft"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#111111] text-[#C6FC9D]">
                    <Award className="h-4 w-4 stroke-[1.75]" />
                  </span>
                  <span>{milestone}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Core Brand Themes */}
      <section className="rounded-[28px] border border-white/80 bg-white px-6 py-12 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-16 md:px-14">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#EFEFEF] pb-6 sm:flex-row sm:items-end">
          <div>
            <MicroBadge>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                04 / Design Philosophy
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
                <div className="flex h-full flex-col rounded-[24px] border border-[#E8EBEB] bg-[#FAFAFA] p-7">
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

      <WhyAzentrix />

      {/* Delivery Approach */}
      <section className="rounded-[28px] border border-white/80 bg-white px-6 py-12 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-14 md:px-14">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#EFEFEF] pb-6 sm:flex-row sm:items-end">
          <div>
            <MicroBadge>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                05 / How We Work
              </span>
            </MicroBadge>
            <h2 className="mt-3 text-[26px] font-normal tracking-[-0.025em] text-[#111111] sm:text-[32px]">
              Structured delivery from blueprint to operation.
            </h2>
          </div>
          <SplitPillButton
            label="View Solution Blueprints"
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

      {/* Bottom CTA */}
      <FadeInUp>
        <section className="flex flex-col items-start justify-between gap-6 rounded-[28px] border border-white/80 bg-[#F3F5F5] px-6 py-10 vc-shadow-soft sm:flex-row sm:items-center sm:rounded-[32px] sm:px-10 md:px-14">
          <div className="max-w-2xl">
            <MicroBadge variant="gradient">Start a Conversation</MicroBadge>
            <h2 className="mt-3 text-[21px] font-normal tracking-[-0.02em] text-[#111111]">
              Ready to build your digital ecosystem?
            </h2>
            <p className="mt-1.5 text-[14px] font-light leading-relaxed text-[#5E6266]">
              Reach out to {SITE_INFO.businessEmail} or share your project brief
              directly. We reply {SITE_INFO.responseTime.toLowerCase()}.
            </p>
          </div>
          <SplitPillButton label="Start a Project" href="/contact" variant="dark" />
        </section>
      </FadeInUp>
    </div>
  );
}
