"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export type ShowcaseItem = {
  id: string;
  image: string;
  alt: string;
  title: string;
  /** Ex.: "Blackwork · cicatrizada" */
  label: string;
  /** Link "Quero algo assim" (WhatsApp com a mensagem já preenchida). */
  ctaHref: string;
};

type Props = {
  items: ShowcaseItem[];
  labels: {
    details: string;
    cta: string;
    choose: string;
    counter: string;
    seeAll: string;
  };
};

const AUTOPLAY_MS = 5000;
const pad = (n: number) => String(n).padStart(2, "0");

// "Trabalhos em destaque" (escolha D1): foto grande + lista de miniaturas.
// Troca sozinha a cada 5 s, com barra de progresso, e pausa quando o rato
// ou o foco do teclado estão na secção. Com "reduzir movimento" não roda.
export function FeaturedShowcase({ items, labels }: Props) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);
  const current = items[index];

  function go(i: number) {
    setIndex(i);
    setCycle((c) => c + 1);
  }

  return (
    <div
      className="flex flex-wrap gap-6"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex min-w-0 flex-[999_1_32rem] flex-col gap-4">
        <div className="relative aspect-4/3 overflow-hidden bg-carvao">
          {items.map((item, i) => (
            <Image
              key={item.id}
              src={item.image}
              alt={i === index ? item.alt : ""}
              aria-hidden={i !== index}
              fill
              sizes="(min-width: 1024px) 66vw, 100vw"
              className={cn(
                "object-cover bw transition-[opacity,transform] duration-[800ms,1400ms] ease-out",
                i === index
                  ? "scale-100 opacity-100"
                  : "scale-[1.04] opacity-0",
              )}
            />
          ))}
        </div>

        {!reduce && (
          <div className="h-px overflow-hidden bg-linha" aria-hidden="true">
            <span
              key={cycle}
              className="block h-px origin-left animate-[featured-progress_linear_both] bg-papel"
              style={{
                animationDuration: `${AUTOPLAY_MS}ms`,
                animationPlayState: paused ? "paused" : "running",
              }}
              onAnimationEnd={() => go((index + 1) % items.length)}
            />
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
            className="flex flex-wrap items-end justify-between gap-4"
          >
            <div className="flex flex-col gap-1">
              <span className="text-xs tracking-[0.14em] text-cinza uppercase">
                {current.label}
              </span>
              <span className="font-serif text-3xl leading-tight">
                {current.title}
              </span>
              {/* TODO(lobatoink): local do corpo e n.º de sessões de cada trabalho. */}
              <span className="text-sm text-papel/70">{labels.details}</span>
            </div>
            <a
              href={current.ctaHref}
              className="ink-center inline-flex min-h-12 items-center border border-papel px-6 font-medium"
            >
              {labels.cta}
            </a>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex min-w-0 flex-[1_1_18rem] flex-col">
        <p className="mb-3 flex justify-between text-sm text-cinza">
          <span>{labels.choose}</span>
          <span
            aria-label={labels.counter
              .replace("{current}", String(index + 1))
              .replace("{total}", String(items.length))}
          >
            {pad(index + 1)} / {pad(items.length)}
          </span>
        </p>
        <ul className="border-t border-linha">
          {items.map((item, i) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-current={i === index ? "true" : undefined}
                className={cn(
                  "group grid w-full grid-cols-[4.5rem_1fr_auto] items-center gap-4 border-b border-linha p-2.5 text-left transition-colors",
                  i === index
                    ? "bg-carvao text-papel"
                    : "text-cinza hover:bg-carvao hover:text-papel",
                )}
              >
                <span className="relative block size-[4.5rem] overflow-hidden">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="72px"
                    className={cn(
                      "object-cover bw transition-opacity",
                      i === index
                        ? "opacity-100"
                        : "opacity-50 group-hover:opacity-100",
                    )}
                  />
                </span>
                <span>
                  <span className="block text-[0.6875rem] tracking-[0.12em]">
                    {pad(i + 1)}
                  </span>
                  <span className="font-serif text-xl">
                    {item.label.split(" · ")[0]}
                  </span>
                </span>
                <span aria-hidden="true">→</span>
              </button>
            </li>
          ))}
        </ul>
        {/* Mais trabalhos: Instagram (não há página de portfólio separada). */}
        <a
          href={site.instagram.url}
          className="px-2.5 py-4 text-sm text-papel underline-offset-4 hover:underline"
        >
          {labels.seeAll} →
        </a>
      </div>
    </div>
  );
}
