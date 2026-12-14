import Image from "next/image";
import { cn } from "@/lib/utils";

// Logótipo da Nivea (escolha J3, 2026-12-14), tirado das imagens que ela mandou
// (images/Logo/), com fundo transparente:
// - Logo: só o nome (escolha W4). "Lobato" em assinatura de contorno e "INK" em
//   pincel com o gradiente rosa→roxo do logótipo com a mão.
//   "escuro" é para fundos escuros (contorno branco); "claro" para fundos
//   claros (contorno preto, letras brancas, como no WhatsApp). "sombra" é o
//   "escuro" com uma sombra suave já desenhada na imagem, para ler bem por
//   cima da ilustração (no hero). A sombra vem no ficheiro e não em CSS
//   (filter: drop-shadow), porque o filtro travava a animação no telemóvel.
// - LogoEmblem: a mão com a máquina, o pincel e a aquarela, com o nome por
//   cima da parte de baixo. Usado no hero e no rodapé.
// TODO(lobatoink): trocar pelos ficheiros originais (SVG/PDF) quando chegarem.
const names = {
  escuro: "/marca/lobatoink-nome-escuro.webp",
  claro: "/marca/lobatoink-nome-claro.webp",
  sombra: "/marca/lobatoink-nome-escuro-sombra.webp",
} as const;

type Tone = keyof typeof names;

// A altura vem de className (ex.: "h-11"); a largura acompanha.
export function Logo({
  tone = "escuro",
  className,
  preload = false,
  sizes = "200px",
}: {
  tone?: Tone;
  className?: string;
  preload?: boolean;
  sizes?: string;
}) {
  return (
    <Image
      src={names[tone]}
      alt="Lobato INK"
      width={1639}
      height={502}
      sizes={sizes}
      preload={preload}
      className={cn("block h-10 w-auto", className)}
    />
  );
}

// A largura vem de className (ex.: "w-56"); a altura acompanha (5:4).
// A ilustração ocupa os 60% do meio; o nome ocupa a largura toda, por baixo.
export function LogoEmblem({
  tone = "escuro",
  className,
  illustrationClassName,
  nameClassName,
  preload = false,
  sizes = "240px",
  illustrationSizes = "150px",
}: {
  tone?: Tone;
  className?: string;
  illustrationClassName?: string;
  nameClassName?: string;
  preload?: boolean;
  /** Largura do emblema (é a do nome). */
  sizes?: string;
  /** Largura da ilustração: 60% da do emblema. */
  illustrationSizes?: string;
}) {
  return (
    <span className={cn("relative block aspect-5/4", className)}>
      <span
        className={cn(
          "absolute inset-y-0 left-1/5 w-3/5",
          illustrationClassName,
        )}
      >
        <Image
          src="/marca/lobatoink-ilustracao.webp"
          alt=""
          fill
          sizes={illustrationSizes}
          preload={preload}
          className="object-contain object-top"
        />
      </span>
      <Logo
        tone={tone}
        sizes={sizes}
        preload={preload}
        className={cn(
          "absolute inset-x-0 -bottom-[1.5%] h-auto w-full",
          nameClassName,
        )}
      />
    </span>
  );
}
