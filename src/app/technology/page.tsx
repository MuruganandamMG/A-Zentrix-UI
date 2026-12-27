import type { Metadata } from "next";
import {
  BarChart3,
  BookOpen,
  Bot,
  Box,
  Braces,
  Brain,
  Cloud,
  Code2,
  Coffee,
  Cpu,
  Database,
  Eye,
  FileCode2,
  Flame,
  FlaskConical,
  GitBranch,
  GitCommitHorizontal,
  Globe,
  HardDrive,
  LayoutGrid,
  Link2,
  Network,
  Palette,
  ScanFace,
  Server,
  Shield,
  Smile,
  Sparkles,
  Terminal,
  Wind,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { MarqueeBand } from "@/components/sections/MarqueeBand";
import { TechnologyExpertise } from "@/components/sections/TechnologyExpertise";
import { MicroBadge, SplitPillButton } from "@/components/ui/Primitives";
import { FadeInUp } from "@/components/ui/RevealText";
import { EcosystemOrbitalShowcase } from "@/components/visuals/EcosystemOrbitalShowcase";
import { TECH_STACK_CATEGORIES, type TechStackItem } from "@/data/homepage";

export const metadata: Metadata = {
  title: "Technology & Expertise",
  description:
    "Structured capability domains spanning AI, automation, analytics, custom software, cloud infrastructure, cybersecurity, and privacy direction.",
};

const TECH_ICON_MAP: Record<TechStackItem["icon"], LucideIcon> = {
  sparkles: Sparkles,
  brain: Brain,
  bot: Bot,
  network: Network,
  book: BookOpen,
  terminal: Terminal,
  link: Link2,
  "git-branch": GitBranch,
  smile: Smile,
  flame: Flame,
  cpu: Cpu,
  eye: Eye,
  "scan-face": ScanFace,
  "bar-chart": BarChart3,
  code: Code2,
  database: Database,
  braces: Braces,
  coffee: Coffee,
  "file-code": FileCode2,
  palette: Palette,
  zap: Zap,
  flask: FlaskConical,
  layout: LayoutGrid,
  wind: Wind,
  globe: Globe,
  server: Server,
  box: Box,
  "git-commit": GitCommitHorizontal,
  github: GitBranch,
  shield: Shield,
  "hard-drive": HardDrive,
  cloud: Cloud,
};

export default function TechnologyPage() {
  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
      <PageHero
        eyebrow="Technology & Expertise"
        title="Structured capability domains."
        highlightWord="domains."
        description="Interactive ecosystem overview spanning A-Zentrix's services and core engineering stack — kept concise and honest."
      />

      <MarqueeBand />

      <EcosystemOrbitalShowcase />

      {/* Full Stack Matrix */}
      <section className="rounded-[28px] border border-white/80 bg-[#F3F5F5] px-6 py-12 vc-shadow-soft sm:rounded-[32px] sm:px-10 sm:py-14 md:px-14">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#E4E4E4] pb-6 lg:flex-row lg:items-end">
          <div>
            <MicroBadge className="bg-white">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                Engineering Stack
              </span>
            </MicroBadge>
            <h2 className="mt-3 text-[26px] font-normal tracking-[-0.025em] text-[#111111] sm:text-[32px]">
              Core languages, AI frameworks &amp; infrastructure.
            </h2>
          </div>
          <p className="max-w-md text-[13.5px] font-light text-[#5E6266]">
            Click any category in the marquee or orbital map above for an
            interactive view, or scan the full stack below.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {TECH_STACK_CATEGORIES.map((category, idx) => (
            <FadeInUp key={category.id} delay={idx * 0.05}>
              <div className="flex h-full flex-col justify-between rounded-[24px] border border-white/80 bg-white p-6 vc-shadow-soft sm:p-7">
                <div>
                  <div className="flex items-start justify-between gap-3 sm:items-center">
                    <h3 className="min-w-0 text-[19px] font-medium tracking-[-0.015em] text-[#111111]">
                      {category.label}
                    </h3>
                    <MicroBadge
                      variant="gradient"
                      className="shrink-0 whitespace-nowrap"
                    >
                      {category.items.length} Tools
                    </MicroBadge>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {category.items.map((item) => {
                      const Icon = TECH_ICON_MAP[item.icon];
                      return (
                        <li
                          key={item.name}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4E4] bg-[#F7F8F8] px-3 py-1.5 text-[12px] text-[#252525] transition-colors hover:border-[#C5EFBD] hover:bg-white"
                        >
                          <Icon
                            className="h-3.5 w-3.5 shrink-0 stroke-[1.75]"
                            style={{ color: item.accent }}
                          />
                          <span>{item.name}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </FadeInUp>
          ))}
        </div>
      </section>

      <TechnologyExpertise showCta={false} />

      {/* Bottom CTA */}
      <FadeInUp>
        <section className="flex flex-col items-start justify-between gap-6 rounded-[28px] border border-white/80 bg-[#F3F5F5] px-6 py-10 vc-shadow-soft sm:flex-row sm:items-center sm:rounded-[32px] sm:px-10 md:px-14">
          <div className="max-w-xl">
            <MicroBadge variant="gradient">Architecture Enquiry</MicroBadge>
            <h2 className="mt-3 text-[21px] font-normal tracking-[-0.02em] text-[#111111]">
              Planning an AI, software, or cloud initiative?
            </h2>
            <p className="mt-1.5 text-[14px] font-light text-[#5E6266]">
              Explore how these domains align with our services or start a
              technical conversation.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <SplitPillButton
              label="Explore Services"
              href="/services"
              variant="light"
              accentArrow
            />
            <SplitPillButton
              label="Contact Us"
              href="/contact"
              variant="dark"
            />
          </div>
        </section>
      </FadeInUp>
    </div>
  );
}
