"use client";

import { FadeInUp } from "@/components/ui/RevealText";
import { WHY_ITEMS } from "@/data/homepage";

export function WhyAzentrix() {
  return (
    <section
      id="why-azentrix"
      className="relative overflow-hidden rounded-[28px] border border-white/12 bg-[#0C0D0E] px-6 py-12 text-white shadow-[0_28px_72px_-24px_rgba(17,17,17,0.42)] sm:rounded-[32px] sm:px-10 sm:py-16 md:px-14"
    >
      {/* Subtle Company UI lime-mint-sky radial glow inside dark card */}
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
          <p className="max-w-sm text-[14px] font-light leading-relaxed text-white/70">
            Four core principles guiding every platform and digital ecosystem we
            design.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_ITEMS.map((item, idx) => (
            <FadeInUp key={item.index} delay={idx * 0.06}>
              <div className="vc-glass-dark flex h-full flex-col justify-between rounded-[22px] p-6 transition-colors duration-300 hover:border-[#C6FC9D]/45">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/10 font-mono text-[10.5px] text-[#C6FC9D]">
                  {item.index}
                </span>
                <div className="mt-8">
                  <h3 className="text-[18px] font-normal tracking-[-0.015em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] font-light leading-relaxed text-white/72">
                    {item.statement}
                  </p>
                </div>
              </div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}
