import { cn } from "@/lib/utils";

type WaveProps = {
  /** Cor da onda = cor da secção para onde se entra. */
  color: "papel" | "tinta";
  /** Onde fica: colada ao topo (sobe para fora da secção) ou ao fundo dela. */
  position: "top" | "bottom";
  className?: string;
};

// Período da onda: 1200 unidades. O SVG tem 2 períodos (2400) e desliza -50%,
// por isso o movimento é contínuo e sem saltos.
const front =
  "M0 60C200 30 400 30 600 60S1000 90 1200 60S1600 30 1800 60S2200 90 2400 60V90H0Z";
const back =
  "M0 52C200 18 400 18 600 52S1000 86 1200 52S1600 18 1800 52S2200 86 2400 52V90H0Z";

// Divisor de secções: duas camadas que ondulam devagar em sentidos opostos.
export function Wave({ color, position, className }: WaveProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 z-10 h-14 overflow-hidden sm:h-[90px]",
        position === "top" ? "bottom-[calc(100%-1px)]" : "-bottom-px",
        color === "papel" ? "text-papel" : "text-tinta",
        className,
      )}
    >
      <svg
        viewBox="0 0 2400 90"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-full w-[200%] motion-safe:animate-wave-slow"
      >
        <path d={back} fill="currentColor" opacity={0.4} />
      </svg>
      <svg
        viewBox="0 0 2400 90"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-full w-[200%] motion-safe:animate-wave"
      >
        <path d={front} fill="currentColor" />
      </svg>
    </div>
  );
}
