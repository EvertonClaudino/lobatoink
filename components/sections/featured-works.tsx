import { useTranslations } from "next-intl";
import { BrushUnderline } from "@/components/draw-path";
import { Reveal } from "@/components/reveal";
import { SharpenImage } from "@/components/sharpen-image";
import { works } from "@/lib/content";
import { SectionTitle } from "./section-title";

export function FeaturedWorks() {
  const t = useTranslations("Featured");
  const style = useTranslations("Styles");
  const alt = useTranslations("Works");
  const featured = works.filter((w) => w.featured).slice(0, 6);

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-title"
      className="mx-auto max-w-6xl scroll-mt-16 px-4 pb-32 sm:px-6 sm:pb-40"
    >
      <Reveal className="relative mb-12 inline-block">
        <SectionTitle id="portfolio-title">{t("title")}</SectionTitle>
        <BrushUnderline className="absolute top-full left-0 h-5 w-full text-papel" />
        {/* O portfólio completo (filtros e 3D) chega na fase 4. */}
      </Reveal>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((work) => (
          <li key={work.id}>
            <figure className="group">
              <div className="aspect-4/5 overflow-hidden">
                <SharpenImage
                  src={work.image}
                  alt={alt(work.id)}
                  width={400}
                  height={500}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <figcaption className="mt-2.5 text-sm text-cinza">
                {style(work.style)}
                {work.healed && ` · ${t("healed")}`}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
