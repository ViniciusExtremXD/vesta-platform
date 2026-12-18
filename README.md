# Vesta — site

> Documentação operacional em português, para uso interno. O site é publicado em
> português do Brasil (raiz) e em inglês (`/en/`); nada deste arquivo é
> renderizado para o visitante.

Site da Vesta, com **duas frentes de peso igual** sob a mesma marca: criação de sites
e sustentação em nuvem (Azure). Voz executiva: frases curtas e factuais, sem trocadilho
e sem exagero (dono, dez/2026).

- **Home (`/`)**: um **filme 3D conduzido pela rolagem** (dez/2026, no formato aprovado nos
  sites da Twogo e do Grupo Alvo). A rocha é 4 Vesta, com fogo dentro: ela é lapidada até virar
  uma página (criação de sites), volta a ser rocha e se abre (a deusa cujo fogo não se apaga,
  a nuvem), seis pedras entram em órbita (os seis serviços), a rocha desenha a própria órbita em
  quatro etapas, emoldura o Vinícius e termina como a estrela do logo. Depois do filme vem o
  conteúdo corrido: por onde começar, perguntas e contato. Ver "O filme da home".
- **Sustentação em nuvem:** administração de ambientes Microsoft Azure, redução de
  custos (FinOps), otimização de ambientes e excelência operacional. Toda contratação começa por uma revisão de custos gratuita e
  somente leitura (Reader + Cost Management Reader), lida contra os cinco pilares do Azure
  Well-Architected Framework. Nenhuma economia é prometida: é estimada na revisão e medida
  na própria fatura do cliente depois.
  - **`/azure/`**: painel ilustrativo de custos no topo, problema, posicionamento, os seis
    serviços com âncora (`#aks`, `#cost`, `#cleanup`, `#sustaining`, `#pipelines`,
    `#support`), a revisão (pilares) e o método.
  - Serviços: gestão de AKS, redução de custos, higienização de ambiente, sustentação,
    otimização de builds e pipelines, suporte 24/7 (`catalog` em `site.ts`). O 24/7 promete
    prazos de resposta **escritos em contrato**: defina-os antes de assinar.
  - **`/engagements/`**: as três formas de contratar, FAQ e fecho.
  - **`/about/`**: o Vinícius, e o currículo (seção "Track record", quando confirmado).
- **Criação de sites (`/websites/`):** design e construção de sites e landing pages
  (pacotes, configurador, estudos). A Vesta **não** é gestora de tráfego pago: no inglês,
  Growth e Pro incluem a configuração de uma campanha de pesquisa no Google Ads (a verba é
  do cliente; gestão mês a mês só se ele pedir).

Chamada principal por página: cartões e WhatsApp neutro (`generalCta`) na home, sobre,
contato e privacidade; revisão de custos (`primaryCta`) em `/azure/` e `/engagements/`;
preço de site (`webCta`) em `/websites/`, `/work/` e nos estudos.

## Idiomas

- **Português é o padrão, na raiz** (`<html lang="pt-BR">`). **Inglês em `/en/`**, com a
  mesma estrutura. `x-default` e `pt-BR` apontam para a raiz.
- Texto em inglês: `src/data/site.ts`. Texto em português: `src/data/site.pt.ts` (espelho,
  tipado contra o inglês: `npm run check` acusa chave faltando). Fatos (telefone, e-mail,
  números, links) vêm do `site.ts`, nunca redigitados. Desenhos dos conceitos:
  `src/data/concepts/pt.ts`. Frases soltas de componentes: `src/i18n/ui.ts`.
- **Condições do Brasil (só no `site.pt.ts`, dono, dez/2026):** sites a partir de R$ 497,
  com domínio e hospedagem no primeiro ano, valor final combinado antes de começar; 50%
  para começar e 50% na entrega; pagamento por Pix em primeiro lugar e, a combinar, cartão
  (por link de pagamento), boleto ou transferência (dono, 02/12/2026); contrato em
  português. Nenhum outro preço em reais, e nada de USD, Stripe, Wise ou W-8BEN nas
  páginas em português (o `verify` reprova). O inglês continua com as condições em dólar.
- **Oferta em inglês (só no `site.ts`, dono, dez/2026):** Launch US$ 1.200, Growth US$ 2.200
  (recomendado) e Pro US$ 3.400, preço fixo, os três em 3 dias úteis contados a partir do
  recebimento do conteúdo e dos logins (dito uma vez só, na nota do processo). Euros só no
  bloco de condições. O `site.pt.ts` define preço, prazo (`dayRange`, `dayScaleMax`) e a linha
  do tempo do processo por conta própria: nada da oferta em inglês vaza para o português.
