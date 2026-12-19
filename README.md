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
  conteúdo corrido: por onde começar, perguntas e contato. Ver "Os filmes".
- **Sustentação em nuvem:** administração de ambientes Microsoft Azure, redução de
  custos (FinOps), otimização de ambientes e excelência operacional. Toda contratação começa por uma revisão de custos gratuita e
  somente leitura (Reader + Cost Management Reader), lida contra os cinco pilares do Azure
  Well-Architected Framework. Nenhuma economia é prometida: é estimada na revisão e medida
  na própria fatura do cliente depois.
  - **`/azure/`**: filme (pedras soltas e fatura em brasa, 24 horas, cinco órbitas em ordem); depois
    os seis serviços com âncora (`#aks`, `#cost`, `#cleanup`, `#sustaining`, `#pipelines`,
    `#support`), o que a revisão entrega, os achados ilustrativos, o método e contato.
  - Serviços: gestão de AKS, redução de custos, higienização de ambiente, sustentação,
    otimização de builds e pipelines, suporte 24/7 (`catalog` em `site.ts`). O 24/7 promete
    prazos de resposta **escritos em contrato**: defina-os antes de assinar.
  - **`/engagements/`**: filme das três formas de contratar (ler, abrir e limpar, manter em órbita);
    depois o que cada uma inclui, condições, FAQ e contato.
  - **`/about/`**: filme do retrato ao asteroide, à órbita e à deusa do fogo; depois como a Vesta
    trabalha, o currículo (quando confirmado) e os dados da empresa.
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
- **Condições do Brasil (só no `site.pt.ts`, dono, dez/2026):** site novo de R$ 895 a R$ 1.749 (dono, 19/12/2026),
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
  content/cases/         casos (Content Collection). Arquivo com "_" é rascunho e não builda
  layouts/Base.astro     <head>, SEO, JSON-LD, medição e aviso de cookies
  lib/plates.ts          fotos dos estudos e imagens paradas dos filmes
  styles/global.css      base: reset, cores, tipografia, foco
  styles/film.css        o visual de todas as páginas
  scripts/film/          o palco (stage.ts), a cena (scene.ts, relief.ts), um roteiro por filme e os formulários
  scripts/track.ts       eventos de conversão
  components/film/       Shell (o que toda página tem), Film (home), Faq, Contact, Configure, LiveSites, CaseRows, Still
  components/concepts/   os desenhos dos cinco estudos, com ConceptPlate (fonte das fotos)
  pages/                 index, azure, engagements, websites, about, contact, work/, work/concept-NN,
                         work/[slug], industries/[slug], privacy, 404 (e lab/, só em desenvolvimento)
  pages/en/              os mesmos endereços em inglês (invólucros)
scripts/
  verify.mjs             gate de qualidade (1440/390/360/320, sem JS, contraste, vocabulário de IA).
                         --out=.verify/a roda partes ao mesmo tempo, cada uma com a sua pasta
  film-stills.mjs        imagens paradas e capas de link · plate-shots.mjs: fotos dos estudos
  snap.mjs, shoot.mjs    captura de qualquer URL
  measure.mjs            Lighthouse local → measurements.json
