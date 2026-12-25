import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/layout/PageHero";
import { MicroBadge, SplitPillButton } from "@/components/ui/Primitives";
import { FadeInUp, RevealText } from "@/components/ui/RevealText";
import { TiltCard } from "@/components/ui/TiltCard";
import { AZENTRIX_IMAGES, BRAND_THEMES } from "@/data/homepage";

export const metadata: Metadata = {
  title: "About Us | A-Zentrix",
  description:
    "Intelligence, Engineered. Learn about A-Zentrix's focus on digital architecture, software ecosystems, AI, cloud, cybersecurity, and privacy technology.",
};

export default function AboutPage() {
  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
      <PageHero
        eyebrow="About A-Zentrix"
        title="Intelligence, Engineered."
        highlightWord="Engineered."
        description="We don't just build platforms; we design digital ecosystems — complexity distilled into clarity."
      />

      <section className="rounded-[28px] border border-white/80 bg-white px-6 py-12 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-16 md:px-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <FadeInUp className="lg:col-span-6">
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
          </FadeInUp>

          <div className="lg:col-span-6">
            <MicroBadge>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                Brand Focus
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
            </FadeInUp>
          </div>
        </div>
      </section>

      <section className="rounded-[28px] border border-white/80 bg-[#F3F5F5] px-6 py-12 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-16 md:px-14">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {BRAND_THEMES.map((theme, idx) => (
            <FadeInUp key={theme.number} delay={idx * 0.06}>
              <TiltCard maxTilt={5} glare className="h-full rounded-[24px]">
                <div className="flex h-full flex-col justify-between rounded-[24px] border border-white/80 bg-white p-7 vc-shadow-soft">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#111111] font-mono text-[10.5px] font-medium text-white">
                    {theme.number}
                  </span>
                  <div className="mt-8">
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

      <FadeInUp>
        <section className="flex flex-col items-start justify-between gap-6 rounded-[28px] border border-white/80 bg-white px-6 py-10 vc-shadow-soft sm:flex-row sm:items-center sm:rounded-[32px] sm:px-10 md:px-14">
          <div>
            <MicroBadge variant="gradient">Pending Confirmation</MicroBadge>
            <h2 className="mt-3 text-[21px] font-normal tracking-[-0.02em] text-[#111111]">
              Company History &amp; Leadership
            </h2>
            <p className="mt-1.5 max-w-xl text-[14px] font-light text-[#5E6266]">
              Verified company milestones and leadership profiles are pending
              confirmation and will be added once supplied.
            </p>
          </div>
          <SplitPillButton label="Contact Us" href="/contact" variant="dark" />
        </section>
      </FadeInUp>
    </div>
  );
}
