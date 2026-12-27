"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  CheckCircle2,
  GitBranch,
  Layers,
  ShieldCheck,
  Terminal,
} from "lucide-react";

type WorkspaceTab = "architecture" | "governance" | "pipelines";
type EnvFilter = "All" | "Production" | "Staging";

interface ServiceModule {
  name: string;
  layer: string;
  environment: "Production" | "Staging";
  state: "Verified" | "Active" | "Staged";
}

const SERVICE_MODULES: ServiceModule[] = [
  {
    name: "Core API Gateway",
    layer: "Edge Routing",
    environment: "Production",
    state: "Active",
  },
  {
    name: "Identity & Policy Engine",
    layer: "Access Control",
    environment: "Production",
    state: "Verified",
  },
  {
    name: "Event Ingestion Bus",
    layer: "Data Pipeline",
    environment: "Staging",
    state: "Verified",
  },
  {
    name: "Audit & Ledger Store",
    layer: "Persistence",
    environment: "Production",
    state: "Active",
  },
];

const GOVERNANCE_CONTROLS = [
  {
    control: "Schema Contract Validation",
    scope: "Service Boundaries",
    status: "Enforced",
  },
  {
    control: "Role-Based Access Policy",
    scope: "Tenant Isolation",
    status: "Verified",
  },
  {
    control: "Immutable Change Audit",
    scope: "Configuration & Releases",
    status: "Enabled",
  },
];

const INITIAL_RELEASE_STAGES = [
  {
    stage: "Build & Static Analysis",
    detail: "Type-check & lint gate",
    done: true,
  },
  {
    stage: "Integration Verification",
    detail: "API contract suite",
    done: true,
  },
  {
    stage: "Infrastructure Plan",
    detail: "Immutable diff review",
    done: true,
  },
  {
    stage: "Production Promotion",
    detail: "Controlled rollout",
    done: false,
  },
];

