import Image from "next/image";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/reveal";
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
      className="mx-auto max-w-6xl scroll-mt-16 px-4 pb-20 sm:px-6 sm:pb-24"
    >
      <Reveal className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
        <SectionTitle id="portfolio-title">{t("title")}</SectionTitle>
        {/* O portfólio completo (filtros e 3D) chega na fase 4. */}
      </Reveal>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((work, i) => (
          <Reveal as="li" key={work.id} delay={(i % 3) * 0.08}>
            <figure>
              <div className="group aspect-4/5 overflow-hidden border border-musgo">
                <Image
                  src={work.image}
                  alt={alt(work.id)}
                  width={400}
                  height={500}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <figcaption className="mt-2 text-sm text-grafite">
                {style(work.style)}
                {work.healed && ` · ${t("healed")}`}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
