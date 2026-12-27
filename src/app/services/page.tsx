import type { Metadata } from "next";
import { HairlineSweep, ScaleSettle } from "@/app/_components/RouteMotion";
import { PageHero } from "@/components/layout/PageHero";
import { ServiceFaqAccordion } from "@/components/sections/ServiceFaqAccordion";
import { ServicesCapabilities } from "@/components/sections/ServicesCapabilities";
import { MicroBadge, SplitPillButton } from "@/components/ui/Primitives";
import { FadeInUp } from "@/components/ui/RevealText";
import {
  ENGAGEMENT_MODELS,
  SERVICES,
  SITE_INFO,
  TARGET_INDUSTRIES,
} from "@/data/homepage";

export const metadata: Metadata = {
  title: "Services & Solutions",
  description:
    "AI & Machine Learning, Custom Software Development, AI-Powered Automation, AI-Powered Analytics, Cloud Solutions, Cybersecurity Services, and Privacy Technology & DPDP Support.",
};

export default function ServicesPage() {
  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
      <PageHero
        eyebrow="Services & Solutions"
        title="Enterprise AI & software services built for scale."
        highlightWord="scale."
        description="Seven integrated capabilities spanning applied AI, custom platforms, workflow automation, cloud infrastructure, cybersecurity, and DPDP privacy technology."
      />

      {/* Quick Capability Index */}
      <section
        aria-label="Service directory"
        className="rounded-[28px] border border-white/80 bg-[#F3F5F5] px-6 py-8 vc-shadow-soft sm:rounded-[32px] sm:px-10 md:px-14"
      >
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#7A7E82]">
              Capability Directory ({SERVICES.length} Areas)
            </p>
            <p className="mt-1 text-[14px] font-light text-[#5E6266]">
              Explore each discipline below or jump straight to a conversation.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#service-${service.id}`}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm ${
                  service.isExpandedDirection
                    ? "vc-gradient-highlight border-transparent font-medium text-[#111111]"
                    : "border-[#E4E4E4] bg-white text-[#252525] hover:border-[#C5EFBD]"
                }`}
              >
                <span className="font-mono text-[10px] text-[#7A7E82]">
                  {service.number}
                </span>
                <span>{service.title}</span>
              </a>
            ))}
          </div>
        </div>
        <HairlineSweep delay={0.08} className="mt-5" />
      </section>

      <ServicesCapabilities showCta={false} />

      {/* Engagement Models & Pricing Note */}
      <ScaleSettle>
        <section className="relative overflow-hidden rounded-[28px] border border-white/12 bg-[#0C0D0E] px-6 py-12 text-white shadow-[0_28px_72px_-24px_rgba(17,17,17,0.42)] sm:rounded-[32px] sm:px-10 sm:py-14 md:px-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(198,252,157,0.2)_0%,rgba(195,219,236,0.1)_48%,transparent_72%)] blur-2xl"
          />
          <div className="relative z-10">
            <div className="flex flex-col justify-between gap-4 border-b border-white/12 pb-7 lg:flex-row lg:items-end">
              <div>
                <span className="inline-flex items-center rounded-full border border-white/16 bg-white/8 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C6FC9D]">
                  Engagement Models
                </span>
                <h2 className="mt-4 text-[26px] font-normal leading-[1.16] tracking-[-0.025em] text-white sm:text-[32px]">
                  Flexible ways to work together.
                </h2>
                <p className="mt-2 text-[14px] font-light text-white/75">
                  Pricing: {SITE_INFO.pricingNote}
                </p>
              </div>
              <SplitPillButton
                label="Start a Project"
                href="/contact"
                variant="light"
                accentArrow
                size="sm"
              />
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ENGAGEMENT_MODELS.map((model, idx) => (
                <FadeInUp key={model.index} delay={idx * 0.05}>
                  <div className="vc-glass-dark flex h-full flex-col justify-between rounded-[22px] p-6">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/10 font-mono text-[10.5px] text-[#C6FC9D]">
                      {model.index}
                    </span>
                    <div className="mt-6">
                      <h3 className="text-[17.5px] font-normal tracking-[-0.015em] text-white">
                        {model.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] font-light leading-relaxed text-white/75">
                        {model.description}
                      </p>
                    </div>
                  </div>
                </FadeInUp>
              ))}
            </div>
          </div>
        </section>
      </ScaleSettle>

      {/* Target Industries */}
      <section className="rounded-[28px] border border-white/80 bg-[#F3F5F5] px-6 py-10 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-12 md:px-14">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E4E4E4] pb-6 sm:flex-row sm:items-end">
          <div>
            <MicroBadge className="bg-white">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                Industries We Serve
              </span>
            </MicroBadge>
            <h2 className="mt-3 text-[24px] font-normal tracking-[-0.025em] text-[#111111] sm:text-[30px]">
              Tailored to growing teams and enterprises.
            </h2>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-2.5">
          {TARGET_INDUSTRIES.map((industry) => (
            <span
              key={industry}
              className="rounded-full border border-white/90 bg-white px-4 py-2 text-[13.5px] font-normal text-[#111111] vc-shadow-soft"
            >
              {industry}
            </span>
          ))}
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="rounded-[28px] border border-white/80 bg-white px-6 py-12 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-14 md:px-14">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#EFEFEF] pb-6 sm:flex-row sm:items-end">
          <div>
            <MicroBadge>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                FAQ
              </span>
            </MicroBadge>
            <h2 className="mt-3 text-[26px] font-normal tracking-[-0.025em] text-[#111111] sm:text-[32px]">
              Frequently asked questions.
            </h2>
          </div>
          <SplitPillButton
            label="Ask a Question"
            href="/contact"
            variant="light"
            accentArrow
            size="sm"
          />
        </div>

        <ServiceFaqAccordion />
      </section>

      {/* Scope Note & CTA */}
      <FadeInUp>
        <section className="flex flex-col items-start justify-between gap-6 rounded-[28px] border border-white/80 bg-[#F3F5F5] px-6 py-10 vc-shadow-soft sm:flex-row sm:items-center sm:rounded-[32px] sm:px-10 md:px-14">
          <div className="max-w-2xl">
            <MicroBadge variant="gradient">Scope Note</MicroBadge>
            <h2 className="mt-3 text-[20px] font-normal tracking-[-0.02em] text-[#111111]">
              Privacy Technology &amp; DPDP Support
            </h2>
            <p className="mt-1.5 text-[14px] font-light leading-relaxed text-[#5E6266]">
              DPDP compliance technology is offered as engineering and technical
              readiness support alongside your legal counsel — not formal legal
              advice or regulatory certification.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <SplitPillButton
              label="Solution Blueprints"
              href="/portfolio"
              variant="light"
              accentArrow
            />
            <SplitPillButton
              label="Start a Project"
              href="/contact"
              variant="dark"
            />
          </div>
        </section>
      </FadeInUp>
    </div>
  );
}
