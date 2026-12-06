import Image from "next/image";
import { cn } from "@/lib/utils";

// Logótipo da referência da Nivea (escolha L6, 2026-12-06): "Lobato" em
// assinatura fina sobre uma mancha e "INK" em pincel com salpicos.
// A mancha começa numa borda que se desfaz em gotas (escolha M3).
// Tirado da imagem que ela mandou, com fundo transparente, nas cores do site:
// - "escuro": para fundos escuros (mancha clara, Lobato escuro, INK claro)
// - "claro": para fundos claros (igual ao original)
// A altura vem de className (ex.: "h-11"); a largura acompanha.
// TODO(lobatoink): trocar pelo ficheiro original (SVG/PDF) quando chegar;
// a imagem do WhatsApp só dá até ~900 px de largura.
const files = {
  escuro: "/marca/lobatoink-escuro.webp",
  claro: "/marca/lobatoink-claro.webp",
} as const;

export function Logo({
  tone = "escuro",
  className,
  preload = false,
  sizes = "200px",
}: {
  tone?: keyof typeof files;
  className?: string;
  preload?: boolean;
  sizes?: string;
}) {
  return (
    <Image
      src={files[tone]}
      alt="Lobato INK"
      width={1596}
      height={648}
      sizes={sizes}
      preload={preload}
      className={cn("block h-10 w-auto", className)}
    />
  );
}
