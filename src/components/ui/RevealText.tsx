"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

interface RevealWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function RevealWord({ word, progress, range }: RevealWordProps) {
  const color = useTransform(progress, range, ["#A2A6AA", "#111111"]);
  return (
    <motion.span
      style={{ color }}
      className="mr-[0.26em] inline-block transition-none last:mr-0"
    >
      {word}
    </motion.span>
  );
}

interface RevealTextProps {
  text: string;
  className?: string;
  as?: "p" | "h2" | "h3" | "div";
}

export function RevealText({
  text,
  className = "",
  as = "p",
}: RevealTextProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.92", "end 0.65"],
  });

  const words = text.split(/\s+/).filter(Boolean);
  const count = Math.max(words.length, 1);
  const span = 0.9;
  const windowSize = Math.max(0.18, span / Math.max(count * 0.6, 1));
  const maxStart = Math.max(0, span - windowSize);
  const Tag = as;

  return (
    <div ref={containerRef}>
      <Tag className={className}>
        {words.map((word, index) => {
          if (shouldReduceMotion) {
            return (
              <span
                key={`${word}-${index}`}
                className="mr-[0.26em] inline-block text-[#111111] last:mr-0"
              >
                {word}
              </span>
            );
          }

          const start = count === 1 ? 0 : (index / (count - 1)) * maxStart;
          const end = Math.min(1, start + windowSize);
          return (
            <RevealWord
              key={`${word}-${index}`}
              word={word}
              progress={scrollYProgress}
              range={[start, end]}
            />
          );
        })}
      </Tag>
    </div>
  );
}

interface FadeInUpProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  distance?: number;
  className?: string;
}

export function FadeInUp({
  children,
  delay = 0,
  duration = 0.62,
  distance = 20,
  className = "",
}: FadeInUpProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
