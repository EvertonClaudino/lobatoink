import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { LogoEmblem } from "@/components/logo";
import { Wave } from "@/components/wave";
import { site, whatsappUrl } from "@/lib/site";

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

// Rodapé claro em "cartão de visita" (escolha R3, sem as manchas de aquarela),
// a entrar com uma onda.
export function SiteFooter() {
  const t = useTranslations("Footer");

  return (
    <footer className="relative mt-24 bg-papel text-tinta">
      <Wave color="papel" position="top" />
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 pt-14 pb-24 sm:px-6 md:grid-cols-[300px_1fr] md:gap-14 md:pb-16">
        <LogoEmblem
          tone="claro"
          className="mx-auto w-60 md:mx-0 md:w-[300px]"
          sizes="300px"
          illustrationSizes="180px"
        />

        <div className="flex flex-col gap-5 text-[15px]">
          <p className="font-medium text-tinta/70">
            {site.artist} · {t("experience")}
          </p>

          <div className="grid gap-5 sm:grid-cols-2">
            <p className="flex gap-2.5 text-tinta/70">
              {icons.pin}
              <span>
                <span className="sr-only">{t("studio")}: </span>
                {site.address.street}
                <br />
                {site.address.locality}, {site.address.region}
              </span>
            </p>
            <p className="flex gap-2.5 text-tinta/70">
              {icons.clock}
              <span>
                {t("hoursDays")}
                <br />
                {t("hoursTime")}
              </span>
            </p>
            <a
              href={whatsappUrl()}
              className="flex gap-2.5 underline-offset-4 hover:underline"
            >
              {icons.whatsapp}
              <span>
                <span className="sr-only">{t("whatsapp")} </span>
                {site.whatsapp.display}
              </span>
            </a>
            <a
              href={site.instagram.url}
              className="flex gap-2.5 underline-offset-4 hover:underline"
            >
              {icons.instagram}
              <span>
                <span className="sr-only">{t("instagram")} </span>
                {site.instagram.handle}
              </span>
            </a>
          </div>

          {/* O gradiente é o do "INK" do logótipo (a exceção de cor). */}
          <a
            href="#contacto"
            className="self-start bg-linear-to-r from-[#b8338c] to-[#7f3fb8] px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            {t("cta")}
          </a>
        </div>
      </div>
      <p className="border-t border-tinta/15 px-4 py-4 text-center text-xs text-tinta/65">
        © {site.name} · {t("rights")}
      </p>
    </footer>
  );
}
