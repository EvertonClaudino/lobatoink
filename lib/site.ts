// Dados fixos do estúdio (não traduzíveis). Os textos visíveis ficam em messages/.
export const site = {
  name: "LobatoINK",
  artist: "Nivea Lobato",
  instagram: {
    handle: "@lobato.ink",
    url: "https://instagram.com/lobato.ink",
  },
  whatsapp: {
    display: "+351 961 144 188",
    number: "351961144188",
  },
  address: {
    street: "Rua Niassa, 01",
    locality: "Pontinha",
    region: "Lisboa",
    country: "PT",
  },
  // TODO(lobatoink): e-mail de contacto público ainda por definir.
} as const;

export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${site.whatsapp.number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

// Secções da página única, pela ordem do menu. `key` aponta para messages/Nav.
export const sections = [
  { id: "portfolio", key: "portfolio" },
  { id: "flashes", key: "flashes" },
  { id: "retratos", key: "portraits" },
  { id: "sobre", key: "about" },
  { id: "como-funciona", key: "howItWorks" },
  { id: "contacto", key: "contact" },
] as const;