- **Sites de clientes no ar (`liveSites` no `site.ts`, só inglês):** entram pelos slots
  `after-head` de `/work/` e `after-hero` de `/websites/`, passados pelos invólucros em
  `src/pages/en/`; no português o valor é `null` e as páginas não mudam. Antes de listar um
  site, confira com `curl` que ele responde 200.
- Componentes pegam o texto com `useI18n(Astro.url)` (`src/i18n/index.ts`): o idioma sai
  da URL. Links internos são escritos sem prefixo; `href()` põe o `/en`.
- Página nova: crie em `src/pages/` e o invólucro de três linhas em `src/pages/en/`.
- Voz em português: quem fala é "a Vesta" ou "o Vinícius"; nunca "nós"/"nosso"
  (o `verify` reprova).

Direção de arte (definida pelo dono em 2026-09-22): **roxo, branco e preto; tema espaço /
astronomia** (galáxias, estrelas, órbitas — o nome vem do asteroide 4 Vesta). Nada de astrologia.
Visual executivo e refinado; o roxo é sólido, nunca gradiente/brilho em UI. Sem botões
que perseguem o cursor e com inclinação 3D contida (metade do ângulo marcado). A galáxia do hero é
WebGL próprio (`src/scripts/cosmos.ts`): só anima depois da primeira interação do visitante e
cai para um céu em CSS em renderização por software (Lighthouse/PageSpeed, VMs sem GPU).

---

