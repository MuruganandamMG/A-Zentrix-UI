"use client";

import Image from "next/image";
import { useRef, useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  RotateCcw,
} from "lucide-react";
import { DynamicGradientWaveShader } from "@/components/three/ClientScenes";
import {
  ContourPattern,
  MicroBadge,
  SplitPillButton,
} from "@/components/ui/Primitives";
import { FadeInUp } from "@/components/ui/RevealText";
import { AZENTRIX_IMAGES, ENQUIRY_AREAS } from "@/data/homepage";

const ENGAGEMENT_TYPES = [
  "New Platform / Custom Build",
  "AI & Automation Integration",
  "Architecture & Cloud Review",
  "DPDP Privacy Engineering Support",
] as const;

interface FormValues {
  name: string;
  organization: string;
  email: string;
  scope: string;
  engagementType: string;
  notes: string;
  acknowledged: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  notes?: string;
  acknowledged?: string;
}

interface SubmittedReceipt extends FormValues {
  referenceId: string;
  submittedAt: string;
}

const INITIAL_VALUES: FormValues = {
  name: "",
  organization: "",
  email: "",
  scope: ENQUIRY_AREAS[0],
  engagementType: ENGAGEMENT_TYPES[0],
  notes: "",
  acknowledged: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Please enter your full name (at least 2 characters).";
  }
  if (!values.email.trim()) {
    errors.email = "Please enter a work email address.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address (e.g. name@company.com).";
  }
  if (values.notes.trim().length < 15) {
    errors.notes =
      "Please share at least 15 characters describing your project or goals.";
  }
  if (!values.acknowledged) {
    errors.acknowledged =
      "Please confirm that you understand this preview validates locally.";
  }
  return errors;
}

