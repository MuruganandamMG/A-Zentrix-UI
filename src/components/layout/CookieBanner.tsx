"use client";

import Link from "next/link";
import Script from "next/script";
import { useCallback, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ShieldCheck, X } from "lucide-react";

const CONSENT_KEY = "azentrix_cookie_consent_v1";
const CONSENT_EVENT = "azentrix:consent-change";

type ConsentSnapshot = "accepted" | "essential" | "unset" | "server";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CONSENT_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CONSENT_EVENT, callback);
  };
}

function getSnapshot(): ConsentSnapshot {
  try {
    const saved = window.localStorage.getItem(CONSENT_KEY);
    if (saved === "accepted" || saved === "essential") return saved;
  } catch {
    // Ignore storage access restrictions
  }
  return "unset";
}

function getServerSnapshot(): ConsentSnapshot {
  return "server";
}

export function CookieBanner() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const handleChoice = useCallback((next: "accepted" | "essential") => {
    try {
      window.localStorage.setItem(CONSENT_KEY, next);
    } catch {
      // Ignore storage access restrictions
    }
    window.dispatchEvent(new Event(CONSENT_EVENT));
  }, []);

  return (
    <>
      {snapshot === "accepted" && (
        <Script
          defer
          data-domain="azentrix.app"
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      )}

      <AnimatePresence>
        {snapshot === "unset" && (
          <motion.aside
            role="region"
            aria-label="Cookie and privacy preference notice"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-[520px] rounded-[22px] border border-white/90 bg-white/95 p-4 ring-1 ring-[#111111]/[0.07] shadow-[0_20px_50px_-18px_rgba(17,17,17,0.28)] backdrop-blur-xl sm:left-5 sm:right-auto sm:p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full vc-gradient text-[#111111]">
                  <ShieldCheck className="h-3.5 w-3.5 stroke-[1.9]" />
                </span>
                <p className="text-[13px] font-medium tracking-[-0.01em] text-[#111111]">
                  Privacy &amp; Analytics Preferences
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleChoice("essential")}
                aria-label="Dismiss and use essential only"
                className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#5E6266] transition-colors hover:bg-[#F3F5F5] hover:text-[#111111]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <p className="mt-2 text-[12px] font-light leading-relaxed text-[#5E6266]">
              We use essential storage for site functionality and optional
              privacy-first{" "}
              <strong className="font-medium text-[#111111]">
                Plausible Analytics
              </strong>{" "}
              (no cross-site tracking cookies). Read our{" "}
              <Link
                href="/privacy-policy"
                className="font-medium text-[#111111] underline underline-offset-2 hover:text-[#252525]"
              >
                Privacy Policy
              </Link>
              .
            </p>

            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleChoice("accepted")}
                className="cursor-pointer rounded-full bg-[#111111] px-4 py-1.5 text-[12px] font-medium text-white transition-colors hover:bg-[#252525]"
              >
                Accept Analytics
              </button>
              <button
                type="button"
                onClick={() => handleChoice("essential")}
                className="cursor-pointer rounded-full border border-[#E4E4E4] bg-[#F8F9F9] px-4 py-1.5 text-[12px] font-medium text-[#111111] transition-colors hover:border-[#111111] hover:bg-white"
              >
                Essential Only
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
