import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarClock,
  Compass,
  GraduationCap,
  Layers,
  Mail,
  Rocket,
  ShieldCheck,
  Users,
} from "lucide-react";
import { DarkElevation, HairlineSweep } from "@/app/_components/RouteMotion";
import { PageHero } from "@/components/layout/PageHero";
import { MicroBadge, SplitPillButton } from "@/components/ui/Primitives";
import { FadeInUp, RevealText } from "@/components/ui/RevealText";
import { TiltCard } from "@/components/ui/TiltCard";
import {
  buildGeneralApplicationMailtoUrl,
  CAREER_VALUES,
  HIRING_STEPS,
  JOB_POSTINGS,
} from "@/data/careers";
import { SITE_INFO } from "@/data/homepage";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Build with A Zentrix. Explore internship opportunities across AI & Data Engineering and Sales & Business Development for college students.",
};

const WHY_JOIN = [
  {
    index: "01",
    title: "Real-World Challenges",
    description:
      "Contribute directly to AI, data, engineering, client engagement, and market growth initiatives rather than theoretical exercises.",
    Icon: Rocket,
  },
  {
    index: "02",
    title: "Cross-Functional Learning",
    description:
      "Work across technical and business perspectives to understand how modern enterprise AI products go from concept to market.",
    Icon: Users,
  },
  {
    index: "03",
    title: "Focused 2–3 Month Cohorts",
    description:
      "Structured internships open to college students with clear goals, mentorship, and practical portfolio outcomes.",
    Icon: CalendarClock,
  },
  {
    index: "04",
    title: "Recognized Startup Momentum",
    description:
      "Join an MSME Udyam Registered, Startup India & StartupTN recognized AI engineering company founded in 2024.",
    Icon: ShieldCheck,
  },
] as const;

const VALUE_ICONS = [Compass, Layers, GraduationCap] as const;

