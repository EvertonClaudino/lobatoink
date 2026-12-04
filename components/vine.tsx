"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

const VINE =
  "M30 0C50 50 10 150 30 200S50 350 30 400S10 550 30 600S50 750 30 800S10 950 30 1000";

// Linha do tempo em forma de vinha fina: desenha-se à medida que se faz scroll.
// Com "reduzir movimento" aparece logo desenhada.
export function VineTimeline({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });
  const pathLength = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [1, 1] : [0, 1],
  );

  return (
    <div ref={ref} className={cn("relative", className)}>
      <svg
        aria-hidden="true"
        viewBox="0 0 60 1000"
        preserveAspectRatio="none"
        fill="none"
        className="pointer-events-none absolute inset-y-0 left-9 h-full w-[60px] -translate-x-1/2 md:left-1/2"
      >
        <path d={VINE} stroke="var(--linha)" strokeWidth={1} />
        <motion.path
          d={VINE}
          stroke="var(--papel)"
          strokeWidth={1.2}
          style={{ pathLength }}
        />
      </svg>
      {children}
    </div>
  );
}

// Par de folhas que brota quando o passo aparece no ecrã.
export function Sprout() {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 120 70"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      strokeLinecap="round"
      className="absolute inset-0 size-full"
      initial={{ scale: 0, rotate: -20, opacity: 0 }}
      whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -20% 0px" }}
      transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <path d="M42 35c-14-14-30-14-38-6 10 10 26 12 38 6zM4 29c14 2 26 4 38 6M78 35c14-14 30-14 38-6-10 10-26 12-38 6zM116 29c-14 2-26 4-38 6" />
    </motion.svg>
  );
}
