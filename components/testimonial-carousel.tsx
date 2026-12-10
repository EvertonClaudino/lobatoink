"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type TestimonialItem = { quote: string; author: string };

type Props = {
  items: TestimonialItem[];
  labels: {
    region: string;
    prev: string;
    next: string;
    /** Um por depoimento, ex.: "Ver depoimento 2". */
    dots: string[];
  };
};

const AUTOPLAY_MS = 7000;

// Depoimentos (escolha D3): um de cada vez, em letra grande e direita, com
// setas e pontos. Passa sozinho a cada 7 s, pausa com o rato ou o foco, para
// de vez depois de um clique e não roda com "reduzir movimento".
export function TestimonialCarousel({ items, labels }: Props) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [stopped, setStopped] = useState(false);
  const auto = !reduce && !paused && !stopped && items.length > 1;

  useEffect(() => {
    if (!auto) return;
    const id = setTimeout(
      () => setIndex((i) => (i + 1) % items.length),
      AUTOPLAY_MS,
    );
    return () => clearTimeout(id);
  }, [auto, index, items.length]);

  function go(i: number) {
    setStopped(true);
    setIndex((i + items.length) % items.length);
  }

  const current = items[index];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={labels.region}
      className="mx-auto flex max-w-3xl flex-col items-center text-center"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span
        aria-hidden="true"
        className="h-12 font-serif text-[7rem] leading-[0.55] sm:h-14 sm:text-[8rem]"
      >
        “
      </span>
      {/* Enquanto roda sozinho não anuncia cada troca; depois de um clique sim. */}
      <div
        aria-live={auto ? "off" : "polite"}
        className="grid min-h-80 w-full items-start sm:min-h-64"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
            className="flex flex-col items-center gap-5"
          >
            <blockquote className="text-xl leading-relaxed text-papel sm:text-2xl sm:leading-relaxed">
              {current.quote}
            </blockquote>
            <figcaption className="text-sm tracking-[0.06em] text-cinza">
              {current.author}
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      {items.length > 1 && (
        <div className="mt-8 flex items-center gap-4">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label={labels.prev}
            className="ink-center inline-flex size-12 items-center justify-center border border-papel text-xl"
          >
            <span aria-hidden="true">←</span>
          </button>
          <div className="flex items-center">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={labels.dots[i]}
                aria-current={i === index ? "true" : undefined}
                className="group inline-flex size-11 items-center justify-center"
              >
                <span
                  className={cn(
                    "size-3 rounded-full border border-papel transition-colors",
                    i === index
                      ? "bg-papel"
                      : "bg-transparent group-hover:bg-papel/40",
                  )}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label={labels.next}
            className="ink-center inline-flex size-12 items-center justify-center border border-papel text-xl"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
    </div>
  );
}
