"use client";

import { motion } from "motion/react";

type RevealProps = {
  children: React.ReactNode;
  id?: string;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "figure" | "blockquote";
};

// Entrada suave ao aparecer no ecrã (uma só vez). Com "reduzir movimento"
// ativo, o MotionProvider desliga a translação.
export function Reveal({
  children,
  id,
  className,
  delay = 0,
  as = "div",
}: RevealProps) {
  const Component = motion[as];
  return (
    <Component
      id={id}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </Component>
  );
}
