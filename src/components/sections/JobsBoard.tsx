"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  CalendarClock,
  GraduationCap,
  Mail,
  Search,
  Sparkles,
} from "lucide-react";
import {
  buildGeneralApplicationMailtoUrl,
  JOB_DEPARTMENTS,
  JOB_POSTINGS,
  type JobDepartmentId,
  type JobPosting,
} from "@/data/careers";
import { SITE_INFO } from "@/data/homepage";
import { MicroBadge, SplitPillButton } from "@/components/ui/Primitives";
import { TiltCard } from "@/components/ui/TiltCard";
import { JobApplicationModal } from "@/components/sections/JobApplicationModal";

const PILL_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 34,
  mass: 0.8,
};

export function JobsBoard() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedDept, setSelectedDept] = useState<JobDepartmentId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeJob, setActiveJob] = useState<JobPosting | null>(null);

  // Support deep linking from /careers#ai-data-engineering-intern
  useEffect(() => {
    const hash = window.location.hash.replace("#", "").trim();
    if (!hash) return;
    const matched = JOB_POSTINGS.find((job) => job.id === hash);
    if (matched) {
      const target = document.getElementById(matched.id);
      if (target) {
        target.scrollIntoView({
          behavior: shouldReduceMotion ? "auto" : "smooth",
          block: "center",
        });
      }
    }
  }, [shouldReduceMotion]);

  const filteredJobs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return JOB_POSTINGS.filter((job) => {
      const matchesDept =
        selectedDept === "all" || job.departmentId === selectedDept;
      if (!matchesDept) return false;
      if (!query) return true;
      return (
        job.title.toLowerCase().includes(query) ||
        job.department.toLowerCase().includes(query) ||
        job.summary.toLowerCase().includes(query) ||
        job.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    });
  }, [selectedDept, searchQuery]);

  const countForDept = (deptId: JobDepartmentId) => {
    if (deptId === "all") return JOB_POSTINGS.length;
    return JOB_POSTINGS.filter((j) => j.departmentId === deptId).length;
  };

  return (
    <>
      <section className="space-y-4 sm:space-y-5 lg:space-y-6">
        {/* Filter & Search Bar */}
        <div className="rounded-[28px] border border-white/80 bg-[#F3F5F5] p-5 vc-shadow-soft sm:rounded-[32px] sm:p-6 md:px-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter jobs by department"
              className="flex flex-wrap items-center gap-1.5"
            >
              {JOB_DEPARTMENTS.map((dept) => {
                const isActive = selectedDept === dept.id;
                const count = countForDept(dept.id);
                return (
                  <button
                    key={dept.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedDept(dept.id)}
                    className={`relative inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[13px] transition-colors ${
                      isActive
                        ? "font-medium text-[#111111]"
                        : "text-[#5E6266] hover:text-[#111111]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="az-jobs-filter-active"
                        transition={PILL_SPRING}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full vc-gradient-highlight shadow-[0_4px_14px_-4px_rgba(165,232,126,0.55)]"
                      />
                    )}
                    <span className="relative z-10">{dept.label}</span>
                    <span
                      className={`relative z-10 rounded-full px-1.5 py-0.5 font-mono text-[10px] vc-tabular ${
                        isActive
                          ? "bg-white/85 text-[#111111]"
                          : "bg-white/70 text-[#5E6266]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative w-full sm:w-72">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 stroke-[1.75] text-[#7A7E82]"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search roles or skills..."
                  aria-label="Search open jobs"
                  className="w-full rounded-full border border-white/90 bg-white py-2 pl-10 pr-4 text-[13px] text-[#111111] shadow-[0_2px_10px_-4px_rgba(17,17,17,0.08)] outline-none transition-colors placeholder:text-[#7A7E82] focus:border-[#111111]"
                />
              </div>
              <p className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.12em] text-[#5E6266]">
                {filteredJobs.length} of {JOB_POSTINGS.length} roles
              </p>
            </div>
          </div>
        </div>

        {/* Job Cards List */}
        <AnimatePresence mode="popLayout">
          {filteredJobs.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:gap-6">
              {filteredJobs.map((job, idx) => (
                <motion.article
                  key={job.id}
                  id={job.id}
                  layout
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, y: 16 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{
                    duration: 0.36,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="vc-bento-card scroll-mt-28 overflow-hidden rounded-[28px] p-5 sm:rounded-[32px] sm:p-8 md:p-10"
                >
                  <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
                    {/* Hiring Poster Creative */}
                    <div className="lg:col-span-4">
                      <TiltCard maxTilt={3} glare className="group rounded-[22px]">
                        <button
                          type="button"
                          onClick={() => setActiveJob(job)}
                          className="relative block aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-[22px] border border-[#E4E4E4] bg-[#F3F5F5] text-left"
                          aria-label={`Inspect ${job.title} details and poster`}
                        >
                          <Image
                            src={job.posterImage}
                            alt={job.posterAlt}
                            fill
                            sizes="(min-width: 1024px) 28vw, 90vw"
                            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                          />
                        </button>
                      </TiltCard>
                    </div>

                    {/* Role Details */}
                    <div className="flex h-full flex-col justify-between lg:col-span-8">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <MicroBadge className="vc-gradient-highlight border-white/80 text-[#111111]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#111111]" />
                            <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                              {job.status}
                            </span>
                          </MicroBadge>
                          <span className="rounded-full border border-[#E4E4E4] bg-[#F3F5F5] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#5E6266]">
                            {job.department}
                          </span>
                          <span className="rounded-full border border-[#E4E4E4] bg-white px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#5E6266]">
                            {job.type}
                          </span>
                        </div>

                        <h2 className="mt-5 text-[26px] font-normal leading-[1.15] tracking-[-0.025em] text-[#111111] sm:text-[34px]">
                          {job.title}
                        </h2>

                        <p className="mt-3.5 max-w-2xl text-[15px] font-light leading-[1.68] text-[#5E6266]">
                          {job.summary}
                        </p>

                        {/* Meta pills */}
                        <div className="mt-5 flex flex-wrap items-center gap-3 text-[13px] text-[#252525]">
                          <span className="inline-flex items-center gap-2 rounded-full border border-[#E4E4E4] bg-[#FAFAFA] px-3.5 py-1.5">
                            <CalendarClock className="h-4 w-4 stroke-[1.65] text-[#5E6266]" />
                            <span>{job.duration} Internship</span>
                          </span>
                          <span className="inline-flex items-center gap-2 rounded-full border border-[#E4E4E4] bg-[#FAFAFA] px-3.5 py-1.5">
                            <GraduationCap className="h-4 w-4 stroke-[1.65] text-[#5E6266]" />
                            <span>{job.eligibility}</span>
                          </span>
                        </div>

                        {/* Focus tags */}
                        <div className="mt-5 flex flex-wrap gap-2">
                          {job.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-[#111111]/[0.06] bg-[#F3F5F5] px-3 py-1 text-[12px] text-[#252525]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Quick highlights */}
                        <div className="mt-6 border-t border-[#EFEFEF] pt-5">
                          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5E6266]">
                            Key Highlights
                          </p>
                          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {job.responsibilities.slice(0, 2).map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-[13.5px] font-light leading-relaxed text-[#252525]"
                              >
                                <Sparkles className="mt-1 h-3.5 w-3.5 shrink-0 stroke-[1.75] text-[#5E6266]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        <SplitPillButton
                          label="View Details & Apply"
                          variant="dark"
                          onClick={() => setActiveJob(job)}
                        />
                        <a
                          href={job.linkedInUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-[#111111]/[0.12] bg-white px-5 py-2.5 text-[13px] font-normal text-[#111111] transition-colors hover:border-[#C5EFBD] hover:bg-[#FAFCFA]"
                        >
                          <span>View on LinkedIn</span>
                          <ArrowUpRight className="h-4 w-4 stroke-[1.75]" />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-[28px] border border-white/80 bg-white px-6 py-16 text-center vc-shadow-soft sm:rounded-[32px]"
            >
              <p className="text-[18px] font-normal text-[#111111]">
                No roles matched &ldquo;{searchQuery}&rdquo;.
              </p>
              <p className="mt-2 text-[14px] font-light text-[#5E6266]">
                Try clearing your search or switch back to all open roles.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedDept("all");
                }}
                className="mt-5 cursor-pointer rounded-full bg-[#111111] px-5 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#252525]"
              >
                Reset Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* General Application Banner */}
        <div className="relative overflow-hidden rounded-[28px] border border-white/12 bg-[#0C0D0E] px-6 py-10 text-white shadow-[0_28px_72px_-24px_rgba(17,17,17,0.42)] sm:rounded-[32px] sm:px-10 sm:py-12 md:px-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-[280px] w-[280px] rounded-full bg-[radial-gradient(circle,rgba(198,252,157,0.18)_0%,rgba(195,219,236,0.08)_50%,transparent_72%)] blur-2xl"
          />
          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-white/16 bg-white/8 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C6FC9D]">
                General Application
              </span>
              <h2 className="mt-4 text-[24px] font-normal leading-[1.2] tracking-[-0.025em] text-white sm:text-[30px]">
                Don&apos;t see the exact role you&apos;re looking for?
              </h2>
              <p className="mt-2.5 text-[14.5px] font-light leading-relaxed text-white/75">
                We&apos;re always glad to hear from curious college students,
                engineers, and business builders. Send your resume and area of
                interest directly to{" "}
                <a
                  href={`mailto:${SITE_INFO.businessEmail}`}
                  className="font-medium text-white underline underline-offset-4"
                >
                  {SITE_INFO.businessEmail}
                </a>
                .
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={buildGeneralApplicationMailtoUrl()}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[13px] font-medium text-[#111111] transition-colors hover:bg-[#C6FC9D]"
              >
                <Mail className="h-4 w-4 stroke-[1.75]" />
                <span>Send Your Resume</span>
              </a>
              <SplitPillButton
                label="Explore Careers"
                href="/careers"
                variant="light"
                accentArrow
                size="sm"
              />
            </div>
          </div>
        </div>
      </section>

      <JobApplicationModal job={activeJob} onClose={() => setActiveJob(null)} />
    </>
  );
}
