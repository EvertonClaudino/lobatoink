import { useTranslations } from "next-intl";
import { sections } from "@/lib/site";

// Página provisória: hero simplificado e secções vazias com as âncoras do
// menu, só para testar o layout (cabeçalho, menu, botão fixo, rodapé).
// O conteúdo real chega na fase 3.
export default function HomePage() {
  const t = useTranslations("Hero");
  const nav = useTranslations("Nav");

  return (
    <>
      <section
        id="inicio"
        className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-carvao px-6 text-center"
      >
        <h1 className="font-display text-7xl leading-none sm:text-9xl">
          {t("title")}
        </h1>
        <p className="font-serif text-2xl italic sm:text-3xl">{t("tagline")}</p>
        <a
          href="#contacto"
          className="mt-2 inline-flex min-h-12 items-center bg-papel px-7 font-semibold text-tinta transition-colors hover:bg-papel/85"
        >
          {t("cta")}
        </a>
      </section>

      {sections.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          className={`flex min-h-[60vh] scroll-mt-16 items-center justify-center px-6 ${i % 2 ? "bg-carvao" : ""}`}
        >
          <h2 className="font-serif text-4xl text-grafite">{nav(s.key)}</h2>
        </section>
      ))}
    </>
  );
}
