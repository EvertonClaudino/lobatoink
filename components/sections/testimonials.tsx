import { useTranslations } from "next-intl";
import { Reveal } from "@/components/reveal";
import {
  TestimonialCarousel,
  type TestimonialItem,
} from "@/components/testimonial-carousel";
import { SectionTitle } from "./section-title";

export function Testimonials() {
  const t = useTranslations("Testimonials");
  // Depoimentos reais, tirados das mensagens que a Nivea recebeu (2026-12-10).
  // Excertos sem os nomes; erros de escrita corrigidos. Originais em images/depoimentos/ (fora do git).
  const items = t.raw("items") as TestimonialItem[];

  return (
    <section aria-labelledby="depoimentos-title" className="bg-carvao">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <Reveal>
          <SectionTitle id="depoimentos-title" className="mb-10 text-center">
            {t("title")}
          </SectionTitle>
        </Reveal>
        <Reveal delay={0.1}>
          <TestimonialCarousel
            items={items}
            labels={{
              region: t("title"),
              prev: t("prev"),
              next: t("next"),
              dots: items.map((_, i) => t("goTo", { n: i + 1 })),
            }}
          />
        </Reveal>
      </div>
    </section>
  );
}
