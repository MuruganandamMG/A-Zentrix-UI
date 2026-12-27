import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { MicroBadge } from "@/components/ui/Primitives";
import { SITE_INFO } from "@/data/homepage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions governing use of ${SITE_INFO.domain} operated by ${SITE_INFO.name}.`,
};

const SECTIONS = [
  {
    title: "1. Acceptance of Terms",
    body: `By accessing or using ${SITE_INFO.domain}, operated by ${SITE_INFO.name} (${SITE_INFO.legalEntity}), you agree to be bound by these Terms & Conditions. If you do not agree, please discontinue use of the website.`,
  },
  {
    title: "2. Informational Content & Solution Blueprints",
    body: "Materials presented on this website — including service descriptions, executive briefings, Solution Blueprints, and internal R&D prototypes — are provided for general informational and illustrative purposes. They do not constitute binding commercial proposals, warranties, or legal advice.",
  },
  {
    title: "3. Privacy Technology & DPDP Support Disclaimer",
    body: "Any DPDP-related content, workflows, or interface patterns showcased by A Zentrix represent engineering and technical readiness support only. They do not constitute formal legal advice, statutory compliance opinions, or government certification. Organizations should consult qualified legal counsel regarding regulatory compliance.",
  },
  {
    title: "4. Intellectual Property",
    body: "All trademarks, brand marks, logos, interface designs, written content, graphics, and source code displayed on this website are the intellectual property of A Zentrix or its respective licensors unless otherwise noted. Unauthorized reproduction, redistribution, or commercial reuse is prohibited without prior written consent.",
  },
  {
    title: "5. Project Engagements",
    body: "Specific software engineering, AI, consulting, and support engagements are governed exclusively by separate written agreements (such as a Statement of Work, Master Services Agreement, or Non-Disclosure Agreement) signed by both parties.",
  },
  {
    title: "6. Limitation of Liability",
    body: "To the maximum extent permitted by applicable law in India, A Zentrix shall not be liable for any indirect, incidental, special, or consequential damages arising out of your use of, or inability to use, this website or reliance on informational materials published herein.",
  },
  {
    title: "7. Governing Law & Jurisdiction",
    body: `These Terms & Conditions are governed by and construed in accordance with the laws of the Republic of India. Any disputes arising from or relating to the use of this website shall be subject to the exclusive jurisdiction of the competent courts in ${SITE_INFO.jurisdiction}.`,
  },
  {
    title: "8. Contact",
    body: `Questions regarding these Terms & Conditions may be directed to ${SITE_INFO.businessEmail} or ${SITE_INFO.privacyEmail} during business hours (${SITE_INFO.businessHours}).`,
  },
] as const;

export default function TermsPage() {
  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
      <PageHero
        eyebrow="Legal Terms"
        title="Terms & Conditions."
        highlightWord="Terms"
        description={`Terms governing use of ${SITE_INFO.domainLabel} operated by ${SITE_INFO.name}.`}
      />

      <article className="rounded-[28px] border border-white/80 bg-white px-6 py-10 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-14 md:px-14">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#EFEFEF] pb-6">
          <MicroBadge variant="gradient">Draft for Legal Review</MicroBadge>
          <p className="font-mono text-[11px] text-[#5E6266]">
            Effective Date: December 2026 · Governing Law: Republic of India
          </p>
        </div>

        <div className="max-w-3xl space-y-8">
          {SECTIONS.map((sec) => (
            <section key={sec.title}>
              <h2 className="text-[19px] font-medium tracking-[-0.015em] text-[#111111]">
                {sec.title}
              </h2>
              <p className="mt-2 text-[14.5px] font-light leading-[1.7] text-[#4A4E52]">
                {sec.body}
              </p>
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}
