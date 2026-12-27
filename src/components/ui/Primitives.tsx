"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState, type PointerEvent, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowUpRight, Cpu, Layers, ShieldCheck } from "lucide-react";

const CONTOUR_RINGS = [90, 140, 190, 240, 290, 340, 390, 440, 490] as const;

const ORB_ITEMS = [
  { key: "architecture", label: "Digital Architecture", Icon: Layers },
  { key: "intelligence", label: "Applied Intelligence", Icon: Cpu },
  { key: "privacy", label: "Privacy by Design", Icon: ShieldCheck },
] as const;

interface AzentrixLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showMark?: boolean;
}

export function AzentrixLogo({
  className = "",
  size = "md",
  showMark = true,
}: AzentrixLogoProps) {
  const textClass =
    size === "sm"
      ? "text-[14px]"
      : size === "lg"
        ? "text-[26px]"
        : "text-[19px]";
  const glowClass =
    size === "sm"
      ? "h-4.5 w-4.5 -left-1"
      : size === "lg"
        ? "h-8.5 w-8.5 -left-1.5"
        : "h-6 w-6 -left-1";
  const markSizeClass =
    size === "sm"
      ? "h-7 w-7 rounded-[9px] p-0.5"
      : size === "lg"
        ? "h-11 w-11 rounded-2xl p-1"
        : "h-8.5 w-8.5 rounded-[11px] p-0.5";
  const markPx = size === "sm" ? 28 : size === "lg" ? 44 : 34;
  const gapClass =
    size === "sm" ? "gap-2" : size === "lg" ? "gap-3.5" : "gap-2.5";

  const wordmark = (
    <span
      className={`group/brand relative inline-flex select-none items-center leading-none tracking-[-0.035em] text-[#111111] ${textClass}`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_40%_45%,#C2FF8E_0%,#C8F5BA_58%,rgba(195,219,236,0.35)_100%)] opacity-95 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover/brand:scale-[1.12] group-hover/brand:opacity-100 ${glowClass}`}
      />
      <span className="relative z-10 inline-flex items-baseline whitespace-nowrap">
        <span className="font-medium tracking-[-0.04em] text-[#111111]">
          A Zen
        </span>
        <span className="font-normal tracking-[-0.03em] text-[#111111]">
          trix
        </span>
      </span>
    </span>
  );

  if (!showMark) {
    return <span className={`inline-flex items-center ${className}`}>{wordmark}</span>;
  }

  return (
    <span className={`inline-flex items-center ${gapClass} ${className}`}>
      <span
        className={`inline-flex shrink-0 items-center justify-center overflow-hidden border border-[#E4E4E4] bg-white shadow-[0_2px_8px_-4px_rgba(17,17,17,0.1)] ${markSizeClass}`}
      >
        <Image
          src="/brand/azentrix-logo.png"
          alt="A-Zentrix logo mark"
          width={markPx}
          height={markPx}
          className="h-full w-full object-contain"
        />
      </span>
      {wordmark}
    </span>
  );
}

interface SplitPillButtonProps {
  label: string;
  variant?: "dark" | "light";
  accentArrow?: boolean;
  href?: string;
  onClick?: () => void;
  className?: string;
  size?: "sm" | "md";
}

export function SplitPillButton({
  label,
  variant = "dark",
  accentArrow = false,
  href,
  onClick,
  className = "",
  size = "md",
}: SplitPillButtonProps) {
  const shouldReduceMotion = useReducedMotion();
  const offsetX = useMotionValue(0);
  const offsetY = useMotionValue(0);
  const springX = useSpring(offsetX, { stiffness: 320, damping: 24, mass: 0.4 });
  const springY = useSpring(offsetY, { stiffness: 320, damping: 24, mass: 0.4 });

  const isDark = variant === "dark";
  const padClass =
    size === "sm"
      ? "pl-4 pr-1 py-1 text-[12px]"
      : "pl-5 pr-1.5 py-1.5 text-[13px]";
  const circleClass = size === "sm" ? "h-7 w-7" : "h-9 w-9";

  const outerClass = isDark
    ? "bg-[#080808] text-white ring-1 ring-inset ring-white/15 hover:bg-[#1a1a1a] vc-shadow-soft"
    : "bg-white text-[#111111] border border-[#111111]/[0.1] hover:border-[#C5EFBD] hover:bg-[#FAFCFA] shadow-[0_4px_14px_-6px_rgba(17,17,17,0.08)]";

  const badgeClass = isDark
    ? "bg-white text-[#111111] shadow-[0_2px_6px_rgba(0,0,0,0.12)]"
    : accentArrow
      ? "vc-gradient text-[#111111] shadow-[0_4px_12px_-4px_rgba(125,205,120,0.5)]"
      : "bg-transparent text-[#111111] group-hover:bg-[#F3F5F5]";

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    offsetX.set(Math.max(-4, Math.min(4, dx * 0.12)));
    offsetY.set(Math.max(-3, Math.min(3, dy * 0.16)));
  };

  const resetOffset = () => {
    offsetX.set(0);
    offsetY.set(0);
  };

  const content = (
    <>
      <span className="whitespace-nowrap font-normal tracking-[-0.01em]">
        {label}
      </span>
      <span
        aria-hidden="true"
        className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full transition-[transform,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover:scale-[1.06] ${circleClass} ${badgeClass}`}
      >
        <ArrowUpRight className="h-4 w-4 stroke-[1.75] motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover:translate-x-[135%] motion-safe:group-hover:-translate-y-[135%]" />
        <ArrowUpRight className="hidden h-4 w-4 stroke-[1.75] motion-safe:absolute motion-safe:block motion-safe:-translate-x-[135%] motion-safe:translate-y-[135%] motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover:translate-x-0 motion-safe:group-hover:translate-y-0" />
      </span>
    </>
  );

  const sharedClass = `group inline-flex cursor-pointer items-center gap-3 rounded-full transition-[background-color,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${padClass} ${outerClass} ${className}`;
  const motionStyle = shouldReduceMotion ? undefined : { x: springX, y: springY };
  const tapAnim = shouldReduceMotion ? undefined : { scale: 0.965 };
  const tapTransition = {
    type: "spring" as const,
    stiffness: 520,
    damping: 28,
    mass: 0.4,
  };

  if (href && href.startsWith("/")) {
    return (
      <motion.div
        style={motionStyle}
        whileTap={tapAnim}
        transition={tapTransition}
        className="inline-flex"
      >
        <Link
          href={href}
          onClick={onClick}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetOffset}
          onPointerCancel={resetOffset}
          className={sharedClass}
        >
          {content}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.a
        href={href}
        onClick={onClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetOffset}
        onPointerCancel={resetOffset}
        style={motionStyle}
        whileTap={tapAnim}
        transition={tapTransition}
        className={sharedClass}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetOffset}
      onPointerCancel={resetOffset}
      style={motionStyle}
      whileTap={tapAnim}
      transition={tapTransition}
      className={sharedClass}
    >
      {content}
    </motion.button>
  );
}

interface MicroBadgeProps {
  children: ReactNode;
  icon?: ReactNode;
  variant?: "neutral" | "gradient";
  className?: string;
}

export function MicroBadge({
  children,
  icon,
  variant = "neutral",
  className = "",
}: MicroBadgeProps) {
  const tone =
    variant === "gradient"
      ? "vc-gradient-highlight border-[#9FE282]/45 text-[#111111]"
      : "bg-[#F5F5F5]/92 border-[#111111]/[0.08] text-[#252525] backdrop-blur-sm";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-normal tracking-[-0.01em] ${tone} ${className}`}
    >
      {icon && <span className="inline-flex shrink-0 items-center">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}

interface GradientHighlightProps {
  children: ReactNode;
  variant?: "pill" | "speechBubble";
  className?: string;
  animateSweep?: boolean;
}

export function GradientHighlight({
  children,
  variant = "pill",
  className = "",
  animateSweep = true,
}: GradientHighlightProps) {
  const shouldReduceMotion = useReducedMotion();
  const shouldSweep = animateSweep && !shouldReduceMotion;
  const hiddenClip =
    variant === "pill"
      ? "inset(0 100% 0 0 round 9999px)"
      : "inset(0 100% 0 0)";
  const shownClip =
    variant === "pill" ? "inset(0 0% 0 0 round 9999px)" : "inset(0 0% 0 0)";

  return (
    <span
      className={`relative inline-block px-2 py-0.5 leading-[1.15] text-[#111111] ${className}`}
    >
      <motion.span
        aria-hidden="true"
        initial={shouldSweep ? { clipPath: hiddenClip } : false}
        whileInView={{ clipPath: shownClip }}
        viewport={{ once: true, amount: "some" }}
        transition={{
          duration: shouldSweep ? 0.62 : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`pointer-events-none absolute inset-0 ${
          variant === "speechBubble"
            ? "rounded-[16px] rounded-br-[3px] bg-[#CBFFA0]"
            : "vc-gradient-highlight rounded-full"
        }`}
      />
      <span className="relative z-10">{children}</span>
      {variant === "speechBubble" && (
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 18 14"
          fill="none"
          initial={shouldSweep ? { opacity: 0, scale: 0.65, y: -2 } : false}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{
            duration: shouldSweep ? 0.34 : 0,
            delay: shouldSweep ? 0.42 : 0,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="pointer-events-none absolute -bottom-[7px] right-[2px] h-[12px] w-[16px] origin-top-left"
        >
          <path
            d="M2 0C6 0 12 0 14 0C14 5 15.5 9.5 17 12.5C12.5 10.5 7 6.5 2 0Z"
            fill="#CBFFA0"
          />
        </motion.svg>
      )}
    </span>
  );
}

interface IconOrbTrioProps {
  orientation?: "row" | "column";
  size?: "sm" | "md";
  className?: string;
}

export function IconOrbTrio({
  orientation = "row",
  size = "md",
  className = "",
}: IconOrbTrioProps) {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const baseId = useId();

  const orbSize = size === "sm" ? "h-9 w-9" : "h-11 w-11";
  const iconSize = size === "sm" ? "h-4 w-4" : "h-[18px] w-[18px]";
  const isColumn = orientation === "column";
  const dirClass = isColumn ? "flex-col" : "flex-row";

  return (
    <div className={`inline-flex items-center gap-2.5 ${dirClass} ${className}`}>
      {ORB_ITEMS.map(({ key, label, Icon }, index) => {
        const isActive = activeKey === key;
        const tooltipId = `${baseId}-${key}`;
        const tooltipPos = isColumn
          ? "right-full top-1/2 mr-3 -translate-y-1/2"
          : index === 0
            ? "bottom-full left-0 mb-2.5"
            : "bottom-full left-1/2 mb-2.5 -translate-x-1/2";

        return (
          <motion.div
            key={key}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.42,
              delay: shouldReduceMotion ? 0 : index * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative inline-flex"
          >
            <button
              type="button"
              aria-label={label}
              aria-describedby={isActive ? tooltipId : undefined}
              onMouseEnter={() => setActiveKey(key)}
              onMouseLeave={() =>
                setActiveKey((curr) => (curr === key ? null : curr))
              }
              onFocus={() => setActiveKey(key)}
              onBlur={() =>
                setActiveKey((curr) => (curr === key ? null : curr))
              }
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setActiveKey(null);
                }
              }}
              className={`inline-flex cursor-pointer items-center justify-center rounded-full vc-gradient text-[#111111] shadow-[0_8px_20px_-8px_rgba(24,36,42,0.18)] transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:shadow-[0_12px_24px_-8px_rgba(24,36,42,0.26)] motion-safe:hover:-translate-y-1 motion-safe:hover:scale-[1.07] motion-safe:focus-visible:-translate-y-1 motion-safe:focus-visible:scale-[1.07] motion-safe:active:scale-[0.95] ${orbSize}`}
            >
              <Icon className={`${iconSize} stroke-[1.55]`} />
            </button>
            <AnimatePresence>
              {isActive && (
                <motion.span
                  id={tooltipId}
                  role="tooltip"
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : isColumn
                        ? { opacity: 0, x: 6, scale: 0.96 }
                        : { opacity: 0, y: 5, scale: 0.96 }
                  }
                  animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : isColumn
                        ? { opacity: 0, x: 4, scale: 0.97 }
                        : { opacity: 0, y: 3, scale: 0.97 }
                  }
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.18,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`pointer-events-none absolute z-30 whitespace-nowrap rounded-full bg-[#111111]/92 px-2.5 py-1 text-[11px] font-normal leading-none tracking-[-0.01em] text-white shadow-[0_8px_20px_-6px_rgba(17,17,17,0.28)] backdrop-blur-md ${tooltipPos}`}
                >
                  {label}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}

interface ContourPatternProps {
  className?: string;
  strokeColor?: string;
  opacity?: number;
}

export function ContourPattern({
  className = "",
  strokeColor = "#FFFFFF",
  opacity = 0.65,
}: ContourPatternProps) {
  return (
    <svg
      viewBox="0 0 800 500"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      shapeRendering="geometricPrecision"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{ opacity }}
    >
      {CONTOUR_RINGS.map((r) => (
        <ellipse
          key={r}
          cx="400"
          cy="-40"
          rx={r * 1.45}
          ry={r * 0.72}
          stroke={strokeColor}
          strokeWidth="1.15"
        />
      ))}
    </svg>
  );
}

interface FloatingInfoCardProps {
  icon: ReactNode;
  title: string;
  subtitle: string;
  className?: string;
}

export function FloatingInfoCard({
  icon,
  title,
  subtitle,
  className = "",
}: FloatingInfoCardProps) {
  return (
    <div
      className={`inline-flex items-center gap-3.5 rounded-2xl border border-[#111111]/[0.08] bg-white/95 px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_24px_64px_-20px_rgba(24,36,42,0.16)] backdrop-blur-md ${className}`}
    >
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111111] text-white">
        {icon}
      </span>
      <div className="min-w-0">
        <div className="text-[14px] font-medium leading-tight tracking-[-0.01em] text-[#111111]">
          {title}
        </div>
        <p className="text-[12px] font-light leading-snug text-[#5E6266]">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
