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

export type ShowcaseGroup = {
  key: string;
  /** Nome do estilo, ex.: "Blackwork". */
  label: string;
  items: ShowcaseItem[];
};

type Props = {
  groups: ShowcaseGroup[];
  labels: {
    details: string;
    cta: string;
    choose: string;
    counter: string;
    seeAll: string;
    filter: string;
  };
};

const AUTOPLAY_MS = 5000;
const pad = (n: number) => String(n).padStart(2, "0");

// "Trabalhos em destaque" (escolha D1): foto grande + lista de miniaturas,
// com separadores por estilo (um por estilo que tenha trabalhos).
// Troca sozinha a cada 5 s, com barra de progresso, e pausa quando o rato
// ou o foco do teclado estão na secção. Com "reduzir movimento" não roda.
export function FeaturedShowcase({ groups, labels }: Props) {
  const reduce = useReducedMotion();
  const [group, setGroup] = useState(0);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);
  const items = groups[group].items;
  const current = items[index];

  function go(i: number) {
    setIndex(i);
    setCycle((c) => c + 1);
  }

  function pickGroup(g: number) {
    setGroup(g);
    go(0);
  }

  return (
    <div
      className="flex flex-col gap-6"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {groups.length > 1 && (
        <div
          role="group"
          aria-label={labels.filter}
          className="flex flex-wrap gap-2"
        >
          {groups.map((g, i) => (
            <button
              key={g.key}
              type="button"
              onClick={() => pickGroup(i)}
              aria-pressed={i === group}
              className={cn(
                "inline-flex min-h-11 items-center gap-2 border px-5 text-sm transition-colors",
                i === group
                  ? "border-papel bg-papel text-tinta"
                  : "border-linha text-cinza hover:border-cinza hover:text-papel",
              )}
            >
              {g.label}
              <span className="text-xs opacity-60">{g.items.length}</span>
            </button>
          ))}
        </div>
      )}
      <div className="flex flex-wrap gap-6">
        <div className="flex min-w-0 flex-[999_1_32rem] flex-col gap-4">
          {/* A tatuagem aparece sempre inteira (object-contain) e centrada; o
              espaço que sobra é preenchido pela mesma foto, desfocada. */}
          <div className="relative aspect-4/5 overflow-hidden bg-carvao md:aspect-4/3">
            {items.map((item, i) => (
              <div
                key={`${groups[group].key}-${item.id}`}
                aria-hidden={i !== index}
                className={cn(
                  "absolute inset-0 transition-opacity duration-700 ease-out",
                  i === index ? "opacity-100" : "opacity-0",
                )}
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="160px"
                  className="scale-110 object-cover opacity-40 blur-2xl"
                />
                <Image
                  src={item.image}
                  alt={i === index ? item.alt : ""}
                  fill
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  className="object-contain"
                />
              </div>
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
                        "object-cover transition-opacity",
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
                    <span className="font-serif text-xl">{item.title}</span>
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
    </div>
  );
}
