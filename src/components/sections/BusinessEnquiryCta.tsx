"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { DynamicGradientWaveShader } from "@/components/three/ClientScenes";
import { ContourPattern, MicroBadge } from "@/components/ui/Primitives";
import { FadeInUp } from "@/components/ui/RevealText";
import { AZENTRIX_IMAGES, ENQUIRY_AREAS } from "@/data/homepage";

export function BusinessEnquiryCta() {
  const [prepared, setPrepared] = useState(false);
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState<string>(ENQUIRY_AREAS[0]);
  const [notes, setNotes] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setPrepared(true);
  }

  return (
    <section
      id="enquiry"
      className="overflow-hidden rounded-[28px] border border-white/80 bg-white vc-shadow-soft sm:rounded-[32px]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Visual left panel with GradientWaveShader */}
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
            <MicroBadge className="border-white/80 bg-white/80 text-[#111111]">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                07 / Business Enquiry
              </span>
            </MicroBadge>
            <h2 className="mt-4 text-[28px] font-normal leading-[1.15] tracking-[-0.025em] text-[#111111] sm:text-[32px]">
              Start a conversation with{" "}
              <span className="whitespace-nowrap">A-Zentrix.</span>
            </h2>
            <p className="mt-3 text-[14px] font-light leading-relaxed text-[#111111]/82">
              Share your goals across AI, software engineering, automation,
              analytics, cloud, cybersecurity, or DPDP-aligned privacy
              technology.
            </p>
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

        {/* Form column */}
        <FadeInUp delay={0.06} className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
          {prepared ? (
            <div
              role="status"
              className="flex h-full flex-col justify-center rounded-[24px] border border-[#E4E4E4] bg-[#F3F5F5] p-8"
            >
              <div className="flex items-center gap-3 text-[#111111]">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full vc-gradient text-[#111111]">
                  <CheckCircle2 className="h-4.5 w-4.5 stroke-[2]" />
                </span>
                <h3 className="text-[19px] font-medium tracking-[-0.015em]">
                  Enquiry draft ready
                </h3>
              </div>
              <p className="mt-3 text-[14px] font-light leading-relaxed text-[#252525]">
                Thank you, <span className="font-medium">{name}</span>. Your
                enquiry regarding <span className="font-medium">{scope}</span>{" "}
                has been captured in this preview. Live delivery is not yet
                wired to a backend email service—please configure your verified
                contact endpoint before publishing.
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => {
                    setPrepared(false);
                    setName("");
                    setOrganization("");
                    setEmail("");
                    setNotes("");
                  }}
                  className="cursor-pointer rounded-full border border-[#E4E4E4] bg-white px-5 py-2.5 text-[13px] font-medium text-[#111111] transition-colors hover:border-[#C5EFBD]"
                >
                  Clear draft
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-[12px] font-medium text-[#111111]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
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
                    id="enquiry-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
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
                  Preview form — connect backend email service before launch.
                </p>
                <button
                  type="submit"
                  className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#080808] py-1.5 pl-5 pr-1.5 text-[13px] font-normal text-white vc-shadow-soft transition-colors hover:bg-[#1a1a1a]"
                >
                  <span>Prepare Enquiry</span>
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
