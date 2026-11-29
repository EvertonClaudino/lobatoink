import { useTranslations } from "next-intl";
import { DrawCircle } from "@/components/draw-path";
import { Reveal } from "@/components/reveal";
import { SectionTitle } from "./section-title";

export function HowItWorks() {
  const t = useTranslations("HowItWorks");
  const steps = t.raw("steps") as string[];

  return (
    <section
      id="como-funciona"
      aria-labelledby="como-title"
      className="mx-auto max-w-6xl scroll-mt-16 px-4 py-24 sm:px-6"
    >
      <Reveal>
        <SectionTitle id="como-title" className="mb-12">
          {t("title")}
        </SectionTitle>
      </Reveal>
      <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((step, i) => (
          <Reveal
            as="li"
            key={i}
            delay={i * 0.08}
            className="flex flex-col gap-3.5"
          >
            <span className="relative inline-flex size-16 items-center justify-center font-serif text-2xl">
              <DrawCircle delay={0.2 + i * 0.12} />
              {i + 1}
            </span>
            <span>{step}</span>
          </Reveal>
        ))}
      </ol>
      <div className="mt-16 grid gap-6 md:grid-cols-2">
        <Reveal className="border border-linha p-6">
          <h3 className="font-serif text-2xl font-medium">{t("largeTitle")}</h3>
          <p className="mt-2 text-papel/85">{t("large")}</p>
        </Reveal>
        <Reveal delay={0.1} className="border border-linha p-6">
          <h3 className="font-serif text-2xl font-medium">
            {t("depositTitle")}
          </h3>
          {/* TODO(lobatoink): valor do sinal e regra de cancelamento. */}
          <p className="mt-2 text-papel/85">{t("deposit")}</p>
        </Reveal>
      </div>
    </section>
  );
}
