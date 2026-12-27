"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { SERVICE_FAQS } from "@/data/homepage";

export function ServiceFaqAccordion() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#E8EBEB] rounded-[24px] border border-[#E8EBEB] bg-[#FAFAFA]">
      {SERVICE_FAQS.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.question} className="px-5 py-4 sm:px-7 sm:py-5">
            <button
              type="button"
              onClick={() => setOpenIndex((curr) => (curr === idx ? null : idx))}
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
            >
              <span className="text-[15.5px] font-medium tracking-[-0.015em] text-[#111111] sm:text-[16.5px]">
                {faq.question}
              </span>
              <span
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  isOpen
                    ? "border-[#111111] bg-[#111111] text-[#C6FC9D]"
                    : "border-[#E4E4E4] bg-white text-[#111111]"
                }`}
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, height: 0 }
                  }
                  animate={{ opacity: 1, height: "auto" }}
                  exit={
                    prefersReducedMotion ? undefined : { opacity: 0, height: 0 }
                  }
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="mt-3 max-w-3xl text-[14px] font-light leading-relaxed text-[#555A5F]">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
