import { useTranslations } from "next-intl";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionTitle } from "./section-title";

type FaqItem = { q: string; a: string };

// Acordeão nativo (<details>): acessível e funciona sem JavaScript.
export function Faq() {
  const t = useTranslations("Faq");
  const items = t.raw("items") as FaqItem[];

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="scroll-mt-16 border-y border-musgo bg-carvao"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-24 sm:px-6 md:grid-cols-[1fr_2fr]">
        <Reveal>
          <SectionTitle id="faq-title">{t("title")}</SectionTitle>
        </Reveal>
        <Reveal delay={0.1} className="border-t border-musgo">
          {items.map((item, i) => (
            <details key={i} className="group border-b border-musgo">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 font-serif text-2xl [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus
                  className="size-5 shrink-0 text-folha transition-transform duration-300 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="pb-5 text-papel/85">{item.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
