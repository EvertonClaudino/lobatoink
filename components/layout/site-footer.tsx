import Image from "next/image";
import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { LogoEmblem } from "@/components/logo";
import { Wave } from "@/components/wave";
import { footerWorks, works } from "@/lib/content";
import { sections, site, whatsappUrl } from "@/lib/site";

// Ícones em traço fino, como os dos cuidados.
function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mt-0.5 size-[18px] shrink-0"
    >
      {children}
    </svg>
  );
}

const icons = {
  pin: (
    <Icon>
      <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </Icon>
  ),
  clock: (
    <Icon>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </Icon>
  ),
  whatsapp: (
    <Icon>
      <path d="M4 20l1.3-3.9A8 8 0 1 1 8 18.8z" />
      <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2z" />
    </Icon>
  ),
  instagram: (
    <Icon>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r=".9" fill="currentColor" />
    </Icon>
  ),
};

// Rodapé claro (escolha R4 com fundo claro e o botão do R3, 2026-12-16): faixa
// com 5 trabalhos que leva ao Instagram e, por baixo, o logótipo, o menu, o
// estúdio e o contacto.
export function SiteFooter() {
  const t = useTranslations("Footer");
  const nav = useTranslations("Nav");
  const alt = useTranslations("Works");
  const strip = footerWorks
    .map((id) => works.find((w) => w.id === id))
    .filter((w) => w !== undefined);

  return (
    <footer className="relative mt-24 bg-papel text-tinta">
      <Wave color="papel" position="top" />
      <div className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <h2 className="font-serif text-2xl sm:text-[1.75rem]">
            {t("instagramStrip")}
          </h2>
          <a
            href={site.instagram.url}
            className="flex items-center gap-2 text-[15px] underline-offset-4 hover:underline"
          >
            {icons.instagram}
            {site.instagram.handle} →
          </a>
        </div>
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-5">
          {strip.map((w, i) => (
            <li key={w.id} className={i > 2 ? "hidden sm:block" : undefined}>
              <a
                href={site.instagram.url}
                className="group relative block aspect-square overflow-hidden bg-tinta/5"
              >
                <Image
                  src={w.image}
                  alt={alt(w.id)}
                  fill
                  sizes="(min-width: 640px) 230px, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="grid gap-10 py-14 text-[15px] text-tinta/70 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <LogoEmblem
            tone="claro"
            className="w-56 self-start"
            sizes="224px"
            illustrationSizes="140px"
          />

          <nav aria-label={t("menu")}>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 sm:flex sm:flex-col">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="text-tinta underline-offset-4 hover:underline"
                  >
                    {nav(s.key)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-3">
            <p className="flex gap-2.5">
              {icons.pin}
              <span>
                <span className="sr-only">{t("studio")}: </span>
                {site.address.street}
                <br />
                {site.address.locality}, {site.address.region}
              </span>
            </p>
            <p className="flex gap-2.5">
              {icons.clock}
              <span>
                {t("hoursDays")}
                <br />
                {t("hoursTime")}
              </span>
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href={whatsappUrl()}
              className="flex gap-2.5 text-tinta underline-offset-4 hover:underline"
            >
              {icons.whatsapp}
              <span>
                <span className="sr-only">{t("whatsapp")} </span>
                {site.whatsapp.display}
              </span>
            </a>
            <a
              href={site.instagram.url}
              className="flex gap-2.5 text-tinta underline-offset-4 hover:underline"
            >
              {icons.instagram}
              <span>
                <span className="sr-only">{t("instagram")} </span>
                {site.instagram.handle}
              </span>
            </a>
            {/* O gradiente é o do "INK" do logótipo (a exceção de cor). */}
            <a
              href="#contacto"
              className="mt-2 self-start bg-linear-to-r from-[#b8338c] to-[#7f3fb8] px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              {t("cta")}
            </a>
          </div>
        </div>
      </div>
      <p className="border-t border-tinta/15 px-4 pt-4 pb-24 text-center text-xs text-tinta/65 md:pb-4">
        © {site.name} · {t("rights")}
      </p>
    </footer>
  );
}
