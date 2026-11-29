import Image from "next/image";
import { useTranslations } from "next-intl";
import { Wave } from "@/components/wave";
import { heroImage } from "@/lib/content";

export function Hero() {
  const t = useTranslations("Hero");

  return (
    <section
      id="inicio"
      className="relative flex h-[max(600px,min(100svh,900px))] flex-col overflow-hidden"
    >
      {/* A imagem abre como uma gota de tinta a espalhar-se. */}
      <div className="absolute inset-0 overflow-hidden motion-safe:animate-ink-reveal">
        {/* TODO(lobatoink): trocar por uma foto real a preto e branco. */}
        <Image
          src={heroImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-85 bw motion-safe:animate-hero-zoom"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(9_9_9/0.3),rgb(9_9_9/0.9))]"
      />

      <div className="relative z-20 flex flex-1 flex-col items-center justify-center gap-4 px-6 pt-16 text-center">
        <h1 className="font-display text-[clamp(4rem,13vw,10.5rem)] leading-none motion-safe:animate-blur-in motion-safe:[animation-delay:.9s]">
          {t("title")}
        </h1>
        <p className="font-serif text-[clamp(1.375rem,3vw,2rem)] text-papel/85 italic motion-safe:animate-blur-in motion-safe:[animation-delay:1.3s]">
          {t("tagline")}
        </p>
        <a
          href="#contacto"
          className="ink-center mt-2 inline-flex min-h-12 items-center border border-papel px-7 font-medium motion-safe:animate-blur-in motion-safe:[animation-delay:1.6s]"
        >
          {t("cta")}
        </a>
      </div>

      <a
        href="#categorias"
        className="relative z-20 mb-16 flex flex-col items-center gap-1.5 self-center font-serif text-xl text-papel italic motion-safe:animate-blur-in motion-safe:[animation-delay:1.6s] sm:mb-20"
      >
        {t("scroll")}
        <span className="relative h-14 w-px bg-papel/20">
          <svg
            width="10"
            height="14"
            viewBox="0 0 10 14"
            aria-hidden="true"
            className="absolute top-0 -left-[4.5px] motion-safe:animate-drop"
          >
            <path
              d="M5 0C5 0 0 6 0 9a5 5 0 0 0 10 0C10 6 5 0 5 0z"
              fill="currentColor"
            />
          </svg>
        </span>
      </a>

      <Wave color="tinta" position="bottom" />
    </section>
  );
}
