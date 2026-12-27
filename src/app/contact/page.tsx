import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { MicroBadge, SplitPillButton } from "@/components/ui/Primitives";
import { FadeInUp } from "@/components/ui/RevealText";
import { ContactEnquirySection } from "./ContactEnquirySection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with A Zentrix regarding Enterprise AI, custom software development, workflow automation, cloud infrastructure, or DPDP privacy technology.",
};

export default function ContactPage() {
  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
      <PageHero
        eyebrow="Contact A Zentrix"
        title="Start a project."
        highlightWord="project."
        description="Share your goals, technical context, or privacy-engineering requirements — we respond within 1 business day."
      />

      <ContactEnquirySection />

      <FadeInUp>
        <section className="flex flex-col items-start justify-between gap-6 rounded-[28px] border border-white/80 bg-[#F3F5F5] px-6 py-10 vc-shadow-soft sm:flex-row sm:items-center sm:rounded-[32px] sm:px-10 md:px-14">
          <div className="max-w-xl">
            <MicroBadge className="bg-white">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                Explore First
              </span>
            </MicroBadge>
            <h2 className="mt-3 text-[21px] font-normal tracking-[-0.02em] text-[#111111]">
              Review our capabilities and conceptual demonstrations.
            </h2>
            <p className="mt-1.5 text-[14px] font-light text-[#5E6266]">
              Browse service areas, interactive UI concepts, and our engineering
              stack before scoping your initiative.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <SplitPillButton
              label="Services"
              href="/services"
              variant="light"
              accentArrow
            />
            <SplitPillButton
              label="Portfolio"
              href="/portfolio"
              variant="light"
              accentArrow
            />
            <SplitPillButton
              label="Technology"
              href="/technology"
              variant="dark"
            />
          </div>
        </section>
      </FadeInUp>
    </div>
  );
}
