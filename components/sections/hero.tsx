import { useTranslations } from "next-intl";
import { LogoEmblem } from "@/components/logo";
import { LoopVideo } from "@/components/loop-video";
import { Wave } from "@/components/wave";
import { heroVideo } from "@/lib/content";

// Hero: vídeo da Nivea a tatuar no estúdio (preto e branco, em loop, sem som)
// e o logótipo da Nivea ao centro (a mão com o nome por cima, escolha J3).
export function Hero() {
  const t = useTranslations("Hero");

  return (
    <section
      id="inicio"
      className="relative flex h-[max(600px,min(100svh,900px))] flex-col overflow-hidden"
    >
      {/* O vídeo abre como uma gota de tinta a espalhar-se. */}
      <div className="absolute inset-0 overflow-hidden motion-safe:animate-ink-reveal">
        <LoopVideo
          {...heroVideo}
          playLabel={t("videoPlay")}
          pauseLabel={t("videoPause")}
          videoClassName="object-[60%_40%] opacity-60"
          buttonClassName="right-4 bottom-24 z-30 sm:right-6 sm:bottom-28"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(9_9_9/0.3),rgb(9_9_9/0.88))]"
          />
        </LoopVideo>
      </div>

      <div className="pointer-events-none relative z-20 flex flex-1 flex-col items-center justify-center gap-5 px-6 pt-16 text-center">
        {/* A mão da Nivea aparece e o nome entra por cima, da esquerda para a
            direita, como uma pincelada. O tamanho acompanha a altura do ecrã
            para caberem a frase, o botão e o "faz scroll". */}
        <h1 className="w-[min(640px,92vw,max(260px,calc((100svh-380px)*1.25)))]">
          <LogoEmblem
            preload
            sizes="(min-width: 700px) 640px, 92vw"
            illustrationSizes="(min-width: 700px) 384px, 56vw"
            illustrationClassName="drop-shadow-[0_10px_50px_rgb(0_0_0/0.7)] motion-safe:animate-blur-in motion-safe:[animation-delay:.9s]"
            nameClassName="drop-shadow-[0_6px_20px_rgb(0_0_0/0.85)] motion-safe:animate-wipe-in motion-safe:[animation-delay:1.3s]"
          />
        </h1>
        <p className="font-serif text-[clamp(1.375rem,3vw,2rem)] text-papel/90 italic motion-safe:animate-blur-in motion-safe:[animation-delay:1.7s]">
          {t("tagline")}
        </p>
        <a
          href="#contacto"
          className="pointer-events-auto ink-center mt-2 inline-flex min-h-12 items-center border border-papel px-7 font-medium motion-safe:animate-blur-in motion-safe:[animation-delay:1.9s]"
        >
          {t("cta")}
        </a>
      </div>

      <a
        href="#portfolio"
        className="relative z-20 mb-16 flex flex-col items-center gap-1.5 self-center font-serif text-xl text-papel italic motion-safe:animate-blur-in motion-safe:[animation-delay:1.6s] sm:mb-20"
      >
        {t("scroll")}
        <span className="relative h-14 w-px bg-papel/20">
          <svg
            width="10"
            height="14"
            viewBox="0 0 10 14"
            aria-hidden="true"
            className="absolute top-0 -left-[4.5px] motion-safe:animate-drop"
          >
            <path
              d="M5 0C5 0 0 6 0 9a5 5 0 0 0 10 0C10 6 5 0 5 0z"
              fill="currentColor"
            />
          </svg>
        </span>
      </a>

      <Wave color="tinta" position="bottom" />
    </section>
  );
}
