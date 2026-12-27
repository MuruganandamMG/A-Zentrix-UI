import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { MicroBadge } from "@/components/ui/Primitives";
import { SITE_INFO } from "@/data/homepage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy and DPDP Act 2023 data-handling notice for ${SITE_INFO.name} (${SITE_INFO.legalEntity}).`,
};

const SECTIONS = [
  {
    title: "1. Who We Are",
    body: `${SITE_INFO.name} is an ${SITE_INFO.legalEntity} founded in ${SITE_INFO.foundedYear}, recognized under Startup India and registered with StartupTN. We operate ${SITE_INFO.domain} and provide enterprise AI engineering, custom software development, automation, cloud, cybersecurity, and privacy-engineering services.`,
  },
  {
    title: "2. Information We Collect",
    body: "This website does not store form submissions on a third-party marketing database. When you submit an enquiry form and click \"Proceed\", your default email client opens with your message addressed directly to hr@azentrix.app. Any personal information you choose to send (such as your name, work email, organization, and project brief) is processed strictly to respond to your enquiry.",
  },
  {
    title: "3. Analytics & Cookies",
    body: "We use essential browser storage solely to remember your privacy preference and intro display state. With your explicit consent via our preference banner, we load Plausible Analytics — a privacy-first analytics tool that collects aggregated, non-personally-identifiable usage metrics without cross-site tracking cookies.",
  },
  {
    title: "4. Purpose of Processing & Legal Basis",
    body: "Consistent with the Digital Personal Data Protection Act, 2023 (DPDP Act) of India, we process personal data only for lawful, clearly stated purposes — responding to business enquiries, scoping potential engagements, maintaining site security, and meeting legal obligations — based on your consent or legitimate communication.",
  },
  {
    title: "5. Data Retention & Security",
    body: "Enquiry correspondence sent via email is retained only as long as reasonably necessary to respond to your request, manage an active engagement, or satisfy applicable statutory obligations under Indian law. We apply reasonable administrative and technical safeguards to protect correspondence from unauthorized access.",
  },
  {
    title: "6. Third-Party Links",
    body: "Our website links to external services such as LinkedIn. We are not responsible for the privacy practices or content of external websites. Please review their respective privacy policies before sharing personal data.",
  },
  {
    title: "7. Your Rights Under DPDP Act, 2023",
    body: "Where applicable, you may request access to, correction of, or erasure of personal data you have shared with us, or withdraw consent for optional analytics at any time by clearing your browser storage or contacting our Privacy & Grievance Officer below.",
  },
  {
    title: "8. Grievance Officer & Contact",
    body: `For privacy requests, data-related questions, or grievances, contact our Grievance Officer at ${SITE_INFO.privacyEmail}. General business enquiries may be sent to ${SITE_INFO.businessEmail}. We aim to respond ${SITE_INFO.responseTime.toLowerCase()} (${SITE_INFO.businessHours}).`,
  },
  {
    title: "9. Governing Law & Updates",
    body: `This Privacy Policy is governed by the laws of the Republic of India, with jurisdiction in ${SITE_INFO.jurisdiction}. We may update this notice periodically to reflect operational or regulatory changes.`,
  },
] as const;

export default function PrivacyPolicyPage() {
  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
      <PageHero
        eyebrow="Legal & Privacy"
        title="Privacy Policy."
        highlightWord="Privacy"
        description={`DPDP-aligned privacy notice for ${SITE_INFO.name} (${SITE_INFO.legalEntity}).`}
      />

      <article className="rounded-[28px] border border-white/80 bg-white px-6 py-10 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-14 md:px-14">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#EFEFEF] pb-6">
          <MicroBadge variant="gradient">Draft for Legal Review</MicroBadge>
          <p className="font-mono text-[11px] text-[#5E6266]">
            Effective Date: December 2026 · Jurisdiction: {SITE_INFO.jurisdiction}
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
