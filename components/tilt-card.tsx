"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { cn } from "@/lib/utils";

type TiltCardProps = {
  children: React.ReactNode;
  className?: string;
  /** Inclinação máxima em graus. */
  max?: number;
};

const spring = { stiffness: 220, damping: 22, mass: 0.6 };

// Cartão que inclina em 3D a seguir o cursor, com um reflexo de luz.
// Só reage ao rato: em ecrãs tácteis e com "reduzir movimento" fica parado.
// Para dar profundidade, os filhos podem usar [transform:translateZ(..)].
export function TiltCard({ children, className, max = 7 }: TiltCardProps) {
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const glow = useMotionValue(0);
  const rotateX = useSpring(rx, spring);
  const rotateY = useSpring(ry, spring);
  const glareOpacity = useSpring(glow, spring);
  const glare = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgb(242 242 240 / 0.16), transparent 55%)`;

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    rx.set((0.5 - py) * max * 1.4);
    ry.set((px - 0.5) * max * 2);
    gx.set(px * 100);
    gy.set(py * 100);
    glow.set(1);
  }

  function onPointerLeave() {
    rx.set(0);
    ry.set(0);
    glow.set(0);
  }

  return (
    <motion.div
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      className={cn("group relative transform-3d", className)}
    >
      {children}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: glare, opacity: glareOpacity }}
      />
    </motion.div>
  );
}
