"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  CalendarClock,
  CheckCircle2,
  GraduationCap,
  Mail,
  Sparkles,
  X,
} from "lucide-react";
import {
  buildJobApplicationMailtoUrl,
  type JobPosting,
} from "@/data/careers";
import { SITE_INFO } from "@/data/homepage";
import { MicroBadge } from "@/components/ui/Primitives";

interface JobApplicationModalProps {
  job: JobPosting | null;
  onClose: () => void;
}

interface FieldErrors {
  fullName?: string;
  email?: string;
  college?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function JobApplicationModal({
  job,
  onClose,
}: JobApplicationModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const fullNameRef = useRef<HTMLInputElement | null>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [college, setCollege] = useState("");
  const [portfolioOrLinkedIn, setPortfolioOrLinkedIn] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [mailtoUrl, setMailtoUrl] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"details" | "apply">("details");
  const [prevJobId, setPrevJobId] = useState<string | null>(null);

  const jobId = job?.id ?? null;
  if (jobId !== prevJobId) {
    setPrevJobId(jobId);
    if (jobId !== null) {
      setErrors({});
      setMailtoUrl(null);
      setActiveTab("details");
    }
  }

  useEffect(() => {
    if (!job) return;

    prevFocusRef.current = document.activeElement as HTMLElement | null;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.removeEventListener("keydown", onKeyDown);
      prevFocusRef.current?.focus();
    };
  }, [job, onClose]);

  useEffect(() => {
    if (job && activeTab === "apply") {
      const timer = window.setTimeout(() => fullNameRef.current?.focus(), 60);
      return () => window.clearTimeout(timer);
    }
  }, [job, activeTab]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!job) return;

