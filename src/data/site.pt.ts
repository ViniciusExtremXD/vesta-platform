/* =========================================================================
   Vesta · Brazilian Portuguese copy (the default pages, at the root)

   Mirrors src/data/site.ts export by export. Each export is typed as
   `typeof en.…`, so a field added in English fails `npm run check` until it
   has a Portuguese version here.

   Facts are never retyped: names, numbers, links, ids, phone and e-mail
   come from site.ts. Only words are written here. The exception is the
   commercial terms for Brazil, which exist only in this file (owner,
   dez/2026): a new site from R$ 895 to R$ 1.749 with domain and hosting for the first year,
   final value agreed before starting; 50% to start and 50% on delivery, Pix
   first and also card (payment link), boleto or bank transfer (owner,
   2026-12-02); contract in Portuguese. No other price in reais may appear,
   and no US terms (USD, W-8BEN-E and the like).

   Voice, as in English: the actor is "a Vesta" or "Vinícius". No first
   person plural ("nós", "nosso", "fazemos"), WhatsApp prefills included.
   Short, plain sentences; Azure terms stay as Brazilians say them.

   Internal links are written without a language prefix: components add
   /en/ for the English pages (src/i18n).
   ========================================================================= */

import * as en from './site';
import type { ConfigSelection, HelperInput, HelperNeed, Package, PackageId, SheetRow } from './site';

export { confirmedOnly, slugify, titled, wa, tracking } from './site';
const { wa } = en;

/* ------------------------------------------------------------------ brand */

export const brand: typeof en.brand = {
  ...en.brand,
  country: 'Brasil',
  tagline: 'Criação de sites e sustentação em nuvem.',
  description:
    'A Vesta cria sites para empresas e sustenta ambientes Microsoft Azure: administração, redução de custos, AKS, pipelines e suporte 24/7. Todo projeto começa com uma análise grátis.',
  seo: {
    title: 'Vesta — Criação de sites e sustentação em nuvem',
    description:
      'Sites para empresas e sustentação em nuvem no Microsoft Azure, por Vinícius Magno: administração, redução de custos, AKS e suporte 24/7. Análise grátis.',
  },
  og: {
    headline: 'Criação de sites e sustentação em nuvem.',
    sub: 'Sites · Operação no Azure · Um engenheiro',
  },
  /* No priceRange here: the English one is the USD website packages. */
  schema: { ...en.brand.schema, priceRange: '', areaServed: 'Brasil e outros países' },
};

/* ---------------------------------------------------------------- founder */

export const founder: typeof en.founder = {
  ...en.founder,
  role: 'Fundador',
  title: 'Criação de sites e sustentação em nuvem no Azure',
  knowsAbout: [
    'Desenvolvimento web',
    'Microsoft Azure',
    'Administração de Azure',
    'Azure Kubernetes Service (AKS)',
    'Pipelines CI/CD',
    'Otimização de custos na nuvem',
    'FinOps',
    'Excelência operacional',
    'Azure Well-Architected Framework',
  ],
  education: 'Bacharel em Ciência da Computação, Universidade Presbiteriana Mackenzie',
  location: 'São Paulo, Brasil · UTC−3',
  portrait: { ...en.founder.portrait, alt: 'Vinícius Magno, fundador da Vesta' },
};

/* ---------------------------------------------------------------- contact */

export const contact: typeof en.contact = {
  ...en.contact,
  email: { ...en.contact.email, subject: 'Site ou sustentação em nuvem', label: 'E-mail' },
  hours: {
    label: 'Seg–sex, 9h–18h, horário de São Paulo (UTC−3)',
    short: 'Seg–Sex, 9:00–18:00',
    utcOffset: en.contact.hours.utcOffset,
    offsetLine: 'São Paulo · UTC−3 · horário de Brasília',
  },
};

/** mailto: link to the same address, with the Portuguese default subject. */
export function mail(subject: string = contact.email.subject, body = ''): string {
  return en.mail(subject, body);
}

/* ---------------------------------------------------------------- sources */

export const sources: typeof en.sources = {
  deloitte: en.sources.deloitte,
  googleLocalRanking: {
    ...en.sources.googleLocalRanking,
    accessed: 'setembro de 2026',
    citation: 'Google Business Profile Help, "Tips to improve your local ranking on Google", acessado em setembro de 2026',
  },
  wellArchitected: {
    ...en.sources.wellArchitected,
    accessed: 'outubro de 2026',
    citation: 'Microsoft Learn, "Azure Well-Architected Framework pillars", acessado em outubro de 2026',
  },
};

/* ------------------------------------------------------ WhatsApp prefills */

export const waMessages: typeof en.waMessages = {
  general: 'Olá, Vinícius! Conheci a Vesta e quero conversar sobre um site ou sustentação em nuvem.',
  hero: 'Olá, Vinícius! Conheci a Vesta e quero um preço de site para a minha empresa.',
  visibility: 'Olá, Vinícius! Quero ajuda para a minha empresa ser encontrada no Google. Meu site é: ',
  pricing: {
    landing: 'Olá, Vinícius! Quero um orçamento grátis para uma landing page.',
    google: 'Olá, Vinícius! Quero um orçamento grátis para uma landing page + Google.',
    complete: 'Olá, Vinícius! Quero um orçamento grátis para um site completo.',
  },
  care: 'Olá, Vinícius! Quero saber sobre o plano Care.',
  founding: 'Olá, Vinícius! Quero saber sobre uma vaga de cliente fundador.',
  testDrive: 'Olá, Vinícius! Rodei o teste do Google no meu site. A nota no celular foi __. Meu site é: ',
  question: 'Olá, Vinícius! Tenho uma pergunta sobre a Vesta: ',
  finale: {
    new: 'Olá, Vinícius! Quero um preço de site novo para a minha empresa. A empresa é: ',
    rebuild: 'Olá, Vinícius! Quero refazer meu site. O site atual é: ',
    google: 'Olá, Vinícius! Quero ajuda para a minha empresa ser encontrada no Google. Meu site é: ',
    question: 'Olá, Vinícius! Tenho uma pergunta sobre a Vesta: ',
  },
  contact: {
    cost: 'Olá, Vinícius! Quero uma revisão gratuita dos meus custos no Azure. Meu gasto mensal com Azure é mais ou menos: ',
    admin: 'Olá, Vinícius! Preciso de ajuda para administrar meu ambiente Azure. Nele rodam: ',
    website: 'Olá, Vinícius! Preciso de um site para a minha empresa. A empresa é: ',
  },
  cloud: {
    hero: 'Olá, Vinícius! Conheci a Vesta e quero uma revisão gratuita dos meus custos no Azure.',
    engagements: {
      review: 'Olá, Vinícius! Quero a revisão gratuita de custos do Azure.',
      optimize: 'Olá, Vinícius! Quero conversar sobre um projeto de otimização no Azure.',
      operate: 'Olá, Vinícius! Quero saber sobre a operação gerenciada do meu ambiente Azure.',
    },
    question: 'Olá, Vinícius! Tenho uma pergunta sobre Azure: ',
    finale: {
      cost: 'Olá, Vinícius! Quero reduzir minha fatura do Azure. Meu gasto mensal é mais ou menos: ',
      admin: 'Olá, Vinícius! Preciso de ajuda para administrar meu ambiente Azure. Nele rodam: ',
      ops: 'Olá, Vinícius! Quero ajuda com monitoramento e operação no Azure. Hoje: ',
      website: 'Olá, Vinícius! Quero um preço de site para a minha empresa. A empresa é: ',
      question: 'Olá, Vinícius! Tenho uma pergunta: ',
    },
  },
  configurator: configuratorMessage,
  contactHelper: contactHelperMessage,
};

/* Same line order as the English message: configurator.ts reads it by position. */
function configuratorMessage(sel: ConfigSelection): string {
  const p = getPackage(sel.packageId);
  const url = sel.currentUrl.trim();
  const business = sel.business.trim();
  const start =
    sel.start === 'new' ? 'site novo' : url ? `refazer meu site atual (${url})` : 'refazer meu site atual';
  return [
    'Olá, Vinícius! Quero conversar sobre um site da Vesta.',
    `– Pacote: ${p.name} (${p.price.display}, ${p.daysLabel})`,
    `– Ponto de partida: ${start}`,
    `– Opções: ${sel.care ? 'plano Care' : 'nenhuma'}`,
    `– Empresa: ${business || 'não informado'}`,
    ...(sel.industry?.trim() ? [`– Ramo: ${sel.industry.trim()}`] : []),
    'Enviado pelo configurador de sites da Vesta.',
  ].join('\n');
}

const helperNeeds: Record<HelperNeed, string> = {
  cost: 'uma revisão dos meus custos no Azure',
  admin: 'administração do Azure',
  ops: 'monitoramento e operação no Azure',
  website: 'um site',
  question: 'tirar uma dúvida',
};

function contactHelperMessage(input: HelperInput): string {
  const business = input.business.trim();
  const url = input.currentUrl.trim();
  const extra = input.extra.trim();
  const lines = [
    'Olá, Vinícius! Conheci a Vesta e quero conversar.',
    `– Empresa: ${business || 'não informado'}`,
    `– Site: ${url || 'nenhum'}`,
    `– O que preciso: ${helperNeeds[input.need]}`,
  ];
  if (extra) lines.push(`– Mais detalhes: ${extra}`);
  lines.push('Enviado pela página de contato da Vesta.');
  return lines.join('\n');
}

/* ------------------------------------------------------- nav and global UI */

export const nav: typeof en.nav = [
  { label: 'Criação de sites', href: '/websites/', section: null, front: true },
  { label: 'Sustentação em nuvem', href: '/azure/', section: null, front: true },
  { label: 'Contratação', href: '/engagements/', section: null },
  { label: 'Sobre', href: '/about/', section: null },
];

export const primaryCta: typeof en.primaryCta = {
  label: 'Revisão de custos grátis no WhatsApp',
  text: waMessages.cloud.hero,
  href: wa(waMessages.cloud.hero),
  price: 'Revisão grátis',
};

export const webCta: typeof en.webCta = {
  label: 'Peça um orçamento no WhatsApp',
  text: waMessages.hero,
  href: wa(waMessages.hero),
  price: 'Orçamento grátis',
};

export const generalCta: typeof en.generalCta = {
  label: 'Fale com o Vinícius no WhatsApp',
  text: waMessages.general,
  href: wa(waMessages.general),
  price: 'Análise grátis',
};

export const navUi: typeof en.navUi = {
  homeAria: 'Vesta, página inicial',
  whatsapp: 'WhatsApp',
  whatsappAria: 'Chamar o Vinícius no WhatsApp',
  email: 'E-mail',
  emailAria: 'Enviar e-mail ao Vinícius',
  menu: 'Menu',
  close: 'Fechar',
  skipToContent: 'Pular para o conteúdo',
};

export const mobileMenu: typeof en.mobileMenu = {
  links: [
    { index: '01', label: 'Criação de sites', href: '/websites/' },
    { index: '02', label: 'Sustentação em nuvem', href: '/azure/' },
    { index: '03', label: 'Contratação', href: '/engagements/' },
    { index: '04', label: 'Sobre', href: '/about/' },
    { index: '05', label: 'Contato', href: '/contact/' },
  ],
  cta: generalCta,
  linkedin: en.mobileMenu.linkedin,
  hours: contact.hours.label,
};

export const stickyBar: typeof en.stickyBar = {
  price: generalCta.price,
  /* short: the phone bar has about 100px for each line */
  note: 'Retorno: 1 dia útil',
  button: 'WhatsApp',
  text: generalCta.text,
};

/* ------------------------------------------------ Concept 01 (fictional) */

export const concept: typeof en.concept = {
  ...en.concept,
  number: 'Conceito 01',
  caption: 'Conceito 01 · Estudo da Vesta · Empresa fictícia, não é cliente',
  aria: {
    hero: 'Conceito 01: o site da Halden Roofing, uma empresa fictícia, antes e depois de ser refeito pela Vesta.',
    build: 'Conceito 01 desmontado em seis camadas: código, design, velocidade, Google, botões de contato e métricas.',
    mini: 'Prévia do seu site, desenhada como o Conceito 01.',
  },
  before: {
    topBar: en.concept.before.topBar,
    logo: en.concept.before.logo,
    welcome: 'Bem-vindo à Halden Roofing',
    boxes: ['Telhados', 'Reparos', 'Calhas'],
    footer: en.concept.before.footer,
  },
  after: {
    headline: 'Telhado bem feito, de primeira.',
    sub: 'Vistoria grátis, orçamento por escrito, equipe local.',
    nav: ['Serviços', 'Sobre', 'Contato'],
    services: ['Reparo de telhado', 'Troca de telhado', 'Danos de temporal'],
    wireframeTags: ['NAV', 'H1', 'CTA', 'SERVIÇOS'],
    jsonLd: en.concept.after.jsonLd,
    sitemap: ['/', '/reparos/', '/troca/', '/temporais/', '/contato/'],
    buttons: ['Agendar vistoria grátis', 'Ligar (512) 555-0147', 'WhatsApp'],
    events: en.concept.after.events,
  },
  annotations: {
    before: [
      { id: 'A1', text: 'Telefone só no rodapé.' },
      { id: 'A2', text: 'Um carrossel de fotos genéricas que não diz nada.' },
      { id: 'A3', text: '"Bem-vindo à Halden Roofing" em vez do que a empresa faz.' },
      { id: 'A4', text: 'Nenhum título nem descrição pensados para a busca.' },
    ],
    after: [
      { id: 'B1', text: 'Uma promessa clara na primeira tela.' },
      { id: 'B2', text: 'Botões de ligação e vistoria ao alcance do polegar.' },
      { id: 'B3', text: 'Uma página por serviço que o Google consegue indexar.' },
      { id: 'B4', text: 'Dados estruturados para uma empresa de telhados.' },
    ],
  },
};