## Rodar

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # gera dist/
npm run preview
```

No Git Bash, o build com base path (GitHub Pages) precisa de `MSYS_NO_PATHCONV=1`:

```bash
MSYS_NO_PATHCONV=1 BASE_PATH=/vesta-platform npm run build
```

`node_modules/`, `dist/`, `.astro/` e `.verify/` são junctions para
`C:\DevCache\mackenzie\...\vesta-platform\` — fora do OneDrive e de caminho curto.
Se um `npm install` substituir a junction de `node_modules` por pasta real, o build
quebra em `dist/.prerender` ("Cannot find package"). Mova a pasta de volta para o
DevCache e recrie a junction (`cmd /c mklink /J node_modules <destino>`).

---

## Verificação (obrigatória antes de entregar)

```bash
npm run build
npm run verify                        # todas as rotas, 1440 e 390, reduced-motion emulado
node scripts/verify.mjs --routes=/,/en/   # só as duas homes
# No Git Bash, use MSYS_NO_PATHCONV=1 antes: senão "/" vira um caminho do Windows.
node scripts/verify.mjs --keep        # deixa o Chrome aberto
```

Falha se qualquer um for falso: zero elemento preso invisível; zero erro de console e
zero requisição quebrada; zero overflow horizontal; toda revelação disparou;
**cobertura de animação 100%** (elemento a elemento); **contraste AA** de todo texto,
resolvendo o fundo real; curva de entrada gradual medida quadro a quadro; **com
JavaScript desligado nada fica invisível**; `lang` certo em cada idioma; todo link
interno leva a uma página que existe; nenhuma página em português com termo dos EUA.
Screenshots e `report.json` em `.verify/`.

Medir a própria velocidade (o hero exibe a nota, datada):

```bash
npm run build && npm run measure && npm run build
```

`scripts/measure.mjs` roda o Lighthouse local (emulação mobile, throttling simulado,
mediana de 3 execuções) e grava `src/data/measurements.json`. Com `performance: null`
o widget do hero não renderiza.

Imagens de Open Graph (`public/og/`, português `default.png` e inglês `default-en.png`):
`npm run og` (as capas padrão hoje saem do filme: `scripts/film-stills.mjs`).

---

## Estrutura

```
src/
  data/site.ts           texto em inglês e fonte de todo número. `confirmed: false` não renderiza
  data/site.pt.ts        o mesmo em português (padrão do site)
  i18n/                  idiomas: rotas (config.ts), useI18n (index.ts), frases (ui.ts)
  data/measurements.json nota Lighthouse deste site, escrita por scripts/measure.mjs
  content/cases/         casos (Content Collection). Arquivo com "_" é rascunho e não builda
  layouts/Base.astro     <head>, SEO, JSON-LD, guarda de falha do motion
  styles/global.css      design system (void/night/starlight/violet/lilac) + contrato de movimento
  scripts/motion.ts      motor: revelações, um único loop de scroll (addFrame), magnético
  scripts/cosmos.ts      galáxia e céu estrelado (WebGL2, sem biblioteca)
  components/            Nav, Footer, StickyBar, Logo, Cosmos, ConceptPlate (+Before/Layers), Gauge, Odometer
  components/home/       uma seção por arquivo (Hero … Finale). Hero, SpecBand, Problem, Services,
                         Faq e Finale recebem os dados por props: padrão = estúdio de sites;
                         a home passa `homeHero`/`fronts`/`homeFinale`; /azure/ passa `cloud*`.
                         Fronts: as duas frentes lado a lado na home
  components/cloud/      seções da nuvem: CostPlate (topo de /azure/, ilustração),
                         HeroPortrait (palco do hero da home), Catalog (completo em /azure/;
                         a variante "tiles" não é usada hoje), Doors (as portas da home; uma porta só = "próxima página"),
                         Pillars (#review), Method, Engagements (`bare` sem cabeçalho),
                         Record (currículo, em /about/)
  components/work/       trabalho, estudo de conceito e template de caso
  components/ui/         SplitText, SectionLabel, Arrow, WaGlyph
  pages/                 index (hub), azure, engagements, websites (estúdio), about, contact,
                         work/, work/concept-NN, work/[slug], industries/[slug], privacy, 404
  pages/en/              os mesmos endereços em inglês (invólucros)
scripts/
  verify.mjs             gate de qualidade (1440/390/360/320, sem JS, contraste, vocabulário de IA)
  snap.mjs               captura de qualquer URL (seção, rolagem, quadros de animação)
  shoot.mjs              captura de página inteira
  measure.mjs            Lighthouse local → measurements.json
  gen-og.mjs             imagens OG (pt e en) · gen-portrait.mjs: retrato em P&B
```

## O filme da home

- `src/components/film/Film.astro`: o HTML. É uma página comum, empilhada e legível, sem
  JavaScript, sem WebGL2, sem placa de vídeo ou com o movimento desligado. Cada capítulo diz em
  `data-in`/`data-out` em que trecho do filme aparece (`-m` vale para o celular).
- `src/scripts/film/film.ts`: o roteiro (câmera, luz, objetos e texto no mesmo progresso).
  `src/scripts/film/scene.ts`: a cena, WebGL2 puro em malhas; o relevo vem do mesmo cálculo do
  `<Asteroid>` (`asteroid.ts`). `src/styles/film.css`: o visual. Textos: `film` em `site.ts` e
  `site.pt.ts`.
- A página abre parada e o filme assume depois de carregar; a primeira tela é igual nas duas, e
  a foto da rocha segura o lugar. O movimento vale para todos (decisão do dono), com "Ver sem
  movimento" no rodapé, que fica lembrado.
- **O celular tem corte próprio** (`PACE` em `film.ts`): texto no alto ou dentro da órbita, uma
  informação por vez, filme mais curto, malha e relevo menores.
- `?filme` aceita desenho sem placa de vídeo e expõe `__film.seek(p)` / `__film.close(q)` para
  testes. `node scripts/film-stills.mjs <endereço>` refaz as imagens paradas
  (`src/assets/film/`) e as capas de link (`public/og/default*.png`).
- A home anterior está na etiqueta `site-anterior-2026-12-18`.

## Regras de desempenho (não regredir)

Medido em nov/2026 (Chromium, antes → depois): parado, toda página gerava 60 quadros/s
sozinha; agora fica em 0 depois das entradas. Na rolagem, o thread principal caiu de
248–682 para 154–300 ms por segundo no desktop. Área de camadas de GPU em repouso caiu
70–84%. JS total −11%.

- **Rolagem é do navegador.** Nada de biblioteca de smooth scroll (o Lenis saiu): ela tira a
  rolagem do compositor e força recálculo de estilo a cada quadro. Só âncoras usam
  `travelTo()` (deslocamento suave próprio).
- **Um loop só, e só quando algo se move** (`addFrame` em `motion.ts`). Nada de
  `requestAnimationFrame` contínuo em componente.
- **Escrita por quadro via `setVar()`**, que pula valor repetido. Toda escrita daquela
  propriedade naquele elemento tem que passar por ele (nada de `style.setProperty` /
  `removeProperty` direto na mesma propriedade).
- **Variável escrita por quadro e lida só pelo próprio elemento = `@property` com
  `inherits: false`** (`--scene`, `--py`, `--tilt-*` em `global.css`). Variável herdada
  escrita num contêiner recalcula o estilo da subárvore inteira a cada quadro.
- **Nada de transformação 3D/`will-change` permanente.** `[data-scene]` só tem transform com
  `.is-scening`; `[data-tilt]` só com `.is-tilting`; `[data-magnetic]` só com `.is-pulling`.
  Em repouso o elemento é plano, sem camada de GPU.
- **Animação infinita fora da tela pausa sozinha** (`initOffscreenPause` em `motion.ts`,
  por bloco de `main` e o rodapé). Animação em filho de SVG não é composta: evite infinitas
  em SVG grande.
- **Céu WebGL (`cosmos.ts`)**: no máximo 1,25× pixels do aparelho (1× em aparelho fraco),
  30 fps no ambiente, 60 fps só na rolagem/meteoro, e um regulador que mede o ritmo real dos
  quadros: se o navegador não segura 60, cai para 30; se nem 30, congela no quadro estático
  (`data-cosmos-ms="… governed"`).

## Regras que o código impõe

- **Nada invisível sem JS.** Reveals vivem em atributos `data-*`; o CSS falha aberto
  via `html.motion-failed`, `html.motion-reduced` e `<noscript>`.
- **Nenhum número sem origem.** Métricas de caso exigem `tool` e `measured`. As
  estatísticas de pesquisa na home têm fonte, ano e link. A nota de velocidade do
  próprio site vem de medição datada.
- **Nenhuma página de setor sem caso.** `getStaticPaths` filtra por casos confirmados.
- **`prefers-reduced-motion` do sistema é ignorado de propósito.** O controle é o
  botão no rodapé (`html.motion-reduced`, salvo em `localStorage` como `vesta-motion`).

## Transições entre páginas (ida e volta)

View Transitions entre documentos (`global.css` §11 + script inline no `<head>` do
`Base.astro`). **Ida** (porta, link para página mais funda): a página nova entra como uma
folha vinda da direita, com a borda lilás, e a anterior afunda no espaço. **Volta** (botão
voltar, logo, página mais rasa): a folha sai pela direita e a de baixo sobe. A porta clicada
e o cabeçalho da página de destino compartilham o nome `page-head`: o card cresce até virar
o cabeçalho e encolhe de volta na volta. Nav e barra fixa do mobile ficam paradas.

- Direção: `traverse` compara índices do histórico; o resto compara profundidade do caminho.
  Fica em `html[data-vt]` durante a transição.
- Todo cabeçalho de página tem `id="page-head"` + `data-vt-head`, e a página passa
  `expect="page-head"` ao `Base` (a home passa `expect="start"`, as portas): o primeiro render
  espera esse elemento, senão o morph não acha o par.
- Nome de transição é único por página: o script tira o nome do cabeçalho quando nomeia uma
  porta. Elemento que alarga a viewport no mobile (ex.: transform que vaza) **aborta** a
  transição ("Viewport size changed"): conter com `overflow-x: clip` na seção.
- Navegadores sem suporte simplesmente navegam. Motion desligado corta sem animação.

## Currículo (seção "Track record", em /about/)

`record` em `src/data/site.ts` guarda experiências e certificações. Tudo nasce com
`confirmed: false` e **nada renderiza** até haver ao menos um item confirmado — o site nunca
mostra histórico vazio ou inventado.

1. Para cada cargo do LinkedIn: preencha `role`, `company`, `period` ('2023–present') e
   `highlights` (resultados checáveis; número só com origem). `confirmed: true`.
2. Certificações já listadas (AZ-900, AZ-104, AZ-305, FinOps Certified Practitioner): marque
   `confirmed: true` só nas que existem, com `year` e `url` (link público do Microsoft Learn
   / Credly). Adicione outras no mesmo formato.

## Publicar um caso

Os textos do caso saem como estão no `.md`, nos dois idiomas (a moldura é traduzida);
escreva em português.

1. Copie `src/content/cases/_example.md` para `<slug>.md`.
2. Preencha problema, solução, e cada métrica com ferramenta e data de medição.
3. Obtenha autorização escrita do cliente para nome e URL.
4. `confirmed: true`. A página `/work/<slug>/` e, se for o primeiro caso do setor, a
   página `/industries/<setor>/` passam a existir no próximo build.

## Deploy

GitHub Actions → GitHub Pages (`.github/workflows/deploy.yml`). Em domínio próprio:
definir a variável de repositório `SITE_URL` (ex.: `https://vesta.systems`), adicionar
`public/CNAME` e apontar o DNS. O `BASE_PATH` fica vazio automaticamente.
