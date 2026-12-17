"use client";
import { motion } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * One-time fade/rise on first entering the viewport.
 * The hidden initial state is always overridden by CSS when the visitor prefers
 * reduced motion (see globals.css) and by <noscript> in layout.tsx without JS,
 * so the letter is never locked behind an animation.
 */
export default function Reveal({
  children, className, delay = 0, duration = 0.9, y = 16,
}: { children: ReactNode; className?: string; delay?: number; duration?: number; y?: number }) {
  return (
    <motion.div
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
