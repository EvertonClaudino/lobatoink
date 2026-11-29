@AGENTS.md

# LobatoINK — site-portfólio da Nivea Lobato

Site para vender tatuagens, flashes e retratos em aquarela. Meta: 3 a 4 pedidos de orçamento por mês.
A maioria das visitas chega do Instagram, no telemóvel. Por isso: **mobile first**.

## Regras de trabalho (obrigatórias)

- Trabalhar **fase a fase** e parar no fim de cada fase para revisão.
- **Não instalar nenhuma dependência** sem confirmar antes a lista com a equipa.
- Quando algo não está definido, **perguntar** e não inventar. Usar marcadores (ver "Por decidir").
- Commits pequenos com mensagens claras.
- **Nunca** fazer commit de segredos. `.env.local` fica fora do git; `.env.example` vai para o git, sem valores.
- **Nenhum texto escrito diretamente nos componentes.** Todos os textos ficam em `messages/pt.json` e `messages/en.json` (next-intl).
- Não usar fotos de banco de imagens. Até chegarem as fotos reais, usar placeholders neutros.
- Gestor de pacotes: **pnpm**.
- Next.js 16 traz mudanças que quebram APIs antigas: ler `node_modules/next/dist/docs/` antes de usar uma API (ver AGENTS.md). Este projeto tem `cacheComponents: true`.

## Cliente

- **Nome:** Nivea Lobato. **Marca:** LobatoINK. **Instagram:** @lobato.ink
- **Estúdio:** Rua Niassa, 01, Pontinha (zona de Lisboa, Portugal)
- **Horário:** segunda a sexta, 9h–18h
- **Contacto:** WhatsApp +351 961 144 188. O e-mail vem da variável de ambiente `QUOTE_EMAIL_TO` (ainda por definir).
- **Experiência:** 8 anos
- **Estilos principais:** blackwork, aquarela, preto e cinza, fineline
- **Estilos secundários:** old school, mini realismo
- **Também faz:** cover up e reformas. Prefere peças médias e grandes; as muito grandes são feitas em várias sessões.
- **NÃO faz:** realismo de retratos humanos, realismo colorido, oriental
- **Vende também:** flashes (desenhos prontos) e retratos pintados em aquarela por encomenda
- **Diferencial:** trabalha o lado emocional das pessoas. Capta a ideia do cliente e dá-lhe o seu toque final ("sou emo 🖤").
- **Público:** 20–40 anos, sobretudo mulheres. Tanto quem faz a primeira tatuagem como quem já tem várias. Chegam pelo Instagram e por indicação; inclui turistas.
- **Idiomas:** PT-PT (principal, por defeito) e EN, com as rotas `/pt` e `/en`.
- **Atualização de conteúdo:** a equipa trata das fotos numa área de administração simples.

## Stack

- Next.js (App Router, TypeScript, Server Components por defeito)
- Neon Postgres + Drizzle ORM + `@neondatabase/serverless`, com `DATABASE_URL` em `.env.local`
- Tailwind CSS v4 + shadcn/ui
- Framer Motion (animações suaves e discretas)
- next-intl (PT-PT / EN)
- Zod + React Hook Form
- Resend para os e-mails dos pedidos de orçamento
- next/image; armazenamento das fotos: proposta Vercel Blob (por confirmar)
- Deploy na Vercel. ESLint + Prettier.

## Identidade visual

Clima vintage e artístico, de caderno de esboços. **As fotos das tatuagens são as protagonistas**; o resto fica discreto.

| Token   | Hex       | Uso                                         |
| ------- | --------- | ------------------------------------------- |
| tinta   | `#0E0F0C` | Fundo principal                             |
| carvao  | `#1C1E1A` | Cartões, rodapé, secções alternadas         |
| folha   | `#5E8C3E` | Botões, links, ícones                       |
| musgo   | `#2F4A2A` | Hover, divisórias                           |
| papel   | `#EDE6D6` | Texto sobre fundo escuro, secção Sobre      |
| grafite | `#8A8A80` | Legendas e textos secundários               |

Notas de contraste (AA):
- Sobre `folha`, o texto dos botões deve ser `tinta` (≈4,8:1). `papel` sobre `folha` dá ≈3,2:1, o que só chega para texto grande.
- Na secção Sobre (fundo `papel`), os links vão em `musgo` (≈7,8:1) e não em `folha` (≈3,2:1). Os textos secundários também não podem ser `grafite` (≈2,8:1).
- `grafite` sobre `tinta`/`carvao` passa (≈5,5 / ≈4,9).

