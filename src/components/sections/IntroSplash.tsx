"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { DynamicIntroKineticScene } from "@/components/three/ClientScenes";
import { ContourPattern } from "@/components/ui/Primitives";

interface IntroSplashProps {
  isOpen: boolean;
  onFinish: () => void;
}

const EASE_OUT_CUSTOM = [0.23, 1, 0.32, 1] as const;

export function IntroSplash({ isOpen, onFinish }: IntroSplashProps) {
  const contourRightRef = useRef<HTMLDivElement | null>(null);
  const contourLeftRef = useRef<HTMLDivElement | null>(null);
  const onFinishRef = useRef(onFinish);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    if (!isOpen) return;

    const timer = window.setTimeout(() => {
      onFinishRef.current();
    }, 2200);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onFinishRef.current();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  useLayoutEffect(() => {
    if (!isOpen) return;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;
    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const applyTransforms = (x: number, y: number) => {
      if (contourRightRef.current) {
        contourRightRef.current.style.transform = `translate3d(${(x * 16).toFixed(2)}px, ${(y * 11).toFixed(2)}px, 0)`;
      }
      if (contourLeftRef.current) {
        contourLeftRef.current.style.transform = `translate3d(${(-x * 12).toFixed(2)}px, ${(-y * 9).toFixed(2)}px, 0)`;
      }
    };

    const resetTransforms = () => {
      targetX = 0;
      targetY = 0;
      curX = 0;
      curY = 0;
      if (contourRightRef.current) contourRightRef.current.style.transform = "";
      if (contourLeftRef.current) contourLeftRef.current.style.transform = "";
    };

    const step = () => {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      applyTransforms(curX, curY);

      if (Math.abs(targetX - curX) > 0.002 || Math.abs(targetY - curY) > 0.002) {
        rafId = window.requestAnimationFrame(step);
      } else {
        curX = targetX;
        curY = targetY;
        applyTransforms(curX, curY);
        rafId = 0;
      }
    };

    const schedule = () => {
      if (rafId === 0) rafId = window.requestAnimationFrame(step);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (prefersReducedMotion || event.pointerType === "touch") return;
      const w = Math.max(window.innerWidth, 1);
      const h = Math.max(window.innerHeight, 1);
      targetX = Math.max(-1, Math.min(1, (event.clientX / w) * 2 - 1));
      targetY = Math.max(-1, Math.min(1, (event.clientY / h) * 2 - 1));
      schedule();
    };

    const onPointerLeave = () => {
      if (prefersReducedMotion) return;
      targetX = 0;
      targetY = 0;
      schedule();
    };

    const onMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      if (prefersReducedMotion) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
        resetTransforms();
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("blur", onPointerLeave);
    motionQuery.addEventListener("change", onMotionChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeave,
      );
      window.removeEventListener("blur", onPointerLeave);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="intro-splash"
          data-lenis-prevent
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, pointerEvents: "none" }}
          transition={{ duration: 0.34, ease: EASE_OUT_CUSTOM }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#E2E3E6] p-3 sm:p-6 lg:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="A Zentrix intro animation"
        >
          <div
            ref={contourRightRef}
            className="pointer-events-none absolute inset-0 z-0 will-change-transform"
          >
            <ContourPattern
              strokeColor="#FFFFFF"
              opacity={0.55}
              className="pointer-events-none absolute -right-40 top-[18%] h-[68%] w-[44%] rotate-[-22deg]"
            />
          </div>
          <div
            ref={contourLeftRef}
            className="pointer-events-none absolute inset-0 z-0 will-change-transform"
          >
            <ContourPattern
              strokeColor="#FFFFFF"
              opacity={0.45}
              className="pointer-events-none absolute -left-40 -top-28 h-[58%] w-[42%] rotate-[12deg]"
            />
          </div>

          <div
            style={{
              background:
                "linear-gradient(125deg, #C5FB9A 0%, #C5EEBE 46%, #C3E5D5 76%, #C2DAEC 100%)",
            }}
            className="relative z-10 h-full w-full overflow-hidden rounded-[24px] shadow-[0_24px_80px_-20px_rgba(17,17,17,0.12)]"
          >
            <DynamicIntroKineticScene
              className="h-full w-full"
              onReadyToExit={() => onFinishRef.current()}
            />

            <button
              type="button"
              onClick={onFinish}
              aria-label="Enter A Zentrix"
              className="absolute left-1/2 top-1/2 z-20 h-24 w-[min(18rem,74vw)] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full rounded-bl-[2px] bg-transparent"
            />

            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 left-5 z-20 hidden rounded-full border border-white/60 bg-white/45 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#111111]/75 backdrop-blur-sm sm:inline-flex"
            >
              Press ESC to skip
            </span>

            <motion.button
              type="button"
              onClick={onFinish}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.32, ease: EASE_OUT_CUSTOM }}
              className="absolute bottom-5 right-5 z-30 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/90 bg-white/90 px-4 py-2 text-[12.5px] font-medium tracking-[-0.01em] text-[#111111] shadow-[0_10px_28px_-8px_rgba(17,17,17,0.16)] backdrop-blur-md transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-white active:scale-[0.97]"
            >
              <span>Skip Intro</span>
              <span className="text-[11px] text-[#5E6266]" aria-hidden="true">
                →
              </span>
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
