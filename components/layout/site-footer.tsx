import { useTranslations } from "next-intl";
import { site, whatsappUrl } from "@/lib/site";

export function SiteFooter() {
  const t = useTranslations("Footer");

  return (
    <footer className="border-t border-musgo bg-carvao">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 pt-12 pb-24 text-sm text-grafite sm:grid-cols-3 sm:px-6">
        <div className="flex flex-col gap-1">
          <span className="font-display text-3xl leading-none text-papel">
            {site.name}
          </span>
          <span>{site.artist}</span>
        </div>

        <div className="flex flex-col gap-1">
          <h2 className="font-medium text-papel">{t("studio")}</h2>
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
          <h2 className="font-medium text-papel">{t("contact")}</h2>
          <a
            href={whatsappUrl()}
            className="text-folha transition-colors hover:text-papel"
          >
            {t("whatsapp")} {site.whatsapp.display}
          </a>
          <a
            href={site.instagram.url}
            className="text-folha transition-colors hover:text-papel"
          >
            {t("instagram")} {site.instagram.handle}
          </a>
        </div>
      </div>
      <p className="border-t border-musgo/60 px-4 py-4 text-center text-xs text-grafite">
        © {site.name} · {t("rights")}
      </p>
    </footer>
  );
}
