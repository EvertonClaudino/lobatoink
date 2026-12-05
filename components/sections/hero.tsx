import { useTranslations } from "next-intl";
import { LoopVideo } from "@/components/loop-video";
import { Wave } from "@/components/wave";
import { heroVideo } from "@/lib/content";

// Hero: vídeo da Nivea a tatuar no estúdio (preto e branco, em loop, sem som)
// e "LOBATO / INK" em Cinzel ao centro.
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
        <svg
          width="160"
          height="16"
          viewBox="0 0 160 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          aria-hidden="true"
          className="motion-safe:animate-blur-in motion-safe:[animation-delay:.6s]"
        >
          <path d="M2 8h60M98 8h60" />
          <path d="M80 2l6 6-6 6-6-6z" />
        </svg>
        <h1 className="font-display text-[clamp(3.25rem,10vw,8.5rem)] leading-[0.95] font-semibold tracking-[0.08em] uppercase [text-shadow:0_4px_40px_rgb(0_0_0/0.75)] motion-safe:animate-track-in motion-safe:[animation-delay:.9s]">
          {t("titleTop")}
          <br />
          {t("titleBottom")}
        </h1>
        <p className="font-serif text-[clamp(1.375rem,3vw,2rem)] text-papel/90 italic motion-safe:animate-blur-in motion-safe:[animation-delay:1.3s]">
          {t("tagline")}
        </p>
        <a
          href="#contacto"
          className="pointer-events-auto ink-center mt-2 inline-flex min-h-12 items-center border border-papel px-7 font-medium motion-safe:animate-blur-in motion-safe:[animation-delay:1.6s]"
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
