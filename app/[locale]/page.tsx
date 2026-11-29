import { useTranslations } from "next-intl";

// Página provisória da fase 1: só confirma fontes, tokens e traduções.
// A página real (hero, cartões, secções) é construída nas fases 2 e 3.
export default function HomePage() {
  const t = useTranslations("Hero");

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="font-display text-7xl leading-none sm:text-9xl">
        {t("title")}
      </h1>
      <p className="font-serif text-2xl italic sm:text-3xl">{t("tagline")}</p>
      <a
        href="#"
        className="mt-2 inline-flex min-h-12 items-center bg-folha px-7 font-semibold text-tinta transition-colors hover:bg-folha/85"
      >
        {t("cta")}
      </a>
      <ul className="mt-10 flex flex-wrap justify-center gap-3 text-sm text-grafite">
        <li className="border border-musgo bg-tinta px-3 py-1">tinta</li>
        <li className="border border-musgo bg-carvao px-3 py-1">carvao</li>
        <li className="bg-folha px-3 py-1 text-tinta">folha</li>
        <li className="bg-musgo px-3 py-1 text-papel">musgo</li>
        <li className="bg-papel px-3 py-1 text-tinta">papel</li>
        <li className="bg-grafite px-3 py-1 text-tinta">grafite</li>
      </ul>
    </main>
  );
}
