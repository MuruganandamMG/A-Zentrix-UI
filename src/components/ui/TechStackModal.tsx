"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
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
import type { TechStackCategory, TechStackItem } from "@/data/homepage";

export const TECH_ICONS: Record<TechStackItem["icon"], LucideIcon> = {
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

export function TechStackTreeList({
  category,
}: {
  category: TechStackCategory;
}) {
  const shouldReduceMotion = useReducedMotion();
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
            tabIndex={0}
            initial={shouldReduceMotion ? false : { opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.22,
              delay: shouldReduceMotion ? 0 : Math.min(idx * 0.022, 0.22),
              ease: [0.23, 1, 0.32, 1],
            }}
            onMouseEnter={() => setHoveredItem(item.name)}
            onMouseLeave={() =>
              setHoveredItem((curr) => (curr === item.name ? null : curr))
            }
            onFocus={() => setHoveredItem(item.name)}
            onBlur={() =>
              setHoveredItem((curr) => (curr === item.name ? null : curr))
            }
            className="group relative flex items-center gap-3 rounded-r-xl border-l border-[#DCE1E5] py-2 pl-5 pr-3 text-[13.5px] transition-colors duration-200 focus-visible:bg-white"
          >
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

interface TechStackModalProps {
  category: TechStackCategory | null;
  onClose: () => void;
}

export function TechStackModal({ category, onClose }: TechStackModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const isOpen = category !== null;

  useEffect(() => {
    if (!isOpen) return;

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
        onClose();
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
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {category && (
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
            onClick={onClose}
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
            className={`relative z-10 max-h-[88vh] w-full overflow-y-auto rounded-[28px] border border-white/85 bg-white/95 p-6 ring-1 ring-[#111111]/[0.06] shadow-[0_32px_80px_-24px_rgba(17,17,17,0.34)] backdrop-blur-xl sm:p-8 ${
              category.items.length > 8 ? "max-w-[660px]" : "max-w-[440px]"
            }`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-[2px] rounded-full vc-gradient-h opacity-85"
            />
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center rounded-full vc-gradient-highlight px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#111111]">
                  Tech Stack · {category.items.length} Tools
                </span>
                <h2
                  id={titleId}
                  className="mt-3 flex items-center gap-2.5 text-[24px] font-medium leading-[1.16] tracking-[-0.025em] text-[#111111] sm:text-[28px]"
                >
                  <span
                    aria-hidden="true"
                    className="h-5 w-[3px] rounded-full bg-[#111111]"
                  />
                  <span>{category.label}</span>
                </h2>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close tech stack popup"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E4E4E4] bg-[#F5F5F5] text-[#111111] transition-colors hover:border-[#C5EFBD] hover:bg-white"
              >
                <X className="h-4 w-4 stroke-[1.75]" />
              </button>
            </div>

            <div className="mt-6 rounded-[22px] border border-[#EFEFEF] bg-[#FAFAFA] p-5 sm:p-6">
              <TechStackTreeList category={category} />
            </div>

            <div className="mt-4 flex items-center justify-between text-[11.5px] text-[#5E6266]">
              <span>Engineering capability stack</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em]">
                ESC to close
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
