import { useTranslations } from "next-intl";
import { Reveal } from "@/components/reveal";
import { whatsappUrl } from "@/lib/site";
import { SectionTitle } from "./section-title";

// Texto e "como encomendar". A galeria de retratos chega na fase 4.
export function PortraitsSection() {
  const t = useTranslations("Portraits");
  const steps = t.raw("steps") as string[];

  return (
    <section
      id="retratos"
      aria-labelledby="retratos-title"
      className="scroll-mt-16 border-y border-musgo bg-carvao"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 md:grid-cols-2">
        <Reveal className="flex flex-col gap-4">
          <SectionTitle id="retratos-title">{t("title")}</SectionTitle>
          <p className="text-papel/90">{t("text")}</p>
          <p className="text-sm text-grafite">
            <span className="font-medium text-papel">
              {t("deadlineLabel")}:
            </span>{" "}
            {t("deadline")}
          </p>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-5">
          <h3 className="font-serif text-2xl">{t("howTitle")}</h3>
          <ol className="flex flex-col gap-4">
            {steps.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="font-serif text-2xl leading-none text-folha">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <a
            href={whatsappUrl()}
            className="inline-flex min-h-12 items-center self-start border border-papel px-6 font-medium transition-colors hover:border-folha hover:text-folha"
          >
            {t("cta")}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
