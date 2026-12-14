import Image from "next/image";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/reveal";
import { TiltCard } from "@/components/tilt-card";
import {
  flashPreview,
  mainStyles,
  portraitImage,
  stylesImage,
} from "@/lib/content";
import { whatsappUrl } from "@/lib/site";
import { SectionTitle } from "./section-title";

// Estilos + Flashes + Retratos numa só secção: três colunas que inclinam em 3D.
const card =
  "flex h-full min-h-[34rem] flex-col gap-5 border border-linha bg-carvao p-7 transition-colors duration-300 hover:border-cinza/60";
const near = "[transform:translateZ(30px)]";
const far = "[transform:translateZ(60px)]";
const cta =
  "ink-center mt-auto inline-flex min-h-12 items-center justify-center border border-papel px-6 font-medium [transform:translateZ(60px)]";
const kicker = "text-xs tracking-[0.14em] text-cinza uppercase";

export function WhatIDo() {
  const t = useTranslations("WhatIDo");
  const style = useTranslations("Styles");
  const flash = useTranslations("Flashes");
  const steps = t.raw("portraits.steps") as string[];

  return (
    <section
      id="o-que-faco"
      aria-labelledby="o-que-faco-title"
      className="mx-auto max-w-6xl scroll-mt-16 px-4 pb-32 sm:px-6 sm:pb-40"
    >
      <Reveal className="mb-12 flex flex-col gap-4">
        <p className={kicker}>{t("label")}</p>
        <SectionTitle id="o-que-faco-title">{t("title")}</SectionTitle>
        <p className="max-w-2xl text-papel/85">{t("intro")}</p>
      </Reveal>

      <div className="grid gap-5 md:grid-cols-3">
        {/* 01 · Estilos */}
        <Reveal id="estilos" className="scroll-mt-24">
          <TiltCard className={card}>
            <div
              aria-hidden="true"
              className="absolute inset-0 overflow-hidden"
            >
              <Image
                src={stylesImage}
                alt=""
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover opacity-20 bw transition duration-700 group-hover:scale-105 group-hover:opacity-40"
              />
            </div>
            <p className={`relative ${kicker} ${near}`}>{t("styles.kicker")}</p>
            <ul
              className={`relative font-serif text-4xl leading-[1.15] ${far}`}
            >
              {mainStyles.map((s) => (
                <li key={s}>{style(s)}</li>
              ))}
            </ul>
            <p className={`relative text-sm text-papel/75 ${near}`}>
              {t("styles.also")}
            </p>
            <p className={`relative text-sm text-cinza ${near}`}>
              {t("styles.notDone")}
            </p>
            <a href="#portfolio" className={`relative ${cta}`}>
              {t("styles.cta")}
            </a>
          </TiltCard>
        </Reveal>

        {/* 02 · Flashes: o botão abre o separador Flashes da galeria de trabalhos
            em destaque (ver FeaturedShowcase, âncora #flashes). */}
        <Reveal delay={0.1}>
          <TiltCard className={card}>
            <p className={`${kicker} ${near}`}>{t("flashes.kicker")}</p>
            <h3
              className={`font-serif text-4xl leading-[1.1] font-medium ${far}`}
            >
              {t("flashes.title")}
            </h3>
            <ul className={`grid grid-cols-2 gap-2.5 ${far}`}>
              {flashPreview.map((f) => (
                <li
                  key={f.id}
                  className="relative aspect-square overflow-hidden bg-white"
                >
                  <Image
                    src={f.image}
                    alt={flash(`items.${f.id}.alt`)}
                    fill
                    sizes="(min-width: 768px) 140px, 45vw"
                    className="object-contain p-2"
                  />
                </li>
              ))}
            </ul>
            <p className={`text-sm text-papel/75 ${near}`}>
              {t("flashes.text")}
            </p>
            <a href="#flashes" className={cta}>
              {t("flashes.cta")}
            </a>
          </TiltCard>
        </Reveal>

        {/* 03 · Retratos em aquarela */}
        <Reveal id="retratos" delay={0.2} className="scroll-mt-24">
          <TiltCard className={card}>
            <p className={`${kicker} ${near}`}>{t("portraits.kicker")}</p>
            <div
              className={`aspect-4/5 w-3/5 self-center border-[10px] border-papel bg-papel shadow-[0_24px_50px_rgb(0_0_0/0.6)] ${far}`}
            >
              <Image
                src={portraitImage}
                alt={t("portraits.imageAlt")}
                width={240}
                height={300}
                className="size-full object-cover bw"
              />
            </div>
            <p className={`text-sm text-papel/85 ${near}`}>
              {t("portraits.text")}
            </p>
            <ol
              className={`flex flex-col gap-1.5 text-sm text-papel/75 ${near}`}
            >
              {steps.map((step, i) => (
                <li key={i}>
                  {i + 1} · {step}
                </li>
              ))}
            </ol>
            {/* TODO(lobatoink): prazo de entrega dos retratos. */}
            <p className={`text-xs text-cinza ${near}`}>
              {t("portraits.deadlineLabel")}: {t("portraits.deadline")}
            </p>
            <a
              href={whatsappUrl(t("portraits.whatsappMessage"))}
              className={cta}
            >
              {t("portraits.cta")}
            </a>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
