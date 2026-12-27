"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  RotateCcw,
} from "lucide-react";
import { useSiteShell } from "@/components/layout/SiteShell";
import { DynamicGradientWaveShader } from "@/components/three/ClientScenes";
import { ContourPattern, SplitPillButton } from "@/components/ui/Primitives";
import { FadeInUp } from "@/components/ui/RevealText";
import {
  AZENTRIX_IMAGES,
  buildEnquiryMailtoUrl,
  ENQUIRY_AREAS,
  SITE_INFO,
} from "@/data/homepage";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function BusinessEnquiryCta() {
  const { openEnquiry } = useSiteShell();
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState<string>(ENQUIRY_AREAS[0]);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [mailtoUrl, setMailtoUrl] = useState<string | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (name.trim().length < 2) {
      setError("Please enter your full name (at least 2 characters).");
      nameRef.current?.focus();
      return;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError("Please enter a valid work email address.");
      emailRef.current?.focus();
      return;
    }

    setError(null);
    const url = buildEnquiryMailtoUrl({
      name,
      organization,
      email,
      scope,
      notes,
    });
    setMailtoUrl(url);
    window.location.href = url;
  }

  return (
    <section
      id="enquiry"
      className="overflow-hidden rounded-[28px] border border-white/80 bg-white vc-shadow-soft sm:rounded-[32px]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <FadeInUp className="relative flex flex-col justify-between overflow-hidden bg-[#0C0D0E] text-white lg:col-span-5">
          <DynamicGradientWaveShader
            variant="pro"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-25 mix-blend-screen"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(198,252,157,0.28)_0%,rgba(195,219,236,0.12)_52%,transparent_75%)] blur-2xl"
          />
          <ContourPattern
            strokeColor="#FFFFFF"
            opacity={0.14}
            className="pointer-events-none absolute -left-24 -top-20 h-[360px] w-[480px]"
          />

          <div className="relative z-10 p-7 sm:p-10">
            <span className="inline-flex items-center rounded-full border border-white/16 bg-white/8 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C6FC9D]">
              07 / Business Enquiry
            </span>
            <h2 className="mt-4 text-[28px] font-normal leading-[1.15] tracking-[-0.025em] text-white sm:text-[34px]">
              Start a project with{" "}
              <span className="whitespace-nowrap bg-[linear-gradient(90deg,#C6FC9D_0%,#C5EFBD_50%,#C3DBEC_100%)] bg-clip-text text-transparent">
                {SITE_INFO.name}.
              </span>
            </h2>
            <p className="mt-3 text-[14px] font-light leading-relaxed text-white/75">
              Share your goals across AI, software engineering, automation,
              analytics, cloud, cybersecurity, or DPDP-aligned privacy
              technology. We respond {SITE_INFO.responseTime.toLowerCase()}.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-[12.5px] text-white/80">
              <Mail className="h-3.5 w-3.5 text-[#C6FC9D]" />
              <a
                href={`mailto:${SITE_INFO.businessEmail}`}
                className="underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-[#C6FC9D]"
              >
                {SITE_INFO.businessEmail}
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <SplitPillButton
                label="Start a Project"
                variant="light"
                accentArrow
                size="sm"
                onClick={() => openEnquiry(scope)}
              />
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/8 px-4 py-2 text-[12px] font-normal text-white transition-colors hover:border-[#C6FC9D]/50 hover:bg-white/14"
              >
                <span>Contact Page</span>
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.75]" />
              </Link>
            </div>
          </div>

          <div className="relative z-10 px-7 pb-7 sm:px-10 sm:pb-10">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[20px] border border-white/15 bg-white/5 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.6)]">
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

        <FadeInUp delay={0.06} className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
          {mailtoUrl ? (
            <div
              role="status"
              aria-live="polite"
              className="flex h-full flex-col justify-center rounded-[24px] border border-[#E4E4E4] bg-[#F3F5F5] p-8"
            >
              <div className="flex items-center gap-3 text-[#111111]">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full vc-gradient text-[#111111]">
                  <CheckCircle2 className="h-4.5 w-4.5 stroke-[2]" />
                </span>
                <h3 className="text-[19px] font-medium tracking-[-0.015em]">
                  Email Draft Ready
                </h3>
              </div>
              <p className="mt-3 text-[14px] font-light leading-relaxed text-[#252525]">
                Your default email client has been opened with your enquiry for{" "}
                <span className="font-medium">{scope}</span> addressed to{" "}
                <span className="font-medium">{SITE_INFO.businessEmail}</span>.
                If it didn&apos;t open automatically, click the button below.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#252525]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#C6FC9D]" />
                  <span>Open Email Client</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMailtoUrl(null);
                    setName("");
                    setOrganization("");
                    setEmail("");
                    setNotes("");
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E4E4E4] bg-white px-5 py-2.5 text-[13px] font-medium text-[#111111] transition-colors hover:border-[#C5EFBD]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>New Enquiry</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {error && (
                <p
                  role="alert"
                  className="flex items-center gap-2 rounded-2xl border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-2.5 text-[12.5px] text-[#B91C1C]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </p>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-[12px] font-medium text-[#111111]"
                  >
                    Full Name *
                  </label>
                  <input
                    ref={nameRef}
                    id="enquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-2xl border border-[#E4E4E4] bg-[#F7F8F8] px-4 py-3 text-[14px] text-[#111111] placeholder:text-[#7A7E82] transition-colors focus:border-[#111111] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-org"
                    className="block text-[12px] font-medium text-[#111111]"
                  >
                    Organization
                  </label>
                  <input
                    id="enquiry-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Company name"
                    className="mt-1.5 w-full rounded-2xl border border-[#E4E4E4] bg-[#F7F8F8] px-4 py-3 text-[14px] text-[#111111] placeholder:text-[#7A7E82] transition-colors focus:border-[#111111] focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="block text-[12px] font-medium text-[#111111]"
                  >
                    Work Email *
                  </label>
                  <input
                    ref={emailRef}
                    id="enquiry-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="name@company.com"
                    className="mt-1.5 w-full rounded-2xl border border-[#E4E4E4] bg-[#F7F8F8] px-4 py-3 text-[14px] text-[#111111] placeholder:text-[#7A7E82] transition-colors focus:border-[#111111] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-scope"
                    className="block text-[12px] font-medium text-[#111111]"
                  >
                    Area of Interest
                  </label>
                  <select
                    id="enquiry-scope"
                    value={scope}
                    onChange={(e) => setScope(e.target.value)}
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
                  htmlFor="enquiry-notes"
                  className="block text-[12px] font-medium text-[#111111]"
                >
                  Project Brief
                </label>
                <textarea
                  id="enquiry-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Briefly describe what you are building or exploring."
                  className="mt-1.5 w-full rounded-2xl border border-[#E4E4E4] bg-[#F7F8F8] px-4 py-3 text-[14px] text-[#111111] placeholder:text-[#7A7E82] transition-colors focus:border-[#111111] focus:bg-white"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-[12px] font-normal text-[#5E6266]">
                  Opens your email client addressed to{" "}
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
    </section>
  );
}
