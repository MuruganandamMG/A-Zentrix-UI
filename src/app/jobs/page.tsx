import type { Metadata } from "next";
import { Briefcase, CalendarClock, GraduationCap } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { JobsBoard } from "@/components/sections/JobsBoard";
import { SplitPillButton } from "@/components/ui/Primitives";
import { JOB_POSTINGS } from "@/data/careers";
import { SITE_INFO } from "@/data/homepage";

export const metadata: Metadata = {
  title: "Jobs & Open Internships",
  description:
    "Browse open internships and job listings at A Zentrix, including AI & Data Engineering Intern and Sales & Business Development Intern roles.",
};

export default function JobsPage() {
  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
      <PageHero
        eyebrow={`${SITE_INFO.name} · Open Positions`}
        title="Jobs & Internships at A Zentrix."
        highlightWord="Jobs"
        description="Explore current openings posted on our LinkedIn. Filter by team, inspect full role details, and apply directly by email or via the official LinkedIn post."
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/85 bg-white/85 px-3.5 py-1.5 text-[12.5px] font-medium text-[#111111] shadow-[0_2px_10px_-4px_rgba(17,17,17,0.08)]">
            <Briefcase className="h-3.5 w-3.5 stroke-[1.75]" />
            <span>{JOB_POSTINGS.length} Open Roles</span>
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/85 bg-white/85 px-3.5 py-1.5 text-[12.5px] text-[#111111] shadow-[0_2px_10px_-4px_rgba(17,17,17,0.08)]">
            <CalendarClock className="h-3.5 w-3.5 stroke-[1.75]" />
            <span>2–3 Month Internships</span>
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/85 bg-white/85 px-3.5 py-1.5 text-[12.5px] text-[#111111] shadow-[0_2px_10px_-4px_rgba(17,17,17,0.08)]">
            <GraduationCap className="h-3.5 w-3.5 stroke-[1.75]" />
            <span>Open to College Students</span>
          </span>
          <SplitPillButton
            label="About Our Culture"
            href="/careers"
            variant="light"
            accentArrow
            size="sm"
            className="ml-0 sm:ml-1"
          />
        </div>
      </PageHero>

      <JobsBoard />
    </div>
  );
}
