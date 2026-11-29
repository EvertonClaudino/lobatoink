import { useTranslations } from "next-intl";
import { Reveal } from "@/components/reveal";
import { SectionTitle } from "./section-title";

// TODO(lobatoink): textos de cuidados são um rascunho, a rever pela Nivea.
export function Care() {
  const t = useTranslations("Care");
  const first = t.raw("first") as string[];
  const avoid = t.raw("avoid") as string[];

  return (
    <section
      id="cuidados"
      aria-labelledby="cuidados-title"
      className="mx-auto max-w-6xl scroll-mt-16 px-4 py-24 sm:px-6"
    >
      <Reveal className="mb-10 flex max-w-2xl flex-col gap-4">
        <SectionTitle id="cuidados-title">{t("title")}</SectionTitle>
        <p className="text-papel/90">{t("intro")}</p>
      </Reveal>
      <div className="grid gap-6 md:grid-cols-3">
        <Reveal className="border border-musgo p-6">
          <h3 className="font-serif text-2xl font-medium">{t("firstTitle")}</h3>
          <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 marker:text-folha">
            {first.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08} className="border border-musgo p-6">
          <h3 className="font-serif text-2xl font-medium">{t("avoidTitle")}</h3>
          <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 marker:text-folha">
            {avoid.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.16} className="border border-musgo p-6">
          <h3 className="font-serif text-2xl font-medium">
            {t("touchUpTitle")}
          </h3>
          <p className="mt-4">{t("touchUp")}</p>
        </Reveal>
      </div>
    </section>
  );
}
