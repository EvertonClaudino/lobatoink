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

// Secção "O que faço": imagem de fundo da coluna Estilos, 4 flashes de
// pré-visualização (o id é a chave do texto alternativo em
// messages → WhatIDo.flashes.alt) e o retrato em aquarela de exemplo.
// TODO(lobatoink): flashes e retrato reais.
export const stylesImage = "/exemplos/traca.svg";
export const flashPreview = [
  { id: "andorinha", image: "/exemplos/andorinha.svg" },
  { id: "adaga", image: "/exemplos/adaga.svg" },
  { id: "rosa", image: "/exemplos/rosa.svg" },
  { id: "serpente", image: "/exemplos/serpente.svg" },
] as const;
export const portraitImage = "/exemplos/ramo.svg";
