import Image from "next/image";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

const cards = [
  {
    key: "tattoos",
    href: "#portfolio",
    image: "/exemplos/traca.svg",
    tone: "musgo",
  },
  {
    key: "flashes",
    href: "#flashes",
    image: "/exemplos/andorinha.svg",
    tone: "carvao",
  },
  {
    key: "portraits",
    href: "#retratos",
    image: "/exemplos/ramo.svg",
    tone: "papel",
  },
] as const;

const tones = {
  musgo: "bg-musgo text-papel",
  carvao: "bg-carvao text-papel",
  papel: "bg-papel text-tinta",
};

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
            <a
              href={card.href}
              className={cn(
                "group relative flex min-h-80 flex-col justify-between overflow-hidden border border-musgo p-6",
                tones[card.tone],
              )}
            >
              <Image
                src={card.image}
                alt=""
                width={280}
                height={350}
                className="absolute -right-[10%] -bottom-[10%] h-[80%] w-[70%] object-cover opacity-75 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:rotate-1"
              />
              <span className="relative">
                <span
                  className={cn(
                    "block font-serif text-xl",
                    card.tone === "carvao" && "text-folha",
                    card.tone === "papel" && "text-musgo",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-4xl leading-none">
                  {t(`${card.key}.title`)}
                </span>{" "}
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform group-hover:translate-x-1.5"
                >
                  →
                </span>
              </span>
              <span className="relative max-w-[60%] text-sm">
                {t(`${card.key}.text`)}
              </span>
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