/* --------------------------------------------------------------- #hero */

export const homeHero: typeof en.homeHero = {
  id: 'hero',
  meta: {
    left: 'Vesta · Duas frentes, um engenheiro',
    right: null,
    mobile: 'Duas frentes, um engenheiro',
  },
  h1: 'Criação de sites e sustentação em nuvem.',
  lead: 'A Vesta cria sites para empresas e cuida de ambientes Microsoft Azure no dia a dia. Um engenheiro responde pelo trabalho.',
  primary: { label: 'Fale com o Vinícius no WhatsApp', text: waMessages.general },
  email: { label: 'Enviar e-mail', subject: 'Site ou sustentação em nuvem' },
  micro: 'As duas frentes começam sem custo: o orçamento do site ou a revisão, somente leitura, da fatura do Azure.',
  person: {
    name: founder.name,
    role: 'Fundador · Sites e nuvem',
    line: 'O engenheiro que faz o trabalho.',
    alt: 'Vinícius Magno, fundador da Vesta',
    focus: ['Sites', 'Azure', 'FinOps'],
  },
};

export const costPlate: typeof en.costPlate = {
  title: 'Revisão de custos',
  scope: 'Assinatura · prod-01',
  tag: 'Ilustração',
  aria: 'Ilustração de uma revisão de custos do Azure em uma assinatura fictícia: o gasto mensal sobe até a revisão e depois cai à medida que seis achados são corrigidos.',
  chart: { label: 'Gasto mensal', marker: 'Revisão', before: 'Antes', after: 'Depois' },
  bars: en.costPlate.bars,
  reviewAfter: en.costPlate.reviewAfter,
  findingsLabel: 'Achados',
  findings: [
    { name: 'VMs ociosas', before: 'Ligadas 24/7', after: 'Desligadas fora do horário' },
    { name: 'SKUs grandes demais', before: 'Feitas para o pico', after: 'No tamanho certo' },
    { name: 'Discos soltos', before: 'Esquecidos', after: 'Snapshot e exclusão' },
    { name: 'Cargas estáveis', before: 'Pago por uso', after: 'Com reserva' },
    { name: 'Recursos sem tag', before: 'Sem dono', after: 'Dono e centro de custo' },
    { name: 'Alertas de orçamento', before: 'Nenhum', after: 'Ativos, por dono' },
  ],
  caption: 'Ilustração · Assinatura fictícia, não são dados de cliente',
};

/* --------------------------------------------------------- the services */

export const catalog: typeof en.catalog = {
  home: {
    id: 'services',
    label: { index: '01', name: 'Principais serviços' },
    h2: 'O que a Vesta cuida para você.',
    all: { label: 'Cada serviço em detalhe', href: '/azure/#catalog' },
  },
  page: {
    id: 'catalog',
    label: { index: '03', name: 'Serviços' },
    h2: 'Seis serviços, um engenheiro.',
    lead: 'Separados ou juntos, com escopo definido depois da revisão grátis.',
  },
  items: [
    {
      id: 'aks',
      index: '01',
      title: 'Gestão de AKS',
      short: 'Kubernetes no Azure atualizado, dimensionado e monitorado.',
      body: 'Azure Kubernetes Service bem cuidado: atualizações de versão planejadas e testadas, node pools e autoscaling dimensionados para a carga real, workload identity e network policies configurados e todos os clusters monitorados.',
      keys: ['Atualizações', 'Node pools e autoscaling', 'Monitoramento'],
    },
    {
      id: 'cost',
      index: '02',
      title: 'Redução de custos',
      short: 'A fatura lida linha por linha, e cada achado corrigido.',
      body: 'Recursos ociosos ou grandes demais removidos ou redimensionados, reservas e savings plans ajustados ao uso real, orçamentos e alertas por dono. A economia é medida na sua própria fatura, antes e depois.',
      keys: ['Right-sizing', 'Reservas e savings plans', 'Orçamentos'],
    },
    {
      id: 'cleanup',
      index: '03',
      title: 'Higienização de ambiente',
      short: 'Saem os recursos órfãos. Entram nomes, tags e políticas.',
      body: 'Assinaturas em ordem: discos, IPs e snapshots órfãos removidos, identidades e permissões antigas revogadas, padrão de nomes e tags aplicados e o Azure Policy mantendo tudo assim.',
      keys: ['Recursos órfãos', 'Revisão de acessos', 'Tags e Azure Policy'],
    },
    {
      id: 'sustaining',
      index: '04',
      title: 'Sustentação',
      short: 'Administração do dia a dia, para nada sair do lugar.',
      body: 'Administração contínua de assinaturas, identidades e recursos: patches e backups agendados, acessos revisados, toda mudança registrada e um relatório mensal de operação.',
      keys: ['Patches e backups', 'Revisão de acessos', 'Relatório mensal'],
    },
    {
      id: 'pipelines',
      index: '05',
      title: 'Otimização de builds e pipelines',
      short: 'CI/CD que compila mais rápido e custa menos.',
      body: 'Pipelines que param de desperdiçar tempo e minutos: cache, jobs em paralelo, agentes de build no tamanho certo, menos execuções repetidas e deploys com rollback limpo.',
      keys: ['Cache', 'Jobs em paralelo', 'Agentes de build'],
    },
    {
      id: 'support',
      index: '06',
      title: 'Suporte 24/7',
      short: 'Resposta a incidentes a qualquer hora, com prazos por escrito.',
      body: 'Plantão para incidentes a qualquer hora, com os alertas indo direto para o engenheiro que conhece o ambiente. Os prazos de resposta ficam escritos no contrato.',
      keys: ['Plantão', 'Resposta a incidentes', 'Prazos por escrito'],
    },
  ],
};

/* ------------------------------------------------------- the two fronts */

export const fronts: typeof en.fronts = {
  id: 'services',
  label: { index: '01', name: 'Duas frentes' },
  h2: 'O que a Vesta entrega.',
  heroAria: 'As duas frentes',
  items: [
    {
      id: 'websites',
      index: '01',
      title: 'Criação de sites',
      summary: 'Novos ou refeitos, com código próprio, prontos para o Google.',
      intro: 'Desenhados e desenvolvidos com código próprio. O código e todos os logins são seus.',
      href: '/websites/',
      cta: 'Ver criação de sites',
      list: [
        { title: 'Landing pages', text: 'Uma página, uma oferta.', href: '/websites/#pricing' },
        { title: 'Sites completos', text: 'Várias páginas, novos ou refeitos.', href: '/websites/#pricing' },
        { title: 'Sites refeitos', text: 'Mesmo domínio, links antigos redirecionados.', href: '/websites/#faq' },
        { title: 'Google configurado', text: 'Search Console, sitemap e dados estruturados.', href: '/websites/#visibility' },
        { title: 'Métricas', text: 'Analytics e eventos de conversão.', href: '/websites/#visibility' },
        { title: 'Cuidado após o lançamento', text: 'Hospedagem, atualizações e relatório mensal.', href: '/websites/#pricing' },
      ],
      more: { label: 'Estudos de sites', href: '/work/' },
    },
    {
      id: 'cloud',
      index: '02',
      title: 'Sustentação em nuvem',
      summary: 'Administração do Azure, redução de custos, AKS, pipelines e suporte 24/7.',
      intro: 'Microsoft Azure operado no dia a dia, com toda mudança documentada.',
      href: '/azure/',
      cta: 'Ver sustentação',
      list: catalog.items.map((it) => ({ title: it.title, text: it.short, href: `/azure/#${it.id}` })),
      more: { label: 'Como começar', href: '/engagements/' },
    },
  ],
};

/* --------------------------------------------------------------- #doors */

export const doors: typeof en.doors = {
  id: 'start',
  label: { index: '02', name: 'Próximos passos' },
  h2: 'Por onde começar.',
  items: [
    {
      index: '01',
      title: 'Contratação em nuvem',
      text: 'Primeiro, uma revisão de custos gratuita, somente leitura. Depois, um projeto de otimização ou a operação gerenciada.',
      keys: ['Revisão grátis', 'Preço fixo', 'Mensal'],
      href: '/engagements/',
      cta: 'Ver como começar',
      glyph: 'steps',
    },
    {
      index: '02',
      title: 'Estudos de sites',
      text: 'Cinco empresas fictícias: o site antigo e o refeito. Não são clientes.',
      keys: ['Cinco ramos', 'Antes e depois', 'Fictícios'],
      href: '/work/',
      cta: 'Ver os estudos',
      glyph: 'browser',
    },
    {
      index: '03',
      title: 'O engenheiro',
      text: 'Vinícius Magno: formação, como a Vesta trabalha e a empresa por trás.',
      keys: ['Formação', 'Como a Vesta trabalha', 'Empresa'],
      href: '/about/',
      cta: 'Conheça o Vinícius',
      glyph: 'portrait',
    },
  ],
};

/* ---------------------------------------------------------- /azure/ page */

export const azurePage: typeof en.azurePage = {
  seo: {
    title: 'Sustentação em nuvem no Azure · Vesta',
    description:
      'Gestão de AKS, redução de custos, higienização de ambiente, sustentação, otimização de pipelines e suporte 24/7 para Microsoft Azure. Um engenheiro.',
  },
  label: 'Sustentação em nuvem',
  h1: 'Sustentação em nuvem no Microsoft Azure.',
  lead: 'Gestão de AKS, redução de custos, higienização de ambiente, sustentação, otimização de builds e pipelines e suporte 24/7. Um engenheiro, toda mudança documentada.',
  next: { label: 'Próximo', title: 'Contratação', text: 'Como começar: uma revisão de custos gratuita, somente leitura.', href: '/engagements/' },
};

/* ---------------------------------------------------- /engagements/ page */

export const engagementsPage: typeof en.engagementsPage = {
  seo: {
    title: 'Contratação · Vesta',
    description:
      'Comece com uma revisão de custos do Azure gratuita, somente leitura. Depois, um projeto de otimização com preço fixo ou a operação gerenciada mensal.',
  },
  label: 'Contratação',
  h1: 'Três formas de contratar. Antes, uma revisão grátis.',
  lead: 'A revisão é gratuita e somente leitura. O que vier depois tem o escopo definido pelos achados e é fechado por escrito antes de qualquer mudança.',
};

/* ------------------------------------------------------------- #problem */

export const cloudProblem: typeof en.cloudProblem = {
  id: 'problem',
  label: { index: '01', name: 'O problema' },
  h2: 'Onde o custo do Azure cresce sem ninguém ver.',
  rows: [
    {
      index: '01',
      title: 'A fatura cresce mais rápido que o negócio.',
      body: 'Máquinas dimensionadas para um pico que nunca veio, discos esquecidos de VMs apagadas, ambientes de teste ligados o fim de semana inteiro. Ninguém decidiu pagar por isso, e ninguém decidiu parar.',
      keywords: ['VMs grandes demais', 'Discos órfãos', 'Teste sempre ligado'],
    },
    {
      index: '02',
      title: 'Ninguém sabe dizer o que é de quem.',
      body: 'Sem tags, sem padrão de nomes, uma assinatura para tudo. Quando o financeiro pergunta por que a fatura subiu, a resposta leva uma semana.',
      keywords: ['Sem tags', 'Sem dono', 'Sem rateio de custos'],
    },
    {
      index: '03',
      title: 'O cliente descobre os problemas primeiro.',
      body: 'Sem alertas no que importa, backups nunca restaurados em teste, acessos ainda abertos para quem já saiu. Tudo funciona, até o dia em que não funciona.',
      keywords: ['Sem alertas', 'Backups não testados', 'Acessos antigos'],
    },
  ],
  closing: 'A Vesta cuida dos três.',
};

/* ------------------------------------------------------------ #services */

export const cloudServices: typeof en.cloudServices = {
  id: 'services',
  label: { index: '02', name: 'O que a Vesta faz' },
  stance: {
    text: 'A nuvem cobra por hora. Alguém precisa cuidar.',
    desktop: ['A nuvem cobra', 'por hora.', 'Alguém precisa', 'cuidar.'],
    mobile: ['A nuvem', 'cobra', 'por hora.', 'Alguém', 'precisa', 'cuidar.'],
  },
  lead: 'A Vesta cuida do Azure de uma empresa como uma operação, não como um monte de recursos: quanto custa, quem pode mexer e o que acontece quando algo quebra.',
  detail: {
    title: 'Com ou sem a sua equipe',
    keywords: ['Trabalha com a sua TI', 'Trabalha com seu MSP', 'Os scripts ficam com você'],
  },
  bodyA:
    'A Vesta cuida do Azure de uma empresa como uma operação, não como um monte de recursos: quanto custa, quem pode mexer e o que acontece quando algo quebra.',
  bodyB:
    'Se você tem uma equipe de TI ou um provedor de serviços gerenciados, a Vesta trabalha junto: achados, scripts e runbooks que eles mesmos podem executar. Se não há ninguém, a Vesta cobre.',
  notOurWork: {
    label: 'O que a Vesta não faz',
    items: ['Economia que derruba o ambiente', 'Mudança sem rollback', 'Relatório que ninguém lê'],
    follow: 'Toda recomendação vem com a economia estimada, o risco e o caminho de volta.',
  },
  stations: [
    {
      index: '01',
      title: 'Administração do Azure',
      body: 'Cuidado diário de assinaturas, identidades e recursos. Acessos revisados, políticas aplicadas, patches e backups agendados, toda mudança registrada.',
      deliverables: ['Entra ID e RBAC', 'Azure Policy e nomes', 'Backup e patches'],
    },
    {
      index: '02',
      title: 'Otimização de custos',
      body: 'A fatura lida linha por linha. Recursos ociosos ou grandes demais removidos ou redimensionados, reservas e savings plans ajustados ao uso real, orçamentos e alertas no lugar.',
      deliverables: ['Right-sizing e limpeza', 'Reservas e savings plans', 'Orçamentos e tags'],
    },
    {
      index: '03',
      title: 'Excelência operacional',
      body: 'Monitoramento que avisa antes dos usuários, runbooks para os incidentes que se repetem e documentação que um engenheiro novo consegue seguir no primeiro dia.',
      deliverables: ['Azure Monitor e alertas', 'Runbooks', 'Relatório mensal'],
    },
  ],
  modernize: 'Precisa de um site também? Criação de sites é a outra frente da Vesta.',
};