```

## Os filmes

Desde dez/2026 todas as páginas seguem o formato da home: um filme curto conduzido pela rolagem e,
depois, o conteúdo corrido no claro. A protagonista é sempre a rocha; cada página conta a sua parte.

| Página | Roteiro (`src/scripts/film/`) | O que acontece |
|---|---|---|
| `/` | `home.ts` | rocha → site → fogo → seis órbitas → quatro etapas → retrato |
| `/websites/` e `/work/concept-NN/` | `sites.ts` | o site antigo volta a ser pedra, é lapidado de novo e se abre em seis camadas |
| `/azure/` | `azure.ts` | pedras soltas em brasa, 24 horas, cinco órbitas em ordem |
| `/engagements/` | `engagements.ts` | a leitura de luz, a abertura, o ano em órbita |
| `/about/` | `about.ts` | o retrato, 4 Vesta, a órbita em escala, o fogo |
| `/contact/` | `contact.ts` | cada mensagem que chega alimenta o fogo |
| `/work/` | `work.ts` | cinco telas giram em volta do fogo, do antigo ao novo |
| `/privacy/`, 404, cases, ramos | `still.ts` | a rocha em repouso |

- **`src/components/film/Shell.astro`**: o que é igual em todas (cena, barra do topo, menu, final com o
  logo). Cada página em `src/pages/` põe os capítulos no slot `film` e o texto corrido no slot padrão.
  É uma página comum, empilhada e legível, sem JavaScript, sem WebGL2, sem placa de vídeo ou com o
  movimento desligado.
- **`src/scripts/film/stage.ts`**: o palco. Lê a rolagem, mostra os capítulos, acende as listas
  (`data-steps`), troca a página parada pelo filme e faz o fecho. Nas páginas internas o tempo é contado
  em capítulos (1,5 = metade do segundo); `data-len` diz quantas telas de rolagem cada um dura
  (`data-len-m` no celular). Na home cada capítulo diz em `data-in`/`data-out` em que trecho aparece.
- **Página nova**: três linhas em `src/pages/en/`, um roteiro em `src/scripts/film/` (copie o mais
  parecido) e, no fim, as imagens paradas e a capa (`scripts/film-stills.mjs`).
- **Formulários** (`forms.ts`): o configurador e o montador de mensagem. O texto das mensagens fica no
  `site.ts`; o navegador só junta as partes. Nada é salvo nem enviado pela página.
- **Telas dos estudos**: fotos dos desenhos em `src/components/concepts/` (`npm run dev` e
  `node scripts/plate-shots.mjs <endereço>`; a página `/lab/plate-<estudo>/` só existe nesse modo).
- `src/scripts/film/scene.ts`: a cena, WebGL2 puro em malhas (rocha, telas, anéis, núcleo); o relevo vem
  de `relief.ts`. `src/styles/film.css`: o visual. Textos: `film` (home) e `pages` (as outras) em
  `site.ts` e `site.pt.ts`.
- A página abre parada e o filme assume depois de carregar; a primeira tela é igual nas duas, e
  a foto da rocha segura o lugar. O movimento vale para todos (decisão do dono), com "Ver sem
  movimento" no rodapé, que fica lembrado.
- **O celular tem corte próprio** (`PACE` em `home.ts`, `data-len-m` nas outras): texto no alto ou dentro da órbita, uma
  informação por vez, filme mais curto, malha e relevo menores.
- `?filme` aceita desenho sem placa de vídeo e expõe `__film.seek(x)` / `__film.close(q)` para
  testes. `node scripts/film-stills.mjs <endereço> [nomes]` refaz as imagens paradas
  (`src/assets/film/`) e as capas de link (`public/og/`).
- O site anterior inteiro está na etiqueta `site-anterior-2026-12-18`; as páginas internas, antes
  dos filmes, no commit `aac8323`. Os componentes daquela fase (`components/home/`, `cloud/`, `work/`,
  `ui/`, `Nav`, `Footer`, `Cosmos`… e `motion.ts`, `cosmos.ts`, `scrub.ts`, `compare.ts`) não são usados por
  nenhuma página e o CSS de que dependiam saiu do `global.css`.

## Regras de desempenho (não regredir)

- **A página abre parada** e o filme só entra depois do `load`, com o navegador livre. Sem placa de
  vídeo (Lighthouse/PageSpeed, máquinas virtuais) ele não entra.
- **Rolagem é do navegador.** Nada de biblioteca de smooth scroll.
- **Um loop só** (`stage.ts`), que para com a aba escondida e não desenha enquanto o texto claro
  cobre a tela. Se o aparelho não segura o ritmo, a resolução cai sozinha.
- **A cena é feita de malhas**, não de raymarching: a placa só pinta os pixels do objeto. No celular, a
  malha, o relevo e a quantidade de pedras são menores, e as telas vêm em 800 px.
- **As fotos das telas carregam depois** da cena; a imagem parada segura o lugar até a primeira chegar.

## Regras que o código impõe

- **Nada invisível sem JS.** O estado escondido dos capítulos só existe com `html.is-live`, que o
  palco põe quando o filme começa e tira se a placa de vídeo falhar.
- **Nenhum número sem origem.** Métricas de caso exigem `tool` e `measured`. As
  estatísticas de pesquisa na home têm fonte, ano e link. A nota de velocidade do
  próprio site vem de medição datada.
- **Nenhuma página de setor sem caso.** `getStaticPaths` filtra por casos confirmados.
- **`prefers-reduced-motion` do sistema é ignorado de propósito** (decisão do dono). O controle é
  "Ver sem movimento" no rodapé, salvo em `localStorage` como `vesta-calm` e válido em todas as páginas.

## Transições entre páginas

View Transitions entre documentos (`global.css` §5): uma página se dissolve na outra sobre o mesmo
escuro. Navegadores sem suporte simplesmente navegam.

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
