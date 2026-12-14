import { useTranslations } from "next-intl";
import { LogoEmblem } from "@/components/logo";
import { Wave } from "@/components/wave";
import { site, whatsappUrl } from "@/lib/site";

// Rodapé claro, a entrar com uma onda branca.
export function SiteFooter() {
  const t = useTranslations("Footer");

  return (
    <footer className="relative mt-24 bg-papel text-tinta">
      <Wave color="papel" position="top" />
      <div className="mx-auto grid max-w-6xl gap-8 px-4 pt-14 pb-24 text-sm text-tinta/70 sm:grid-cols-3 sm:px-6">
        <div className="flex flex-col gap-1">
          <LogoEmblem tone="claro" className="mb-3 w-56 self-start" />
          <span>{site.artist}</span>
        </div>

        <div className="flex flex-col gap-1">
          <h2 className="font-medium text-tinta">{t("studio")}</h2>
          <address className="not-italic">
            {site.address.street}
            <br />
            {site.address.locality}, {site.address.region}
          </address>
          <p>
            {t("hoursDays")}, {t("hoursTime")}
          </p>
        </div>

        <div className="flex flex-col gap-1">
          <h2 className="font-medium text-tinta">{t("contact")}</h2>
          <a
            href={whatsappUrl()}
            className="text-tinta underline-offset-4 hover:underline"
          >
            {t("whatsapp")} {site.whatsapp.display}
          </a>
          <a
            href={site.instagram.url}
            className="text-tinta underline-offset-4 hover:underline"
          >
            {t("instagram")} {site.instagram.handle}
          </a>
        </div>
      </div>
      <p className="border-t border-tinta/15 px-4 py-4 text-center text-xs text-tinta/65">
        © {site.name} · {t("rights")}
      </p>
    </footer>
  );
}