/* -------------------------------------------------------------- #review */

export const pillars: typeof en.pillars = {
  id: 'review',
  label: { index: '04', name: 'A revisão' },
  h2: 'Avaliado pelo framework que a Microsoft publica.',
  lead: 'O Azure Well-Architected Framework descreve uma carga de trabalho saudável em cinco pilares. A revisão grátis avalia o seu ambiente em cada um e estima quanto vale, por mês, cada achado de custo.',
  pricedTag: 'Com valor na revisão',
  items: [
    {
      index: '01',
      name: 'Otimização de Custos',
      checks: ['Recursos ociosos ou grandes demais', 'Cobertura de reservas e savings plans', 'Orçamentos, alertas e tags de rateio', 'Camadas e retenção de armazenamento'],
      priced: true,
    },
    {
      index: '02',
      name: 'Excelência Operacional',
      checks: ['Monitoramento e regras de alerta', 'Cobertura de infraestrutura como código', 'Runbooks e registro de mudanças', 'Padrões de nomes e tags'],
      priced: false,
    },
    {
      index: '03',
      name: 'Confiabilidade',
      checks: ['Cobertura de backup e testes de restauração', 'Zonas e redundância', 'Metas de recuperação por escrito', 'Alertas de integridade do serviço'],
      priced: false,
    },
    {
      index: '04',
      name: 'Segurança',
      checks: ['Permissões e acessos antigos', 'Recomendações do Defender for Cloud', 'Endpoints públicos e regras de rede', 'Segredos guardados no Key Vault'],
      priced: false,
    },
    {
      index: '05',
      name: 'Eficiência de Desempenho',
      checks: ['SKUs adequados à carga real', 'Regras de autoscale', 'Throughput de banco e armazenamento', 'Regiões próximas dos usuários'],
      priced: false,
    },
  ],
  output: {
    title: 'O que a revisão entrega',
    items: [
      'Os custos detalhados por serviço, grupo de recursos e tag',
      'Cada achado com a economia mensal estimada e o risco',
      'Ganhos rápidos para aplicar na mesma semana',
      'Um plano ordenado por retorno, com a correção de cada item',
    ],
  },
  source: {
    text: 'Os cinco pilares são definidos pela Microsoft no Azure Well-Architected Framework.',
    citation: sources.wellArchitected.citation,
    url: sources.wellArchitected.url,
  },
};

/* -------------------------------------------------------------- #method */

export const method: typeof en.method = {
  id: 'method',
  label: { index: '05', name: 'Método' },
  h2: 'Medir, corrigir, manter.',
  sub: 'Um engenheiro, da primeira conversa ao relatório mensal.',
  steps: [
    {
      index: '01',
      title: 'Conversa',
      body: 'Quinze minutos no WhatsApp ou em vídeo: o que roda no Azure, quanto custa mais ou menos e o que preocupa.',
    },
    {
      index: '02',
      title: 'Acesso de leitura',
      body: 'Você concede Reader e Cost Management Reader nas assinaturas do escopo. Com eles não dá para alterar nada.',
    },
    {
      index: '03',
      title: 'Revisão',
      body: 'A fatura e os recursos são avaliados nos cinco pilares. Cada achado recebe uma economia mensal estimada e um risco.',
    },
    {
      index: '04',
      title: 'Plano',
      body: 'Um plano por escrito: o que muda, em que ordem, com qual rollback e o preço fixo para fazer.',
    },
    {
      index: '05',
      title: 'Implementação',
      body: 'Mudanças em janelas aprovadas por você, com scripts ou infraestrutura como código onde importa, todas registradas.',
    },
    {
      index: '06',
      title: 'Manutenção',
      body: 'Orçamentos, alertas e um relatório mensal impedem a fatura de voltar a subir. Operação gerenciada, se você quiser.',
    },
  ],
  note: 'A economia é medida nos seus próprios dados do Cost Management, antes e depois.',
};

/* --------------------------------------------------------- #engagements */

export const engagements: typeof en.engagements = {
  id: 'engagements',
  label: { index: '05', name: 'Contratação' },
  h2: 'Três formas de contratar. Antes, uma revisão grátis.',
  lead: 'A revisão é gratuita e somente leitura. O que vier depois tem o escopo definido pelos achados e é fechado por escrito antes de qualquer mudança.',
  labels: { bestFor: 'Indicado para', includes: 'O que inclui', price: 'Preço' },
  models: [
    {
      id: 'review',
      index: '01',
      name: 'Revisão de custos',
      tagline: 'Análise somente leitura da sua fatura e dos recursos do Azure.',
      price: 'Grátis',
      recommended: null,
      bestFor: 'Qualquer empresa que paga Azure e nunca teve a fatura lida linha por linha.',
      includes: [
        { text: 'Acesso somente leitura: Reader e Cost Management Reader', confirmed: true },
        { text: 'Custos detalhados por serviço, grupo de recursos e tag', confirmed: true },
        { text: 'Achados com a economia mensal estimada', confirmed: true },
        { text: 'Ganhos rápidos para aplicar na mesma semana', confirmed: true },
        { text: 'Um plano ordenado por retorno', confirmed: true },
        { text: 'Uma chamada para explicar o relatório', confirmed: true },
      ],
      keys: ['Só leitura', 'Achados', 'Plano'],
      cta: 'Pedir a revisão grátis',
      waText: waMessages.cloud.engagements.review,
      subject: 'Revisão gratuita de custos do Azure',
    },
    {
      id: 'optimize',
      index: '02',
      name: 'Projeto de otimização',
      tagline: 'Os achados implementados: limpeza, right-sizing, reservas e governança.',
      price: 'Preço fixo após a revisão',
      recommended: { text: 'Recomendado após a revisão', confirmed: true },
      bestFor: 'Ambientes com economia clara e ninguém com tempo para fazer as mudanças com segurança.',
      includes: [
        { text: 'Cada mudança planejada, com risco e rollback', confirmed: true },
        { text: 'Recursos ociosos removidos, os grandes demais redimensionados', confirmed: true },
        { text: 'Reservas e savings plans ajustados ao uso', confirmed: true },
        { text: 'Tags, padrão de nomes e Azure Policy no lugar', confirmed: true },
        { text: 'Orçamentos e alertas de custo por dono', confirmed: true },
        { text: 'Um relatório de antes e depois, a partir da sua fatura', confirmed: true },
      ],
      keys: ['Right-sizing', 'Reservas', 'Governança'],
      cta: 'Conversar sobre um projeto',
      waText: waMessages.cloud.engagements.optimize,
      subject: 'Projeto de otimização no Azure',
    },
    {
      id: 'operate',
      index: '03',
      name: 'Operação gerenciada',
      tagline: 'Administração contínua, para a economia e a organização continuarem.',
      price: 'Mensal, conforme o seu ambiente',
      recommended: null,
      bestFor: 'Empresas que querem um engenheiro responsável pelo ambiente Azure.',
      includes: [
        { text: 'Administração de assinaturas, identidades e acessos', confirmed: true },
        { text: 'Monitoramento, alertas e resposta a incidentes 24/7', confirmed: true },
        { text: 'Rotinas de backup e patches conferidas', confirmed: true },
        { text: 'Acompanhamento mensal do custo contra o orçamento', confirmed: true },
        { text: 'Toda mudança em um registro que é seu', confirmed: true },
        { text: 'Um relatório mensal de operação', confirmed: true },
      ],
      keys: ['Administração', 'Suporte 24/7', 'Relatório mensal'],
      cta: 'Perguntar sobre a operação',
      waText: waMessages.cloud.engagements.operate,
      subject: 'Operação gerenciada do Azure',
    },
  ],
  terms: [
    { value: 'Só leitura', caption: 'Acesso para a revisão' },
    { value: 'Restrito', caption: 'Acesso para as mudanças, removido no fim' },
    { value: 'PT', caption: 'Contrato formal em português' },
    { value: 'Pix', caption: 'Ou transferência, boleto ou cartão' },
  ],
  emailLabel: 'Ou por e-mail',
};

/* -------------------------------------------------------------- #record */

export const record: typeof en.record = {
  id: 'record',
  label: { index: null, name: 'Currículo' },
  h2: 'Experiência à vista.',
  lead: 'Cargos e certificações, cada um conferível no LinkedIn.',
  experienceTitle: 'Experiência',
  credentialsTitle: 'Certificações',
  verify: 'Conferir',
  /* When a role is confirmed in site.ts, replace this line with the entries
     written in Portuguese. Certification names are official and stay as they are. */
  experience: en.record.experience,
  credentials: en.record.credentials,
  linkedin: { label: 'Histórico completo no LinkedIn', href: contact.linkedin.url },
};

/* ----------------------------------------------------------------- #faq */

export const cloudFaqSection: typeof en.cloudFaqSection = {
  id: 'faq',
  label: { index: '01', name: 'Perguntas' },
  h2: 'Perguntas frequentes.',
  side: { label: 'Pergunte pelo WhatsApp →', text: waMessages.cloud.question },
  email: { label: 'Ou envie por e-mail', subject: 'Uma pergunta sobre Azure' },
};

export const cloudFaq: typeof en.cloudFaq = [
  {
    q: 'Do que a revisão grátis precisa?',
    a: 'Acesso somente leitura às assinaturas do escopo: as funções Reader e Cost Management Reader. Com elas não dá para alterar nada, e você pode remover o acesso assim que a revisão terminar.',
    confirmed: true,
  },
  {
    q: 'Quanto vou economizar?',
    a: 'Ninguém consegue prometer um número com honestidade antes de olhar. A revisão lista cada achado com a economia mensal estimada e, depois das mudanças, a economia é medida na sua própria fatura, antes e depois.',
    confirmed: true,
  },
  {
    q: 'As mudanças vão causar indisponibilidade?',
    a: 'Cada mudança do plano tem seu risco e seu rollback. O que mexe em produção roda numa janela aprovada por você. Economia que custa disponibilidade não é economia.',
    confirmed: true,
  },
  {
    q: 'Quais partes do Azure a Vesta cobre?',
    a: 'Identidade e acesso (Entra ID e RBAC), governança (Azure Policy, tags e grupos de gerenciamento), computação, AKS, armazenamento, rede, monitoramento, backup e os pipelines de CI/CD que fazem deploy neles. Se algo do seu ambiente estiver fora disso, a revisão avisa.',
    confirmed: true,
  },
  {
    q: 'O suporte é 24/7 mesmo?',
    a: 'Sim. Incidentes são atendidos a qualquer hora, e os prazos de resposta ficam escritos no contrato, para você saber exatamente o que esperar e quando.',
    confirmed: true,
  },
  {
    q: 'A Vesta trabalha com a minha equipe de TI ou MSP?',
    a: 'Sim. Os achados vêm com os passos ou scripts exatos, para a sua equipe aplicar, ou a Vesta aplica. Nada fica em um formato que só a Vesta consiga ler.',
    confirmed: true,
  },
  {
    q: 'Meus dados ficam seguros?',
    a: 'A revisão lê configuração e cobrança, não os dados da sua aplicação. Quem concede o acesso é você, limitado à função que o trabalho exige, e ele é removido quando o trabalho termina.',
    confirmed: true,
  },
  {
    q: 'Como é o pagamento?',
    a: 'O Pix é a forma preferida. Também dá para pagar por transferência bancária, boleto ou cartão (por link de pagamento). A forma escolhida fica escrita no contrato formal, em português.',
    confirmed: true,
  },
  {
    q: 'Qual é o horário de atendimento?',
    a: 'De segunda a sexta, das 9h às 18h, no horário de Brasília (UTC−3). O suporte 24/7 a incidentes segue os prazos escritos no contrato.',
    confirmed: true,
  },
  {
    q: 'A Vesta também cria sites?',
    a: 'Sim. A criação de sites é uma das duas frentes da Vesta: sites para empresas, novos ou refeitos, prontos para aparecer no Google. A criação de sites tem página própria, com pacotes e cinco estudos de exemplo.',
    confirmed: true,
  },
  {
    q: 'E se a Vesta ficar indisponível?',
    a: 'Toda mudança é documentada e todo script fica no seu repositório ou no seu tenant, então qualquer engenheiro qualificado pode assumir.',
    confirmed: true,
  },
];

/* -------------------------------------------------------------- #finale */

export const cloudFinale: typeof en.cloudFinale = {
  id: 'finale',
  h2: 'Envie algumas linhas. Receba uma revisão de custos grátis.',
  body: 'O que roda no Azure, quanto você paga mais ou menos e o que preocupa. Quem responde é o engenheiro que faria o trabalho.',
  intentsLabel: 'Do que você precisa?',
  intents: [
    { id: 'cost', label: 'Reduzir a fatura do Azure', text: waMessages.cloud.finale.cost },
    { id: 'admin', label: 'Administração do Azure', text: waMessages.cloud.finale.admin },
    { id: 'ops', label: 'Monitoramento e operação', text: waMessages.cloud.finale.ops },
    { id: 'website', label: 'Um site', text: waMessages.cloud.finale.website },
    { id: 'question', label: 'Só uma pergunta', text: waMessages.cloud.finale.question },
  ],
  button: {
    label: 'Abrir o WhatsApp',
    text: waMessages.cloud.hero,
    withIntent: (intentLabel: string): string => `Abrir WhatsApp: ${intentLabel}`,
  },
  email: { label: 'E-mail', address: contact.email.address, aria: 'Enviar e-mail ao Vinícius em', subject: contact.email.subject },
  number: {
    display: contact.whatsapp.display,
    copy: 'Copiar número',
    copied: 'Copiado',
    copiedMs: en.cloudFinale.number.copiedMs,
  },
  reassurance: 'Mensagens no WhatsApp são gratuitas de qualquer país.',
  secondary: [
    { label: contact.linkedin.label, href: contact.linkedin.url },
    { label: 'Ver as formas de contratar', href: '/engagements/' },
  ],
};

