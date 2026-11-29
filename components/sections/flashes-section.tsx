import { useTranslations } from "next-intl";
import { Reveal } from "@/components/reveal";
import { SectionTitle } from "./section-title";

// Introdução. A grelha de flashes ("Quero este") chega na fase 4.
export function FlashesSection() {
  const t = useTranslations("Flashes");

  return (
    <section
      id="flashes"
      aria-labelledby="flashes-title"
      className="mx-auto max-w-6xl scroll-mt-16 px-4 py-20 sm:px-6"
    >
      <Reveal className="flex max-w-2xl flex-col gap-4">
        <SectionTitle id="flashes-title">{t("title")}</SectionTitle>
        <p className="text-papel/90">{t("text")}</p>
      </Reveal>
    </section>
  );
}