export function ContactEnquirySection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [hasSubmittedOnce, setHasSubmittedOnce] = useState(false);
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);
  const [copied, setCopied] = useState(false);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const notesRef = useRef<HTMLTextAreaElement | null>(null);
  const ackRef = useRef<HTMLInputElement | null>(null);

  function updateField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    const next = { ...values, [key]: value };
    setValues(next);
    if (hasSubmittedOnce) {
      setErrors(validateForm(next));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setHasSubmittedOnce(true);

    const nextErrors = validateForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.notes) notesRef.current?.focus();
      else if (nextErrors.acknowledged) ackRef.current?.focus();
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const now = new Date();
    setReceipt({
      ...values,
      name: values.name.trim(),
      organization: values.organization.trim(),
      email: values.email.trim(),
      notes: values.notes.trim(),
      referenceId: `AZX-${now.getFullYear()}-${randomCode}`,
      submittedAt: now.toLocaleString("en-US", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
    });
    setCopied(false);
  }

  async function handleCopySummary() {
    if (!receipt) return;
    const summaryText = [
      `A-Zentrix Enquiry Reference: ${receipt.referenceId}`,
      `Date: ${receipt.submittedAt}`,
      `Name: ${receipt.name}`,
      receipt.organization ? `Organization: ${receipt.organization}` : null,
      `Email: ${receipt.email}`,
      `Area of Interest: ${receipt.scope}`,
      `Engagement Type: ${receipt.engagementType}`,
      `Project Brief: ${receipt.notes}`,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  function handleReset() {
    setReceipt(null);
    setValues(INITIAL_VALUES);
    setErrors({});
    setHasSubmittedOnce(false);
    setCopied(false);
  }

  const notesLength = values.notes.trim().length;
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      id="contact-enquiry"
      aria-label="Project enquiry form"
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 16 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden rounded-[28px] border border-white/80 bg-white vc-shadow-soft sm:rounded-[32px]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Context & Visual Column */}
        <FadeInUp className="relative flex flex-col justify-between overflow-hidden lg:col-span-5">
          <DynamicGradientWaveShader
            variant="pro"
            className="absolute inset-0 h-full w-full"
          />
          <ContourPattern
            strokeColor="#FFFFFF"
            opacity={0.42}
            className="absolute -left-24 -top-20 h-[360px] w-[480px]"
          />

          <div className="relative z-10 p-7 sm:p-10">
            <MicroBadge className="border-white/80 bg-white/85 text-[#111111]">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                Direct Enquiry
              </span>
            </MicroBadge>
            <h2 className="mt-4 text-[26px] font-normal leading-[1.15] tracking-[-0.025em] text-[#111111] sm:text-[32px]">
              Tell us what you are building or exploring.
            </h2>
            <p className="mt-3 text-[14px] font-light leading-relaxed text-[#111111]/85">
              Whether you need custom software, AI workflow automation,
              analytics clarity, cloud foundations, or DPDP-aligned privacy
              engineering support, share your context here.
            </p>

            <div className="mt-6 space-y-2.5 rounded-[20px] border border-white/70 bg-white/75 p-4 backdrop-blur-md">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#5E6266]">
                What happens next
              </p>
              <ul className="space-y-2 text-[13px] font-light text-[#111111]">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111111]" />
                  <span>
                    Structured scope validation across your selected capability.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111111]" />
                  <span>
                    Instant reference summary you can copy or save for follow-up.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111111]" />
                  <span>
                    DPDP support is scoped as technical engineering, not legal
                    advice.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="relative z-10 px-7 pb-7 sm:px-10 sm:pb-10">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[20px] border border-white/70 bg-white/40 shadow-[0_18px_40px_-20px_rgba(17,17,17,0.2)]">
              <Image
                src={AZENTRIX_IMAGES.digitalArchitecture}
                alt="Minimalist architectural studio"
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </FadeInUp>

        {/* Right Form / Confirmation Column */}
        <FadeInUp delay={0.05} className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
          {receipt ? (
            <div
              role="status"
              aria-live="polite"
              className="flex h-full flex-col justify-between rounded-[24px] border border-[#E4E4E4] bg-[#F3F5F5] p-6 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3 text-[#111111]">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full vc-gradient text-[#111111]">
                      <CheckCircle2 className="h-5 w-5 stroke-[2]" />
                    </span>
                    <div>
                      <h3 className="text-[20px] font-medium tracking-[-0.015em]">
                        Enquiry Confirmed &amp; Captured
                      </h3>
                      <p className="font-mono text-[11px] text-[#5E6266]">
                        Ref: {receipt.referenceId} · {receipt.submittedAt}
                      </p>
                    </div>
                  </div>
                  <MicroBadge variant="gradient">Preview Ready</MicroBadge>
                </div>

                <p className="mt-4 text-[14px] font-light leading-relaxed text-[#252525]">
                  Thank you, <span className="font-medium">{receipt.name}</span>
                  . Your enquiry details have been validated and formatted below.
                  Connect your verified backend email endpoint before production
                  launch to dispatch live notifications.
                </p>

                <dl className="mt-5 grid grid-cols-1 gap-3 rounded-[18px] border border-[#E4E4E4] bg-white p-5 text-[13px] sm:grid-cols-2">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#7A7E82]">
                      Work Email
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#111111]">
                      {receipt.email}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#7A7E82]">
                      Organization
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#111111]">
                      {receipt.organization || "Not specified"}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#7A7E82]">
                      Area of Interest
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#111111]">
                      {receipt.scope}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#7A7E82]">
                      Engagement Type
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#111111]">
                      {receipt.engagementType}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#7A7E82]">
                      Project Brief
                    </dt>
                    <dd className="mt-1 font-light leading-relaxed text-[#252525]">
                      {receipt.notes}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E4E4] pt-5">
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E4E4E4] bg-white px-4 py-2 text-[12.5px] font-medium text-[#111111] transition-colors hover:border-[#C5EFBD]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#16A34A]" />
                        <span>Summary Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E4E4E4] bg-white px-4 py-2 text-[12.5px] font-medium text-[#111111] transition-colors hover:border-[#111111]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>New Enquiry</span>
                  </button>
                </div>

                <SplitPillButton
                  label="Explore Services"
                  href="/services"
                  variant="dark"
                  size="sm"
                />
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[12.5px] font-medium text-[#111111]"
                  >
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={nameRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    value={values.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder="Your full name"
                    className={`mt-1.5 w-full rounded-2xl border px-4 py-3 text-[14px] text-[#111111] placeholder:text-[#7A7E82] transition-colors focus:bg-white ${
                      errors.name
                        ? "border-[#DC2626] bg-[#FEF2F2]"
                        : "border-[#E4E4E4] bg-[#F7F8F8] focus:border-[#111111]"
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#B91C1C]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-org"
                    className="block text-[12.5px] font-medium text-[#111111]"
                  >
                    Organization
                  </label>
                  <input
                    id="contact-org"
                    name="organization"
                    type="text"
                    autoComplete="organization"
                    value={values.organization}
                    onChange={(e) => updateField("organization", e.target.value)}
                    placeholder="Company or team name"
                    className="mt-1.5 w-full rounded-2xl border border-[#E4E4E4] bg-[#F7F8F8] px-4 py-3 text-[14px] text-[#111111] placeholder:text-[#7A7E82] transition-colors focus:border-[#111111] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[12.5px] font-medium text-[#111111]"
                  >
                    Work Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={emailRef}
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-required="true"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "contact-email-error" : undefined
                    }
                    value={values.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="name@company.com"
                    className={`mt-1.5 w-full rounded-2xl border px-4 py-3 text-[14px] text-[#111111] placeholder:text-[#7A7E82] transition-colors focus:bg-white ${
                      errors.email
                        ? "border-[#DC2626] bg-[#FEF2F2]"
                        : "border-[#E4E4E4] bg-[#F7F8F8] focus:border-[#111111]"
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#B91C1C]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-scope"
                    className="block text-[12.5px] font-medium text-[#111111]"
                  >
                    Area of Interest
                  </label>
                  <select
                    id="contact-scope"
                    name="scope"
                    value={values.scope}
                    onChange={(e) => updateField("scope", e.target.value)}
                    className="mt-1.5 w-full rounded-2xl border border-[#E4E4E4] bg-[#F7F8F8] px-4 py-3 text-[14px] text-[#111111] transition-colors focus:border-[#111111] focus:bg-white"
                  >
                    {ENQUIRY_AREAS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-engagement"
                  className="block text-[12.5px] font-medium text-[#111111]"
                >
                  Engagement Type
                </label>
                <select
                  id="contact-engagement"
                  name="engagementType"
                  value={values.engagementType}
                  onChange={(e) => updateField("engagementType", e.target.value)}
                  className="mt-1.5 w-full rounded-2xl border border-[#E4E4E4] bg-[#F7F8F8] px-4 py-3 text-[14px] text-[#111111] transition-colors focus:border-[#111111] focus:bg-white"
                >
                  {ENGAGEMENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="contact-notes"
                    className="block text-[12.5px] font-medium text-[#111111]"
                  >
                    Project Brief <span aria-hidden="true">*</span>
                  </label>
                  <span className="font-mono text-[10.5px] text-[#7A7E82]">
                    {notesLength} chars (min 15)
                  </span>
                </div>
                <textarea
                  ref={notesRef}
                  id="contact-notes"
                  name="notes"
                  rows={4}
                  required
                  aria-required="true"
                  aria-invalid={Boolean(errors.notes)}
                  aria-describedby={
                    errors.notes ? "contact-notes-error" : undefined
                  }
                  value={values.notes}
                  onChange={(e) => updateField("notes", e.target.value)}
                  placeholder="Describe your workflow, technical goals, or privacy-engineering scope."
                  className={`mt-1.5 w-full rounded-2xl border px-4 py-3 text-[14px] text-[#111111] placeholder:text-[#7A7E82] transition-colors focus:bg-white ${
                    errors.notes
                      ? "border-[#DC2626] bg-[#FEF2F2]"
                      : "border-[#E4E4E4] bg-[#F7F8F8] focus:border-[#111111]"
                  }`}
                />
                {errors.notes && (
                  <p
                    id="contact-notes-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#B91C1C]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.notes}</span>
                  </p>
                )}
              </div>

              <div>
                <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#E4E4E4] bg-[#F7F8F8] px-4 py-3 text-[12.5px] leading-relaxed text-[#252525] transition-colors hover:border-[#C5EFBD]">
                  <input
                    ref={ackRef}
                    id="contact-ack"
                    name="acknowledged"
                    type="checkbox"
                    checked={values.acknowledged}
                    aria-invalid={Boolean(errors.acknowledged)}
                    aria-describedby={
                      errors.acknowledged ? "contact-ack-error" : undefined
                    }
                    onChange={(e) =>
                      updateField("acknowledged", e.target.checked)
                    }
                    className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#111111]"
                  />
                  <span>
                    I understand this enquiry form validates and prepares my
                    summary locally in preview mode without sending external
                    email.
                  </span>
                </label>
                {errors.acknowledged && (
                  <p
                    id="contact-ack-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-[12px] text-[#B91C1C]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.acknowledged}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-[12px] font-normal text-[#5E6266]">
                  Fields marked * are required.
                </p>
                <button
                  type="submit"
                  className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#080808] py-1.5 pl-5 pr-1.5 text-[13px] font-normal text-white vc-shadow-soft transition-colors hover:bg-[#1a1a1a]"
                >
                  <span>Submit Enquiry</span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#111111] transition-transform duration-300 group-hover:scale-105">
                    <ArrowUpRight className="h-4 w-4 stroke-[1.75]" />
                  </span>
                </button>
              </div>
            </form>
          )}
        </FadeInUp>
      </div>
    </motion.section>
  );
}