export const homeFinale: typeof en.homeFinale = {
  id: 'finale',
  h2: 'Envie algumas linhas. Receba uma análise inicial grátis.',
  body: 'A empresa, o que você precisa e se há prazo. Quem responde é o engenheiro que faria o trabalho.',
  intentsLabel: 'Do que você precisa?',
  intents: [
    { id: 'new', label: 'Um site novo', text: waMessages.finale.new },
    { id: 'rebuild', label: 'Refazer meu site', text: waMessages.finale.rebuild },
    { id: 'admin', label: 'Sustentação em nuvem', text: waMessages.cloud.finale.admin },
    { id: 'cost', label: 'Reduzir a fatura do Azure', text: waMessages.cloud.finale.cost },
    { id: 'question', label: 'Só uma pergunta', text: waMessages.finale.question },
  ],
  button: {
    label: 'Abrir o WhatsApp',
    text: waMessages.general,
    withIntent: (intentLabel: string): string => `Abrir WhatsApp: ${intentLabel}`,
  },
  email: { label: 'E-mail', address: contact.email.address, aria: 'Enviar e-mail ao Vinícius em', subject: contact.email.subject },
  number: {
    display: contact.whatsapp.display,
    copy: 'Copiar número',
    copied: 'Copiado',
    copiedMs: en.homeFinale.number.copiedMs,
  },
  reassurance: 'Mensagens no WhatsApp são gratuitas de qualquer país.',
  secondary: [
    { label: contact.linkedin.label, href: contact.linkedin.url },
    { label: 'Pacotes de sites', href: '/websites/#pricing' },
    { label: 'Contratação em nuvem', href: '/engagements/' },
  ],
};

/* ----------------------------------------------------- /websites/ page */

export const websitesPage: typeof en.websitesPage = {
  seo: {
    title: 'Criação de sites · Vesta',
    description:
      'A Vesta cria sites de alto padrão para empresas, novos ou refeitos, e os prepara para aparecer no Google. Todo preço começa com um orçamento grátis.',
  },
};

/* ------------------------------------------------------------ 5.1 #hero */

export const hero: typeof en.hero = {
  id: 'hero',
  meta: {
    left: 'Vesta · Criação de sites',
    right: null,
    mobile: 'Criação de sites',
  },
  h1: 'Sites à altura da sua empresa.',
  lead: 'A Vesta cria sites para empresas, novos ou refeitos, e os prepara para aparecer no Google.',
  primary: { label: 'Peça um preço no WhatsApp', text: waMessages.hero },
  secondary: { label: 'Ver pacotes', href: '#pricing' },
  email: { label: 'Enviar e-mail', subject: 'Orçamento de site' },
  micro: 'Todo projeto começa com um orçamento grátis. Você fala com o fundador, que desenvolve cada site.',
  status: 'Respostas de seg a sex, 9h–18h, horário de São Paulo (UTC−3).',
  plate: {
    url: concept.domain,
    caption: concept.caption,
    aria: concept.aria.hero,
    tags: { before: 'Antes', after: 'Refeito pela Vesta' },
    tagsShort: { before: 'Antes', after: 'Depois' },
    handleAria: 'Compare o site antigo com o novo. Use as setas do teclado.',
    insetCaption: 'Antes',
  },
  showcase: {
    label: 'Estudos de conceito por ramo',
    title: 'Veja 5 sites de exemplo',
    prev: 'Exemplo anterior',
    next: 'Próximo exemplo',
    tabs: { halden: 'Telhados', dental: 'Odonto', restaurant: 'Restaurante', law: 'Advocacia', fitness: 'Academia' },
  },
};

/* ------------------------------------------------ spec band (part of #hero) */

export const specBand: typeof en.specBand = {
  cells: [
    {
      value: 'Grátis',
      unit: 'Orçamento',
      caption: 'Todo preço começa olhando a sua empresa e o site atual.',
      count: null,
    },
    {
      value: '5–7',
      unit: 'Dias',
      caption: 'Dias úteis para colocar uma landing page no ar.',
      count: null,
    },
    {
      value: '100%',
      unit: 'Seu',
      caption: 'Código, design, conteúdo e todos os logins.',
      count: { to: 100, prefix: '', suffix: '%' },
    },
    {
      value: 'Sites, não anúncios',
      unit: null,
      caption: 'A Vesta cria a página para onde o Google e os seus anúncios levam as pessoas. Não gerencia os anúncios.',
      count: null,
    },
  ],
  footnote: 'Sites completos em 2–3 semanas.',
};

/* --------------------------------------------------------- 5.2 #problem */

export const problem: typeof en.problem = {
  id: 'problem',
  label: { index: '01', name: 'O problema' },
  h2: 'Onde os sites de empresas deixam a desejar.',
  rows: [
    {
      index: '01',
      title: 'Parece mais velho que a empresa.',
      body: 'O cliente julga a empresa pelo site antes mesmo de ligar. Um layout datado e fotos de banco de imagens passam a mensagem errada sobre um bom trabalho.',
      keywords: ['Layout datado', 'Fotos genéricas', 'Confiança perdida'],
    },
    {
      index: '02',
      title: 'O Google não sabe o que você faz, nem onde.',
      body: 'Sem títulos pensados para a busca, sem dados estruturados, sem Perfil da Empresa vinculado. Quem procura exatamente o que você vende nunca encontra.',
      keywords: ['Sem títulos de busca', 'Sem dados estruturados', 'Sem Perfil da Empresa'],
    },
    {
      index: '03',
      title: 'Falar com você dá trabalho.',
      body: 'O telefone fica escondido no rodapé, o formulário pede nove coisas e, no celular, o menu cobre tudo.',
      keywords: ['Telefone escondido', 'Formulário com 9 campos', 'Menu quebrado no celular'],
    },
  ],
  closing: 'A Vesta resolve os três em um projeto.',
};

/* -------------------------------------------------------- 5.3 #services */

export const services: typeof en.services = {
  id: 'services',
  label: { index: '02', name: 'O que a Vesta faz' },
  stance: {
    text: 'Anúncio é aluguel. O site é seu.',
    desktop: ['Anúncio é aluguel.', 'O site', 'é seu.'],
    mobile: ['Anúncio', 'é aluguel.', 'O site', 'é seu.'],
  },
  lead: 'A Vesta cria o site pelo qual as pessoas julgam a sua empresa e o prepara para o Google encontrar.',
  detail: {
    title: 'Com ou sem anúncios',
    keywords: ['Landing pages', 'Google e Maps', 'Métricas'],
  },
  bodyA:
    'A Vesta não gerencia verba de anúncio. A Vesta cria o site pelo qual as pessoas julgam a sua empresa e o prepara para o Google encontrar.',
  bodyB:
    'Se você anuncia, o clique finalmente cai em um lugar que vale a pena. Se não anuncia, o site continua trabalhando todos os dias: no Google, no Maps e toda vez que alguém pesquisa você antes de ligar.',
  notOurWork: {
    label: 'O que a Vesta não faz',
    items: ['Gestão de tráfego pago', 'Gestão de redes sociais', 'Calendário de conteúdo'],
    follow: 'Se alguém cuida dos seus anúncios, a Vesta cria a página de destino e instala as métricas necessárias.',
  },
  stations: [
    {
      index: '01',
      title: 'Design',
      body: 'Um site desenhado em torno da sua oferta, dos seus clientes e da sua marca. Celular e computador tratados com o mesmo cuidado.',
      deliverables: ['Estrutura e rumo do texto', 'Design visual', 'Duas rodadas de revisão'],
    },
    {
      index: '02',
      title: 'Desenvolvimento',
      body: 'Código próprio, escrito para o seu site. Sem construtor de páginas, sem tema pronto, sem pilha de plugins. O repositório e todos os logins são seus no lançamento.',
      deliverables: ['Código próprio', 'WhatsApp, ligação e formulário', 'Analytics e conversões'],
    },
    {
      index: '03',
      title: 'Ser encontrado',
      body: 'Um site bonito que ninguém acha é um folder na gaveta. Search Console, sitemap, dados estruturados e metadados são configurados antes do lançamento, conforme o pacote.',
      deliverables: ['SEO técnico', 'SEO local', 'Cuidado após o lançamento'],
    },
  ],
  modernize: 'Já tem um site? A maioria dos projetos é para refazer: mesmo domínio, mesma empresa, um site que finalmente combina com ela.',
};

/* ----------------------------------------------------------- 5.4 #build */

export const build: typeof en.build = {
  id: 'build',
  label: { index: '03', name: 'Como é feito' },
  h2: 'Por dentro de um site.',
  lead: 'Seis camadas, um desenvolvedor. Role para ver cada uma.',
  counter: { label: 'Camada', total: '/ 6' },
  layers: [
    {
      index: '01',
      name: 'Código',
      text: 'HTML, CSS e TypeScript próprios, escritos para este site. As páginas já saem prontas, sem construtor de páginas nem pilha de plugins para atualizar.',
      plate: concept.after.wireframeTags,
    },
    {
      index: '02',
      name: 'Design',
      text: 'Layout, tipografia, cores e direção de imagem feitos para a marca. Celular e computador desenhados juntos.',
      plate: [concept.after.headline],
    },
    {
      index: '03',
      name: 'Velocidade',
      text: 'Imagens no tamanho de cada tela, fontes hospedadas no próprio site e nada carregado sem uso. Medido com o Lighthouse antes do lançamento.',
      plate: [],
    },
    {
      index: '04',
      name: 'Google',
      text: 'Search Console, sitemap XML, dados estruturados e metadados. Indexação solicitada no dia do lançamento.',
      plate: [...concept.after.jsonLd, ...concept.after.sitemap],
    },
    {
      index: '05',
      name: 'Botões de contato',
      text: 'Botões de WhatsApp, ligação e formulário onde o polegar alcança. Os contatos chegam na caixa de entrada que você já usa.',
      plate: concept.after.buttons,
    },
    {
      index: '06',
      name: 'Métricas',
      text: 'Analytics e eventos de conversão instalados, para você ver o que o site realmente faz.',
      plate: concept.after.events,
    },
  ],
  final: 'Montado. Entregue com o repositório, o acesso ao domínio e todos os logins.',
  caption: 'O Conceito 01 é um estudo da Vesta para uma empresa de telhados fictícia. Não é trabalho para cliente.',
  skip: { label: 'Pular para o Google ↓', href: '#visibility' },
};

/* ------------------------------------------------------ 5.5 #visibility */

const allPackages: PackageId[] = ['landing', 'google', 'complete'];
const googlePackages: PackageId[] = ['google', 'complete'];

export const visibility: typeof en.visibility = {
  id: 'visibility',
  label: { index: '04', name: 'Visibilidade no Google' },
  h2: 'Apareça quando procuram pelo que você faz.',
  lead: 'O SEO técnico e local que diz ao Google o que você faz, onde e quando está aberto.',
  items: [
    {
      title: 'Search Console verificado e sitemap enviado',
      text: 'O Google fica sabendo que o site existe e quais páginas importam.',
      tag: 'Todos os pacotes',
      packages: allPackages,
      confirmed: true,
    },
    {
      title: 'Títulos e descrições escritos para pessoas',
      text: 'O resultado diz o que você faz, em vez de "Início".',
      tag: 'Todos os pacotes',
      packages: allPackages,
      confirmed: true,
    },
    {
      title: 'Dados estruturados',
      text: 'Horários, serviços, endereço e perguntas frequentes no formato schema.org que o Google lê.',
      tag: 'Landing page + Google · Site completo',
      packages: googlePackages,
      confirmed: true,
    },
    {
      title: 'Perfil da Empresa no Google preenchido',
      text: 'Categorias, horários, fotos e o link do site, para a empresa poder aparecer no mapa.',
      tag: 'Landing page + Google · Site completo',
      packages: googlePackages,
      confirmed: true,
    },
    {
      title: 'Rápido no celular',
      text: 'Core Web Vitals conferidos antes do lançamento. O relatório do Lighthouse é seu.',
      tag: 'Todos os pacotes',
      packages: allPackages,
      confirmed: true,
    },
    {
      title: 'Ligações e mensagens medidas',
      text: 'Analytics com eventos de ligação e WhatsApp, para você ver o que o site traz.',
      tag: 'Todos os pacotes',
      packages: allPackages,
      confirmed: true,
    },
  ],
  panel: {
    label: 'Ilustração',
    query: 'conserto de telhado austin',
    before: {
      title: 'Início',
      url: en.visibility.panel.before.url,
      snippet: 'Bem-vindo à Halden Roofing! Clique aqui para saber mais.',
    },
    after: {
      title: 'Halden Roofing · Conserto e troca de telhado em Austin, TX',
      url: concept.domain,
      snippet: 'Vistoria grátis, orçamento por escrito, equipe local. Ligue (512) 555-0147 ou chame no WhatsApp.',
      hours: 'Aberto · Fecha às 18h',
      faq: ['Atendem danos de temporal pelo seguro?', 'A vistoria é grátis?'],
    },
    map: {
      name: concept.name,
      category: 'Empresa de telhados',
      status: 'Aberto',
      actions: ['Site', 'Rotas', 'Ligar'],
    },
    gaugeLabel: 'Velocidade',
    vitals: { metrics: en.visibility.panel.vitals.metrics, note: 'Core Web Vitals, conferidos antes do lançamento' },
    tracked: 'Ligações medidas',
  },
  honesty:
    'Ninguém pode prometer, com honestidade, uma posição no Google. O que a Vesta promete é que cada item acima é feito, e você pode conferir um por um.',
  source: {
    text: 'O Google diz que os resultados locais se baseiam principalmente em relevância, distância e destaque.',
    citation: sources.googleLocalRanking.citation,
    url: sources.googleLocalRanking.url,
    accessed: 'setembro de 2026',
  },
  replay: 'Repetir',
  listHead: 'Em todos os pacotes, salvo indicação',
  more: { title: 'Sem promessa de posição', keywords: ['Tudo conferível', 'Como o Google ordena resultados locais'] },
  cta: { label: 'Quero aparecer no Google →', text: waMessages.visibility },
};

