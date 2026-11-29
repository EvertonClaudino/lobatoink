import { useTranslations } from "next-intl";
import { BrushUnderline } from "@/components/draw-path";
import {
  FeaturedShowcase,
  type ShowcaseItem,
} from "@/components/featured-showcase";
import { Reveal } from "@/components/reveal";
import { works } from "@/lib/content";
import { whatsappUrl } from "@/lib/site";
import { SectionTitle } from "./section-title";

export function FeaturedWorks() {
  const t = useTranslations("Featured");
  const style = useTranslations("Styles");
  const alt = useTranslations("Works");

  const items: ShowcaseItem[] = works
    .filter((w) => w.featured)
    .slice(0, 6)
    .map((w) => {
      const title = t(`titles.${w.id}`);
      return {
        id: w.id,
        image: w.image,
        alt: alt(w.id),
        title,
        label: [style(w.style), w.healed && t("healed")]
          .filter(Boolean)
          .join(" · "),
        ctaHref: whatsappUrl(t("whatsappMessage", { title })),
      };
    });

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-title"
      className="mx-auto max-w-6xl scroll-mt-16 px-4 pt-16 pb-32 sm:px-6 sm:pt-24 sm:pb-40"
    >
      <Reveal className="relative mb-12 inline-block">
        <SectionTitle id="portfolio-title">{t("title")}</SectionTitle>
        <BrushUnderline className="absolute top-full left-0 h-5 w-full text-papel" />
      </Reveal>
      <Reveal delay={0.1}>
        <FeaturedShowcase
          items={items}
          labels={{
            details: t("details"),
            cta: t("cta"),
            choose: t("choose"),
            counter: t.raw("counter") as string,
            seeAll: t("moreInstagram"),
          }}
        />
      </Reveal>
    </section>
  );
}
