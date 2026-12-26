"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Bot,
  Box,
  Braces,
  Cloud,
  Code2,
  Coffee,
  Cpu,
  Database,
  Eye,
  FileCode2,
  Flame,
  FlaskConical,
  GitBranch,
  GitCommitHorizontal,
  Globe,
  HardDrive,
  LayoutGrid,
  Link2,
  Network,
  Palette,
  ScanFace,
  Server,
  Shield,
  Smile,
  Sparkles,
  Terminal,
  Wind,
  X,
  Zap,
  Brain,
  Layers,
  type LucideIcon,
} from "lucide-react";
import {
  TECH_STACK_CATEGORIES,
  type TechStackCategory,
  type TechStackCategoryId,
  type TechStackItem,
} from "@/data/homepage";

const TECH_ICONS: Record<TechStackItem["icon"], LucideIcon> = {
  sparkles: Sparkles,
  brain: Brain,
  bot: Bot,
  network: Network,
  book: BookOpen,
  terminal: Terminal,
  link: Link2,
  "git-branch": GitBranch,
  smile: Smile,
  flame: Flame,
  cpu: Cpu,
  eye: Eye,
  "scan-face": ScanFace,
  "bar-chart": BarChart3,
  code: Code2,
  database: Database,
  braces: Braces,
  coffee: Coffee,
  "file-code": FileCode2,
  palette: Palette,
  zap: Zap,
  flask: FlaskConical,
  layout: LayoutGrid,
  wind: Wind,
  globe: Globe,
  server: Server,
  box: Box,
  "git-commit": GitCommitHorizontal,
  github: GitBranch,
  shield: Shield,
  "hard-drive": HardDrive,
  cloud: Cloud,
};

