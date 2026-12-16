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
- Gestor de pacotes: **npm** (decisão da equipa; não usar pnpm).
- Next.js 16 traz mudanças que quebram APIs antigas: ler `node_modules/next/dist/docs/` antes de usar uma API (ver AGENTS.md). Este projeto tem `cacheComponents: true`.

## Comandos

- `npm run dev` · `npm run build` · `npm start`
- `npm run lint` · `npm run typecheck` · `npm run format` / `npm run format:check`
- Componentes shadcn: `npx shadcn@latest add <nome>` (estilo `base-nova`, Base UI). Confirmar antes de adicionar.

## Estrutura

- `app/[locale]/` é o layout raiz (html/body), uma rota por língua (`/pt`, `/en`). Não há `app/layout.tsx`.
- `i18n/routing.ts` define as línguas (`pt` por defeito). `i18n/request.ts` lê o locale com `next/root-params` (compatível com `cacheComponents`). `i18n/navigation.ts` tem `Link`/`useRouter` com locale.
- `proxy.ts` (o antigo middleware, no Next 16) redireciona `/` para a língua do browser.
- `messages/{pt,en}.json` guardam todos os textos.
- `app/fonts.ts` tem as fontes: `font-display` (Cinzel), `font-serif` (Cormorant), `font-sans` (Inter).
- `components/layout/` tem o cabeçalho (transparente sobre o hero, com fundo depois do scroll), o menu móvel (Dialog do Base UI), o seletor de idioma, o botão fixo de orçamento (aparece depois do hero) e o rodapé. O rodapé segue o R4 com fundo claro e o botão do R3 (2026-12-16; substituiu o R3 no mesmo dia): uma faixa com 5 trabalhos que leva ao Instagram (`footerWorks` em `lib/content.ts`; 3 no telemóvel) e, por baixo, o logótipo completo, o menu, o estúdio e o contacto com ícones finos, e o botão "Pedir orçamento" com o gradiente do logótipo.
- `lib/site.ts` guarda os dados fixos (morada, WhatsApp, Instagram), a função `whatsappUrl()` e a lista `sections` (as âncoras da página única).
- `app/globals.css` tem os tokens (preto e branco): `tinta`, `carvao`, `linha`, `cinza` e `papel` (ex.: `bg-papel text-tinta`). Os nomes do shadcn (`primary`, `border`, …) apontam para eles. Cantos retos (`--radius: 0`).
  - Utilitários: `bw` (foto a preto e branco), `ink-corner` (o elemento enche-se de branco a partir do canto, para os cartões) e `ink-center` (enche-se a partir do centro, para os botões de contorno).
  - Animações CSS, sempre com `motion-safe:`: `animate-ink-reveal`, `animate-blur-in`, `animate-rise-in`, `animate-wipe-in`, `animate-hero-zoom`, `animate-drop`, `animate-wave` e `animate-wave-slow`.
- `components/wave.tsx` (`<Wave color position />`) é o divisor de secções em onda. `components/ink-cursor.tsx` é o cursor que inverte as cores (só com rato). `components/sharpen-image.tsx` mostra uma foto que ganha nitidez ao aparecer. `components/draw-path.tsx` tem o traço de pincel e os círculos que se desenham. `components/reveal.tsx` faz a entrada suave. `components/tilt-card.tsx` é o cartão que inclina em 3D com reflexo (só com rato).
- `components/sections/featured-works.tsx` + `components/featured-showcase.tsx` são os "Trabalhos em destaque" (escolha D1): foto grande com transição suave e lista de miniaturas, com **separadores por estilo** (um por cada estilo que tenha trabalhos em `lib/content.ts`, até 6 por separador; hoje Blackwork, Aquarela, Preto e cinza e Fineline). Trocam sozinhos a cada 5 s com barra de progresso, pausam com rato ou foco e não rodam com "reduzir movimento". Por baixo da foto aparecem só o estilo e o nome do trabalho (o local do corpo, as sessões e o botão "Quero algo assim" foram retirados em 2026-12-05). "Ver mais trabalhos" leva ao Instagram.
  - **Separador Flashes** (2026-12-14): o último separador mostra os 6 flashes numa folha branca (`paper`), com o número e o botão "Quero este flash" (WhatsApp com o nome e o número). A âncora `#flashes` (menu e botão do cartão Flashes) leva à galeria e abre este separador. Os flashes estão em `lib/content.ts` (`flashes`) e `public/flashes/`; os nomes e os textos alternativos em `messages → Flashes.items`. Os originais ficam em `images/Flashs tattoo/` (fora do git). A galeria separada G4 foi feita e retirada no mesmo dia.