/* ------------------------------------------------------ 5.6 #test-drive */

const [lcp, tbt, cls, weight, requests] = en.testDrive.table;

export const testDrive: typeof en.testDrive = {
  id: 'test-drive',
  minScore: en.testDrive.minScore,
  renders: en.testDrive.renders,
  label: { index: '05', name: 'Telemetria' },
  h2: 'Esta página, medida.',
  lead: 'Você está vendo agora um site feito pela Vesta. Estes são os dados técnicos dele, medidos e não prometidos.',
  gauges: [
    { key: 'performance', label: 'Velocidade' },
    { key: 'accessibility', label: 'Acessibilidade' },
    { key: 'seo', label: 'SEO no Google' },
    { key: 'bestPractices', label: 'Qualidade do código' },
  ],
  score: en.testDrive.score,
  gaugeCaption: 'Notas do Google Lighthouse em um celular simulado. A faixa de 90 a 100 é considerada boa.',
  table: [
    { label: 'Conteúdo principal visível em', value: lcp.value },
    { label: 'Tempo com a página travada', value: tbt.value },
    { label: 'Movimento do layout ao carregar', value: cls.value },
    { label: 'Peso da página inicial, comprimida', value: weight.value },
    { label: 'Arquivos requisitados', value: requests.value },
  ],
  footnote: (date: string, tool: string): string =>
    `Medido em ${date} com ${tool.replace('mobile emulation', 'emulação de celular').replace('simulated slow 4G', '4G lento simulado')}, mediana de três execuções. Gerado e medido de novo a cada publicação. Se os números piorarem, esta tabela mostra.`,
  research: {
    text: 'Por que velocidade importa: um site no celular 0,1 segundo mais rápido aumentou as conversões no varejo em 8,4%.',
    source: { label: sources.deloitte.citation, href: sources.deloitte.url },
  },
  check: {
    title: 'Agora teste o seu site atual.',
    body: 'Cole o endereço. A ferramenta gratuita do Google dá a nota em uma conexão de celular simulada. Abaixo de 50 é considerado ruim.',
    form: en.testDrive.check.form,
    input: { label: 'Seu site', placeholder: 'suaempresa.com.br' },
    button: 'Rodar o teste grátis do Google',
    follow: { label: 'Enviar sua nota ao Vinícius →', text: waMessages.testDrive },
  },
};

/* --------------------------------------------------------- 5.7 packages */

const priceOnAnalysis = 'Sob orçamento';
const [landingEn, googleEn, completeEn] = en.packages;
/* Brazil: one range for every package (owner, 2026-12-19). The dial and the
   JSON-LD are drawn from these numbers. Price, lead time (`dayRange`) and the
   recommended flag are set here in full: the English packages (fixed USD
   prices, three business days) must not leak into the Portuguese pages. */
const priceBr = { min: 895, max: 1749, from: true, currency: 'BRL', sub: null, note: null } as const;

export const packages: Package[] = [
  {
    ...landingEn,
    name: 'Landing page',
    shortName: 'Landing page',
    tagline: 'Uma página, uma oferta, feita para transformar visitas em conversas.',
    recommended: null,
    price: { ...priceBr, display: priceOnAnalysis },
    daysLabel: '5–7 dias úteis',
    daysShort: '5–7 dias',
    dayRange: [5, 7],
    bestFor: 'Um lançamento, um serviço específico ou uma empresa que precisa de uma boa página agora.',
    includes: [
      { text: 'Design próprio e estrutura do texto', confirmed: true },
      { text: 'Código próprio, rápido no celular', confirmed: true },
      { text: 'Botões de WhatsApp, ligação e formulário ligados ao seu e-mail', confirmed: true },
      { text: 'Analytics e acompanhamento de conversões', confirmed: true },
      { text: 'Títulos, descrições e Search Console configurados', confirmed: true },
      { text: 'Código e contas entregues a você', confirmed: true },
    ],
    cta: 'Pedir orçamento →',
    waText: waMessages.pricing.landing,
    configure: { label: 'Configurar', href: landingEn.configure.href },
    optionLabel: 'Landing page',
  },
  {
    ...googleEn,
    name: 'Landing page + Google',
    shortName: '+ Google',
    tagline: 'A landing page mais a configuração técnica e local do Google para ela ser encontrada.',
    recommended: { text: 'Recomendado para negócios locais', confirmed: true },
    price: { ...priceBr, display: priceOnAnalysis },
    daysLabel: '7–10 dias úteis',
    daysShort: '7–10 dias',
    dayRange: [7, 10],
    bestFor: 'Negócios locais que querem receber visitas do Google, e não só de links e anúncios.',
    includes: [
      { text: 'Tudo da landing page', confirmed: true },
      { text: 'Sitemap enviado e indexação solicitada', confirmed: true },
      { text: 'Dados estruturados (schema.org)', confirmed: true },
      { text: 'SEO on-page para os principais serviços', confirmed: true },
      { text: 'Perfil da Empresa no Google configurado', confirmed: true },
      { text: 'Relatório do Lighthouse no lançamento', confirmed: true },
    ],
    cta: 'Pedir orçamento →',
    waText: waMessages.pricing.google,
    configure: { label: 'Configurar', href: googleEn.configure.href },
    optionLabel: 'Landing page + Google',
  },
  {
    ...completeEn,
    name: 'Site completo',
    shortName: 'Completo',
    tagline: 'Um site de várias páginas, novo ou refeito a partir do que você já tem.',
    recommended: null,
    price: {
      ...priceBr,
      display: priceOnAnalysis,
      sub: 'O escopo define o preço, fechado por escrito antes de o trabalho começar.',
    },
    daysLabel: '2–3 semanas',
    daysShort: '2–3 semanas',
    dayRange: [10, 15],
    bestFor: 'Empresas com vários serviços, unidades ou públicos, e qualquer empresa cujo site já não combina com ela.',
    includes: [
      { text: 'Início, Serviços, Sobre, Contato e as páginas que a sua empresa precisar', confirmed: true },
      { text: 'SEO local e técnico em todas as páginas', confirmed: true },
      { text: 'Conteúdo migrado do site antigo', confirmed: true },
      { text: 'Redirecionamentos para os links antigos continuarem funcionando', confirmed: true },
      { text: 'Perfil da Empresa no Google configurado', confirmed: true },
      { text: 'Contato direto com o fundador do começo ao fim', confirmed: true },
    ],
    cta: 'Pedir orçamento →',
    waText: waMessages.pricing.complete,
    configure: { label: 'Configurar', href: completeEn.configure.href },
    optionLabel: 'Site completo',
  },
];

export function getPackage(id: PackageId): Package {
  const found = packages.find((p) => p.id === id);
  if (!found) throw new Error(`Unknown package: ${id}`);
  return found;
}

/* ---------------------------------------------------------- 5.7 #pricing */

export const pricing: typeof en.pricing = {
  id: 'pricing',
  label: { index: '06', name: 'Preços' },
  h2: 'Três pacotes. Um orçamento grátis.',
  lead: 'Conte à Vesta o que a empresa precisa. O preço sai de um orçamento grátis e é fechado por escrito antes de o trabalho começar.',
  rangeNote: {
    title: 'Quanto custa um site',
    text: 'Um site novo custa de R$\u00a0895 a R$\u00a01.749, com domínio e hospedagem no primeiro ano. A partir do segundo ano, a renovação de domínio e hospedagem começa em R$\u00a0147 por ano. O valor final é combinado antes de o trabalho começar.',
    range: 'De R$\u00a0895 a R$\u00a01.749',
  },
  analysisCta: 'Pedir orçamento',
  priceLabel: priceOnAnalysis,
  differentiator:
    'Uma landing page é uma página para uma oferta. Um site completo tem uma página para cada serviço e unidade, com orçamento antes de o trabalho começar.',
  labels: {
    bestFor: 'Indicado para',
    currency: 'BRL',
    includes: 'O que inclui',
  },
  /* Business days that fill a full column on the dimension line (2–3 semanas). */
  dayScaleMax: 15,
  keys: {
    landing: ['Uma página', 'Código próprio', 'Métricas'],
    google: ['Perfil da Empresa', 'Schema', 'Indexação'],
    complete: ['Várias páginas', 'Redirecionamentos', 'SEO local'],
    compare: ['Páginas', 'Google', 'Redirecionamentos', 'Propriedade'],
    care: ['Hospedagem', 'Monitoramento', 'Atualizações', 'Relatório mensal'],
    founding: ['Preço reduzido', 'Case publicado'],
    paperwork: ['50/50', 'Contrato em português', 'Pix, cartão, boleto'],
  },
};

export const compare: typeof en.compare = {
  caption: 'O que cada pacote inclui',
  rowHeader: 'Incluído',
  columns: ['Landing page', '+ Google', 'Site completo'],
  summary: 'Comparar os três',
  included: { glyph: '■', label: 'Incluído' },
  notIncluded: { glyph: '—', label: 'Não incluído' },
  rows: [
    { label: 'Páginas', values: ['Uma', 'Uma', 'Várias'], confirmed: true },
    { label: 'Design e desenvolvimento pelo fundador', values: [true, true, true], confirmed: true },
    { label: 'WhatsApp, ligação e formulário', values: [true, true, true], confirmed: true },
    { label: 'Analytics e conversões', values: [true, true, true], confirmed: true },
    { label: 'Títulos, descrições, Search Console', values: [true, true, true], confirmed: true },
    { label: 'Sitemap e pedido de indexação', values: [false, true, true], confirmed: true },
    { label: 'Dados estruturados', values: [false, true, true], confirmed: true },
    { label: 'Perfil da Empresa no Google', values: [false, true, true], confirmed: true },
    { label: 'Redirecionamentos do site antigo', values: [false, false, true], confirmed: true },
    { label: 'Relatório do Lighthouse no lançamento', values: [true, true, true], confirmed: true },
    { label: 'Rodadas de revisão', values: ['2', '2', '2'], confirmed: true },
    { label: 'O código é seu', values: ['100%', '100%', '100%'], confirmed: true },
  ],
};

export const care: typeof en.care = {
  title: 'Cuidado depois do lançamento.',
  body: 'Hospedagem, monitoramento, atualizações e um relatório mensal curto. O domínio e a hospedagem do primeiro ano já vêm no preço do site. A partir do segundo ano, a renovação de domínio e hospedagem começa em R$\u00a0147 por ano. O preço do plano é definido junto com o seu projeto.',
  priced: 'junto com o projeto',
  cta: { label: 'Perguntar sobre o plano Care →', text: waMessages.care },
};

export const founding: typeof en.founding = {
  confirmed: en.founding.confirmed,
  title: 'Clientes fundadores: três vagas.',
  body: 'A Vesta é nova. Os três primeiros projetos de clientes saem com preço reduzido, em troca da permissão para publicar o trabalho e o antes e depois medido.',
  slots: en.founding.slots,
  /* "Em aberto" has no plural, so the founding key reads "3 em aberto". */
  statusLabels: { open: 'Em aberto', taken: 'Ocupada' },
  cta: { label: 'Perguntar sobre uma vaga →', text: waMessages.founding },
};

export const launchEdition: typeof en.launchEdition = { slots: founding.slots };

export const paperwork: typeof en.paperwork = {
  title: 'Condições claras desde o início.',
  cells: [
    { value: '50/50', caption: 'Metade para começar, metade na entrega' },
    { value: '2', caption: 'Rodadas de revisão incluídas' },
    { value: '100%', caption: 'Código, design e conteúdo são seus' },
    { value: 'PT', caption: 'Contrato formal em português' },
    { value: '1º ano', caption: 'Domínio e hospedagem incluídos' },
    { value: 'Pix', caption: 'Ou cartão, boleto ou transferência' },
  ],
};

export const terms: typeof en.terms = {
  assurance: {
    text: 'Se o rumo não estiver certo depois da primeira revisão de design, você paga só a primeira metade e fica com o que foi feito.',
    confirmed: en.terms.assurance.confirmed,
  },
};

/* -------------------------------------------------------- 5.8 #configure */

function buildSheetRows(sel: ConfigSelection): SheetRow[] {
  const p = getPackage(sel.packageId);
  const url = sel.currentUrl.trim();
  const start = sel.start === 'new' ? 'Site novo' : url ? `Refazer: ${url}` : 'Refazer meu site atual';
  return [
    { key: 'package', label: 'Pacote', value: p.name, note: null },
    { key: 'start', label: 'Ponto de partida', value: start, note: null },
    { key: 'options', label: 'Opções', value: sel.care ? 'Plano Care' : 'Nenhuma', note: null },
    { key: 'price', label: 'Preço', value: 'Orçamento grátis', note: sel.care ? 'Care orçado com o projeto' : 'A partir de R$\u00a0895, com domínio e hospedagem no 1º ano; renovação a partir de R$\u00a0147/ano' },
    { key: 'delivery', label: 'Prazo', value: p.daysLabel, note: null },
    { key: 'payment', label: 'Pagamento', value: 'Pix (ou cartão, boleto): 50% no início, 50% na entrega', note: null },
  ];
}

