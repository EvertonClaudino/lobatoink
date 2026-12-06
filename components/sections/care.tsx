import { useTranslations } from "next-intl";
import { CareIcon, type CareIconName } from "@/components/care-icons";
import { CareTrack } from "@/components/care-track";
import { Logo } from "@/components/logo";
import { Reveal } from "@/components/reveal";
import { Wave } from "@/components/wave";
import { whatsappUrl } from "@/lib/site";

type Phase = { title: string; items: string[] };

// Um ícone por cuidado, pela mesma ordem dos textos em messages → Care.phases.
const phaseIcons: CareIconName[][] = [
  ["shield"],
  ["drop", "towel", "cream", "leaf"],
  ["sun", "needle"],
];
// Pela mesma ordem de messages → Care.avoid.
const avoidIcons: CareIconName[] = ["sun", "waves", "shirt", "scratch"];
const roman = ["i.", "ii.", "iii."];

// Cuidados (escolha K6): secção clara com ondas e um "cartão de cuidados"
// com a linha das 3 fases da cicatrização e, depois do picotado, o que evitar.
// TODO(lobatoink): textos de cuidados são um rascunho, a rever pela Nivea.
export function Care() {
  const t = useTranslations("Care");
  const phases = t.raw("phases") as Phase[];
  const avoid = t.raw("avoid") as string[];

  return (
    <section
      id="cuidados"
      aria-labelledby="cuidados-title"
      className="relative mt-24 scroll-mt-24 bg-papel text-tinta"
    >
      <Wave color="papel" position="top" />
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-36 sm:px-6 sm:pb-44">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2
            id="cuidados-title"
            className="font-serif text-[clamp(2.5rem,5vw,4rem)] leading-none font-medium"
          >
            {t("title")}
          </h2>
          <p className="max-w-md text-lg text-tinta/75">{t("intro")}</p>
        </Reveal>

        <Reveal
          delay={0.1}
          className="bg-white shadow-[0_30px_60px_-30px_rgb(9_9_9/0.35)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 px-5 pt-7 pb-2 sm:px-9">
            <Logo tone="claro" className="h-10" />
            <span className="text-xs tracking-[0.14em] text-tinta/65 uppercase">
              {t("cardLabel")}
            </span>
          </div>

          <div className="px-5 pt-4 pb-7 sm:px-9">
            <CareTrack steps={phases.length} />
            <ol className="grid gap-8 md:grid-cols-3">
              {phases.map((phase, i) => (
                <Reveal as="li" key={phase.title} delay={0.2 + i * 0.6}>
                  <span
                    aria-hidden="true"
                    className="font-serif text-xl text-tinta/65 italic"
                  >
                    {roman[i]}
                  </span>
                  <h3 className="mb-2.5 font-serif text-[1.75rem] leading-tight font-medium">
                    {phase.title}
                  </h3>
                  <ul>
                    {phase.items.map((item, k) => (
                      <li
                        key={k}
                        className="grid grid-cols-[1.25rem_1fr] items-start gap-2.5 border-t border-tinta/10 py-2.5 text-[0.9375rem]"
                      >
                        <CareIcon
                          name={phaseIcons[i]?.[k] ?? "leaf"}
                          className="mt-0.5 size-5 text-tinta/60"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </ol>
          </div>

          {/* Picotado, com dois "furos" da cor do fundo. */}
          <div
            aria-hidden="true"
            className="relative mx-7 border-t-2 border-dashed border-tinta/15 before:absolute before:-top-[15px] before:-left-11 before:size-7 before:rounded-full before:bg-papel before:content-[''] after:absolute after:-top-[15px] after:-right-11 after:size-7 after:rounded-full after:bg-papel after:content-['']"
          />

          <div className="flex flex-wrap items-center justify-between gap-8 px-5 pt-7 pb-8 sm:px-9">
            <div>
              <h3 className="mb-4 text-xs tracking-[0.14em] text-tinta/65 uppercase">
                {t("avoidTitle")}
              </h3>
              <ul className="grid grid-cols-2 gap-6 sm:flex sm:flex-wrap">
                {avoid.map((item, i) => (
                  <li
                    key={item}
                    className="flex flex-col items-center gap-2.5 text-center text-sm text-tinta/75 sm:max-w-28"
                  >
                    <span className="relative flex size-[60px] items-center justify-center rounded-full border border-tinta after:absolute after:h-px after:w-[72px] after:-rotate-45 after:bg-tinta after:content-['']">
                      <CareIcon
                        name={avoidIcons[i] ?? "sun"}
                        className="size-[26px]"
                      />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={whatsappUrl(t("whatsappMessage"))}
              className="inline-flex min-h-12 items-center border border-tinta px-6 font-medium transition-colors hover:bg-tinta hover:text-papel"
            >
              {t("whatsapp")}
            </a>
          </div>
        </Reveal>
      </div>
      <Wave color="tinta" position="bottom" />
    </section>
  );
}
