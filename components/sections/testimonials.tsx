import { useTranslations } from "next-intl";
import { Reveal } from "@/components/reveal";
import { SectionTitle } from "./section-title";

type Testimonial = { quote: string; author: string };

export function Testimonials() {
  const t = useTranslations("Testimonials");
  // Depoimentos reais, tirados das mensagens que a Nivea recebeu (2026-12-10).
  // Excertos sem os nomes; erros de escrita corrigidos. Originais em images/depoimentos/ (fora do git).
  const items = t.raw("items") as Testimonial[];

  return (
    <section aria-labelledby="depoimentos-title" className="bg-carvao">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <Reveal>
          <SectionTitle id="depoimentos-title" className="mb-8">
            {t("title")}
          </SectionTitle>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {items.map((item, i) => (
            <Reveal
              as="blockquote"
              key={i}
              delay={i * 0.08}
              className="flex flex-col gap-3 border border-linha p-6"
            >
              <p className="font-serif text-[1.375rem] leading-snug italic">
                {item.quote}
              </p>
              <footer className="text-sm text-cinza">{item.author}</footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