const configDefaults: ConfigSelection = { ...en.configure.defaults };

export const configure: typeof en.configure = {
  id: 'configure',
  label: { index: '07', name: 'Configurar' },
  h2: 'Configure o seu site.',
  lead: 'Escolha, dê um nome e envie. A ficha do site já vai preenchida.',
  defaults: configDefaults,
  steps: {
    industry: {
      index: '01',
      legend: 'Ramo (opcional)',
      other: 'Outro',
      sheetLabel: 'Ramo',
    },
    package: {
      index: '02',
      legend: 'Pacote',
      options: packages.map((p) => ({ id: p.id, label: p.optionLabel })),
    },
    start: {
      index: '03',
      legend: 'Ponto de partida',
      options: [
        { id: 'new', label: 'Site novo' },
        { id: 'rebuild', label: 'Refazer meu site atual' },
      ],
      currentUrl: { label: 'Site atual (opcional)', placeholder: 'suaempresa.com.br' },
    },
    options: {
      index: '04',
      legend: 'Opções',
      care: 'Plano Care após o lançamento · preço junto com o projeto',
      googleIncluded: 'Configuração do Google · incluída',
    },
    name: {
      index: '05',
      legend: 'Com o seu nome',
      business: { label: 'Nome da empresa (opcional)', placeholder: en.configure.steps.name.business.placeholder, maxLength: 48 },
    },
  },
  preview: {
    siteLabel: 'Seu site · Prévia',
    listingLabel: 'Como pode aparecer no Google · Ilustração',
    aria: concept.aria.mini,
    fanPages: ['Início', 'Serviços', 'Sobre', 'Contato', 'Unidades'],
    ghostLabel: 'Antes',
    examples: {
      hint: 'Veja 5 exemplos',
      aria: 'Sites de exemplo por ramo',
      prev: 'Exemplo anterior',
      next: 'Próximo exemplo',
    },
    pages: {
      navLabel: 'Páginas',
      navAria: 'Trazer uma página da prévia para a frente',
      paths: ['', '/servicos', '/sobre', '/contato', '/unidades'],
      services: { title: 'Serviços', sub: 'Orçamento grátis. Preços claros.', cta: 'Pedir orçamento' },
      about: { title: 'Sobre', sub: 'Local, regular, de família.', years: ['2009', '2016', 'Hoje'] },
      contact: { title: 'Contato', fields: ['Nome', 'Telefone', 'Mensagem'], send: 'Enviar', pin: 'Visite' },
      locations: { title: 'Unidades', places: ['Centro', 'Zona norte', 'Zona leste'], hours: 'Aberto hoje' },
    },
  },
  listing: {
    defaultUrl: concept.domain,
    defaultName: concept.name,
    url: en.configure.listing.url,
    title(name: string): string {
      return `${name.trim() || concept.name} · Site oficial`;
    },
    text: 'A Vesta configura tudo o que o Google precisa para listar o seu site. Ninguém pode, com honestidade, garantir posição.',
    landingText: 'Escolha Landing page + Google ou Site completo para configurar isso direito.',
  },
  sheet: {
    title: 'Seu site',
    rows: buildSheetRows,
  },
  cta: 'Enviar a ficha no WhatsApp',
  ctaEmail: 'Enviar por e-mail',
  emailSubject: 'Ficha do site · Vesta',
  note: 'Nada é salvo nem enviado até você apertar enviar.',
  message: configuratorMessage,
  noJsText: configuratorMessage(configDefaults),
  sticky: {
    summary(id: PackageId): string {
      const p = getPackage(id);
      return `${p.shortName} · ${p.daysShort}`;
    },
    send: 'Enviar',
  },
};

/* ---------------------------------------------------------- 5.9 #process */

const step = {
  conversation: 'Uma conversa no WhatsApp ou uma ligação de 15 minutos sobre a empresa e o que o site precisa fazer. Você recebe um preço fixo por escrito.',
  kickoff: 'Um contrato curto em português e a primeira metade, de preferência por Pix. Você envia logo, fotos, serviços e preços.',
  design: 'O design de verdade, com o seu conteúdo real. Primeira rodada de revisão.',
  build: 'Código próprio, WhatsApp e formulários ligados, analytics instalado. Segunda rodada de revisão.',
  google: 'Search Console, sitemap, dados estruturados, Perfil da Empresa.',
  launch: 'Domínio conectado, relatório do Lighthouse salvo, repositório e todos os logins entregues. Vence a segunda metade.',
  care: 'Hospedagem, monitoramento, ajustes e um relatório mensal.',
};

/**
 * The Brazilian timeline: rail lengths and day spans (business days from the
 * first message) for each plan, in milestone order. Kept here because the
 * English plans moved to three business days. Process.astro still keys each
 * milestone by the English title at the same position, so the roles below
 * follow the English order (conversation, kickoff, design, build, …).
 */
type Span = [number, number] | null;
const timeline: Record<PackageId, { railDays: number; spans: Span[] }> = {
  landing: { railDays: 7, spans: [[0, 0], [1, 1], [1, 3], [3, 6], [6, 7]] },
  google: { railDays: 10, spans: [[0, 0], [1, 1], [1, 4], [4, 8], [7, 9], [9, 10], null] },
  complete: { railDays: 15, spans: [[0, 2], [1, 5], [6, 10], [6, 15], [15, 15]] },
};

/** Times and text from the caller; spans and rail lengths from `timeline`. */
function plan(id: PackageId, milestones: { time: string; title: string; body: string }[]): typeof en.process.plans.landing {
  const { railDays, spans } = timeline[id];
  if (spans.length !== milestones.length) throw new Error(`site.pt: plan "${id}" needs ${spans.length} milestones`);
  const p = getPackage(id);
  const merged = milestones.map((m, i) => ({ ...m, span: spans[i] }));
  return {
    id,
    tab: p.name,
    total: p.daysLabel,
    railDays,
    milestones: merged,
    summary: `${p.name}: ${merged.map((m) => `${m.time} ${m.title}`).join(' · ')}`,
  };
}

export const process: typeof en.process = {
  id: 'process',
  confirmed: en.process.confirmed,
  label: { index: '08', name: 'Processo' },
  h2: 'Da primeira mensagem ao lançamento.',
  sub: 'Uma pessoa, do começo ao fim. Sem passar de mão em mão.',
  defaultPlan: en.process.defaultPlan,
  plans: {
    landing: plan('landing', [
      { time: 'Dia 0', title: 'Conversa', body: step.conversation },
      { time: 'Dia 1', title: 'Início', body: step.kickoff },
      { time: 'Dias 1–3', title: 'Design', body: step.design },
      { time: 'Dias 3–6', title: 'Desenvolvimento', body: step.build },
      { time: 'Dias 6–7', title: 'Lançamento', body: step.launch },
    ]),
    google: plan('google', [
      { time: 'Dia 0', title: 'Conversa', body: step.conversation },
      { time: 'Dia 1', title: 'Contrato e início', body: step.kickoff },
      { time: 'Dias 1–4', title: 'Design', body: step.design },
      { time: 'Dias 4–8', title: 'Desenvolvimento', body: step.build },
      { time: 'Dias 7–9', title: 'Google', body: step.google },
      { time: 'Dias 9–10', title: 'Lançamento e entrega', body: step.launch },
      { time: 'Depois', title: 'Care, se quiser', body: step.care },
    ]),
    complete: plan('complete', [
      {
        time: 'Dias 0–2',
        title: 'Conversa e briefing',
        body: 'Uma conversa no WhatsApp ou uma ligação de 15 minutos e depois um briefing curto. Você recebe um orçamento fixo por escrito.',
      },
      { time: 'Semana 1', title: 'Design', body: step.design },
      { time: 'Semana 2', title: 'Desenvolvimento', body: step.build },
      {
        time: 'Semanas 2–3',
        title: 'Conteúdo, redirecionamentos e Google',
        body: 'Conteúdo migrado do site antigo e redirecionamentos configurados. Depois Search Console, sitemap, dados estruturados e Perfil da Empresa.',
      },
      { time: 'Fim da semana 3', title: 'Lançamento', body: step.launch },
    ]),
  },
  whatYouBring: {
    title: 'O que você traz',
    items: [
      'Seu logo e o material da marca',
      'Sua oferta, preços e área de atendimento',
      'Fotos de trabalhos e pessoas de verdade, ou verba para fotografar',
      'Acesso ao seu domínio, se você já tiver um',
      'Acesso ao analytics e às contas de anúncio, se houver',
    ],
    closing: 'O resto é com a Vesta.',
    keywords: ['Logo', 'Oferta e preços', 'Fotos', 'Acesso ao domínio'],
  },
  note: 'O prazo começa a contar quando chegam o primeiro pagamento e o seu material.',
};

/* ------------------------------------------------------------- 5.11 #faq */

export const faqSection: typeof en.faqSection = {
  id: 'faq',
  label: { index: '10', name: 'Perguntas' },
  h2: 'Perguntas frequentes.',
  side: { label: 'Pergunte pelo WhatsApp →', text: waMessages.question },
  email: { label: 'Ou envie por e-mail', subject: 'Uma pergunta sobre a Vesta' },
};

export const faq: typeof en.faq = [
  {
    q: 'A Vesta faz tráfego pago?',
    a: 'Não. A Vesta desenha e desenvolve sites e os configura para o Google. Se você anuncia, o site é feito para isso, com páginas rápidas e conversões medidas, e quem cuida dos seus anúncios continua tocando as campanhas.',
    confirmed: true,
  },
  {
    q: 'Dá para refazer o site que já tenho?',
    a: 'Sim, e a maioria dos projetos começa assim. O site é refeito em código moderno no mesmo domínio, com redirecionamentos para que links e resultados de busca antigos continuem funcionando.',
    confirmed: true,
  },
  {
    q: 'Vou aparecer na primeira página do Google?',
    a: 'Ninguém pode prometer isso com honestidade. A Vesta garante o trabalho técnico: um site rápido e indexável, com dados estruturados, enviado ao Search Console no dia do lançamento e, nos pacotes com Google, ligado ao seu Perfil da Empresa. A posição depois depende do seu mercado e do seu conteúdo.',
    confirmed: true,
  },
  {
    q: 'Quanto custa?',
    a: 'Um site novo custa de R$\u00a0895 a R$\u00a01.749, com domínio e hospedagem no primeiro ano. A partir do segundo ano, a renovação de domínio e hospedagem começa em R$\u00a0147 por ano. O valor final é combinado por escrito antes de o trabalho começar.',
    confirmed: true,
  },
  {
    q: 'Quanto tempo leva?',
    a: 'Landing page: 5–7 dias úteis. Landing page + Google: 7–10 dias úteis. Site completo: 2–3 semanas. A data fica escrita no escopo.',
    confirmed: true,
  },
  {
    q: 'De quem é o site?',
    a: 'Seu: 100% do código, design e conteúdo, entregues nas suas contas, com todos os logins.',
    confirmed: true,
  },
  {
    q: 'Como é o pagamento?',
    a: 'O Pix é a forma preferida: 50% para começar e 50% na entrega. Também dá para pagar por cartão (por link de pagamento), boleto ou transferência bancária. A forma escolhida fica escrita no contrato.',
    confirmed: true,
  },
  {
    q: 'Tem contrato?',
    a: 'Sim. Um contrato formal de serviço em português, com escopo, prazo, pagamento, revisões e propriedade, assinado antes de o trabalho começar.',
    confirmed: true,
  },
  {
    q: 'Qual é o horário de atendimento?',
    a: 'De segunda a sexta, das 9h às 18h, no horário de Brasília (UTC−3).',
    confirmed: true,
  },
  {
    q: 'E se a Vesta ficar indisponível depois do lançamento?',
    a: 'O código, o domínio e todos os logins são seus desde o dia do lançamento, então qualquer desenvolvedor pode assumir o site.',
    confirmed: true,
  },
  {
    q: 'Os estudos de conceito são clientes de verdade?',
    a: 'Não. São cinco estudos da Vesta para empresas fictícias de cinco ramos diferentes, identificados em todo lugar onde aparecem. Trabalhos de clientes só serão publicados com permissão e resultados medidos.',
    confirmed: true,
  },
  /* Hidden, as in English, until the owner writes or approves the answers. */
  {
    q: 'Posso atualizar textos, horários e preços por conta própria?',
    a: '',
    confirmed: false,
  },
  {
    q: 'Onde o site fica hospedado e quanto custa a hospedagem?',
    a: '',
    confirmed: false,
  },
  {
    q: 'Por que um estúdio no Brasil custa menos que uma agência dos EUA?',
    a: 'Uma pessoa, sem gerentes de conta e com custos menores em São Paulo. O preço reflete a estrutura, não atalhos.',
    confirmed: false,
  },
];

/* ---------------------------------------------------------- 5.12 #finale */

export const finale: typeof en.finale = {
  id: 'finale',
  h2: 'Envie seu site atual. Receba um orçamento grátis.',
  body: 'Cole o link, ou o nome da empresa se ainda não houver site. Quem responde é quem faria o site.',
  intentsLabel: 'Do que você precisa?',
  intents: [
    { id: 'new', label: 'Site novo', text: waMessages.finale.new },
    { id: 'rebuild', label: 'Refazer meu site', text: waMessages.finale.rebuild },
    { id: 'google', label: 'Aparecer no Google', text: waMessages.finale.google },
    { id: 'question', label: 'Só uma pergunta', text: waMessages.finale.question },
  ],
  button: {
    label: 'Abrir o WhatsApp',
    text: waMessages.hero,
    withIntent: (intentLabel: string): string => `Abrir WhatsApp: ${intentLabel}`,
  },
  email: { label: 'E-mail', address: contact.email.address, aria: 'Enviar e-mail ao Vinícius em', subject: 'Orçamento de site' },
  number: {
    display: contact.whatsapp.display,
    copy: 'Copiar número',
    copied: 'Copiado',
    copiedMs: en.finale.number.copiedMs,
  },
  reassurance: 'Mensagens no WhatsApp são gratuitas de qualquer país.',
  secondary: [
    { label: contact.linkedin.label, href: contact.linkedin.url },
    { label: 'Ver os pacotes', href: '/websites/#pricing' },
  ],
};

