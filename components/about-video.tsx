"use client";

import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Props = {
  label: string;
  playLabel: string;
  pauseLabel: string;
};

// Excerto de 12 s da Nivea a tatuar, em loop e sem som. Só toca quando está
// no ecrã, tem botão de pausa (WCAG 2.2.2) e, com "reduzir movimento",
// fica parado na imagem de capa até a pessoa carregar em reproduzir.
export function AboutVideo({ label, playLabel, pauseLabel }: Props) {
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
    <div className="relative size-full">
      <video
        ref={ref}
        aria-label={label}
        className="size-full object-cover"
        poster="/video/nivea-a-tatuar-capa.jpg"
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src="/video/nivea-a-tatuar.webm" type="video/webm" />
        <source src="/video/nivea-a-tatuar.mp4" type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? pauseLabel : playLabel}
        className="absolute right-3 bottom-3 inline-flex size-11 items-center justify-center rounded-full bg-tinta/70 text-papel backdrop-blur-sm transition-colors hover:bg-tinta"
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
