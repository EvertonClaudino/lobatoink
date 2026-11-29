import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { heroImage } from "@/lib/content";

export function Hero() {
  const t = useTranslations("Hero");

  return (
    <section
      id="inicio"
      className="relative flex h-[max(600px,min(100svh,900px))] flex-col overflow-hidden"
    >
      {/* TODO(lobatoink): trocar por uma foto real a preto e branco. */}
      <Image
        src={heroImage}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover motion-safe:animate-hero-zoom"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-tinta/50 via-tinta/10 to-tinta/70"
      />

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-4 px-6 pt-16 text-center">
        <h1 className="font-display text-[clamp(4rem,13vw,10.5rem)] leading-[0.95] [text-shadow:0_4px_30px_rgb(0_0_0/0.6)] motion-safe:animate-in motion-safe:duration-1000 motion-safe:fade-in motion-safe:slide-in-from-bottom-4">
          {t("title")}
        </h1>
        <p className="font-serif text-[clamp(1.375rem,3vw,2rem)] italic motion-safe:animate-in motion-safe:delay-300 motion-safe:duration-1000 motion-safe:fill-mode-both motion-safe:fade-in">
          {t("tagline")}
        </p>
        <a
          href="#contacto"
          className="mt-2 inline-flex min-h-12 items-center gap-2.5 bg-papel px-6 font-semibold text-tinta transition-colors hover:bg-papel/85 motion-safe:animate-in motion-safe:delay-300 motion-safe:duration-1000 motion-safe:fill-mode-both motion-safe:fade-in"
        >
          {t("cta")}
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </div>

      <a
        href="#categorias"
        className="relative z-10 mb-6 flex flex-col items-center self-center font-serif text-xl text-papel italic motion-safe:animate-in motion-safe:delay-700 motion-safe:duration-1000 motion-safe:fill-mode-both motion-safe:fade-in"
      >
        {t("scroll")}
        <svg
          width="40"
          height="56"
          viewBox="0 0 40 56"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          aria-hidden="true"
          className="text-folha [stroke-dasharray:120] motion-safe:animate-draw-loop"
        >
          <path d="M20 4c-14 10 14 18 0 30-6 5-2 12 0 18M20 52l-7-7M20 52l7-7" />
        </svg>
      </a>
    </section>
  );
}