/* ------------------------------------------------------------ 5.13 footer */

export const footer: typeof en.footer = {
  brand: {
    blurb: 'Criação de sites e sustentação em nuvem no Azure. São Paulo.',
    tagline: brand.tagline,
  },
  columns: {
    websites: {
      title: 'Criação de sites',
      links: [
        { label: 'Criação de sites', href: '/websites/' },
        { label: 'Pacotes', href: '/websites/#pricing' },
        { label: 'Estudos de sites', href: '/work/' },
      ],
    },
    cloud: {
      title: 'Sustentação em nuvem',
      links: [
        { label: 'Sustentação em nuvem', href: '/azure/' },
        { label: 'Gestão de AKS', href: '/azure/#aks' },
        { label: 'Redução de custos', href: '/azure/#cost' },
        { label: 'Higienização de ambiente', href: '/azure/#cleanup' },
        { label: 'Sustentação', href: '/azure/#sustaining' },
        { label: 'Builds e pipelines', href: '/azure/#pipelines' },
        { label: 'Suporte 24/7', href: '/azure/#support' },
        { label: 'Contratação', href: '/engagements/' },
      ],
    },
    studio: {
      title: 'Vesta',
      links: [
        { label: 'Sobre', href: '/about/' },
        { label: 'Contato', href: '/contact/' },
        { label: 'Privacidade', href: '/privacy/' },
      ],
    },
    contact: {
      title: 'Contato',
      whatsapp: { label: `WhatsApp ${contact.whatsapp.display}`, text: waMessages.general },
      linkedin: { label: contact.linkedin.name, href: contact.linkedin.url },
      hours: contact.hours.label,
      offset: contact.hours.offsetLine,
    },
  },
  orbit: {
    caption: '4 Vesta · a 2,36 UA · órbita de 3,63 anos',
    /* names stay as keys; the displayed names are in src/i18n/ui.ts */
    bodies: en.footer.orbit.bodies,
  },
  buildLine: (performance: number, date: string): string =>
    `Desenhado, desenvolvido e mantido por Vinícius Magno em São Paulo. Esta página: desempenho ${performance} no Lighthouse para celular, medido em ${date}.`,
  motion: {
    on: 'Animação: ligada',
    off: 'Animação: desligada',
    ariaReduce: 'Reduzir animação',
    ariaRestore: 'Ligar animação',
  },
  backToTop: 'Voltar ao topo ↑',
};

/* ------------------------------------------------------------------ about */

export const about: typeof en.about = {
  seo: {
    title: 'Sobre · Vesta',
    description:
      'A Vesta é um engenheiro: Vinícius Magno, que cria sites e cuida de ambientes Azure. Formação, dados da empresa e como a Vesta trabalha.',
  },
  label: { index: null, name: 'Sobre' },
  h1: 'Um engenheiro responde por todo o trabalho.',
  lead: 'Vinícius Magno cria sites e cuida de ambientes Azure, pessoalmente.',
  bio: [
    'A maioria dos ambientes Azure pequenos é tocada por quem os montou, anos atrás, sem ninguém lendo a fatura. A Vesta é o contrário: um engenheiro responsável, toda mudança documentada, preço fixo por escrito.',
    'Vinícius é bacharel em Ciência da Computação pela Universidade Presbiteriana Mackenzie, em São Paulo, e trabalha com administração do Microsoft Azure, otimização de custos e operação em nuvem.',
    'Com um engenheiro só, nada se perde entre a revisão e a mudança. Quem lê a fatura é quem corrige.',
  ],
  howVestaWorks: {
    title: 'Como a Vesta trabalha',
    items: [
      'Primeiro, uma análise grátis. Depois, preço fixo.',
      'Quem conversa com você é quem faz o trabalho.',
      'Toda mudança tem motivo, risco e rollback, por escrito.',
      'Medido, não prometido: a economia vem da sua própria fatura, antes e depois.',
      'Duas frentes, um padrão: sites e sustentação em nuvem.',
    ],
  },
  hours: {
    title: 'Fuso horário',
    body: 'São Paulo segue o horário de Brasília (UTC−3). O atendimento é de segunda a sexta, das 9h às 18h.',
    hours: contact.hours.label,
  },
  companyFacts: {
    title: 'Dados da empresa',
    rows: [
      { label: 'Razão social', value: brand.legalName },
      { label: 'CNPJ', value: brand.cnpj },
      { label: 'Sede', value: 'São Paulo, Brasil' },
      { label: 'Contratos', value: 'Contrato formal em português' },
      { label: 'Pagamento', value: 'Pix (preferido), transferência, boleto ou cartão' },
    ],
  },
  theName: {
    title: 'O nome',
    text: 'O nome vem de 4 Vesta, o asteroide mais brilhante do céu e o único que às vezes se vê a olho nu. Heinrich Olbers o descobriu em 29 de março de 1807. Ele dá uma volta no Sol, entre Marte e Júpiter, a cada 3,63 anos.',
    closing: { text: 'Muito antes do asteroide, Vesta era a deusa romana do lar, cujo fogo nunca podia se apagar.', confirmed: en.about.theName.closing.confirmed },
    source: {
      ...en.about.theName.source,
      accessed: 'setembro de 2026',
      citation: 'NASA Science, "4 Vesta", acessado em setembro de 2026',
    },
  },
  more: {
    builder: { title: 'Um engenheiro só', keywords: ['Mudanças documentadas', 'Sem repasse'] },
    background: { title: 'Formação', keywords: ['Ciência da Computação', 'Mackenzie', 'Microsoft Azure'] },
    entity: { title: 'Pessoa jurídica', keywords: ['Vesta Consultoria', 'CNPJ'] },
    paperwork: { title: 'Contratos e pagamento', keywords: ['Em português', 'Pix', 'Cartão e boleto'] },
    overlap: { keywords: ['Horário de Brasília'] },
    story: { title: 'A história', keywords: ['Descoberto em 1807', 'Órbita de 3,63 anos', 'Deusa do lar'] },
    orbit: { title: 'A órbita, em escala', keywords: ['2,36 UA', '3,63 anos', 'De Marte a Júpiter'] },
  },
  asteroid: { name: '4 Vesta', dims: '572 × 557 × 446 km', mean: '≈ 525 km', hint: 'Arraste para girar' },
  sun: 'Sol',
  emailButton: 'Enviar um e-mail',
};

/* ---------------------------------------------------------------- contact */

export const contactPage: typeof en.contactPage = {
  seo: {
    title: 'Contato · Vesta',
    description:
      'Fale com Vinícius Magno no WhatsApp ou por e-mail sobre um site ou sustentação em nuvem. Análise inicial grátis. Seg–sex, 9h–18h, São Paulo.',
  },
  label: { index: null, name: 'Contato' },
  h1: 'Fale com o engenheiro que faz o trabalho.',
  lead: 'WhatsApp ou e-mail, direto com o Vinícius. Respostas de seg a sex, 9h–18h, horário de São Paulo (UTC−3).',
  email: { label: 'E-mail', write: 'Escrever um e-mail', copy: 'Copiar endereço', copied: 'Copiado' },
  panel: {
    label: 'WhatsApp',
    number: contact.whatsapp.display,
    quickStarts: [
      { id: 'website', label: 'Preciso de um site', text: waMessages.contact.website },
      { id: 'admin', label: 'Preciso de sustentação em nuvem', text: waMessages.contact.admin },
      { id: 'cost', label: 'Revisar meus custos no Azure', text: waMessages.contact.cost },
    ],
  },
  qr: {
    target: contact.whatsapp.url,
    caption: 'Escaneie para continuar no celular.',
  },
  helper: {
    title: 'Monte sua mensagem',
    fields: {
      business: { label: 'Nome da empresa' },
      currentUrl: { label: 'Site da empresa (opcional)', placeholder: 'suaempresa.com.br' },
      need: {
        legend: 'Do que você precisa',
        options: [
          { id: 'website', label: 'Site' },
          { id: 'admin', label: 'Administração' },
          { id: 'ops', label: 'Operação' },
          { id: 'cost', label: 'Custos no Azure' },
          { id: 'question', label: 'Uma dúvida' },
        ],
      },
      extra: { label: 'Algo mais' },
    },
    button: 'Abrir no WhatsApp',
    emailButton: 'Enviar por e-mail',
    preview: 'Sua mensagem',
    note: 'Nada é enviado à Vesta nem salvo. Cada botão abre o seu aplicativo com a mensagem pronta; você decide se envia.',
    message: contactHelperMessage,
  },
  include: {
    title: 'O que contar na primeira mensagem',
    items: [
      { index: '01', text: 'O que a empresa faz e onde' },
      { index: '02', text: 'O que roda no Azure, mais ou menos' },
      { index: '03', text: 'Seu gasto mensal com Azure, mais ou menos' },
      { index: '04', text: 'O que preocupa e se há algum prazo' },
    ],
  },
  linkedin: { title: 'LinkedIn', label: contact.linkedin.name, href: contact.linkedin.url },
  hours: { title: 'Horário', text: contact.hours.label, offset: contact.hours.offsetLine },
  company: {
    title: 'Empresa',
    rows: [
      { label: 'Razão social', value: brand.legalName },
      { label: 'CNPJ', value: brand.cnpj },
      { label: 'Sede', value: 'São Paulo, Brasil' },
    ],
  },
  configureLink: { label: 'Ou configure um site →', href: '/websites/#configure' },
  more: {
    include: { keywords: ['A empresa', 'O que roda', 'Gasto', 'Prazo'] },
    company: { keywords: ['CNPJ', 'São Paulo, Brasil'] },
  },
};

/* ------------------------------------------------------------------- work */

export const work: typeof en.work = {
  seo: {
    title: 'Projetos · Vesta',
    description:
      'A Vesta só publica trabalhos de clientes com permissão e números medidos. Há três vagas de cliente fundador abertas.',
  },
  label: { index: null, name: 'Projetos' },
  h1: 'Trabalhos de clientes, publicados com permissão.',
  lead: 'Cada case exige a permissão do cliente e números medidos. Há três vagas abertas para os primeiros projetos.',
  founding: {
    title: founding.title,
    cta: founding.cta,
  },
  concept: {
    title: 'Conceito 01 · Um estudo',
    label: 'Conceito · Empresa fictícia',
    text: 'Uma empresa de telhados fictícia em Austin, TX, e o site dela antes e depois de ser refeito. Não é trabalho para cliente.',
    link: { label: 'Abrir o estudo →', href: en.work.concept.link.href },
  },
  studies: {
    label: 'Estudos de conceito · Empresas fictícias',
    title: 'Cinco ramos, cinco sites refeitos.',
    lead: 'Empresas fictícias, problemas comuns. Cada estudo mostra o site antigo, o novo e como ele é feito.',
    open: 'Abrir o estudo',
    before: 'Antes',
    foundingMore: { title: 'Como funciona a vaga de fundador', keys: ['Preço reduzido', 'Case publicado'] },
  },
};

/* ------------------------------------------------------ live client sites */

/* English only for now (owner, dez/2026): the /work/ and /websites/ pages in
   Portuguese stay as they are. */
export const liveSites: typeof en.liveSites = null;

/* ------------------------------------------------------ /work/concept-01/ */

export const conceptPage: typeof en.conceptPage = {
  seo: {
    title: 'Conceito 01, um estudo · Vesta',
    description:
      'O Conceito 01 é um estudo da Vesta: uma empresa de telhados fictícia e o site dela, antes e depois de ser refeito. Não é trabalho para cliente.',
    noindex: true,
  },
  banner: 'Estudo de conceito. A Halden Roofing é uma empresa fictícia. Não é trabalho para cliente.',
  label: { index: null, name: 'Conceito 01' },
  h1: 'Halden Roofing, refeito.',
  lead: 'Um estudo da Vesta. A empresa é fictícia. Os problemas que ele mostra são comuns.',
  brief: {
    title: 'O briefing (fictício)',
    text: 'A Halden Roofing, empresa de telhados em Austin, TX, está refazendo um site de modelo pronto de 2016.',
  },
  before: { title: 'Antes', annotations: concept.annotations.before },
  after: { title: 'Depois', annotations: concept.annotations.after },
  layers: { title: 'As seis camadas' },
  pricing: {
    title: 'Como seria o preço',
    text: 'Este escopo seria um site completo, com preço definido depois de um orçamento grátis.',
    cta: { label: 'Pedir um orçamento no WhatsApp →', text: waMessages.pricing.complete },
  },
  study: {
    banner: (name: string) => `Estudo de conceito. A ${name} é uma empresa fictícia. Não é trabalho para cliente.`,
    seoTitle: (n: string) => `Conceito ${n}, um estudo · Vesta`,
    seoDescription: (niche: string, city: string) =>
      `Um estudo da Vesta: ${niche.toLowerCase()} em ${city}, um negócio fictício, e o site antes e depois de ser refeito. Não é trabalho para cliente.`,
    facts: { niche: 'Ramo', city: 'Cidade', domain: 'Domínio', phone: 'Telefone', status: 'Situação' },
    status: 'Fictícia',
    before: { kicker: 'O modelo antigo', title: 'Antes' },
    after: { kicker: 'Refeito pela Vesta', title: 'Depois' },
    findings: 'Achados',
    layers: { kicker: 'Como é feito', title: 'As seis camadas', more: 'O que cada camada faz' },
    pricing: {
      kicker: 'Preço',
      title: 'Como seria o preço',
      line: 'Preço definido depois de um orçamento grátis.',
      text: 'Este escopo seria um site completo. O preço sai de um orçamento grátis e é fechado por escrito antes de o trabalho começar.',
      cta: 'Pedir orçamento',
      mail: 'Ou escreva por e-mail',
    },
    next: { label: 'Próximo estudo', all: 'Os cinco estudos' },
  },
};

