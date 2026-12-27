"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  CheckCircle2,
  Lock,
  RotateCcw,
  Shield,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";

const AI_STAGES = [
  {
    name: "Data Ingestion",
    role: "Structured input validation",
    state: "Ready",
    spec: "Boundary: Schema-validated",
  },
  {
    name: "Model Pipeline",
    role: "Predictive evaluation stage",
    state: "Configured",
    spec: "Execution: Deterministic",
  },
  {
    name: "Review Layer",
    role: "Human-in-the-loop check",
    state: "Enabled",
    spec: "Gate: Human sign-off",
  },
  {
    name: "Output API",
    role: "System integration boundary",
    state: "Active",
    spec: "Contract: Typed JSON",
  },
] as const;

const HISTOGRAM_HEIGHTS = [40, 62, 50, 74, 60, 82, 58, 70, 88, 66, 78, 54] as const;

/**
 * Conceptual AI & Machine Learning interface mockup.
 * Clicking a stage highlights it and optionally triggers an external pulse (e.g. AIGlassOrb3D).
 * No invented metrics, client names, or live product claims.
 */
export function AiModelWorkbenchMockup({
  compact = false,
  activeStage,
  onSelectStage,
}: {
  compact?: boolean;
  activeStage?: number;
  onSelectStage?: (index: number) => void;
}) {
  const [localActive, setLocalActive] = useState(0);
  const selectedIdx = activeStage ?? localActive;
  const currentStage = AI_STAGES[selectedIdx] ?? AI_STAGES[0];

  const handleSelect = (idx: number) => {
    setLocalActive(idx);
    onSelectStage?.(idx);
  };

  return (
    <div
      className="overflow-hidden rounded-[22px] border border-[#E4E4E4] bg-white/95 vc-shadow-soft backdrop-blur-md"
      aria-label="Conceptual AI and machine learning interface preview"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFEFEF] bg-[#F3F5F5]/90 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full vc-gradient text-[#111111]">
            <Sparkles className="h-3.5 w-3.5 stroke-[1.75]" />
          </span>
          <span className="truncate font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#111111]">
            AI Pipeline Interface
          </span>
        </div>
        <span className="shrink-0 whitespace-nowrap rounded-full border border-[#E4E4E4] bg-white px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-[#5E6266]">
          Conceptual Preview
        </span>
      </div>

      <div className={compact ? "p-4" : "p-5"}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[12.5px] font-medium tracking-[-0.01em] text-[#111111]">
            Workflow Stage Configuration
          </p>
          <span className="font-mono text-[10px] tabular-nums text-[#5E6266]">
            Stage 0{selectedIdx + 1} / 0{AI_STAGES.length}
          </span>
        </div>

        <div className="space-y-2">
          {AI_STAGES.map((stage, idx) => {
            const isSelected = selectedIdx === idx;
            return (
              <button
                key={stage.name}
                type="button"
                onClick={() => handleSelect(idx)}
                aria-pressed={isSelected}
                className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border px-3.5 py-2.5 text-left transition-all duration-200 ${
                  isSelected
                    ? "border-[#C5EFBD] bg-[linear-gradient(90deg,rgba(198,252,157,0.24)_0%,rgba(195,219,236,0.2)_100%)] shadow-[0_6px_16px_-10px_rgba(17,17,17,0.16)]"
                    : "border-[#EFEFEF] bg-[#F8F9F9] hover:border-[#D9E2DE] hover:bg-white"
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-medium tabular-nums transition-colors ${
                      isSelected
                        ? "bg-[#111111] text-white"
                        : "border border-[#E4E4E4] bg-white text-[#5E6266]"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-medium text-[#111111]">
                      {stage.name}
                    </p>
                    <p className="text-[11px] font-light text-[#5E6266]">
                      {stage.role}
                    </p>
                  </div>
                </div>
                <span
                  className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 font-mono text-[9.5px] ${
                    isSelected
                      ? "bg-white font-medium text-[#111111] shadow-2xs"
                      : "border border-[#E4E4E4] bg-white/80 text-[#5E6266]"
                  }`}
                >
                  {stage.state}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 border-t border-[#EFEFEF] pt-3">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#5E6266]">
            <span>{currentStage.spec}</span>
            <span className="text-[#7A7E82]">Conceptual · No live data</span>
          </div>
          <div className="mt-2.5 grid grid-cols-12 gap-1.5">
            {HISTOGRAM_HEIGHTS.map((h, i) => {
              const highlighted = i % 4 === selectedIdx;
              return (
                <div
                  key={i}
                  className="flex h-12 items-end overflow-hidden rounded-[6px] bg-[#F3F5F5]"
                >
                  <motion.div
                    initial={false}
                    animate={{
                      height: `${highlighted ? Math.min(96, h + 10) : h}%`,
                    }}
                    transition={{ type: "spring", stiffness: 320, damping: 26 }}
                    className={`w-full rounded-[5px] transition-colors duration-300 ${
                      highlighted
                        ? "bg-[#111111]"
                        : i % 2 === 0
                          ? "vc-gradient"
                          : "bg-[#D5DFE8]"
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

const SECURITY_LAYERS = [
  {
    layer: "Identity & Access",
    control: "Role-based permission review",
    status: "Protected",
    detail: "Scoped least-privilege policies with short-lived session tokens.",
  },
  {
    layer: "Network Perimeter",
    control: "Boundary traffic inspection",
    status: "Monitored",
    detail: "Ingress filtering and segmented service-to-service routing.",
  },
  {
    layer: "Application Layer",
    control: "Input & session verification",
    status: "Enabled",
    detail: "Strict payload validation and CSRF/session boundary checks.",
  },
  {
    layer: "Audit & Logging",
    control: "Event history retention",
    status: "Active",
    detail: "Structured, tamper-evident operational event records.",
  },
] as const;

/**
 * Conceptual Cybersecurity posture interface mockup.
 * Interactive layer selection with zero invented metrics or client claims.
 */
export function CybersecurityPostureMockup() {
  const [selectedLayerIdx, setSelectedLayerIdx] = useState(0);
  const activeLayer = SECURITY_LAYERS[selectedLayerIdx] ?? SECURITY_LAYERS[0];

  return (
    <div
      className="overflow-hidden rounded-[22px] border border-[#E4E4E4] bg-white/95 vc-shadow-soft backdrop-blur-md"
      aria-label="Conceptual cybersecurity interface preview"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFEFEF] bg-[#F3F5F5]/90 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#111111] text-white">
            <Shield className="h-3.5 w-3.5 stroke-[1.75]" />
          </span>
          <span className="truncate font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#111111]">
            Security Posture View
          </span>
        </div>
        <span className="shrink-0 whitespace-nowrap rounded-full border border-[#E4E4E4] bg-white px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-[#5E6266]">
          Conceptual Preview
        </span>
      </div>

      <div className="p-5">
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { label: "Access", val: "Scoped" },
            { label: "Detection", val: "Continuous" },
            { label: "Layers", val: `0${SECURITY_LAYERS.length} Active` },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#EFEFEF] bg-[#F5F6F6] p-3"
            >
              <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#5E6266]">
                {item.label}
              </p>
              <p className="mt-0.5 text-[12.5px] font-medium tabular-nums text-[#111111]">
                {item.val}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-[#EFEFEF]">
          <table className="w-full text-left text-[12px]">
            <thead className="border-b border-[#EFEFEF] bg-[#F5F6F6] text-[9.5px] font-medium uppercase tracking-[0.1em] text-[#5E6266]">
              <tr>
                <th className="px-3.5 py-2.5">Control Layer</th>
                <th className="hidden px-3.5 py-2.5 sm:table-cell">Focus</th>
                <th className="px-3.5 py-2.5 text-right">State</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFEFEF] bg-white">
              {SECURITY_LAYERS.map((row, idx) => {
                const isSelected = selectedLayerIdx === idx;
                return (
                  <tr
                    key={row.layer}
                    onClick={() => setSelectedLayerIdx(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedLayerIdx(idx);
                      }
                    }}
                    tabIndex={0}
                    aria-selected={isSelected}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? "bg-[linear-gradient(90deg,rgba(198,252,157,0.18)_0%,rgba(195,219,236,0.14)_100%)]"
                        : "hover:bg-[#F8F9F9]"
                    }`}
                  >
                    <td className="px-3.5 py-2.5 font-medium text-[#111111]">
                      <span className="inline-flex items-center gap-2">
                        <span
                          className={`h-1.5 w-1.5 rounded-full transition-colors ${
                            isSelected ? "bg-[#111111]" : "bg-[#CBD2D6]"
                          }`}
                        />
                        {row.layer}
                      </span>
                    </td>
                    <td className="hidden px-3.5 py-2.5 font-light text-[#5E6266] sm:table-cell">
                      {row.control}
                    </td>
                    <td className="px-3.5 py-2.5 text-right">
                      <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full vc-gradient-highlight px-2.5 py-0.5 font-mono text-[9.5px] font-medium text-[#111111]">
                        <Lock className="h-2.5 w-2.5" />
                        {row.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#EFEFEF] bg-[#F8F9F9] px-3.5 py-2.5">
          <p className="text-[11.5px] font-light text-[#252525]">
            <span className="font-medium text-[#111111]">
              {activeLayer.layer}:
            </span>{" "}
            {activeLayer.detail}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive conceptual Privacy & Consent management interface (DPDP-aligned concept).
 * Explicitly labeled as a conceptual demonstration — not legal advice or a certified product.
 */
export function ConsentGovernanceMockup() {
  const [preferences, setPreferences] = useState({
    analytics: false,
    personalization: false,
  });

  function toggle(key: "analytics" | "personalization") {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function resetOptional() {
    setPreferences({ analytics: false, personalization: false });
  }

  const activeCount =
    1 + (preferences.analytics ? 1 : 0) + (preferences.personalization ? 1 : 0);

  return (
    <div
      className="overflow-hidden rounded-[22px] border border-[#E4E4E4] bg-white/95 vc-shadow-soft backdrop-blur-md"
      aria-label="Conceptual privacy and consent management interface preview"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFEFEF] bg-[#F3F5F5]/90 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full vc-gradient text-[#111111]">
            <SlidersHorizontal className="h-3.5 w-3.5 stroke-[1.75]" />
          </span>
          <span className="truncate font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#111111]">
            Privacy &amp; Consent Interface
          </span>
        </div>
        <span className="shrink-0 whitespace-nowrap rounded-full border border-[#E4E4E4] bg-white px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-[#5E6266]">
          Conceptual Preview
        </span>
      </div>

      <div className="p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <p className="text-[13px] font-medium tracking-[-0.01em] text-[#111111]">
              Data Transparency &amp; Preference Controls
            </p>
            <p className="mt-1 text-[11.5px] font-light leading-relaxed text-[#5E6266]">
              Illustrative interface concept showing clear notice states and
              optional preference toggles. Not legal advice or certification.
            </p>
          </div>
          <span className="shrink-0 whitespace-nowrap rounded-full border border-[#E4E4E4] bg-[#F8F9F9] px-2.5 py-1 font-mono text-[10px] font-medium tabular-nums text-[#111111]">
            {activeCount} / 3 Active
          </span>
        </div>

        <div className="mt-4 divide-y divide-[#EFEFEF] overflow-hidden rounded-2xl border border-[#EFEFEF]">
          <div className="flex items-center justify-between gap-4 bg-[#FAFAFA] px-4 py-3">
            <div className="min-w-0">
              <p className="text-[12.5px] font-medium text-[#111111]">
                Essential Operations
              </p>
              <p className="text-[11px] font-light text-[#5E6266]">
                Core session continuity and security
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full vc-gradient-highlight px-2.5 py-0.5 font-mono text-[9.5px] font-medium text-[#111111]">
              <CheckCircle2 className="h-3 w-3" />
              Always on
            </span>
          </div>

          {(
            [
              {
                key: "analytics",
                label: "Usage Analytics",
                desc: "Aggregated interface diagnostics",
                aria: "Toggle conceptual usage analytics preference",
              },
              {
                key: "personalization",
                label: "Service Personalization",
                desc: "Optional tailored workflow settings",
                aria: "Toggle conceptual personalization preference",
              },
            ] as const
          ).map((item) => {
            const on = preferences[item.key];
            return (
              <div
                key={item.key}
                className="flex items-center justify-between gap-4 bg-white px-4 py-3 transition-colors hover:bg-[#FAFAFA]"
              >
                <div className="min-w-0">
                  <p className="text-[12.5px] font-medium text-[#111111]">
                    {item.label}
                  </p>
                  <p className="text-[11px] font-light text-[#5E6266]">
                    {item.desc}
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  aria-label={item.aria}
                  onClick={() => toggle(item.key)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-200 ${
                    on ? "vc-gradient" : "bg-[#E4E4E4]"
                  }`}
                >
                  <motion.span
                    layout
                    transition={{ type: "spring", stiffness: 520, damping: 32 }}
                    className={`block h-5 w-5 rounded-full shadow-2xs ${
                      on ? "ml-auto bg-[#111111]" : "bg-white"
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-1">
          <span className="font-mono text-[10px] text-[#5E6266]">
            {activeCount === 1
              ? "Notice State: Essential only"
              : "Notice State: Explicit optional consent"}
          </span>
          {activeCount > 1 && (
            <button
              type="button"
              onClick={resetOptional}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#E4E4E4] bg-white px-2.5 py-1 font-mono text-[9.5px] font-medium text-[#111111] transition-colors hover:border-[#C5EFBD]"
            >
              <RotateCcw className="h-2.5 w-2.5" />
              Reset optional
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
