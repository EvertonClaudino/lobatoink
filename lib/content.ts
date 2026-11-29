// Conteúdo editável (sem área de administração): para trocar fotos ou trabalhos,
// edita esta lista e põe as imagens em public/. Os textos alternativos ficam
// em messages/*.json → "Works".
// TODO(lobatoink): substituir as ilustrações de exemplo pelas fotos reais.

export type StyleKey =
  | "blackwork"
  | "watercolor"
  | "blackGrey"
  | "fineline"
  | "oldSchool"
  | "miniRealism"
  | "coverUp";

export const mainStyles: StyleKey[] = [
  "blackwork",
  "watercolor",
  "blackGrey",
  "fineline",
];
export const secondaryStyles: StyleKey[] = [
  "oldSchool",
  "miniRealism",
  "coverUp",
];

export type Work = {
  id: string; // também é a chave do texto alternativo em messages → Works
  image: string;
  style: StyleKey;
  healed: boolean;
  featured: boolean;
};

export const works: Work[] = [
  {
    id: "traca",
    image: "/exemplos/traca.svg",
    style: "blackwork",
    healed: true,
    featured: true,
  },
  {
    id: "ramo",
    image: "/exemplos/ramo.svg",
    style: "watercolor",
    healed: false,
    featured: true,
  },
  {
    id: "rosa",
    image: "/exemplos/rosa.svg",
    style: "fineline",
    healed: false,
    featured: true,
  },
  {
    id: "serpente",
    image: "/exemplos/serpente.svg",
    style: "blackGrey",
    healed: true,
    featured: true,
  },
  {
    id: "adaga",
    image: "/exemplos/adaga.svg",
    style: "coverUp",
    healed: false,
    featured: true,
  },
  {
    id: "andorinha",
    image: "/exemplos/andorinha.svg",
    style: "oldSchool",
    healed: false,
    featured: true,
  },
];

export const heroImage = "/exemplos/hero-traca.svg";
export const aboutImage = "/exemplos/nivea.svg";
