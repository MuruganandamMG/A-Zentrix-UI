import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { SiteShell } from "@/components/layout/SiteShell";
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
  metadataBase: new URL("https://azentrix.app"),
  title: {
    default: "A-Zentrix — Engineering Tomorrow's Technology Today",
    template: "%s — A-Zentrix",
  },
  description:
    "A-Zentrix designs digital ecosystems across AI, custom software, automation, analytics, cloud, cybersecurity, and privacy-focused DPDP technology.",
  keywords: [
    "A-Zentrix",
    "AI & Machine Learning",
    "Custom Software Development",
    "AI-Powered Automation",
    "AI-Powered Analytics",
    "Cloud Solutions",
    "Cybersecurity Services",
    "DPDP Privacy Technology",
  ],
  openGraph: {
    title: "A-Zentrix — Engineering Tomorrow's Technology Today",
    description:
      "Digital ecosystems across AI, custom software, automation, analytics, cloud, cybersecurity, and privacy-focused DPDP technology.",
    type: "website",
    siteName: "A-Zentrix",
  },
  twitter: {
    card: "summary_large_image",
    title: "A-Zentrix — Engineering Tomorrow's Technology Today",
    description:
      "Digital ecosystems across AI, custom software, automation, analytics, cloud, cybersecurity, and privacy-focused DPDP technology.",
  },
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
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
