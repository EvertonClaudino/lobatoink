import { useTranslations } from "next-intl";
import { Reveal } from "@/components/reveal";
import { mainStyles, secondaryStyles } from "@/lib/content";
import { SectionTitle } from "./section-title";

export function StylesSection() {
  const t = useTranslations("StylesSection");
  const style = useTranslations("Styles");

  return (
    <section
      aria-labelledby="estilos-title"
      className="border-y border-musgo bg-carvao"
    >
      <Reveal className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-20 sm:px-6">
        <SectionTitle id="estilos-title">{t("title")}</SectionTitle>
        <p className="max-w-2xl text-papel/90">{t("intro")}</p>
        <div className="flex flex-col gap-3">
          <h3 className="sr-only">{t("mainLabel")}</h3>
          <ul className="flex flex-wrap gap-2.5">
            {mainStyles.map((s) => (
              <li key={s} className="border border-folha px-4 py-2.5">
                {style(s)}
              </li>
            ))}
          </ul>
          <h3 className="sr-only">{t("secondaryLabel")}</h3>
          <ul className="flex flex-wrap gap-2.5">
            {secondaryStyles.map((s) => (
              <li
                key={s}
                className="border border-musgo px-4 py-2.5 text-grafite"
              >
                {style(s)}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-grafite">{t("notDone")}</p>
      </Reveal>
    </section>
  );
}
