// Conteúdo editável (sem área de administração): para trocar fotos ou trabalhos,
// edita esta lista e põe as imagens em public/. Os textos alternativos ficam
// em messages/*.json → "Works" e os títulos em "Featured.titles".
// As fotos reais ficam em public/trabalhos/ (WebP, 1600px no lado maior, sem EXIF).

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

// TODO(lobatoink): confirmar quais estão cicatrizadas (healed) e o local do corpo.
export const works: Work[] = [
  {
    id: "aranha",
    image: "/trabalhos/blackwork-aranha-moldura.webp",
    style: "blackwork",
    healed: false,
    featured: true,
  },
  {
    id: "guerreira",
    image: "/trabalhos/blackwork-guerreira-leao.webp",
    style: "blackwork",
    healed: false,
    featured: true,
  },
  {
    id: "vaso",
    image: "/trabalhos/blackwork-vaso-margaridas.webp",
    style: "blackwork",
    healed: false,
    featured: true,
  },
  {
    id: "icaro",
    image: "/trabalhos/blackwork-icaro.webp",
    style: "blackwork",
    healed: false,
    featured: true,
  },
  {
    id: "hannya",
    image: "/trabalhos/blackwork-mascara-hannya.webp",
    style: "blackwork",
    healed: false,
    featured: true,
  },
  {
    id: "fenix",
    image: "/trabalhos/aquarela-fenix.webp",
    style: "watercolor",
    healed: false,
    featured: true,
  },
  {
    id: "arara",
    image: "/trabalhos/aquarela-arara.webp",
    style: "watercolor",
    healed: false,
    featured: true,
  },
  {
    id: "gato",
    image: "/trabalhos/aquarela-gato.webp",
    style: "watercolor",
    healed: false,
    featured: true,
  },
  {
    id: "espantaEspiritos",
    image: "/trabalhos/aquarela-espanta-espiritos.webp",
    style: "watercolor",
    healed: false,
    featured: true,
  },
  {
    id: "rosa",
    image: "/trabalhos/aquarela-rosa.webp",
    style: "watercolor",
    healed: false,
    featured: true,
  },
  {
    id: "coracao",
    image: "/trabalhos/aquarela-coracao.webp",
    style: "watercolor",
    healed: false,
    featured: true,
  },
  {
    id: "trepadeira",
    image: "/trabalhos/fineline-trepadeira.webp",
    style: "fineline",
    healed: false,
    featured: true,
  },
  {
    id: "floresEstrelas",
    image: "/trabalhos/fineline-flores-estrelas.webp",
    style: "fineline",
    healed: false,
    featured: true,
  },
  {
    id: "borboleta",
    image: "/trabalhos/fineline-borboleta.webp",
    style: "fineline",
    healed: false,
    featured: true,
  },
  {
    id: "lirios",
    image: "/trabalhos/fineline-lirios.webp",
    style: "fineline",
    healed: false,
    featured: true,
  },
  {
    id: "bussola",
    image: "/trabalhos/fineline-bussola.webp",
    style: "fineline",
    healed: false,
    featured: true,
  },
  {
    id: "noiva",
    image: "/trabalhos/preto-cinza-noiva-frankenstein.webp",
    style: "blackGrey",
    healed: false,
    featured: true,
  },
  {
    id: "patinhas",
    image: "/trabalhos/preto-cinza-tio-patinhas.webp",
    style: "blackGrey",
    healed: false,
    featured: true,
  },
  {
    id: "jesus",
    image: "/trabalhos/preto-cinza-jesus.webp",
    style: "blackGrey",
    healed: false,
    featured: true,
  },
  {
    id: "anubis",
    image: "/trabalhos/preto-cinza-anubis.webp",
    style: "blackGrey",
    healed: false,
    featured: true,
  },
  {
    id: "olho",
    image: "/trabalhos/preto-cinza-olho-rosa.webp",
    style: "blackGrey",
    healed: false,
    featured: true,
  },
];

// Vídeos em public/video/: a capa vem de videos/IMG_1466.mp4 (9 s, inteiro)
// e o "Sobre" é um excerto de 12 s de videos/nivea-fazendo-tatto.MOV.
export const heroVideo = {
  webm: "/video/hero-capa.webm",
  mp4: "/video/hero-capa.mp4",
  poster: "/video/hero-capa-capa.jpg",
};
export const aboutVideo = {
  webm: "/video/nivea-a-tatuar.webm",
  mp4: "/video/nivea-a-tatuar.mp4",
  poster: "/video/nivea-a-tatuar-capa.jpg",
};

// Secção "O que faço": imagem de fundo da coluna Estilos, 4 flashes de
// pré-visualização (o id é a chave do texto alternativo em
// messages → WhatIDo.flashes.alt) e o retrato em aquarela de exemplo.
// TODO(lobatoink): flashes e retrato reais.
export const stylesImage = "/trabalhos/aquarela-fenix.webp";
export const flashPreview = [
  { id: "andorinha", image: "/exemplos/andorinha.svg" },
  { id: "adaga", image: "/exemplos/adaga.svg" },
  { id: "rosa", image: "/exemplos/rosa.svg" },
  { id: "serpente", image: "/exemplos/serpente.svg" },
] as const;
export const portraitImage = "/exemplos/ramo.svg";
