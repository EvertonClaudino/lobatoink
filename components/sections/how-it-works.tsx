import { useTranslations } from "next-intl";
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
        <SectionTitle id="como-title" className="mb-10">
          {t("title")}
        </SectionTitle>
      </Reveal>
      <ol className="grid gap-7 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((step, i) => (
          <Reveal
            as="li"
            key={i}
            delay={i * 0.06}
            className="flex flex-col gap-2 border-t border-musgo pt-4"
          >
            <span className="font-serif text-3xl text-folha">{i + 1}</span>
            <span>{step}</span>
          </Reveal>
        ))}
      </ol>
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        <Reveal className="border border-musgo p-6">
          <h3 className="font-serif text-2xl font-medium">{t("largeTitle")}</h3>
          <p className="mt-2 text-papel/90">{t("large")}</p>
        </Reveal>
        <Reveal delay={0.1} className="border border-musgo p-6">
          <h3 className="font-serif text-2xl font-medium">
            {t("depositTitle")}
          </h3>
          {/* TODO(lobatoink): valor do sinal e regra de cancelamento. */}
          <p className="mt-2 text-papel/90">{t("deposit")}</p>
        </Reveal>
      </div>
    </section>
  );
}