export default function CareersPage() {
  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
      <PageHero
        eyebrow={`Careers at ${SITE_INFO.name}`}
        title="Build with A-Zentrix."
        highlightWord="A-Zentrix."
        description="Innovate. Collaborate. Grow. Work on real-world engineering and business challenges with a team engineering tomorrow's technology today."
      >
        <div className="flex flex-wrap items-center gap-3">
          <SplitPillButton
            label={`View Open Jobs (${JOB_POSTINGS.length})`}
            href="/jobs"
            variant="dark"
          />
          <SplitPillButton
            label="General Application"
            href={buildGeneralApplicationMailtoUrl()}
            variant="light"
            accentArrow
          />
        </div>
      </PageHero>

      {/* Innovate. Collaborate. Grow. */}
      <section className="rounded-[28px] border border-white/80 bg-white px-6 py-12 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-16 md:px-14">
        <div className="flex flex-col justify-between gap-4 border-b border-[#EFEFEF] pb-8 lg:flex-row lg:items-end">
          <div>
            <MicroBadge>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                01 / Our Culture
              </span>
            </MicroBadge>
            <RevealText
              as="h2"
              text="Innovate. Collaborate. Grow."
              className="mt-4 text-[28px] font-normal leading-[1.16] tracking-[-0.025em] sm:text-[36px]"
            />
          </div>
          <p className="max-w-md text-[14.5px] font-light leading-relaxed text-[#5E6266]">
            Every internship at {SITE_INFO.name} is designed to give curious
            college students hands-on ownership and meaningful exposure to AI
            and business growth.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CAREER_VALUES.map((value, idx) => {
            const Icon = VALUE_ICONS[idx] ?? Compass;
            return (
              <FadeInUp key={value.index} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-[24px] border border-[#E4E4E4] bg-[#FAFAFA] p-6 transition-colors duration-300 hover:border-[#C5EFBD] hover:bg-white sm:p-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl vc-gradient text-[#111111]">
                        <Icon className="h-5 w-5 stroke-[1.75]" />
                      </span>
                      <span className="font-mono text-[11px] text-[#7A7E82]">
                        {value.index}
                      </span>
                    </div>
                    <h3 className="mt-6 text-[22px] font-normal tracking-[-0.02em] text-[#111111]">
                      {value.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] font-light leading-relaxed text-[#5E6266]">
                      {value.caption}
                    </p>
                  </div>
                </div>
              </FadeInUp>
            );
          })}
        </div>
      </section>

      {/* Featured Open Roles Preview */}
      <section className="rounded-[28px] border border-white/80 bg-[#F3F5F5] px-6 py-12 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-16 md:px-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <MicroBadge className="bg-white">
              <span className="h-1.5 w-1.5 rounded-full bg-[#111111]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                02 / We&apos;re Hiring
              </span>
            </MicroBadge>
            <RevealText
              as="h2"
              text="Current internship openings."
              className="mt-4 text-[28px] font-normal leading-[1.16] tracking-[-0.025em] sm:text-[36px]"
            />
          </div>
          <SplitPillButton
            label="Browse All Jobs"
            href="/jobs"
            variant="dark"
            size="sm"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
          {JOB_POSTINGS.map((job, idx) => (
            <FadeInUp key={job.id} delay={idx * 0.08}>
              <TiltCard maxTilt={3} glare className="h-full rounded-[26px]">
                <article className="vc-bento-card flex h-full flex-col overflow-hidden rounded-[26px] sm:flex-row">
                  <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden bg-[#E5E7E7] sm:aspect-auto sm:w-[200px] md:w-[220px]">
                    <Image
                      src={job.posterImage}
                      alt={job.posterAlt}
                      fill
                      sizes="(min-width: 640px) 220px, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full vc-gradient-highlight px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#111111]">
                          {job.status}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#5E6266]">
                          {job.department}
                        </span>
                      </div>
                      <h3 className="mt-3 text-[20px] font-normal leading-snug tracking-[-0.02em] text-[#111111]">
                        {job.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] font-light leading-relaxed text-[#5E6266]">
                        {job.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[12px] text-[#252525]">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarClock className="h-3.5 w-3.5 stroke-[1.75] text-[#5E6266]" />
                          {job.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <GraduationCap className="h-3.5 w-3.5 stroke-[1.75] text-[#5E6266]" />
                          {job.eligibility}
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#EFEFEF] pt-4">
                      <Link
                        href={`/jobs#${job.id}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 text-[12.5px] font-medium text-white transition-colors hover:bg-[#252525]"
                      >
                        <span>View Role</span>
                        <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.75]" />
                      </Link>
                      <a
                        href={job.linkedInUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[12.5px] text-[#5E6266] transition-colors hover:text-[#111111] hover:underline hover:underline-offset-4"
                      >
                        <span>LinkedIn Post</span>
                        <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.75]" />
                      </a>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </FadeInUp>
          ))}
        </div>
      </section>

      {/* Dark Contrast: Why Build With A Zentrix */}
      <section className="relative overflow-hidden rounded-[28px] border border-white/12 bg-[#0C0D0E] px-6 py-12 text-white shadow-[0_28px_72px_-24px_rgba(17,17,17,0.42)] sm:rounded-[32px] sm:px-10 sm:py-16 md:px-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(198,252,157,0.18)_0%,rgba(195,219,236,0.08)_50%,transparent_72%)] blur-2xl"
        />
        <div className="relative z-10">
          <div className="flex flex-col justify-between gap-4 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
            <div>
              <span className="inline-flex items-center rounded-full border border-white/16 bg-white/8 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C6FC9D]">
                03 / Why A Zentrix
              </span>
              <h2 className="mt-4 text-[28px] font-normal leading-[1.16] tracking-[-0.025em] text-white sm:text-[36px]">
                Designed for builders who want real ownership.
              </h2>
            </div>
            <p className="max-w-sm text-[14px] font-light leading-relaxed text-white/70">
              {SITE_INFO.legalEntity} · Est. {SITE_INFO.foundedYear} · Building
              practical AI and digital ecosystems.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_JOIN.map(({ index, title, description, Icon }, idx) => (
              <DarkElevation key={index} delay={idx * 0.06}>
                <div className="vc-glass-dark flex h-full flex-col justify-between rounded-[22px] p-6">
                  <div>
                    <HairlineSweep
                      delay={idx * 0.08}
                      className="mb-5 bg-white/15"
                    />
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-[#C6FC9D]">
                        <Icon className="h-4.5 w-4.5 stroke-[1.75]" />
                      </span>
                      <span className="font-mono text-[10.5px] text-white/55">
                        {index}
                      </span>
                    </div>
                    <h3 className="mt-5 text-[18px] font-normal leading-snug tracking-[-0.015em] text-white">
                      {title}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] font-light leading-relaxed text-white/72">
                      {description}
                    </p>
                  </div>
                </div>
              </DarkElevation>
            ))}
          </div>
        </div>
      </section>

      {/* How Hiring Works */}
      <section className="rounded-[28px] border border-white/80 bg-white px-6 py-12 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-16 md:px-14">
        <div className="max-w-2xl">
          <MicroBadge>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
              04 / Hiring Process
            </span>
          </MicroBadge>
          <RevealText
            as="h2"
            text="A simple, transparent path to joining."
            className="mt-4 text-[28px] font-normal leading-[1.16] tracking-[-0.025em] sm:text-[34px]"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HIRING_STEPS.map((item, idx) => (
            <FadeInUp key={item.step} delay={idx * 0.06}>
              <div className="flex h-full flex-col justify-between rounded-[22px] border border-[#E4E4E4] bg-[#FAFAFA] p-6">
                <div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full vc-gradient font-mono text-[11px] font-medium text-[#111111]">
                    {item.step}
                  </span>
                  <h3 className="mt-5 text-[17px] font-normal tracking-[-0.015em] text-[#111111]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] font-light leading-relaxed text-[#5E6266]">
                    {item.description}
                  </p>
                </div>
              </div>
            </FadeInUp>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-[24px] border border-[#C5EFBD]/80 bg-[#F4FBF1] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="text-[20px] font-normal tracking-[-0.02em] text-[#111111]">
              Ready to take the next step?
            </h3>
            <p className="mt-1.5 text-[14px] font-light text-[#252525]">
              Explore open internships on our Jobs page or email{" "}
              <a
                href={`mailto:${SITE_INFO.businessEmail}`}
                className="font-medium underline underline-offset-4"
              >
                {SITE_INFO.businessEmail}
              </a>
              .
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <SplitPillButton label="Open Jobs Page" href="/jobs" variant="dark" />
            <a
              href={buildGeneralApplicationMailtoUrl()}
              className="inline-flex items-center gap-2 rounded-full border border-[#111111]/[0.12] bg-white px-5 py-2.5 text-[13px] text-[#111111] transition-colors hover:border-[#111111]"
            >
              <Mail className="h-4 w-4 stroke-[1.75]" />
              <span>Email HR</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
