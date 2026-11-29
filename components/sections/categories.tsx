import Image from "next/image";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/reveal";

const cards = [
  { key: "tattoos", href: "#portfolio", image: "/exemplos/traca.svg" },
  { key: "flashes", href: "#flashes", image: "/exemplos/andorinha.svg" },
  { key: "portraits", href: "#retratos", image: "/exemplos/ramo.svg" },
] as const;

export function Categories() {
  const t = useTranslations("Categories");

  return (
    <section
      id="categorias"
      aria-label={t("label")}
      className="mx-auto max-w-6xl scroll-mt-16 px-4 py-16 sm:px-6 sm:py-20"
    >
      <ul className="grid gap-4 md:grid-cols-3">
        {cards.map((card, i) => (
          <Reveal as="li" key={card.key} delay={i * 0.1}>
            {/* Ao passar o rato, o cartão enche-se de branco a partir do canto. */}
            <a
              href={card.href}
              className="group ink-corner flex min-h-80 flex-col justify-between border border-linha p-6"
            >
              <Image
                src={card.image}
                alt=""
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="-z-20 object-cover opacity-25 bw transition-opacity duration-400 group-hover:opacity-0"
              />
              <span>
                <span className="block text-sm tracking-widest text-cinza transition-colors group-hover:text-tinta/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-4xl leading-tight">
                  {t(`${card.key}.title`)}
                </span>
              </span>
              <span className="max-w-[75%] text-sm text-papel/80 transition-colors group-hover:text-tinta/75">
                {t(`${card.key}.text`)} →
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
