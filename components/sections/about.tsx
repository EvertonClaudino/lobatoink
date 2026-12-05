import { useTranslations } from "next-intl";
import { LoopVideo } from "@/components/loop-video";
import { Reveal } from "@/components/reveal";
import { Wave } from "@/components/wave";
import { aboutVideo } from "@/lib/content";

// Secção clara: entra com uma onda branca e sai com uma onda preta.
export function About() {
  const t = useTranslations("About");
  const body = t.raw("body") as string[];

  return (
    <section
      id="sobre"
      aria-labelledby="sobre-title"
      className="relative scroll-mt-24 bg-papel text-tinta"
    >
      <Wave color="papel" position="top" />
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-14 px-4 pt-20 pb-36 sm:px-6 sm:pb-44">
        <Reveal className="mx-auto aspect-4/5 w-full max-w-sm flex-[1_1_300px] overflow-hidden shadow-[0_24px_60px_rgb(9_9_9/0.25)]">
          <LoopVideo
            {...aboutVideo}
            label={t("videoLabel")}
            playLabel={t("videoPlay")}
            pauseLabel={t("videoPause")}
          />
        </Reveal>
        <Reveal className="flex min-w-0 flex-[999_1_380px] flex-col gap-5">
          <p className="text-xs font-semibold tracking-[0.14em] text-tinta/65 uppercase">
            {t("eyebrow")}
          </p>
          <h2
            id="sobre-title"
            className="font-serif text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.02] font-medium"
          >
            {t("title")}
          </h2>
          {body.map((p, i) => (
            <p key={i} className="max-w-xl">
              {p}
            </p>
          ))}
          <div className="mt-2 border-t border-tinta/15 pt-5">
            <h3 className="font-serif text-2xl font-medium">
              {t("studioTitle")}
            </h3>
            <p className="mt-1 max-w-xl">{t("studio")}</p>
          </div>
        </Reveal>
      </div>
      <Wave color="tinta" position="bottom" />
    </section>
  );
}
