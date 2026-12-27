"use client";

import { useRef, useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { DynamicGradientWaveShader } from "@/components/three/ClientScenes";
import {
  ContourPattern,
  MicroBadge,
  SplitPillButton,
} from "@/components/ui/Primitives";
import { FadeInUp } from "@/components/ui/RevealText";
import {
  buildEnquiryMailtoUrl,
  ENGAGEMENT_TYPES,
  ENQUIRY_AREAS,
  SITE_INFO,
} from "@/data/homepage";

interface FormValues {
  name: string;
  organization: string;
  email: string;
  scope: string;
  engagementType: string;
  notes: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  notes?: string;
}

const INITIAL_VALUES: FormValues = {
  name: "",
  organization: "",
  email: "",
  scope: ENQUIRY_AREAS[0],
  engagementType: ENGAGEMENT_TYPES[0],
  notes: "",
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
  return errors;
}

export function ContactEnquirySection() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [hasSubmittedOnce, setHasSubmittedOnce] = useState(false);
  const [mailtoUrl, setMailtoUrl] = useState<string | null>(null);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const notesRef = useRef<HTMLTextAreaElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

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
      return;
    }

    const url = buildEnquiryMailtoUrl(values);
    setMailtoUrl(url);
    window.location.href = url;
  }

  function handleReset() {
    setMailtoUrl(null);
    setValues(INITIAL_VALUES);
    setErrors({});
    setHasSubmittedOnce(false);
  }

  const notesLength = values.notes.trim().length;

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
        {/* Left Direct Contact Column */}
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
              Whether you need custom software, enterprise AI, workflow
              automation, cloud architecture, or DPDP privacy engineering, we
              respond {SITE_INFO.responseTime.toLowerCase()}.
            </p>

            <div className="mt-6 space-y-3 rounded-[20px] border border-white/75 bg-white/80 p-5 backdrop-blur-md">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#5E6266]">
                    Business Enquiries
                  </p>
                  <a
                    href={`mailto:${SITE_INFO.businessEmail}`}
                    className="text-[13.5px] font-medium text-[#111111] hover:underline hover:underline-offset-4"
                  >
                    {SITE_INFO.businessEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#111111]/[0.06] pt-3">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#5E6266]">
                    Privacy &amp; Grievance
                  </p>
                  <a
                    href={`mailto:${SITE_INFO.privacyEmail}`}
                    className="text-[13.5px] font-medium text-[#111111] hover:underline hover:underline-offset-4"
                  >
                    {SITE_INFO.privacyEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#111111]/[0.06] pt-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#5E6266]">
                    Business Hours
                  </p>
                  <p className="text-[13px] font-normal text-[#111111]">
                    {SITE_INFO.businessHours}
                  </p>
                  <p className="text-[12px] font-light text-[#5E6266]">
                    Reply time: {SITE_INFO.responseTime}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-[#111111]/[0.06] pt-3">
                <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#5E6266]">
                    Connect
                  </p>
                  <a
                    href={SITE_INFO.linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] font-medium text-[#111111] hover:underline hover:underline-offset-4"
                  >
                    LinkedIn — {SITE_INFO.name}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 px-7 pb-7 sm:px-10 sm:pb-10">
            <div className="rounded-[18px] border border-white/75 bg-white/70 p-4 text-[12px] font-light leading-relaxed text-[#252525] backdrop-blur-md">
              <strong className="font-medium text-[#111111]">
                {SITE_INFO.legalEntity}
              </strong>{" "}
              · Startup India &amp; StartupTN Registered · {SITE_INFO.jurisdiction}.
            </div>
          </div>
        </FadeInUp>

        {/* Right Form / Mailto Confirmation Column */}
        <FadeInUp delay={0.05} className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
          {mailtoUrl ? (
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
                        Ready to Send via Email
                      </h3>
                      <p className="font-mono text-[11px] text-[#5E6266]">
                        To: {SITE_INFO.businessEmail}
                      </p>
                    </div>
                  </div>
                  <MicroBadge variant="gradient">Draft Opened</MicroBadge>
                </div>

                <p className="mt-4 text-[14px] font-light leading-relaxed text-[#252525]">
                  Thank you, <span className="font-medium">{values.name}</span>.
                  Your default email client should now open with a pre-filled
                  message titled{" "}
                  <span className="font-medium">
                    &ldquo;Business Enquiry - {SITE_INFO.name}&rdquo;
                  </span>
                  . Review and hit send—we&apos;ll reply{" "}
                  {SITE_INFO.responseTime.toLowerCase()}.
                </p>

                <dl className="mt-5 grid grid-cols-1 gap-3 rounded-[18px] border border-[#E4E4E4] bg-white p-5 text-[13px] sm:grid-cols-2">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#7A7E82]">
                      Work Email
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#111111]">
                      {values.email}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#7A7E82]">
                      Organization
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#111111]">
                      {values.organization || "Not specified"}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#7A7E82]">
                      Area of Interest
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#111111]">
                      {values.scope}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#7A7E82]">
                      Engagement Type
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#111111]">
                      {values.engagementType}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#7A7E82]">
                      Project Brief
                    </dt>
                    <dd className="mt-1 font-light leading-relaxed text-[#252525]">
                      {values.notes}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E4E4] pt-5">
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-4 py-2 text-[12.5px] font-medium text-white transition-colors hover:bg-[#252525]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#C6FC9D]" />
                    <span>Open Email Client Again</span>
                  </a>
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
                  variant="light"
                  accentArrow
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
                  Engagement Model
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

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-[12px] font-normal text-[#5E6266]">
                  Clicking <strong className="font-medium text-[#111111]">Proceed</strong>{" "}
                  opens your email client addressed to{" "}
                  <span className="font-medium text-[#111111]">
                    {SITE_INFO.businessEmail}
                  </span>
                  .
                </p>
                <button
                  type="submit"
                  className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#080808] py-1.5 pl-5 pr-1.5 text-[13px] font-normal text-white vc-shadow-soft transition-colors hover:bg-[#1a1a1a]"
                >
                  <span>Proceed</span>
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