- `components/sections/how-it-works.tsx` + `components/vine.tsx` formam o "Como funciona" (escolha: vinha em fineline). A vinha desenha-se com o scroll, um par de folhas brota em cada passo, os números são romanos em itálico e os cartões parecem um stencil (contorno tracejado e marcas de alinhamento).
- `components/loop-video.tsx` (`<LoopVideo>`) é o vídeo curto em loop e sem som, usado em dois sítios. Só toca quando está no ecrã, tem botão de pausa e não arranca sozinho com "reduzir movimento". Os ficheiros estão em `lib/content.ts` (`heroVideo`, `aboutVideo`) e `public/video/`:
  - **Hero**: excerto 2:00–2:12, quadrado 1080×1080 (a largura máxima do original, que é vertical), já a preto e branco (`hero-estudio.*`, ~1,9 MB webm / 3,7 MB mp4; refeito com mais qualidade em 2026-12-06 porque estava pixelado). Substitui a borboleta (2026-12-05).
  - **Sobre**: `videos/IMG_1466.mp4` inteiro (9 s), recortado em 4:5 (1080×1350) à volta da Nivea, a cores e sem som (`sobre-nivea.*`, ~2,7 MB webm / 3,4 MB mp4). A marca "CapCut AI" do canto fica fora do recorte. Substituiu o excerto do vídeo grande em 2026-12-06.
- `components/logo.tsx` é o logótipo (escolha J3, 2026-12-14), tirado das imagens que a Nivea mandou (`images/Logo/`), com fundo transparente, em `public/marca/`. Substituiu o L6/M3.
  - `Logo`: só o nome (escolha W4), com "Lobato" em assinatura de contorno e "INK" em pincel com o gradiente rosa→roxo. `tone="escuro"` (contorno branco) para fundos escuros e `tone="claro"` (contorno preto, letras brancas, como no WhatsApp) para fundos claros. Usado no cabeçalho, no menu móvel e no cartão de cuidados.
  - `LogoEmblem`: a mão da Nivea com a máquina, o pincel e a aquarela (do flyer, sem o nome cursivo), com o nome W4 por cima da parte de baixo. Usado no hero (a mão entra com `animate-rise-in` e o nome com `animate-wipe-in`; o tamanho acompanha a altura do ecrã) e no rodapé. No hero o nome usa `tone="escuro"`, sem sombra (a sombra desenhada na imagem foi retirada em 2026-12-16). **Não usar `filter` (blur, drop-shadow) em imagens grandes animadas**: travava a entrada no telemóvel (corrigido em 2026-12-14).
  - A cor (rosa→roxo) é a única exceção ao preto e branco da interface, decisão de 2026-12-11.
- Os vídeos originais ficam em `videos/`, fora do git. Para gerar outro excerto usa-se o `ffmpeg-static` (devDependency).
- `components/sections/care.tsx` é a secção "Cuidados" (escolha K6, 2026-12-06): secção clara com ondas e um "cartão de cuidados" branco com o logótipo. Dentro, a linha das 3 fases (Logo a seguir, Nas primeiras semanas, Depois de cicatrizar) desenha-se ao entrar (`components/care-track.tsx`), cada cuidado tem um ícone em traço fino (`components/care-icons.tsx`) e, depois do picotado, vêm os 4 ícones do "evita" e o botão do WhatsApp. Os ícones seguem a ordem dos textos em `Care.phases` e `Care.avoid`. O botão "Guardar o cartão" do canvas ficou de fora (por decidir).
- `components/sections/testimonials.tsx` + `components/testimonial-carousel.tsx` são os depoimentos (escolha D3, 2026-12-10): um de cada vez, em letra direita e grande (Inter), com setas e pontos. Passa sozinho a cada 7 s, pausa com rato ou foco, para depois de um clique e não roda com "reduzir movimento".
- `components/sections/what-i-do.tsx` é a secção "O que faço" (escolha U2): três colunas 3D (Estilos, Flashes, Retratos) que substituem as antigas secções separadas. As âncoras `#estilos` e `#retratos` apontam para as colunas. A coluna Flashes mostra os 4 primeiros flashes e o botão leva a `#flashes`, que abre o separador Flashes dos "Trabalhos em destaque". O retrato abre o WhatsApp com a mensagem já preenchida.

