import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { SiteShell } from "@/components/layout/SiteShell";
import { SITE_INFO } from "@/data/homepage";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_INFO.domain),
  title: {
    default: `${SITE_INFO.name} — ${SITE_INFO.tagline}`,
    template: `%s — ${SITE_INFO.name}`,
  },
  description:
    "A Zentrix is an AI engineering company designing intelligent software systems, enterprise automation, cloud foundations, cybersecurity, and privacy-first DPDP solutions.",
  keywords: [
    "A Zentrix",
    "Enterprise AI",
    "AI & Machine Learning",
    "Agentic AI",
    "Custom Software Development",
    "AI-Powered Automation",
    "AI-Powered Analytics",
    "Cloud Solutions",
    "Cybersecurity Services",
    "DPDP Privacy Technology",
  ],
  openGraph: {
    title: `${SITE_INFO.name} — ${SITE_INFO.tagline}`,
    description:
      "AI engineering company designing intelligent software systems, enterprise automation, cloud solutions, cybersecurity, and privacy-first DPDP technology.",
    type: "website",
    siteName: SITE_INFO.name,
    url: SITE_INFO.domain,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_INFO.name} — ${SITE_INFO.tagline}`,
    description:
      "AI engineering company designing intelligent software systems, enterprise automation, cloud solutions, cybersecurity, and privacy-first DPDP technology.",
  },
};

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_INFO.name,
  url: SITE_INFO.domain,
  logo: `${SITE_INFO.domain}/brand/azentrix-logo.png`,
  foundingDate: String(SITE_INFO.foundedYear),
  description: SITE_INFO.bio,
  email: SITE_INFO.businessEmail,
  sameAs: [SITE_INFO.linkedIn],
  founder: {
    "@type": "Person",
    name: "Mohamed Arfeen A S",
    jobTitle: "Founder & CEO",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: SITE_INFO.businessEmail,
    },
    {
      "@type": "ContactPoint",
      contactType: "privacy",
      email: SITE_INFO.privacyEmail,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} ${ibmPlexMono.variable} h-full`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full bg-[#E2E3E6] text-[#111111] antialiased"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_JSON_LD),
          }}
        />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