export function ConceptualDashboard() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("architecture");
  const [envFilter, setEnvFilter] = useState<EnvFilter>("All");
  const [promotionApproved, setPromotionApproved] = useState(false);

  const tabs: { id: WorkspaceTab; label: string; icon: typeof Layers }[] = [
    { id: "architecture", label: "System Topology", icon: Layers },
    { id: "governance", label: "Governance", icon: ShieldCheck },
    { id: "pipelines", label: "Release Gates", icon: GitBranch },
  ];

  const filteredModules =
    envFilter === "All"
      ? SERVICE_MODULES
      : SERVICE_MODULES.filter((mod) => mod.environment === envFilter);

  const releaseStages = INITIAL_RELEASE_STAGES.map((step, idx) =>
    idx === 3 ? { ...step, done: promotionApproved } : step,
  );
  const completedStages = releaseStages.filter((s) => s.done).length;

  return (
    <div
      className="overflow-hidden rounded-[26px] border border-[#E4E4E4] bg-white vc-shadow-card"
      aria-label="Conceptual enterprise software workbench interface preview"
    >
      {/* Top application chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFEFEF] bg-[#F3F5F5]/90 px-5 py-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#111111] text-white">
            <Terminal className="h-3.5 w-3.5 stroke-[1.75]" />
          </span>
          <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#111111]">
            AZENTRIX WORKBENCH
          </span>
        </div>
        <span className="shrink-0 whitespace-nowrap rounded-full border border-[#E4E4E4] bg-white px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-[#5E6266]">
          Conceptual Preview
        </span>
      </div>

      {/* Interactive view switcher with layoutId spring pill */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EFEFEF] bg-white px-5 py-4">
        <div>
          <p className="text-[14px] font-medium tracking-[-0.015em] text-[#111111]">
            Enterprise Platform Control Plane
          </p>
          <p className="text-[12px] font-light text-[#5E6266]">
            Domain boundary, policy, and release readiness view
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Conceptual workbench views"
          className="inline-flex flex-wrap gap-1 rounded-full border border-[#E4E4E4] bg-[#F3F5F5] p-1"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12px] transition-colors ${
                  isSelected
                    ? "font-medium text-[#111111]"
                    : "text-[#5E6266] hover:text-[#111111]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="az-workbench-tab"
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 440, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-white shadow-[0_2px_10px_-2px_rgba(17,17,17,0.12)]"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5 stroke-[1.75]" />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Body */}
      <div className="grid grid-cols-1 md:grid-cols-12">
        <aside className="border-b border-[#EFEFEF] bg-[#F8F9F9] p-5 md:col-span-4 md:border-b-0 md:border-r">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#5E6266]">
              Environment Context
            </p>
            <div className="inline-flex rounded-full border border-[#E4E4E4] bg-white p-0.5">
              {(["All", "Production", "Staging"] as const).map((env) => (
                <button
                  key={env}
                  type="button"
                  onClick={() => setEnvFilter(env)}
                  className={`cursor-pointer rounded-full px-2 py-0.5 font-mono text-[9.5px] transition-colors ${
                    envFilter === env
                      ? "bg-[#111111] text-white"
                      : "text-[#5E6266] hover:text-[#111111]"
                  }`}
                >
                  {env === "Production" ? "Prod" : env}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="rounded-2xl border border-[#EFEFEF] bg-white p-3.5">
              <p className="text-[11px] font-light text-[#5E6266]">
                Target Architecture
              </p>
              <p className="mt-0.5 text-[13px] font-medium text-[#111111]">
                Multi-Region Core
              </p>
            </div>
            <div className="rounded-2xl border border-[#EFEFEF] bg-white p-3.5">
              <p className="text-[11px] font-light text-[#5E6266]">
                Access Model
              </p>
              <p className="mt-0.5 text-[13px] font-medium text-[#111111]">
                OIDC / Zero-Trust
              </p>
            </div>
            <div className="rounded-2xl border border-[#C5EFBD]/80 bg-[linear-gradient(125deg,rgba(198,252,157,0.22)_0%,rgba(195,219,236,0.2)_100%)] p-3.5">
              <p className="text-[11px] font-light text-[#252525]/80">
                Deployment Mode
              </p>
              <p className="mt-0.5 text-[13px] font-medium text-[#111111]">
                Blue-Green Verified
              </p>
            </div>
          </div>
        </aside>

        <div className="p-5 md:col-span-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeTab}-${envFilter}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            >
              {activeTab === "architecture" && (
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#5E6266]">
                      Registered Domain Services
                    </p>
                    <span className="font-mono text-[10px] tabular-nums text-[#111111]">
                      {filteredModules.length}{" "}
                      {filteredModules.length === 1 ? "Module" : "Modules"}
                    </span>
                  </div>
                  <div className="overflow-hidden rounded-2xl border border-[#EFEFEF]">
                    <table className="w-full text-left text-[12px]">
                      <thead className="border-b border-[#EFEFEF] bg-[#F5F6F6] text-[10px] font-medium uppercase tracking-[0.08em] text-[#5E6266]">
                        <tr>
                          <th className="px-3.5 py-2.5">Service</th>
                          <th className="hidden px-3.5 py-2.5 sm:table-cell">
                            Layer
                          </th>
                          <th className="px-3.5 py-2.5">Env</th>
                          <th className="px-3.5 py-2.5 text-right">State</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EFEFEF] bg-white">
                        {filteredModules.map((mod) => (
                          <tr
                            key={mod.name}
                            className="transition-colors hover:bg-[#F8F9F9]"
                          >
                            <td className="px-3.5 py-3 font-medium text-[#111111]">
                              {mod.name}
                            </td>
                            <td className="hidden px-3.5 py-3 font-light text-[#5E6266] sm:table-cell">
                              {mod.layer}
                            </td>
                            <td className="px-3.5 py-3 font-mono text-[11px] text-[#252525]">
                              {mod.environment}
                            </td>
                            <td className="px-3.5 py-3 text-right">
                              <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full vc-gradient-highlight px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#111111]">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#111111]" />
                                {mod.state}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === "governance" && (
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#5E6266]">
                      Architectural Policy Controls
                    </p>
                    <span className="font-mono text-[10px] tabular-nums text-[#111111]">
                      {GOVERNANCE_CONTROLS.length} Controls Enforced
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {GOVERNANCE_CONTROLS.map((item) => (
                      <div
                        key={item.control}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-[#EFEFEF] bg-white px-4 py-3 transition-colors hover:border-[#C5EFBD]"
                      >
                        <div className="min-w-0">
                          <p className="text-[12.5px] font-medium text-[#111111]">
                            {item.control}
                          </p>
                          <p className="text-[11px] font-light text-[#5E6266]">
                            Scope: {item.scope}
                          </p>
                        </div>
                        <span className="shrink-0 whitespace-nowrap rounded-full vc-gradient-highlight px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#111111]">
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "pipelines" && (
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#5E6266]">
                      Release Verification Sequence
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] tabular-nums text-[#111111]">
                        Stage {completedStages} of {releaseStages.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => setPromotionApproved((v) => !v)}
                        className="cursor-pointer rounded-full border border-[#E4E4E4] bg-[#F8F9F9] px-2.5 py-0.5 font-mono text-[9.5px] font-medium text-[#111111] transition-colors hover:border-[#C5EFBD] hover:bg-white"
                      >
                        {promotionApproved ? "Reset Gate" : "Approve Gate"}
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {releaseStages.map((step) => (
                      <div
                        key={step.stage}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-[#EFEFEF] bg-white px-4 py-3"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <CheckCircle2
                            className={`h-4 w-4 shrink-0 transition-colors ${
                              step.done ? "text-[#111111]" : "text-[#B6B6B6]"
                            }`}
                          />
                          <div className="min-w-0">
                            <p className="text-[12.5px] font-medium text-[#111111]">
                              {step.stage}
                            </p>
                            <p className="text-[11px] font-light text-[#5E6266]">
                              {step.detail}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                            step.done
                              ? "vc-gradient-highlight text-[#111111]"
                              : "bg-[#F3F5F5] text-[#5E6266]"
                          }`}
                        >
                          {step.done ? "Complete" : "Pending"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#EFEFEF] pt-3 font-mono text-[10px] text-[#5E6266]">
            <span>SYS-SPEC · ENTERPRISE ARCHITECTURE VIEW</span>
            <span>NO LIVE TELEMETRY · CONCEPTUAL INTERFACE</span>
          </div>
        </div>
      </div>
    </div>
  );
}
