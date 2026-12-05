import { cn } from "@/lib/utils";

// Logótipo em texto, na letra Cinzel (maiúsculas romanas espaçadas).
// TODO(lobatoink): trocar pelo ficheiro do logótipo quando chegar.
export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-display font-semibold tracking-[0.12em] uppercase",
        className,
      )}
    >
      Lobato INK
    </span>
  );
}
