import Image from "next/image";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/reveal";
import { aboutImage } from "@/lib/content";

export function About() {
  const t = useTranslations("About");
  const body = t.raw("body") as string[];

  return (
    <section
      id="sobre"
      aria-labelledby="sobre-title"
      className="scroll-mt-16 bg-paper text-tinta"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-12 px-4 py-24 sm:px-6">
        <Reveal className="aspect-4/5 w-full max-w-sm flex-[1_1_300px] overflow-hidden border-[6px] border-tinta">
          {/* TODO(lobatoink): foto real da Nivea. */}
          <Image
            src={aboutImage}
            alt={t("photoAlt")}
            width={400}
            height={500}
            className="size-full object-cover"
          />
        </Reveal>
        <Reveal
          delay={0.1}
          className="flex min-w-0 flex-[999_1_380px] flex-col gap-5"
        >
          <p className="text-sm font-semibold tracking-wide text-musgo">
            {t("eyebrow")}
          </p>
          <h2
            id="sobre-title"
            className="font-serif text-[clamp(2rem,4vw,3rem)] leading-tight font-medium"
          >
            {t("title")}
          </h2>
          {body.map((p, i) => (
            <p key={i} className="max-w-xl">
              {p}
            </p>
          ))}
          <div className="mt-2 border-t border-tinta/20 pt-5">
            <h3 className="font-serif text-2xl font-medium">
              {t("studioTitle")}
            </h3>
            <p className="mt-1 max-w-xl">{t("studio")}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
