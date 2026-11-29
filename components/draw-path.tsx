"use client";

import { motion } from "motion/react";

// Traço de pincel que se desenha ao aparecer (sublinhado de títulos).
export function BrushUnderline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 20"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <motion.path
        d="M4 10c60-6 140-8 210-4s150 4 200-2"
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.2, 0.7, 0.2, 1] }}
      />
    </svg>
  );
}

// Círculo que se desenha à volta do número de cada passo.
export function DrawCircle({ delay = 0 }: { delay?: number }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="absolute inset-0 -rotate-[80deg]"
    >
      <motion.circle
        cx={32}
        cy={32}
        r={28}
        stroke="currentColor"
        strokeWidth={1.2}
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay, ease: [0.2, 0.7, 0.2, 1] }}
      />
    </svg>
  );
}
