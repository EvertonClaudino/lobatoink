"use client";

import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Props = {
  webm: string;
  mp4: string;
  poster: string;
  /** Descrição para leitores de ecrã. Sem label, o vídeo é decorativo. */
  label?: string;
  playLabel: string;
  pauseLabel: string;
  className?: string;
  videoClassName?: string;
  buttonClassName?: string;
  /** Camada opcional entre o vídeo e o botão (ex.: escurecimento). */
  children?: React.ReactNode;
};

// Vídeo curto em loop e sem som. Só toca quando está no ecrã, tem botão de
// pausa (WCAG 2.2.2) e, com "reduzir movimento", fica parado na imagem de
// capa até a pessoa carregar em reproduzir.
export function LoopVideo({
  webm,
  mp4,
  poster,
  label,
  playLabel,
  pauseLabel,
  className,
  videoClassName,
  buttonClassName,
  children,
}: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduce || userPaused) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduce, userPaused]);

  function toggle() {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      setUserPaused(false);
      video.play().catch(() => {});
    } else {
      setUserPaused(true);
      video.pause();
    }
  }

  return (
    <div className={cn("relative size-full", className)}>
      <video
        ref={ref}
        aria-label={label}
        aria-hidden={label ? undefined : true}
        className={cn("size-full object-cover", videoClassName)}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={webm} type="video/webm" />
        <source src={mp4} type="video/mp4" />
      </video>
      {children}
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? pauseLabel : playLabel}
        className={cn(
          "absolute right-3 bottom-3 z-10 inline-flex size-11 items-center justify-center rounded-full bg-tinta/70 text-papel backdrop-blur-sm transition-colors hover:bg-tinta",
          buttonClassName,
        )}
      >
        {playing ? (
          <Pause className="size-4" aria-hidden="true" />
        ) : (
          <Play className="size-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
