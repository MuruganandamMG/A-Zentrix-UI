"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "motion/react";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  perspective?: number;
  glare?: boolean;
}

const TILT_SPRING = { stiffness: 185, damping: 24, mass: 0.72 } as const;
const SCALE_SPRING = { stiffness: 220, damping: 26, mass: 0.6 } as const;
const GLARE_POS_SPRING = { stiffness: 170, damping: 26, mass: 0.55 } as const;
const GLARE_OPACITY_SPRING = { stiffness: 210, damping: 28, mass: 0.5 } as const;

const GLARE_MASK =
  "radial-gradient(ellipse 96% 96% at 50% 50%, #000 62%, transparent 100%)";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const COARSE_POINTER_QUERY = "(hover: none), (pointer: coarse)";

export function TiltCard({
  children,
  className = "",
  maxTilt = 7,
  perspective = 950,
  glare = false,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [isTiltEnabled, setIsTiltEnabled] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const scale = useMotionValue(1);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const smoothRotateX = useSpring(rotateX, TILT_SPRING);
  const smoothRotateY = useSpring(rotateY, TILT_SPRING);
  const smoothScale = useSpring(scale, SCALE_SPRING);
  const smoothGlareX = useSpring(glareX, GLARE_POS_SPRING);
  const smoothGlareY = useSpring(glareY, GLARE_POS_SPRING);
  const smoothGlareOpacity = useSpring(glareOpacity, GLARE_OPACITY_SPRING);

  const glareBackground = useMotionTemplate`radial-gradient(circle 420px at ${smoothGlareX}% ${smoothGlareY}%, rgba(255, 255, 255, 0.34) 0%, rgba(255, 255, 255, 0.16) 24%, rgba(198, 252, 157, 0.08) 44%, rgba(195, 219, 236, 0.03) 60%, transparent 76%)`;

  useEffect(() => {
    const reducedMotionMq = window.matchMedia(REDUCED_MOTION_QUERY);
    const coarsePointerMq = window.matchMedia(COARSE_POINTER_QUERY);

    const syncTiltCapability = () => {
      const enabled = !reducedMotionMq.matches && !coarsePointerMq.matches;
      setIsTiltEnabled(enabled);
      if (!enabled) {
        rotateX.set(0);
        rotateY.set(0);
        scale.set(1);
        glareX.set(50);
        glareY.set(50);
        glareOpacity.set(0);
      }
    };

    syncTiltCapability();
    reducedMotionMq.addEventListener("change", syncTiltCapability);
    coarsePointerMq.addEventListener("change", syncTiltCapability);

    return () => {
      reducedMotionMq.removeEventListener("change", syncTiltCapability);
      coarsePointerMq.removeEventListener("change", syncTiltCapability);
    };
  }, [glareOpacity, glareX, glareY, rotateX, rotateY, scale]);

  const resetCard = () => {
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
    glareX.set(50);
    glareY.set(50);
    glareOpacity.set(0);
  };

  const updatePointer = (event: PointerEvent<HTMLDivElement>) => {
    if (!isTiltEnabled || event.pointerType === "touch") return;
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));

    rotateX.set((0.5 - py) * 2 * maxTilt);
    rotateY.set((px - 0.5) * 2 * maxTilt);
    scale.set(1.008);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  return (
    <div style={{ perspective: `${perspective}px` }} className={className}>
      <motion.div
        ref={cardRef}
        onPointerEnter={updatePointer}
        onPointerMove={updatePointer}
        onPointerLeave={resetCard}
        onPointerCancel={resetCard}
        style={{
          rotateX: smoothRotateX,
          rotateY: smoothRotateY,
          scale: smoothScale,
          transformStyle: "preserve-3d",
          transformOrigin: "center center",
          willChange: isTiltEnabled ? "transform" : "auto",
        }}
        className="relative h-full w-full rounded-[inherit]"
      >
        {children}
        {glare && isTiltEnabled && (
          <motion.div
            aria-hidden="true"
            style={{
              background: glareBackground,
              opacity: smoothGlareOpacity,
              maskImage: GLARE_MASK,
              WebkitMaskImage: GLARE_MASK,
            }}
            className="pointer-events-none absolute inset-0 rounded-[inherit]"
          />
        )}
      </motion.div>
    </div>
  );
}
