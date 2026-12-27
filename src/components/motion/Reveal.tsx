"use client";

import { useRef, type ReactNode } from "react";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ClipCurtainProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}

export function ClipCurtain({
  children,
  className = "",
  delay = 0,
  duration = 0.68,
}: ClipCurtainProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ clipPath: "inset(14% 0% 0% 0%)", opacity: 0 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ScrollScaleFrameProps {
  children: ReactNode;
  className?: string;
  fromScale?: number;
  yOffset?: number;
}

export function ScrollScaleFrame({
  children,
  className = "",
  fromScale = 0.94,
  yOffset = 20,
}: ScrollScaleFrameProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.55"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.35,
  });

  const scale = useTransform(smoothProgress, [0, 1], [fromScale, 1]);
  const y = useTransform(smoothProgress, [0, 1], [yOffset, 0]);

  return (
    <motion.div
      ref={ref}
      style={shouldReduceMotion ? undefined : { scale, y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxBandProps {
  children: ReactNode;
  className?: string;
  offset?: number;
}

export function ParallaxBand({
  children,
  className = "",
  offset = 24,
}: ParallaxBandProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <motion.div
      ref={ref}
      style={shouldReduceMotion ? undefined : { y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface HairlineRuleProps {
  className?: string;
  delay?: number;
  duration?: number;
}

export function HairlineRule({
  className = "h-px w-full bg-[#111111]/12",
  delay = 0.08,
  duration = 0.65,
}: HairlineRuleProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div aria-hidden="true" className={className} />;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformOrigin: "0% 50%" }}
      className={className}
    />
  );
}

interface EdgeSlideProps {
  children: ReactNode;
  direction?: "left" | "right";
  distance?: number;
  delay?: number;
  className?: string;
}

export function EdgeSlide({
  children,
  direction = "left",
  distance = 24,
  delay = 0,
  className = "",
}: EdgeSlideProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialX = direction === "left" ? -distance : distance;

  return (
    <motion.div
      initial={{ opacity: 0, x: initialX }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.56,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
