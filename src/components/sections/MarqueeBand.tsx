"use client";

import { useEffect, useId, useRef, useState } from "react";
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
  Brain,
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

function TechStackTreeList({ category }: { category: TechStackCategory }) {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const useTwoCols = category.items.length > 8;

  return (
    <ul
      className={`mt-2 ${
        useTwoCols
          ? "grid grid-cols-1 gap-x-6 gap-y-0.5 sm:grid-cols-2"
          : "space-y-0.5"
      }`}
    >
      {category.items.map((item, idx) => {
        const Icon = TECH_ICONS[item.icon];
        const isActive = hoveredItem === item.name;

        return (
          <motion.li
            key={item.name}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.22,
              delay: Math.min(idx * 0.022, 0.22),
              ease: [0.23, 1, 0.32, 1],
            }}
            onMouseEnter={() => setHoveredItem(item.name)}
            onMouseLeave={() =>
              setHoveredItem((curr) => (curr === item.name ? null : curr))
            }
            className="group relative flex items-center gap-3 border-l border-[#DCE1E5] py-2 pl-5 pr-3 text-[13.5px] transition-colors duration-200"
          >
            {/* Curved tree branch connector */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute -left-[1px] top-0 h-[54%] w-3.5 rounded-bl-[8px] border-b border-l transition-colors duration-200 ${
                isActive ? "border-[#111111]" : "border-[#DCE1E5]"
              }`}
            />
            {isActive && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-[3.5px] top-[52%] h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-[#111111] ring-2 ring-[#C6FC9D]"
              />
            )}

            <span
              className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 ${
                isActive
                  ? "scale-105 border-[#C5EFBD] bg-[linear-gradient(125deg,rgba(198,252,157,0.34)_0%,rgba(195,219,236,0.28)_100%)]"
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
                  : "font-normal text-[#4C5054] group-hover:text-[#111111]"
              }`}
            >
              {item.name}
            </span>
          </motion.li>
        );
      })}
    </ul>
  );
}

function MarqueeSequence({
  prefix,
  activeId,
  onSelect,
}: {
  prefix: string;
  activeId: TechStackCategoryId | null;
  onSelect: (id: TechStackCategoryId) => void;
}) {
  return (
    <div className="flex shrink-0 items-center">
      {Array.from({ length: 2 }).map((_, repeatIdx) =>
        TECH_STACK_CATEGORIES.map((category) => {
          const isSelected = activeId === category.id;
          return (
            <span
              key={`${prefix}-${repeatIdx}-${category.id}`}
              className="flex shrink-0 items-center"
            >
              <button
                type="button"
                onClick={() => onSelect(category.id)}
                aria-haspopup="dialog"
                aria-expanded={isSelected}
                className={`group inline-flex cursor-pointer items-baseline gap-1.5 rounded-full px-3.5 py-1.5 transition-all duration-200 active:scale-[0.97] ${
                  isSelected
                    ? "vc-gradient-highlight text-[#111111]"
                    : "hover:bg-white/85"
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
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const [selected, setSelected] = useState<TechStackCategoryId | null>(null);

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

  const isModalOpen = selected !== null;

  useEffect(() => {
    if (!isModalOpen) return;

    prevFocusRef.current = document.activeElement as HTMLElement | null;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setSelected(null);
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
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

    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      prevFocusRef.current?.focus?.();
    };
  }, [isModalOpen]);

  const activeCategory = selected
    ? (TECH_STACK_CATEGORIES.find((cat) => cat.id === selected) ?? null)
    : null;

  return (
    <>
      <section
        id="tech-stack"
        aria-label="A-Zentrix Technology Stack"
        className="overflow-clip rounded-[24px] border border-white/80 bg-[#F3F5F5] vc-shadow-soft sm:rounded-[28px]"
      >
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
                onSelect={setSelected}
              />
              <MarqueeSequence
                prefix="b"
                activeId={selected}
                onSelect={setSelected}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Animated Pop-up Dialog */}
      <AnimatePresence>
        {activeCategory && (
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
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              onClick={() => setSelected(null)}
              aria-hidden="true"
              className="absolute inset-0 bg-[#111111]/38 backdrop-blur-md"
            />

            <motion.div
              ref={dialogRef}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.94, y: 18 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.95, y: 12 }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 360, damping: 30, mass: 0.85 }
              }
              className="relative z-10 max-h-[88vh] w-full max-w-[680px] overflow-y-auto rounded-[28px] border border-white/85 bg-white/95 p-6 shadow-[0_32px_80px_-24px_rgba(17,17,17,0.34)] backdrop-blur-xl sm:p-8"
            >
              {/* Popup Header */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center rounded-full vc-gradient-highlight px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#111111]">
                    Tech Stack · {activeCategory.items.length} Tools
                  </span>
                  <h2
                    id={titleId}
                    className="mt-3 flex items-center gap-2.5 text-[24px] font-medium leading-[1.16] tracking-[-0.025em] text-[#111111] sm:text-[28px]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-5 w-[3px] rounded-full bg-[#111111]"
                    />
                    <span>{activeCategory.label}</span>
                  </h2>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close tech stack popup"
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E4E4E4] bg-[#F5F5F5] text-[#111111] transition-colors hover:border-[#C5EFBD] hover:bg-white"
                >
                  <X className="h-4 w-4 stroke-[1.75]" />
                </button>
              </div>

              {/* Seamless Category Switcher Tabs */}
              <div
                role="tablist"
                aria-label="Switch tech stack category"
                className="mt-5 inline-flex flex-wrap gap-1 rounded-full border border-[#E4E4E4] bg-[#F3F5F5] p-1"
              >
                {TECH_STACK_CATEGORIES.map((category) => {
                  const isActive = category.id === activeCategory.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelected(category.id)}
                      className={`relative cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 text-[12px] transition-colors ${
                        isActive
                          ? "font-medium text-[#111111]"
                          : "text-[#5E6266] hover:text-[#111111]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="az-stack-popup-tab"
                          aria-hidden="true"
                          transition={{
                            type: "spring",
                            stiffness: 440,
                            damping: 34,
                          }}
                          className="absolute inset-0 rounded-full bg-white shadow-[0_2px_10px_-2px_rgba(17,17,17,0.12)]"
                        />
                      )}
                      <span className="relative z-10">
                        {category.label} ({category.items.length})
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Tree Branch Content */}
              <div className="mt-6 rounded-[22px] border border-[#EFEFEF] bg-[#FAFAFA] p-5 sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory.id}
                    initial={
                      shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -6 }
                    }
                    transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <TechStackTreeList category={activeCategory} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