/* ---------------------------------------------------------------- privacy */

export const privacy: typeof en.privacy = {
  seo: {
    title: 'Privacidade · Vesta',
    description: 'O que este site coleta (estatísticas de visita pelo Google Analytics, só com a sua permissão) e como pedir à Vesta os seus dados.',
  },
  h1: 'Privacidade',
  updated: en.privacy.updated,
  updatedLabel: 'Atualizada em',
  indexTitle: 'Nesta página',
  clauses: [
    {
      id: 'who',
      title: 'Quem mantém este site',
      paragraphs: [`Este site é mantido pela ${brand.legalName}, CNPJ ${brand.cnpj}, com sede em São Paulo, Brasil.`],
      links: [],
    },
    {
      /* Keep in step with the English clause. */
      id: 'collects',
      title: 'O que este site coleta',
      paragraphs: [
        'Este site usa o Google Tag Manager e o Google Analytics para contar visitas e ver quais botões levam a uma conversa (por exemplo, um clique no WhatsApp ou no e-mail). Cookies de medição só são gravados se você aceitar no aviso; sem a sua permissão, o Google recebe apenas sinais sem cookies, com dados técnicos da visita. Quando a Vesta anuncia no Google Ads, a tag de conversão do Google Ads conta quais cliques em anúncio levaram a uma conversa, só com a sua permissão; não há remarketing nem personalização de anúncios, e nada do que você digita no configurador é enviado.',
        'A sua escolha fica guardada neste navegador e pode ser mudada a qualquer momento pelo botão abaixo.',
        'As fontes são servidas pelo próprio site, não por terceiros.',
      ],
      links: [{ label: 'Como o Google usa os dados ↗', href: en.privacy.clauses[1].links[0].href }],
    },
    {
      id: 'configurator',
      title: 'O configurador e o montador de mensagem',
      paragraphs: [
        'Os dois rodam inteiramente no seu navegador. Nada do que você digita é salvo ou enviado à Vesta.',
        'O botão abre o WhatsApp com a mensagem pronta. Nada é enviado até você apertar enviar lá.',
      ],
      links: [],
    },
    {
      id: 'third-parties',
      title: 'WhatsApp e LinkedIn',
      paragraphs: [
        'Os links para o WhatsApp e o LinkedIn abrem serviços de terceiros, com as próprias políticas de privacidade.',
        'As mensagens enviadas por lá são usadas só para responder e, se você contratar a Vesta, para entregar o projeto.',
      ],
      links: [
        { label: 'Política de privacidade do WhatsApp ↗', href: en.privacy.clauses[3].links[0].href },
        { label: 'Política de privacidade do LinkedIn ↗', href: en.privacy.clauses[3].links[1].href },
      ],
    },
    {
      id: 'hosting',
      title: 'Hospedagem',
      paragraphs: [
        'O site é hospedado no GitHub Pages. O GitHub pode guardar registros padrão de servidor, como endereço IP, navegador e página pedida, por segurança.',
      ],
      links: [{ label: 'Declaração de privacidade do GitHub ↗', href: en.privacy.clauses[4].links[0].href }],
    },
    {
      id: 'requests',
      title: 'Seus pedidos',
      paragraphs: [
        'Para saber o que a Vesta guarda sobre você, ou pedir correção ou exclusão, chame o Vinícius no WhatsApp ou no LinkedIn.',
      ],
      links: [
        { label: 'WhatsApp', href: contact.whatsapp.url },
        { label: 'LinkedIn ↗', href: contact.linkedin.url },
      ],
    },
  ],
};

/* -------------------------------------------------------------------- 404 */

/* GitHub Pages serves one 404.html: the default language, Portuguese. */
export const notFound: typeof en.notFound = {
  seo: {
    title: 'Página não encontrada · Vesta',
    description: 'Esta página não foi encontrada.',
    noindex: true,
  },
  numeral: '404',
  dimension: 'Rota não encontrada',
  text: 'Esta página não foi encontrada.',
  links: [
    { label: 'Início', href: '/' },
    { label: 'Criação de sites', href: '/websites/' },
    { label: 'Sustentação em nuvem', href: '/azure/' },
  ],
  cta: generalCta,
};

/* ------------------------------------------------------------------ legal */

export const legal: typeof en.legal = {
  privacyUrl: en.legal.privacyUrl,
  copyright: `© ${new Date().getFullYear()} ${brand.legalName} · CNPJ ${brand.cnpj} · ${brand.city}, ${brand.country}`,
};

/* ------------------------------------------------------ the home film */

export const film: typeof en.film = {
  menu: [
    { label: 'Criação de sites', href: '/websites/' },
    { label: 'Nuvem Azure', href: '/azure/' },
    { label: 'Contratação', href: '/engagements/' },
    { label: 'Sobre', href: '/about/' },
  ],
  calm: 'Ver sem movimento',
  moving: 'Ver com movimento',
  hint: 'Role a página',
  hero: {
    title: { a: 'Sites e nuvem Azure,', b: 'feitos por um engenheiro.' },
    lead: 'A Vesta cria sites para empresas e cuida de ambientes Microsoft Azure. Quem conversa com você é quem faz o trabalho.',
    cta: 'Fale com o Vinícius',
    more: 'Ver o que a Vesta faz',
  },
  sites: {
    title: { a: 'Sites feitos', b: 'sob medida.' },
    lead: 'Novos ou refeitos, com código próprio e prontos para o Google. A partir de R$\u00a0895, com domínio e hospedagem no primeiro ano.',
    more: { label: 'Ver criação de sites', href: '/websites/' },
  },
  page: { brand: 'Sua empresa', nav: ['Serviços', 'Sobre', 'Contato'], h1: 'Sua empresa,', h2: 'bem apresentada.', text: ['O que você faz, para quem', 'e como falar com você.'], button: 'WhatsApp' },
  fire: {
    title: { a: 'Um fogo que', b: 'não se apaga.' },
    lead: 'Na Roma antiga, Vesta era a deusa do lar, cujo fogo nunca podia se apagar. É com esse cuidado que a Vesta trata o seu Azure.',
  },
  cloud: {
    title: { a: 'Seu Azure', b: 'em ordem.' },
    more: { label: 'Ver sustentação em nuvem', href: '/azure/' },
  },
  steps: {
    title: { a: 'Da primeira mensagem', b: 'à entrega.' },
    items: [
      { title: 'Conversa', text: 'Você conta o que precisa pelo WhatsApp. Quem responde é o engenheiro que faria o trabalho.' },
      { title: 'Análise grátis', text: 'O orçamento do site ou a revisão, somente leitura, da fatura do Azure.' },
      { title: 'Preço por escrito', text: 'Escopo, prazo e valor combinados antes de o trabalho começar.' },
      { title: 'Entrega', text: 'O site no ar, nas suas contas, ou as mudanças no Azure documentadas, cada uma com caminho de volta.' },
    ],
  },
  engineer: {
    title: { a: 'Um engenheiro,', b: 'do começo ao fim.' },
    lead: 'Vinícius Magno é bacharel em Ciência da Computação pelo Mackenzie. Ele mesmo cria os sites e cuida dos ambientes Azure.',
    more: { label: 'Conheça o Vinícius', href: '/about/' },
  },
  start: {
    title: { a: 'Por onde', b: 'começar.' },
    groups: [
      {
        name: 'Sites, a partir de R$\u00a0895',
        rows: packages.map((p) => ({ name: p.name, text: p.tagline, value: p.daysLabel, href: '/websites/#pricing' })),
        more: { label: 'Estudos de sites', href: '/work/' },
      },
      {
        name: 'Nuvem Azure',
        rows: engagements.models.map((m) => ({ name: m.name, text: m.tagline, value: m.price, href: '/engagements/' })),
        more: { label: 'Como funciona a contratação', href: '/engagements/' },
      },
    ],
  },
  faq: {
    title: { a: 'Perguntas', b: 'frequentes.' },
    items: [faq[3], faq[4], faq[1], faq[5], cloudFaq[0], cloudFaq[1]],
  },
  contact: {
    title: { a: 'Envie algumas linhas.', b: 'Receba uma análise grátis.' },
    lead: homeFinale.body,
  },
  end: { line: 'Sites e nuvem Azure, feitos por um engenheiro.', cta: 'Falar no WhatsApp' },
};

/* ------------------------------------------------- the other pages' films */

const { titled } = en;

export const pages: typeof en.pages = {
  websites: {
    hero: titled(hero.h1, 'da sua empresa.'),
    problem: titled(problem.h2, 'deixam a desejar.'),
    rebuild: { a: 'Os três, resolvidos', b: 'em um projeto.' },
    layers: titled(build.h2, 'de um site.'),
    stance: { a: 'Anúncio é aluguel.', b: 'O site é seu.' },
    visibility: titled(visibility.h2, 'pelo que você faz.'),
    pricing: titled(pricing.h2, 'Um orçamento grátis.'),
    configure: titled(configure.h2, 'o seu site.'),
    process: titled(process.h2, 'ao lançamento.'),
    contact: titled(finale.h2, 'Receba um orçamento grátis.'),
    live: { a: '', b: '' },
    more: 'Ver pacotes',
    details: 'Comparar os três',
    end: 'Sites à altura da sua empresa.',
  },
  azure: {
    hero: titled(azurePage.h1, 'no Microsoft Azure.'),
    cta: 'Revisão de custos grátis',
    more: 'Ver os seis serviços',
    problem: titled(cloudProblem.h2, 'sem ninguém ver.'),
    stance: { a: 'A nuvem cobra por hora.', b: 'Alguém precisa cuidar.' },
    pillars: titled(pillars.h2, 'que a Microsoft publica.'),
    catalog: titled(catalog.page.h2, 'um engenheiro.'),
    review: { a: 'O que a revisão grátis', b: 'entrega.' },
    costs: { a: 'O que uma revisão', b: 'costuma achar.' },
    costsHead: ['Achado', 'Antes', 'Depois'],
    method: titled(method.h2, 'manter.'),
    stanceMore: { a: 'Com ou sem', b: 'a sua equipe.' },
    contact: titled(cloudFinale.h2, 'Receba uma revisão de custos grátis.'),
    next: { label: 'Ver as formas de contratar', href: '/engagements/' },
    end: 'Sustentação em nuvem no Microsoft Azure, com um engenheiro.',
  },
  engagements: {
    hero: titled(engagementsPage.h1, 'Antes, uma revisão grátis.'),
    more: 'Ver as três',
    models: [
      { a: 'Revisão de custos,', b: 'grátis.' },
      { a: 'Projeto de otimização,', b: 'com preço fixo.' },
      { a: 'Operação gerenciada,', b: 'todo mês.' },
    ],
    includes: { a: 'O que cada uma', b: 'inclui.' },
    terms: { a: 'Condições', b: 'por escrito.' },
    end: 'Tudo começa por uma revisão grátis, somente leitura.',
  },
  about: {
    hero: titled(about.h1, 'por todo o trabalho.'),
    more: 'De onde vem o nome',
    name: { a: 'O nome vem', b: 'de um asteroide.' },
    nameLead: '4 Vesta é o asteroide mais brilhante do céu e o único que às vezes se vê a olho nu. Heinrich Olbers o descobriu em 29 de março de 1807.',
    size: 'Tamanho',
    orbit: { a: 'Uma volta no Sol', b: 'a cada 3,63 anos.' },
    orbitLead: 'Ele passa entre Marte e Júpiter, a 2,36 UA do Sol. Uma UA é a distância média da Terra ao Sol.',
    fire: { a: 'E da deusa', b: 'do fogo do lar.' },
    bio: { a: 'Quem lê a fatura', b: 'é quem corrige.' },
    works: { a: 'Como a Vesta', b: 'trabalha.' },
    facts: { a: 'Dados', b: 'da empresa.' },
    record: { a: 'Experiência', b: 'à vista.' },
    end: 'Um engenheiro responde por todo o trabalho.',
  },
  contact: {
    hero: titled(contactPage.h1, 'que faz o trabalho.'),
    cta: 'Abrir o WhatsApp',
    starts: { a: 'Comece', b: 'por uma linha.' },
    helper: { a: 'Ou monte', b: 'a sua mensagem.' },
    details: { a: 'Horário', b: 'e dados.' },
    end: 'Quem responde é o engenheiro que faz o trabalho.',
  },
  work: {
    hero: titled(work.studies.title, 'cinco sites refeitos.'),
    more: 'Ver o primeiro estudo',
    clients: titled(work.h1, 'publicados com permissão.'),
    clientsLead: work.lead,
    founding: titled(founding.title, 'três vagas.'),
    all: 'Os cinco estudos',
    contact: titled(finale.h2, 'Receba um orçamento grátis.'),
    end: 'Sites à altura da sua empresa.',
  },
  study: {
    emphasis: ['refeito.', 'refeita.'],
    before: { a: 'O modelo', b: 'antigo.' },
    after: { a: 'Refeito', b: 'pela Vesta.' },
    layers: { a: 'As seis', b: 'camadas.' },
    brief: { a: 'O briefing,', b: 'também fictício.' },
    pricing: { a: 'Como seria', b: 'o preço.' },
    next: { a: 'Os outros', b: 'estudos.' },
  },
  notFound: { a: 'Esta página', b: 'não foi encontrada.' },
};
