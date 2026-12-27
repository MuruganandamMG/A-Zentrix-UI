"use client";

import { Cpu, Network, ShieldCheck, Sparkles } from "lucide-react";
import { FadeInUp } from "@/components/ui/RevealText";
import { WHY_ITEMS } from "@/data/homepage";

const WHY_ICONS = {
  "01": Cpu,
  "02": Network,
  "03": Sparkles,
  "04": ShieldCheck,
} as const;

const WHY_TAGS = {
  "01": "Applied Systems",
  "02": "Unified Architecture",
  "03": "Signal Design",
  "04": "DPDP Alignment",
} as const;

export function WhyAzentrix() {
  return (
    <section
      id="why-azentrix"
      className="relative overflow-hidden rounded-[28px] border border-white/12 bg-[#0C0D0E] px-6 py-12 text-white shadow-[0_28px_72px_-24px_rgba(17,17,17,0.42)] sm:rounded-[32px] sm:px-10 sm:py-16 md:px-14"
    >
      {/* Subtle lime-mint-sky radial glow inside dark card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(198,252,157,0.22)_0%,rgba(195,219,236,0.1)_48%,transparent_72%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(195,219,236,0.16)_0%,transparent_70%)] blur-2xl"
      />

      <div className="relative z-10">
        <div className="flex flex-col justify-between gap-4 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center rounded-full border border-white/16 bg-white/8 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C6FC9D]">
              05 / Why A-Zentrix
            </span>
            <h2 className="mt-4 text-[28px] font-normal leading-[1.15] tracking-[-0.028em] text-white sm:text-[36px]">
              Intelligence, Engineered.
            </h2>
          </div>
          <p className="max-w-sm text-[14px] font-light leading-relaxed text-white/75">
            Four core principles guiding every platform and digital ecosystem we
            design.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {WHY_ITEMS.map((item, idx) => {
            const Icon =
              WHY_ICONS[item.index as keyof typeof WHY_ICONS] ?? Cpu;
            const tag =
              WHY_TAGS[item.index as keyof typeof WHY_TAGS] ?? "Core Principle";
            const isAnchorCard = idx === 0 || idx === 3;
            const spanClass = isAnchorCard
              ? "lg:col-span-7"
              : "lg:col-span-5";

            return (
              <FadeInUp key={item.index} delay={idx * 0.06} className={spanClass}>
                <div
                  className={`group vc-glass-dark relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C6FC9D]/45 sm:p-7 ${
                    isAnchorCard
                      ? "bg-[linear-gradient(135deg,rgba(255,255,255,0.06)_0%,rgba(198,252,157,0.06)_100%)]"
                      : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 font-mono text-[10.5px] tabular-nums text-[#C6FC9D] transition-colors group-hover:border-[#C6FC9D]/40 group-hover:bg-[#C6FC9D]/15">
                      {item.index}
                    </span>

                    <div className="flex items-center gap-2">
                      <span className="rounded-full border border-white/12 bg-white/6 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-white/70">
                        {tag}
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/8 text-white/85 transition-transform duration-300 group-hover:scale-105 group-hover:text-[#C6FC9D]">
                        <Icon className="h-4 w-4 stroke-[1.75]" />
                      </span>
                    </div>
                  </div>

                  <div className="mt-8">
                    <h3 className="text-[19px] font-normal tracking-[-0.015em] text-white sm:text-[20px]">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-lg text-[14px] font-light leading-relaxed text-white/75">
                      {item.statement}
                    </p>
                  </div>
                </div>
              </FadeInUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
