"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type LandingRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function LandingReveal({
  children,
  className,
  delay = 0,
}: LandingRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const motionProps = shouldReduceMotion
    ? {}
    : {
        whileInView: { opacity: 1, y: -2 },
        viewport: { once: true, amount: 0.18 },
        transition: {
          duration: 0.55,
          ease: [0.22, 1, 0.36, 1] as const,
          delay,
        },
      };

  return (
    <motion.div
      className={className}
      initial={false}
      {...motionProps}
    >
      {children}
    </motion.div>
  );
}
