import { useTranslations } from "next-intl";
import { Reveal } from "@/components/reveal";
import { Sprout, VineTimeline } from "@/components/vine";
import { cn } from "@/lib/utils";

type Step = { label: string; title: string; text: string };

const ROMAN = ["I", "II", "III", "IV", "V"];

// Marcas de alinhamento em cruz nos cantos, como num stencil de tatuagem.
function RegMarks() {
  const mark =
    "absolute size-3.5 before:absolute before:top-0 before:left-1/2 before:h-full before:w-px before:bg-cinza after:absolute after:top-1/2 after:left-0 after:h-px after:w-full after:bg-cinza";
  return (
    <>
      <span aria-hidden="true" className={cn(mark, "-top-[7px] -left-[7px]")} />
      <span
        aria-hidden="true"
        className={cn(mark, "-top-[7px] -right-[7px]")}
      />
      <span
        aria-hidden="true"
        className={cn(mark, "-bottom-[7px] -left-[7px]")}
      />
      <span
        aria-hidden="true"
        className={cn(mark, "-right-[7px] -bottom-[7px]")}
      />
    </>
  );
}

const stencil =
  "relative flex flex-col gap-2 border border-dashed border-cinza/60 px-7 py-6 transition-colors duration-300 hover:border-papel";

// "Como funciona" (escolha: vinha em fineline). A vinha desenha-se com o
// scroll, as folhas brotam em cada passo e os cartões parecem um stencil.
export function HowItWorks() {
  const t = useTranslations("HowItWorks");
  const steps = t.raw("steps") as Step[];

  return (
    <section
      id="como-funciona"
      aria-labelledby="como-title"
      className="mx-auto max-w-5xl scroll-mt-16 px-4 py-24 font-light sm:px-6"
    >
      <Reveal className="mb-16 flex flex-col items-center gap-3 text-center">
        <svg
          width="140"
          height="40"
          viewBox="0 0 140 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M4 30C40 30 50 10 70 10s30 20 66 20" />
          <path d="M40 24c-6-10-2-18 6-20 2 8-1 15-6 20zM70 10c-2-8 2-13 8-14 0 6-3 11-8 14zM100 24c6-10 2-18-6-20-2 8 1 15 6 20z" />
        </svg>
        <h2
          id="como-title"
          className="font-serif text-[clamp(3rem,7vw,5.25rem)] leading-none font-light"
        >
          {t("titleLead")} <em>{t("titleEmphasis")}</em>
        </h2>
        <p className="text-xs tracking-[0.2em] text-cinza uppercase">
          {t("kicker")}
        </p>
      </Reveal>

      <VineTimeline>
        <ol>
          {steps.map((step, i) => {
            const left = i % 2 === 0;
            return (
              <li
                key={i}
                className="grid min-h-60 grid-cols-[4.5rem_1fr] items-center gap-4 md:grid-cols-[1fr_7.5rem_1fr] md:gap-0"
              >
                <span
                  aria-hidden="true"
                  className="relative col-start-1 row-start-1 flex h-[70px] w-full items-center justify-center md:col-start-2"
                >
                  <Sprout />
                  <span className="relative flex size-[38px] items-center justify-center rounded-full border border-papel bg-tinta font-serif text-xl italic">
                    {ROMAN[i]}
                  </span>
                </span>
                <Reveal
                  className={cn(
                    stencil,
                    "col-start-2 row-start-1 max-w-md",
                    left
                      ? "md:col-start-1 md:justify-self-end md:text-right"
                      : "md:col-start-3 md:justify-self-start",
                  )}
                >
                  <RegMarks />
                  <span className="text-[0.6875rem] tracking-[0.22em] text-cinza uppercase">
                    <span className="sr-only">{i + 1}. </span>
                    {step.label}
                  </span>
                  <h3 className="font-serif text-3xl leading-tight font-normal">
                    {step.title}
                  </h3>
                  <p className="text-papel/75">{step.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </VineTimeline>

      <div className="mt-20 grid gap-6 md:grid-cols-2">
        <Reveal className={stencil}>
          <RegMarks />
          <h3 className="font-serif text-2xl font-normal">{t("largeTitle")}</h3>
          <p className="text-papel/75">{t("large")}</p>
        </Reveal>
        <Reveal delay={0.1} className={stencil}>
          <RegMarks />
          <h3 className="font-serif text-2xl font-normal">
            {t("depositTitle")}
          </h3>
          {/* TODO(lobatoink): valor do sinal e regra de cancelamento. */}
          {/* Regra do sinal confirmada pela Nivea em 2026-12-14. */}
          <p className="text-papel/75">{t("deposit")}</p>
        </Reveal>
      </div>

      <div className="mt-11 flex justify-center">
        <a
          href="#contacto"
          className="ink-center inline-flex min-h-13 items-center border border-papel px-8 text-sm font-normal tracking-[0.12em] uppercase"
        >
          {t("cta")}
        </a>
      </div>
    </section>
  );
}