## Decisões (2026-11-29)

- npm em vez de pnpm.
- Armazenamento das fotos: não usar Vercel Blob; escolha adiada.
- "Será uma landing page, não precisa de login." Não há autenticação nem área de administração. Trabalhos, flashes e retratos ficam em ficheiros de dados no código.
- **Neon** fica, só para guardar os pedidos de orçamento (`quote_requests`).
- **Língua automática**: o proxy envia `/` para `/pt` ou `/en` conforme o browser (os turistas caem em EN). Há seletor PT/EN no topo.
- **Motion** (`motion/react`) para animações. `MotionProvider` com `reducedMotion="user"`.
- **Página única (landing page)**: o "Mapa do site" abaixo passa a ser a lista de secções de uma só página, com âncoras.
- **Design aprovado** (canvas "Escolha final": https://claude.ai/artifact/BXPd9gHodVz9sDgKRacQBR):
  - Estrutura: hero da 2E sem notas manuscritas (imagem de fundo, "LobatoINK" ao centro, frase, botão, "faz scroll"), depois Trabalhos em destaque, O que faço, Sobre, Como funciona, Depoimentos, Cuidados, FAQ e Contacto. Os 3 cartões a seguir ao hero foram retirados em 2026-11-29, porque repetiam a secção "O que faço".
  - **Estilo final (2026-11-29): "M4 Tinta com ondas"** (canvas, página "Escolha final"). É **preto e branco**: sai o verde. As fotos reais das tatuagens aparecem **a cores** (decisão de 2026-12-04, para as aquarelas), e só as imagens decorativas ficam a preto e branco (`bw`). As secções claras (Sobre, Cuidados, rodapé) entram e saem com **ondas** animadas. Os escorridos de tinta foram testados e rejeitados.
  - Motion: o hero abre como uma gota de tinta, o título passa de desfocado a nítido, o cursor inverte as cores (só com rato), os cartões e botões enchem-se de "tinta" branca, as fotos ganham nitidez ao entrar, o traço de pincel e os círculos dos passos desenham-se, e as ondas ondulam. Tudo respeita `prefers-reduced-motion`.
- Imagens de exemplo (SVG originais, sem banco de imagens) em `public/exemplos/`, para substituir pelas fotos reais.
- 3D: inclinação com reflexo (`TiltCard`) na secção "O que faço". Estilos, Flashes e Retratos ficam numa só secção (U2); os flashes abrem-se como separador dos "Trabalhos em destaque". O carrossel foi rejeitado.

## Cliente

- **Nome:** Nivea Lobato. **Marca:** LobatoINK. **Instagram:** @lobato.ink
- **Estúdio:** Rua Niassa, 01, Pontinha (zona de Lisboa, Portugal)
- **Horário:** segunda a sexta, 9h–18h
- **Contacto:** WhatsApp +351 967 285 360 (do flyer, confirmado em 2026-12-11; antes era 961 144 188). O e-mail vem da variável de ambiente `QUOTE_EMAIL_TO` (ainda por definir).
- **Experiência:** 8 anos
- **Estilos principais:** blackwork, aquarela, preto e cinza, fineline
- **Estilos secundários:** old school, mini realismo
- **Também faz:** cover up e reformas. Prefere peças médias e grandes; as muito grandes são feitas em várias sessões.
- **NÃO faz:** realismo de retratos humanos, realismo colorido, oriental
- **Vende também:** flashes (desenhos prontos) e retratos pintados em aquarela por encomenda
- **Diferencial:** trabalha o lado emocional das pessoas. Capta a ideia do cliente e dá-lhe o seu toque final ("sou emo 🖤").
- **Público:** 20–40 anos, sobretudo mulheres. Tanto quem faz a primeira tatuagem como quem já tem várias. Chegam pelo Instagram e por indicação; inclui turistas.
- **Idiomas:** PT-PT (principal, por defeito) e EN, com as rotas `/pt` e `/en`.
- **Atualização de conteúdo:** sem área de administração; as fotos e os trabalhos editam-se em `lib/content.ts` e `public/`.

## Stack

- Next.js (App Router, TypeScript, Server Components por defeito)
- Neon Postgres + Drizzle ORM + `@neondatabase/serverless`, com `DATABASE_URL` em `.env.local`
- Tailwind CSS v4 + shadcn/ui
- Motion (`motion/react`, o antigo Framer Motion): animações vivas mas profissionais
- next-intl (PT-PT / EN)
- Zod + React Hook Form
- Resend para os e-mails dos pedidos de orçamento
- next/image; armazenamento das fotos: **por decidir** (Vercel Blob rejeitado)
- Deploy na Vercel. ESLint + Prettier.

## Identidade visual

Escuro, **preto e branco**, artístico e profissional. **As fotos das tatuagens (a cores) são as protagonistas** sobre a interface preto e branco; o resto fica discreto. Substitui a paleta verde/vintage do briefing (decisão de 2026-11-29).

| Token  | Hex       | Uso                                                |
| ------ | --------- | -------------------------------------------------- |
| tinta  | `#090909` | Fundo principal; texto nas secções claras          |
| carvao | `#121212` | Cartões, secções alternadas                        |
| linha  | `#262626` | Bordas e divisórias                                |
| cinza  | `#8C8C8C` | Texto secundário **só sobre escuro** (≈5,6:1)      |
| papel  | `#F2F2F0` | Texto sobre escuro; fundo da secção Sobre e rodapé |

Contraste (AA): sobre `papel`, os textos secundários usam `text-tinta/65` ou mais, nunca `cinza` (≈2,8:1). Os botões principais são `bg-papel text-tinta`; os secundários levam contorno `papel` com `ink-center`.

Tipografia (next/font/google):

- **Cinzel** (maiúsculas romanas espaçadas): títulos curtos de destaque. Até 2026-12-06 também era o logótipo e o título do hero, hoje substituídos pelo logótipo da Nivea. Substituiu a UnifrakturMaguntia em 2026-12-05 por ser mais legível (escolha: letra do H3 com o vídeo do H1).
- **Cormorant Garamond**: subtítulos
- **Inter**: texto corrido e botões

Elementos: ondas entre secções, traços finos de pincel e a gota de tinta no "faz scroll".
Evitar: cor (fora o preto, o branco e os cinzentos; a exceção é o logótipo da Nivea, a cores), néon, gradientes fortes, fotos de banco de imagens, excesso de texto.

## Mapa do site

O botão fixo **"Pedir orçamento"** aparece em todas as páginas. O seletor de idioma fica no topo.

| Página               | Objetivo                                       | Secções                                                                                                          |
| -------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Início               | Mostrar quem ela é em 5 s e levar ao orçamento | Capa com logo e frase; 6 trabalhos em destaque; estilos; depoimentos; botão de orçamento                         |
| Portfólio            | Mostrar o trabalho organizado                  | Galeria com filtros: Blackwork, Aquarela, Preto e cinza, Fineline, Old school, Mini realismo, Cover up e reforma |
| Flashes              | Vender desenhos prontos                        | Grelha com tamanho e preço indicativo; "Quero este" abre o pedido já preenchido                                  |
| Retratos em aquarela | Vender pinturas por encomenda                  | Galeria; como encomendar; prazos                                                                                 |
| Sobre                | Criar ligação e confiança                      | Foto; história; 8 anos de experiência; o estúdio                                                                 |
| Como funciona        | Tirar dúvidas antes do contacto                | 5 etapas; sinal e cancelamento; peças grandes por sessões                                                        |
| Cuidados             | Apoiar o cliente depois da sessão              | Primeiras semanas; o que evitar; retoque                                                                         |
| FAQ e Contacto       | Responder e converter                          | FAQ; formulário de orçamento; WhatsApp; e-mail; mapa; horário                                                    |

## Base de dados (ponto de partida; o esquema final é aprovado antes das migrações)

- `works`: título PT/EN, estilo, imagem, cicatrizada, destaque, ordem
- `flashes`: título, imagem, tamanho, preço indicativo, disponível
- `portraits`: retratos em aquarela
- `testimonials`: depoimentos
- `quote_requests`: nome, contacto, ideia, local do corpo, tamanho, referências (imagens), flash escolhido, idioma, data, estado

## Funcionalidades

- **Orçamento:** grava em `quote_requests`, envia e-mail à Nivea e, no fim, mostra um botão para continuar no WhatsApp com a mensagem já preenchida.
- ~~Admin protegido~~ **Sem login** (decisão de 2026-11-29). Falta definir como se atualizam os conteúdos.
- **SEO local:** metadados por página e idioma, Open Graph, `sitemap.xml`, JSON-LD `TattooParlor`/`LocalBusiness` com morada e horário.
- **Acessibilidade:** contraste AA, texto alternativo nas imagens, navegação por teclado.
- **Desempenho:** imagens otimizadas, lazy loading na galeria, Lighthouse mobile acima de 90.

## Textos

Tom: primeira pessoa, descontraído e acolhedor. O rascunho PT-PT aprovado está no briefing inicial e é a fonte de verdade em `messages/pt.json`. O EN é uma tradução que mantém o tom.

## Por decidir (usar marcadores e avisar)

- [ ] Ficheiros originais do logótipo em vetor (SVG/PDF/AI). Até lá usam-se as versões tiradas das imagens (`public/marca/`): o nome vem de uma imagem com 1672 px de largura e a ilustração do flyer tem ~1000 px
- [ ] Favicon: ainda usa o "INK" a preto e branco da versão anterior (decidir se passa a ter cor)
- [ ] Domínio: lobatoink.pt ou lobatoink.com (até lá: `NEXT_PUBLIC_SITE_URL`)
- [ ] Valor do sinal e regra de cancelamento. Já definido (2026-12-14): só há marcação depois de pago o sinal, que é descontado no preço da tatuagem; o resto paga-se no fim da sessão
- [ ] Nomes dos flashes (os nomes atuais em `Flashes.items` são descrições provisórias). O tamanho e o preço não aparecem no site (decisão de 2026-12-14)
- [ ] E-mail que recebe os orçamentos (`QUOTE_EMAIL_TO`)
- [x] Primeiras fotos reais: 7 aquarelas em `public/trabalhos/` (os originais ficam em `images/`, fora do git, porque trazem EXIF)
- [x] Fotos de blackwork: 5 em `public/trabalhos/blackwork-*.webp` (2026-12-05)
- [x] Fotos de fineline (5, `fineline-*.webp`) e de preto e cinza (5, `preto-cinza-*.webp`) em `public/trabalhos/` (2026-12-05)
- [x] As fotos que não são aquarela (duende, ramo de flores, Mario, "Amor") e o Squirtle não entram no site (decisão de 2026-12-04)
- [x] Autorização das pessoas tatuadas para publicar as fotos (confirmada em 2026-12-04)
- [ ] Serviço de armazenamento das fotos (Vercel Blob rejeitado; sem admin, as fotos podem ir para `public/`)
- [ ] Portfólio em 3D: que efeito
- [ ] E-mail de contacto público (`NEXT_PUBLIC_CONTACT_EMAIL`; vazio = botão de e-mail escondido)
- [ ] Prazo de entrega dos retratos e condições do retoque
- [x] Depoimentos reais: 4 excertos das mensagens que a Nivea recebeu (2026-12-10), sem nomes, com os erros de escrita corrigidos. Originais em `images/depoimentos/` (fora do git). A tradução em inglês é nossa.
- [ ] **Rascunhos escritos pelo Claude, a rever pela Nivea** (em `messages/*.json`): `Care` (cuidados), as respostas de `Faq`, os passos de `Portraits`, `About.studio`, `HowItWorks.large` e os textos curtos dos passos em `HowItWorks.steps` (por exemplo "E a data fica reservada para ti").

Os marcadores no código usam `TODO(lobatoink):` para serem fáceis de encontrar com grep.

## Fases

(Revistas para página única e sem login.)

1. Setup: Next.js, Tailwind, shadcn/ui, fontes, tokens de cor, next-intl, ESLint/Prettier, CLAUDE.md
2. Layout base: cabeçalho, rodapé, botão fixo de orçamento, seletor de idioma
3. Secções da página com os textos: hero, cartões, destaques, estilos, sobre, como funciona, cuidados, FAQ, contacto (com motion)
4. Portfólio (com filtros e 3D), Flashes e Retratos (conteúdo em ficheiros de dados; base de dados por decidir)
5. Formulário de orçamento com e-mail e atalho para o WhatsApp
6. SEO, acessibilidade, desempenho e preparação do deploy na Vercel