function TechStackTreeCard({
  category,
  singleColumnGrid = false,
}: {
  category: TechStackCategory;
  singleColumnGrid?: boolean;
}) {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <div className="flex h-full flex-col rounded-[22px] border border-[#E4E4E4] bg-white p-5 vc-shadow-soft sm:p-6">
      {/* Category header with crisp vertical bar echoing the reference tree */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-4 w-[2.5px] rounded-full bg-[#111111]"
          />
          <h3 className="text-[14.5px] font-semibold tracking-[-0.015em] text-[#111111]">
            {category.label}
            <span className="ml-1.5 font-mono text-[12px] font-normal text-[#7A7E82]">
              ({category.items.length})
            </span>
          </h3>
        </div>
      </div>

      {/* Tree branch list */}
      <ul
        className={`relative mt-3 ml-[1px] border-l border-[#DCE1E5] pl-0 ${
          singleColumnGrid
            ? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 sm:border-l-0"
            : "space-y-0.5"
        }`}
      >
        {category.items.map((item) => {
          const Icon = TECH_ICONS[item.icon];
          const isActive = hoveredItem === item.name;
          return (
            <li
              key={item.name}
              onMouseEnter={() => setHoveredItem(item.name)}
              onMouseLeave={() =>
                setHoveredItem((curr) => (curr === item.name ? null : curr))
              }
              className={`group relative flex items-center gap-2.5 py-1.5 pr-3 text-[13px] transition-colors duration-200 ${
                singleColumnGrid
                  ? "pl-3.5 sm:pl-4 sm:border-l sm:border-[#DCE1E5]"
                  : "pl-5"
              }`}
            >
              {/* Curved tree connector line */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -left-[1px] top-0 h-[55%] w-3.5 rounded-bl-[8px] border-b border-l transition-colors duration-200 ${
                  isActive ? "border-[#111111]" : "border-[#DCE1E5]"
                } ${singleColumnGrid ? "hidden sm:block" : ""}`}
              />
              {!singleColumnGrid && isActive && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[3px] top-[52%] h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#111111] ring-2 ring-[#C6FC9D]"
                />
              )}

              <span
                className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 ${
                  isActive
                    ? "border-[#C5EFBD] bg-[linear-gradient(125deg,rgba(198,252,157,0.34)_0%,rgba(195,219,236,0.28)_100%)] scale-105"
                    : "border-[#EFEFEF] bg-[#F7F8F8]"
                }`}
              >
                <Icon
                  className="h-3.5 w-3.5 stroke-[1.75]"
                  style={{ color: item.accent }}
                />
              </span>

              <span
                className={`truncate transition-colors duration-200 ${
                  isActive
                    ? "font-semibold text-[#111111]"
                    : "font-normal text-[#5E6266] group-hover:text-[#111111]"
                }`}
              >
                {item.name}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function MarqueeSequence({
  prefix,
  activeId,
  onSelect,
}: {
  prefix: string;
  activeId: TechStackCategoryId | "all" | null;
  onSelect: (id: TechStackCategoryId) => void;
}) {
  return (
    <div className="flex shrink-0 items-center">
      {Array.from({ length: 2 }).map((_, repeatIdx) =>
        TECH_STACK_CATEGORIES.map((category) => {
          const isSelected = activeId === category.id || activeId === "all";
          return (
            <span
              key={`${prefix}-${repeatIdx}-${category.id}`}
              className="flex shrink-0 items-center"
            >
              <button
                type="button"
                onClick={() => onSelect(category.id)}
                aria-expanded={activeId === category.id || activeId === "all"}
                aria-controls="tech-stack-drawer"
                className={`group inline-flex cursor-pointer items-baseline gap-1.5 rounded-full px-3 py-1 transition-all duration-200 active:scale-[0.97] ${
                  isSelected
                    ? "vc-gradient-highlight text-[#111111]"
                    : "hover:bg-white/80"
                }`}
              >
                <span
                  className={`text-[20px] font-light uppercase tracking-[0.06em] transition-colors sm:text-[26px] md:text-[28px] ${
                    isSelected
                      ? "font-normal text-[#111111]"
                      : "text-[#6D7175] group-hover:text-[#111111]"
                  }`}
                >
                  {category.marqueeLabel}
                </span>
                <span className="font-mono text-[11px] font-normal text-[#7A7E82] group-hover:text-[#111111]">
                  ({category.items.length})
                </span>
              </button>
              <ArrowRight
                aria-hidden="true"
                className="mx-4 h-5 w-5 shrink-0 stroke-[1.15] text-[#8A8E92] sm:mx-6 sm:h-6 sm:w-6 md:mx-8"
              />
            </span>
          );
        }),
      )}
    </div>
  );
}

export function MarqueeBand() {
  const shouldReduceMotion = useReducedMotion();
  const [selected, setSelected] = useState<TechStackCategoryId | "all" | null>(
    null,
  );

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    stiffness: 220,
    damping: 34,
    mass: 0.45,
  });
  const skewX = useTransform(smoothVelocity, [-1800, 0, 1800], [3, 0, -3], {
    clamp: true,
  });

  useEffect(() => {
    if (selected === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelected(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  const handleMarqueeClick = (id: TechStackCategoryId) => {
    setSelected((curr) => (curr === id ? null : id));
  };

  const activeCategories =
    selected === "all"
      ? TECH_STACK_CATEGORIES
      : selected
        ? TECH_STACK_CATEGORIES.filter((cat) => cat.id === selected)
        : [];

  return (
    <section
      id="tech-stack"
      aria-label="A-Zentrix Technology Stack"
      className="overflow-hidden rounded-[24px] border border-white/80 bg-[#F3F5F5] vc-shadow-soft sm:rounded-[28px]"
    >
      {/* Interactive Marquee Ticker (overflow-clip prevents focus scroll shifting edge masks) */}
      <div
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 4.5%, black 95.5%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 4.5%, black 95.5%, transparent 100%)",
        }}
        className="vc-marquee-pause relative overflow-clip py-5 sm:py-6 md:py-7"
      >
        <motion.div
          className="will-change-transform"
          style={shouldReduceMotion ? undefined : { skewX }}
        >
          <div
            className="vc-marquee-left flex w-max items-center"
            style={{ ["--vc-marquee-duration" as string]: "34s" }}
          >
            <MarqueeSequence
              prefix="a"
              activeId={selected}
              onSelect={handleMarqueeClick}
            />
            <MarqueeSequence
              prefix="b"
              activeId={selected}
              onSelect={handleMarqueeClick}
            />
          </div>
        </motion.div>
      </div>

      {/* Subtle hint pill bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E4E4]/75 bg-white/55 px-5 py-2.5 sm:px-7">
        <span className="inline-flex items-center gap-2 text-[11.5px] font-light text-[#5E6266]">
          <Layers className="h-3.5 w-3.5 text-[#111111]" />
          <span>
            {selected
              ? "Click a category tab or Press Esc to collapse"
              : "Click any category above to inspect the full tech stack"}
          </span>
        </span>

        <button
          type="button"
          onClick={() => setSelected((curr) => (curr === "all" ? null : "all"))}
          aria-expanded={selected === "all"}
          aria-controls="tech-stack-drawer"
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-medium transition-colors ${
            selected === "all"
              ? "border-[#111111] bg-[#111111] text-white"
              : "border-[#E4E4E4] bg-white text-[#111111] hover:border-[#C5EFBD]"
          }`}
        >
          <span>{selected === "all" ? "Hide All Stacks" : "View All (36)"}</span>
        </button>
      </div>

      {/* Expandable Tech Stack Tree Drawer */}
      <AnimatePresence initial={false}>
        {selected !== null && (
          <motion.div
            id="tech-stack-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.34,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="overflow-hidden border-t border-[#E4E4E4]"
          >
            <div className="bg-[#F3F5F5] p-5 sm:p-7 md:p-8">
              {/* Drawer Category Tabs + Close */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div
                  role="tablist"
                  aria-label="Technology stack categories"
                  className="inline-flex flex-wrap gap-1 rounded-full border border-[#E4E4E4] bg-white/90 p-1"
                >
                  {(
                    [
                      { id: "all", label: "All (36)" },
                      ...TECH_STACK_CATEGORIES.map((c) => ({
                        id: c.id,
                        label: `${c.label} (${c.items.length})`,
                      })),
                    ] as const
                  ).map((tab) => {
                    const isActive = selected === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelected(tab.id)}
                        className={`relative cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12px] transition-colors ${
                          isActive
                            ? "font-medium text-[#111111]"
                            : "text-[#5E6266] hover:text-[#111111]"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="az-stack-tab"
                            aria-hidden="true"
                            transition={{
                              type: "spring",
                              stiffness: 440,
                              damping: 34,
                            }}
                            className="absolute inset-0 rounded-full vc-gradient-highlight shadow-[0_2px_10px_-2px_rgba(17,17,17,0.1)]"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close tech stack drawer"
                  className="inline-flex h-8.5 w-8.5 cursor-pointer items-center justify-center rounded-full border border-[#E4E4E4] bg-white text-[#111111] transition-colors hover:border-[#C5EFBD]"
                >
                  <X className="h-4 w-4 stroke-[1.75]" />
                </button>
              </div>

              {/* Tree Card Grid */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selected}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                  className={
                    selected === "all"
                      ? "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 items-start"
                      : "grid grid-cols-1"
                  }
                >
                  {activeCategories.map((category) => (
                    <TechStackTreeCard
                      key={category.id}
                      category={category}
                      singleColumnGrid={selected !== "all"}
                    />
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
