"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useSiteShell } from "@/components/layout/SiteShell";
import { DynamicOrbitalHub3D } from "@/components/three/ClientScenes";
import {
  AzentrixLogo,
  MicroBadge,
  SplitPillButton,
} from "@/components/ui/Primitives";
import { ECOSYSTEM_NODES } from "@/data/homepage";

interface EcosystemOrbitalShowcaseProps {
  compact?: boolean;
  className?: string;
}

export function EcosystemOrbitalShowcase({
  compact = false,
  className = "",
}: EcosystemOrbitalShowcaseProps) {
  const { openEnquiry } = useSiteShell();
  const [selectedId, setSelectedId] = useState<string>(ECOSYSTEM_NODES[0].id);
  const activeNode =
    ECOSYSTEM_NODES.find((node) => node.id === selectedId) ?? ECOSYSTEM_NODES[0];

  return (
    <div
      className={`overflow-hidden rounded-[28px] border border-[#E4E4E4] bg-white vc-shadow-soft ${className}`}
    >
      <div
        className={`grid grid-cols-1 ${compact ? "lg:grid-cols-12" : "lg:grid-cols-12"}`}
      >
        {/* Interactive Orbital WebGL Stage */}
        <div
          className={`relative overflow-hidden bg-[radial-gradient(circle_at_50%_50%,#FFFFFF_0%,#F6F8F8_62%,#EFF3F5_100%)] ${
            compact
              ? "min-h-[300px] sm:min-h-[340px] lg:col-span-7"
              : "min-h-[340px] sm:min-h-[460px] lg:col-span-8"
          }`}
        >
          <DynamicOrbitalHub3D className="absolute inset-0 h-full w-full" />

          {/* Centered A-Zentrix core badge */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="vc-glass rounded-full px-5 py-2.5 shadow-[0_12px_36px_-12px_rgba(17,17,17,0.16)]">
              <AzentrixLogo size={compact ? "sm" : "md"} />
            </div>
          </div>

          {/* Desktop orbital interactive pills */}
          <div className="hidden md:block">
            {ECOSYSTEM_NODES.map((node) => {
              const isSelected = node.id === activeNode.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  onFocus={() => setSelectedId(node.id)}
                  aria-pressed={isSelected}
                  style={{
                    left: `${node.leftPct}%`,
                    top: `${node.topPct}%`,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[12px] tracking-[-0.01em] transition-all duration-200 active:scale-[0.96] ${
                    isSelected
                      ? "border-[#111111] bg-[#111111] font-medium text-white shadow-[0_10px_24px_-8px_rgba(17,17,17,0.38)]"
                      : "vc-glass text-[#111111] hover:border-[#C5EFBD] hover:bg-white"
                  }`}
                >
                  <span className="mr-1.5 font-mono text-[10px] opacity-70">
                    {node.number}
                  </span>
                  <span>{node.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Top label pill */}
          <div className="pointer-events-none absolute left-4 top-4">
            <MicroBadge className="bg-white/85">
              Conceptual Ecosystem Map
            </MicroBadge>
          </div>
        </div>

        {/* Right Detail Panel + Mobile Node Selector */}
        <div
          className={`flex flex-col justify-between border-t border-[#EFEFEF] bg-[#FAFAFA]/85 p-6 sm:p-7 lg:border-l lg:border-t-0 ${
            compact ? "lg:col-span-5" : "lg:col-span-4"
          }`}
        >
          <div>
            {/* Mobile pill selector */}
            <div
              className="mb-5 flex flex-wrap gap-2 md:hidden"
              role="group"
              aria-label="Select ecosystem capability"
            >
              {ECOSYSTEM_NODES.map((node) => {
                const isSelected = node.id === activeNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    aria-pressed={isSelected}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-[11.5px] transition-colors ${
                      isSelected
                        ? "border-[#111111] bg-[#111111] text-white"
                        : "border-[#E4E4E4] bg-white text-[#252525]"
                    }`}
                  >
                    {node.shortLabel}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10.5px] font-medium text-[#111111]">
                    {activeNode.number}
                  </span>
                  <span className="text-[#D4D7DA]">/</span>
                  <MicroBadge
                    variant={
                      activeNode.id === "privacy-dpdp" ? "gradient" : "neutral"
                    }
                  >
                    {activeNode.category}
                  </MicroBadge>
                </div>

                <h3 className="mt-4 text-[21px] font-medium leading-[1.22] tracking-[-0.02em] text-[#111111]">
                  {activeNode.title}
                </h3>

                <p className="mt-2.5 text-[13.5px] font-light leading-relaxed text-[#5E6266]">
                  {activeNode.summary}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {activeNode.highlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-[#E4E4E4] bg-white px-3 py-1 text-[11.5px] text-[#252525]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E4E4]/80 pt-5">
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#7A7E82]">
              Select any node
            </span>
            <SplitPillButton
              label="Discuss Scope"
              size="sm"
              variant="dark"
              onClick={() => openEnquiry(activeNode.title)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
