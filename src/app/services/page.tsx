import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ServicesCapabilities } from "@/components/sections/ServicesCapabilities";
import { MicroBadge, SplitPillButton } from "@/components/ui/Primitives";
import { FadeInUp } from "@/components/ui/RevealText";

export const metadata: Metadata = {
  title: "Services & Solutions | A-Zentrix",
  description:
    "AI & Machine Learning, Custom Software Development, AI-Powered Automation, AI-Powered Analytics, Cloud Solutions, Cybersecurity Services, and Privacy Technology & DPDP Support.",
};

export default function ServicesPage() {
  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
      <PageHero
        eyebrow="Services & Solutions"
        title="Core technology services & expanded privacy direction."
        highlightWord="privacy"
        description="Six core capabilities drawn from azentrix.app alongside high-level privacy technology and DPDP readiness support."
      />

      <ServicesCapabilities showCta={false} />

      <FadeInUp>
        <section className="flex flex-col items-start justify-between gap-6 rounded-[28px] border border-white/80 bg-[#F3F5F5] px-6 py-10 vc-shadow-soft sm:flex-row sm:items-center sm:rounded-[32px] sm:px-10 md:px-14">
          <div className="max-w-2xl">
            <MicroBadge variant="gradient">Scope Note</MicroBadge>
            <h2 className="mt-3 text-[20px] font-normal tracking-[-0.02em] text-[#111111]">
              Privacy Technology &amp; DPDP Support
            </h2>
            <p className="mt-1.5 text-[14px] font-light leading-relaxed text-[#5E6266]">
              DPDP compliance technology is an expanded business direction
              offered as high-level technical support — not legal advice,
              certifications, or regulatory guarantees.
            </p>
          </div>
          <SplitPillButton
            label="Start a Conversation"
            href="/contact"
            variant="dark"
          />
        </section>
      </FadeInUp>
    </div>
  );
}
