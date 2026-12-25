import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { BusinessEnquiryCta } from "@/components/sections/BusinessEnquiryCta";

export const metadata: Metadata = {
  title: "Contact | A-Zentrix",
  description:
    "Start a conversation with A-Zentrix regarding AI, data engineering, custom software development, automation, or DPDP privacy technology.",
};

export default function ContactPage() {
  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
      <PageHero
        eyebrow="Contact A-Zentrix"
        title="Start an engineering conversation."
        highlightWord="conversation."
        description="Share your project context, technical goals, or privacy-engineering requirements."
      />
      <BusinessEnquiryCta />
    </div>
  );
}