Tipografia (next/font/google):
- **UnifrakturMaguntia** (alternativa: Pirata One): logo e títulos de destaque, **só títulos curtos**
- **Cormorant Garamond**: subtítulos
- **Inter**: texto corrido e botões

Elementos: detalhes desenhados à mão (folhas, traços finos, molduras ornamentais) em verde ou papel, e uma textura leve de papel na secção Sobre.
Evitar: néon, gradientes fortes, fotos de banco de imagens, excesso de texto.

## Mapa do site

O botão fixo **"Pedir orçamento"** aparece em todas as páginas. O seletor de idioma fica no topo.

| Página               | Objetivo                                       | Secções |
| -------------------- | ---------------------------------------------- | ------- |
| Início               | Mostrar quem ela é em 5 s e levar ao orçamento | Capa com logo e frase; 6 trabalhos em destaque; estilos; depoimentos; botão de orçamento |
| Portfólio            | Mostrar o trabalho organizado                  | Galeria com filtros: Blackwork, Aquarela, Preto e cinza, Fineline, Old school, Mini realismo, Cover up e reforma |
| Flashes              | Vender desenhos prontos                        | Grelha com tamanho e preço indicativo; "Quero este" abre o pedido já preenchido |
| Retratos em aquarela | Vender pinturas por encomenda                  | Galeria; como encomendar; prazos |
| Sobre                | Criar ligação e confiança                      | Foto; história; 8 anos de experiência; o estúdio |
| Como funciona        | Tirar dúvidas antes do contacto                | 5 etapas; sinal e cancelamento; peças grandes por sessões |
| Cuidados             | Apoiar o cliente depois da sessão              | Primeiras semanas; o que evitar; retoque |
| FAQ e Contacto       | Responder e converter                          | FAQ; formulário de orçamento; WhatsApp; e-mail; mapa; horário |

## Base de dados (ponto de partida; o esquema final é aprovado antes das migrações)

- `works`: título PT/EN, estilo, imagem, cicatrizada, destaque, ordem
- `flashes`: título, imagem, tamanho, preço indicativo, disponível
- `portraits`: retratos em aquarela
- `testimonials`: depoimentos
- `quote_requests`: nome, contacto, ideia, local do corpo, tamanho, referências (imagens), flash escolhido, idioma, data, estado

## Funcionalidades

- **Orçamento:** grava em `quote_requests`, envia e-mail à Nivea e, no fim, mostra um botão para continuar no WhatsApp com a mensagem já preenchida.
- **Admin protegido:** adicionar e ordenar trabalhos, flashes e retratos; ver os pedidos.
- **SEO local:** metadados por página e idioma, Open Graph, `sitemap.xml`, JSON-LD `TattooParlor`/`LocalBusiness` com morada e horário.
- **Acessibilidade:** contraste AA, texto alternativo nas imagens, navegação por teclado.
- **Desempenho:** imagens otimizadas, lazy loading na galeria, Lighthouse mobile acima de 90.

## Textos

Tom: primeira pessoa, descontraído e acolhedor. O rascunho PT-PT aprovado está no briefing inicial e é a fonte de verdade em `messages/pt.json`. O EN é uma tradução que mantém o tom.

## Por decidir (usar marcadores e avisar)

- [ ] Ficheiro do logo (até lá: placeholder com "LobatoINK" em UnifrakturMaguntia)
- [ ] Domínio: lobatoink.pt ou lobatoink.com (até lá: `NEXT_PUBLIC_SITE_URL`)
- [ ] Valor do sinal e regra de cancelamento
- [ ] E-mail que recebe os orçamentos (`QUOTE_EMAIL_TO`)
- [ ] Fotos reais (até lá: placeholders neutros)

Os marcadores no código usam `TODO(lobatoink):` para serem fáceis de encontrar com grep.

## Fases

1. Setup: Next.js, Tailwind, shadcn/ui, fontes, tokens de cor, next-intl, ESLint/Prettier, CLAUDE.md
2. Layout base: cabeçalho, rodapé, botão fixo de orçamento, seletor de idioma
3. Páginas estáticas com os textos: Início, Sobre, Como funciona, Cuidados, FAQ e Contacto
4. Base de dados: esquema Drizzle, migrações no Neon, seed de exemplo
5. Portfólio, Flashes e Retratos ligados à base de dados
6. Formulário de orçamento com e-mail e atalho para o WhatsApp
7. Área de administração
8. SEO, acessibilidade, desempenho e preparação do deploy na Vercel
