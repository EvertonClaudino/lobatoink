"use client";

import { motion } from "motion/react";

// Linha das fases da cicatrização: desenha-se da esquerda para a direita
// quando entra no ecrã, e acende um ponto por fase. Com "reduzir movimento",
// o MotionProvider mostra-a já completa.
export function CareTrack({ steps }: { steps: number }) {
  return (
    <div aria-hidden="true" className="relative mt-2 mb-8 hidden h-px md:block">
      <span className="absolute inset-0 bg-tinta/15" />
      <motion.span
        className="absolute inset-0 origin-left bg-tinta"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        transition={{ duration: 2.2, ease: [0.6, 0, 0.2, 1] }}
      />
      <div
        className="absolute inset-x-0 -top-1.5 grid"
        style={{ gridTemplateColumns: `repeat(${steps}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: steps }, (_, i) => (
          <motion.i
            key={i}
            className="block size-3 rounded-full border border-tinta bg-white"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.4, delay: 0.1 + i * 0.75 }}
          />
        ))}
      </div>
    </div>
  );
}
