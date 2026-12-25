"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { ENQUIRY_AREAS } from "@/data/homepage";
import { AzentrixLogo, MicroBadge } from "@/components/ui/Primitives";

interface EnquiryModalProps {
  isOpen: boolean;
  context?: string;
  onClose: () => void;
}

function matchInitialScope(context?: string): string {
  const lower = (context ?? "").toLowerCase();
  if (lower.includes("dpdp") || lower.includes("privacy") || lower.includes("consent")) {
    return "Privacy Technology & DPDP Support";
  }
  if (lower.includes("cyber") || lower.includes("security")) {
    return "Cybersecurity Services";
  }
  if (lower.includes("cloud") || lower.includes("infrastructure")) {
    return "Cloud Solutions";
  }
  if (lower.includes("analytic")) {
    return "AI-Powered Analytics";
  }
  if (lower.includes("automat")) {
    return "AI-Powered Automation";
  }
  if (lower.includes("software") || lower.includes("platform")) {
    return "Custom Software Development";
  }
  return ENQUIRY_AREAS[0];
}

export function EnquiryModal({
  isOpen,
  context = "",
  onClose,
}: EnquiryModalProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const firstInputRef = useRef<HTMLInputElement | null>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [scopeOverride, setScopeOverride] = useState<{
    forContext: string;
    value: string;
  } | null>(null);
  const [notes, setNotes] = useState("");
  const [prepared, setPrepared] = useState(false);
  const [prevOpenKey, setPrevOpenKey] = useState<string | null>(null);

  const openKey = isOpen ? context || "__open__" : null;
  if (openKey !== prevOpenKey) {
    setPrevOpenKey(openKey);
    if (openKey !== null) {
      setPrepared(false);
      setScopeOverride(null);
    }
  }

  const scope =
    scopeOverride && scopeOverride.forContext === context
      ? scopeOverride.value
      : matchInitialScope(context);
  const setScope = (value: string) =>
    setScopeOverride({ forContext: context, value });

  useEffect(() => {
    if (!isOpen) return;

    prevFocusRef.current = document.activeElement as HTMLElement | null;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      firstInputRef.current?.focus();
    }, 60);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      prevFocusRef.current?.focus?.();
    };
  }, [isOpen, onClose]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setPrepared(true);
  };

  const handleReset = () => {
    setPrepared(false);
    setName("");
    setOrganization("");
    setEmail("");
    setNotes("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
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
            className="absolute inset-0 bg-[#111111]/38 backdrop-blur-md"
          />

          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-[580px] overflow-y-auto rounded-[28px] border border-white/80 bg-white/95 p-6 shadow-[0_32px_80px_-24px_rgba(17,17,17,0.32)] backdrop-blur-xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <AzentrixLogo size="sm" />
                  <MicroBadge variant="gradient">Preview Enquiry</MicroBadge>
                  {context && context !== "Contact Us" && (
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#7A7E82]">
                      {context}
                    </span>
                  )}
                </div>
                <h2
                  id={titleId}
                  className="text-[24px] font-medium leading-[1.18] tracking-[-0.025em] text-[#111111]"
                >
                  Start an engineering conversation.
                </h2>
                <p className="text-[13.5px] font-light leading-relaxed text-[#5E6266]">
                  Share project context across AI, software, automation,
                  analytics, cloud, cybersecurity, or DPDP readiness support.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close enquiry dialog"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E4E4E4] bg-[#F5F5F5] text-[#111111] transition-colors hover:border-[#C5EFBD] hover:bg-white"
              >
                <X className="h-4 w-4 stroke-[1.75]" />
              </button>
            </div>

            <div className="mt-6">
              {prepared ? (
                <div
                  role="status"
                  className="rounded-[22px] border border-[#E4E4E4] bg-[#F3F5F5] p-6"
                >
                  <div className="flex items-center gap-2.5 text-[#111111]">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full vc-gradient text-[#111111]">
                      <CheckCircle2 className="h-4 w-4 stroke-[2]" />
                    </span>
                    <h3 className="text-[16px] font-medium tracking-[-0.015em]">
                      Enquiry draft ready
                    </h3>
                  </div>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#252525]">
                    Thank you, <span className="font-medium">{name}</span>. Your
                    enquiry regarding{" "}
                    <span className="font-medium">{scope}</span> has been
                    prepared in this preview. Live delivery is not yet wired to
                    a backend email service—please configure your verified
                    contact endpoint before publishing.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="cursor-pointer rounded-full border border-[#E4E4E4] bg-white px-4 py-2 text-[12.5px] font-medium text-[#111111] transition-colors hover:border-[#C5EFBD]"
                    >
                      Clear draft
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="cursor-pointer rounded-full bg-[#111111] px-4 py-2 text-[12.5px] font-medium text-white transition-colors hover:bg-[#252525]"
                    >
                      Close preview
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="modal-name"
                        className="block text-[12px] font-medium text-[#111111]"
                      >
                        Full Name *
                      </label>
                      <input
                        ref={firstInputRef}
                        id="modal-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-2xl border border-[#E4E4E4] bg-[#F7F8F8] px-3.5 py-2.5 text-[13.5px] text-[#111111] placeholder:text-[#7A7E82] transition-colors focus:border-[#111111] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="modal-org"
                        className="block text-[12px] font-medium text-[#111111]"
                      >
                        Organization
                      </label>
                      <input
                        id="modal-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Company name"
                        className="mt-1.5 w-full rounded-2xl border border-[#E4E4E4] bg-[#F7F8F8] px-3.5 py-2.5 text-[13.5px] text-[#111111] placeholder:text-[#7A7E82] transition-colors focus:border-[#111111] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="modal-email"
                        className="block text-[12px] font-medium text-[#111111]"
                      >
                        Work Email *
                      </label>
                      <input
                        id="modal-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="mt-1.5 w-full rounded-2xl border border-[#E4E4E4] bg-[#F7F8F8] px-3.5 py-2.5 text-[13.5px] text-[#111111] placeholder:text-[#7A7E82] transition-colors focus:border-[#111111] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="modal-scope"
                        className="block text-[12px] font-medium text-[#111111]"
                      >
                        Area of Interest
                      </label>
                      <select
                        id="modal-scope"
                        value={scope}
                        onChange={(e) => setScope(e.target.value)}
                        className="mt-1.5 w-full rounded-2xl border border-[#E4E4E4] bg-[#F7F8F8] px-3.5 py-2.5 text-[13.5px] text-[#111111] transition-colors focus:border-[#111111] focus:bg-white"
                      >
                        {ENQUIRY_AREAS.map((area) => (
                          <option key={area} value={area}>
                            {area}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="modal-notes"
                      className="block text-[12px] font-medium text-[#111111]"
                    >
                      Project Brief
                    </label>
                    <textarea
                      id="modal-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Briefly describe what you are building or exploring."
                      className="mt-1.5 w-full resize-none rounded-2xl border border-[#E4E4E4] bg-[#F7F8F8] px-3.5 py-2.5 text-[13.5px] text-[#111111] placeholder:text-[#7A7E82] transition-colors focus:border-[#111111] focus:bg-white"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <p className="text-[11.5px] text-[#7A7E82]">
                      Preview form — backend email endpoint not yet configured.
                    </p>
                    <button
                      type="submit"
                      className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#080808] py-1.5 pl-5 pr-1.5 text-[13px] font-normal text-white transition-colors hover:bg-[#1a1a1a]"
                    >
                      <span>Prepare Enquiry</span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#111111] transition-transform duration-300 group-hover:scale-105">
                        <ArrowUpRight className="h-4 w-4 stroke-[1.75]" />
                      </span>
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