    const nextErrors: FieldErrors = {};
    if (!fullName.trim()) nextErrors.fullName = "Please enter your full name.";
    if (!email.trim() || !EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!college.trim()) {
      nextErrors.college = "Please enter your college or university.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const url = buildJobApplicationMailtoUrl({
      roleTitle: job.title,
      fullName: fullName.trim(),
      email: email.trim(),
      college: college.trim(),
      portfolioOrLinkedIn: portfolioOrLinkedIn.trim(),
      note: note.trim(),
    });
    setMailtoUrl(url);
  };

  return (
    <AnimatePresence>
      {job && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
            className="absolute inset-0 bg-[#111111]/45 backdrop-blur-[6px]"
          />

          <motion.div
            ref={dialogRef}
            data-lenis-prevent
            initial={
              shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }
            }
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-[28px] border border-white/80 bg-white shadow-[0_32px_90px_-24px_rgba(17,17,17,0.35)]"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E4E4E4] px-6 py-5 sm:px-8">
              <div className="min-w-0">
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
                </div>
                <h2
                  id={titleId}
                  className="mt-3 text-[22px] font-normal leading-tight tracking-[-0.025em] text-[#111111] sm:text-[26px]"
                >
                  {job.title}
                </h2>
                <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] text-[#5E6266]">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarClock className="h-3.5 w-3.5 stroke-[1.75]" />
                    {job.duration} {job.type}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap className="h-3.5 w-3.5 stroke-[1.75]" />
                    {job.eligibility}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close role details"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E4E4E4] bg-[#F8F9F9] text-[#111111] transition-colors hover:border-[#C5EFBD] hover:bg-white"
              >
                <X className="h-4 w-4 stroke-[1.75]" />
              </button>
            </div>

            {/* Tab Switcher */}
            <div className="flex items-center justify-between gap-3 border-b border-[#EFEFEF] bg-[#FAFAFA] px-6 py-2.5 sm:px-8">
              <div className="inline-flex items-center gap-1 rounded-full border border-[#E4E4E4] bg-white p-1">
                {(["details", "apply"] as const).map((tab) => {
                  const active = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`cursor-pointer rounded-full px-4 py-1.5 text-[12.5px] transition-colors ${
                        active
                          ? "bg-[#111111] font-medium text-white"
                          : "text-[#5E6266] hover:text-[#111111]"
                      }`}
                    >
                      {tab === "details" ? "Role Overview" : "Apply Now"}
                    </button>
                  );
                })}
              </div>

              <a
                href={job.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#111111] transition-opacity hover:opacity-75"
              >
                <span>LinkedIn Post</span>
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.75]" />
              </a>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-7">
              {activeTab === "details" ? (
                <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
                  <div className="space-y-6 lg:col-span-7">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5E6266]">
                        About the Role
                      </p>
                      <p className="mt-2.5 text-[15px] font-light leading-relaxed text-[#252525]">
                        {job.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {job.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[#E4E4E4] bg-[#F3F5F5] px-3 py-1 text-[12px] text-[#252525]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5E6266]">
                        What You&apos;ll Work On
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {job.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-[14px] font-light leading-relaxed text-[#252525]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111111]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5E6266]">
                        Who Should Apply
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {job.requirements.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-[14px] font-light leading-relaxed text-[#252525]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7A7E82]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-[20px] border border-[#C5EFBD]/80 bg-[#F4FBF1] p-5">
                      <h3 className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#111111]">
                        <Sparkles className="h-3.5 w-3.5 stroke-[1.75]" />
                        What You&apos;ll Gain
                      </h3>
                      <ul className="mt-3 space-y-2">
                        {job.whatYouGain.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-[13.5px] leading-relaxed text-[#252525]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.75] text-[#252525]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-4 lg:col-span-5">
                    <div className="overflow-hidden rounded-[22px] border border-[#E4E4E4] bg-[#F3F5F5]">
                      <div className="relative aspect-[4/5] w-full">
                        <Image
                          src={job.posterImage}
                          alt={job.posterAlt}
                          fill
                          sizes="(min-width: 1024px) 320px, 90vw"
                          className="object-cover"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      <button
                        type="button"
                        onClick={() => setActiveTab("apply")}
                        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#111111] px-5 py-3 text-[13.5px] font-medium text-white transition-colors hover:bg-[#252525]"
                      >
                        <Mail className="h-4 w-4 stroke-[1.75]" />
                        <span>Apply for this Internship</span>
                      </button>
                      <a
                        href={job.linkedInUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#E4E4E4] bg-white px-5 py-2.5 text-[13px] text-[#111111] transition-colors hover:border-[#C5EFBD] hover:bg-[#FAFCFA]"
                      >
                        <span>Open Official LinkedIn Post</span>
                        <ArrowUpRight className="h-4 w-4 stroke-[1.75]" />
                      </a>
                    </div>
                  </div>
                </div>
              ) : mailtoUrl ? (
                <div className="mx-auto max-w-lg py-6 text-center">
                  <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full vc-gradient text-[#111111]">
                    <CheckCircle2 className="h-6 w-6 stroke-[1.75]" />
                  </span>
                  <h3 className="mt-4 text-[22px] font-normal tracking-[-0.02em] text-[#111111]">
                    Your application draft is ready.
                  </h3>
                  <p className="mt-2.5 text-[14px] font-light leading-relaxed text-[#5E6266]">
                    Click below to open your email client with your details
                    addressed to{" "}
                    <span className="font-medium text-[#111111]">
                      {SITE_INFO.businessEmail}
                    </span>
                    . Please attach your resume before sending.
                  </p>
                  <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-[13.5px] font-medium text-white transition-colors hover:bg-[#252525]"
                    >
                      <Mail className="h-4 w-4 stroke-[1.75]" />
                      <span>Open Email Client</span>
                    </a>
                    <a
                      href={job.linkedInUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E4E4E4] bg-white px-5 py-3 text-[13.5px] text-[#111111] transition-colors hover:border-[#C5EFBD]"
                    >
                      <span>View LinkedIn Post</span>
                      <ArrowUpRight className="h-4 w-4 stroke-[1.75]" />
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMailtoUrl(null)}
                    className="mt-5 cursor-pointer text-[12.5px] text-[#5E6266] underline underline-offset-4 hover:text-[#111111]"
                  >
                    Edit application details
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mx-auto max-w-2xl space-y-5"
                >
                  <div>
                    <p className="text-[14px] font-light text-[#5E6266]">
                      Prepare your application for{" "}
                      <span className="font-medium text-[#111111]">
                        {job.title}
                      </span>
                      . Submitting generates a pre-filled email to{" "}
                      <span className="font-medium text-[#111111]">
                        {SITE_INFO.businessEmail}
                      </span>{" "}
                      so you can attach your resume directly.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="job-full-name"
                        className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#5E6266]"
                      >
                        Full Name *
                      </label>
                      <input
                        ref={fullNameRef}
                        id="job-full-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-2xl border border-[#E4E4E4] bg-[#FAFAFA] px-4 py-2.5 text-[14px] text-[#111111] outline-none transition-colors focus:border-[#111111] focus:bg-white"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-[12px] text-red-600">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="job-email"
                        className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#5E6266]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="job-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@college.edu"
                        className="w-full rounded-2xl border border-[#E4E4E4] bg-[#FAFAFA] px-4 py-2.5 text-[14px] text-[#111111] outline-none transition-colors focus:border-[#111111] focus:bg-white"
                      />
                      {errors.email && (
                        <p className="mt-1 text-[12px] text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="job-college"
                        className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#5E6266]"
                      >
                        College / University *
                      </label>
                      <input
                        id="job-college"
                        type="text"
                        value={college}
                        onChange={(e) => setCollege(e.target.value)}
                        placeholder="Institution name & year"
                        className="w-full rounded-2xl border border-[#E4E4E4] bg-[#FAFAFA] px-4 py-2.5 text-[14px] text-[#111111] outline-none transition-colors focus:border-[#111111] focus:bg-white"
                      />
                      {errors.college && (
                        <p className="mt-1 text-[12px] text-red-600">
                          {errors.college}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="job-portfolio"
                        className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#5E6266]"
                      >
                        LinkedIn / GitHub / Portfolio
                      </label>
                      <input
                        id="job-portfolio"
                        type="url"
                        value={portfolioOrLinkedIn}
                        onChange={(e) => setPortfolioOrLinkedIn(e.target.value)}
                        placeholder="https://linkedin.com/in/..."
                        className="w-full rounded-2xl border border-[#E4E4E4] bg-[#FAFAFA] px-4 py-2.5 text-[14px] text-[#111111] outline-none transition-colors focus:border-[#111111] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="job-note"
                      className="mb-1.5 block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#5E6266]"
                    >
                      Why are you interested in this role?
                    </label>
                    <textarea
                      id="job-note"
                      rows={4}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Briefly share relevant coursework, projects, or what excites you about A Zentrix..."
                      className="w-full resize-none rounded-2xl border border-[#E4E4E4] bg-[#FAFAFA] px-4 py-2.5 text-[14px] text-[#111111] outline-none transition-colors focus:border-[#111111] focus:bg-white"
                    />
                  </div>

                  <div className="flex flex-col-reverse items-stretch justify-between gap-3 pt-2 sm:flex-row sm:items-center">
                    <button
                      type="button"
                      onClick={() => setActiveTab("details")}
                      className="cursor-pointer rounded-full border border-[#E4E4E4] bg-white px-5 py-2.5 text-[13px] text-[#252525] transition-colors hover:border-[#C5EFBD]"
                    >
                      Back to Details
                    </button>
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:bg-[#252525]"
                    >
                      <Mail className="h-4 w-4 stroke-[1.75]" />
                      <span>Prepare Email Application</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
