import { useTranslations } from "next-intl";
import { Reveal } from "@/components/reveal";
import { site, whatsappUrl } from "@/lib/site";

const mapQuery = encodeURIComponent(
  `${site.address.street}, ${site.address.locality}, Portugal`,
);

export function Contact() {
  const t = useTranslations("Contact");
  const footer = useTranslations("Footer");
  // TODO(lobatoink): e-mail ainda por definir (NEXT_PUBLIC_CONTACT_EMAIL).
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-title"
      className="mx-auto max-w-6xl scroll-mt-16 px-4 py-24 sm:px-6"
    >
      <div className="grid gap-12 md:grid-cols-2">
        <Reveal className="flex flex-col items-start gap-5">
          <h2
            id="contacto-title"
            className="font-display text-[clamp(2.5rem,6vw,4rem)] leading-none"
          >
            {t("title")}
          </h2>
          <p className="max-w-md text-papel/90">{t("text")}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappUrl(t("whatsappMessage"))}
              className="inline-flex min-h-12 items-center bg-folha px-6 font-semibold text-tinta transition-colors hover:bg-folha/85"
            >
              {t("whatsapp")}
            </a>
            {email && (
              <a
                href={`mailto:${email}`}
                className="inline-flex min-h-12 items-center border border-papel px-6 font-medium transition-colors hover:border-folha hover:text-folha"
              >
                {t("email")}
              </a>
            )}
          </div>
          {/* O formulário de orçamento chega na fase 5. */}
          <p className="text-sm text-grafite">{t("formSoon")}</p>

          <dl className="mt-4 grid gap-6 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-medium text-papel">{t("addressTitle")}</dt>
              <dd className="mt-1 text-grafite">
                {site.address.street}
                <br />
                {site.address.locality}, {site.address.region}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-papel">{t("hoursTitle")}</dt>
              <dd className="mt-1 text-grafite">
                {footer("hoursDays")}
                <br />
                {footer("hoursTime")}
              </dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col gap-3">
          <div className="aspect-4/3 overflow-hidden border border-musgo bg-carvao">
            <iframe
              title={t("mapTitle")}
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="size-full grayscale"
            />
          </div>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
            className="self-start text-sm text-folha transition-colors hover:text-papel"
          >
            {t("openMap")} →
          </a>
        </Reveal>
      </div>
    </section>
  );
}
