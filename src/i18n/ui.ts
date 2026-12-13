/**
 * Small strings that live in components rather than in src/data/site.ts
 * (aria-labels, generated captions, number formats, JSON-LD names), both
 * languages side by side. `pt` is typed against `en`: nothing can be missed.
 */
import type { Locale } from './config';

/** "2.36" → "2,36" for Portuguese; whole numbers are unchanged. */
const comma = (s: string) => s.replace(/(\d)\.(\d)/g, '$1,$2');

const en = {
  language: 'Language',
  primaryNav: 'Primary',
  menuNav: 'Menu',
  focusList: 'Focus',
  /** Screen readers, between a finding's before and after. */
  now: ', now ',
  /** Price on the pricing dial. */
  money: (n: number) => `$${n.toLocaleString('en-US')}`,
  /** Said before the dial figure when the price is "from" (Portuguese). */
  from: 'from',
  decimal: (s: string) => s,
  /** Astronomical unit and the planets of the orbit diagrams. */
  au: 'AU',
  bodies: { Mars: 'Mars', '4 Vesta': '4 Vesta', Jupiter: 'Jupiter' } as Record<string, string>,
  /** Typesetting: one-letter words never end a line. */
  shortWords: /(^|\s)([AaI])\s+/g,
  cityTime: (city: string) => `${city} time`,
  visibility: {
    panelAria: (query: string) =>
      `Illustration: a search for "${query}". The result for Halden Roofing, a fictional business, goes from a page called "Home" to a clear title, description, opening hours, questions, a map listing, a speed check and tracked calls.`,
    query: 'Query',
    lighthouse: 'Lighthouse, mobile',
    thisPage: (date: string) => `This page · ${date}`,
  },
  process: { tabs: 'Timeline by package', detail: 'Milestone detail' },
  build: {
    pick: { label: 'Take apart another business', prev: 'Previous business', next: 'Next business' },
    hint: 'Scroll, or pick a layer',
    steps: 'Go to a layer',
    caption: (c: { id: string; number: string; niche: string }) =>
      `Concept ${c.number} is a study by Vesta for a fictional ${c.niche.toLowerCase()}. It is not client work.`,
  },
  work: { clientWork: 'Client work', conceptMail: (niche: string) => `Website analysis · ${niche}` },
  /** LGPD notice (CookieNotice.astro) and the button on the privacy page. */
  cookie: {
    label: 'Cookie notice',
    text: 'Visits and ad results are measured with Google Analytics and Google Ads only if you allow it. No remarketing.',
    more: 'Learn more',
    reject: 'Decline',
    accept: 'Accept',
    change: 'Change my cookie choice',
  },
  /** 404: the links under the number. */
  whereToGo: 'Where to go',
  ld: {
    areaServed: ['United States', 'Worldwide'],
    currency: 'USD',
    university: 'Mackenzie Presbyterian University',
    engagements: (name: string) => `${name} Azure engagements`,
    serviceType: 'Microsoft Azure administration and cost optimization',
    packages: (name: string) => `${name} website packages`,
  },
};

const ptNiche: Record<string, string> = {
  halden: 'uma empresa de telhados fictícia',
  dental: 'uma clínica odontológica fictícia',
  restaurant: 'um restaurante fictício',
  law: 'um escritório de advocacia fictício',
  fitness: 'uma academia fictícia',
};

const pt: typeof en = {
  language: 'Idioma',
  primaryNav: 'Principal',
  menuNav: 'Menu',
  focusList: 'Foco',
  now: ', agora ',
  /* a non-breaking space keeps "R$" with its number */
  money: (n) => `R$\u00a0${n.toLocaleString('pt-BR')}`,
  from: 'a partir de',
  decimal: comma,
  au: 'UA',
  bodies: { Mars: 'Marte', '4 Vesta': '4 Vesta', Jupiter: 'Júpiter' },
  shortWords: /(^|\s)([AaOoEeÉé])\s+/g,
  cityTime: (city) => `horário de ${city}`,
  visibility: {
    panelAria: (query) =>
      `Ilustração: uma busca por "${query}". O resultado da Halden Roofing, uma empresa fictícia, passa de uma página chamada "Início" para um título claro, descrição, horário de funcionamento, perguntas, ficha no mapa, teste de velocidade e ligações medidas.`,
    query: 'Busca',
    lighthouse: 'Lighthouse, celular',
    thisPage: (date) => `Esta página · ${date}`,
  },
  process: { tabs: 'Cronograma por pacote', detail: 'Detalhe da etapa' },
  build: {
    pick: { label: 'Desmonte outro negócio', prev: 'Negócio anterior', next: 'Próximo negócio' },
    hint: 'Role ou escolha',
    steps: 'Ir para uma camada',
    caption: (c) => `O Conceito ${c.number} é um estudo da Vesta para ${ptNiche[c.id]}. Não é trabalho para cliente.`,
  },
  work: { clientWork: 'Trabalhos para clientes', conceptMail: (niche) => `Orçamento · ${niche}` },
  cookie: {
    label: 'Aviso de cookies',
    text: 'As visitas e os resultados dos anúncios só são medidos pelo Google Analytics e pelo Google Ads se você permitir. Sem remarketing.',
    more: 'Saiba mais',
    reject: 'Recusar',
    accept: 'Aceitar',
    change: 'Mudar minha escolha de cookies',
  },
  whereToGo: 'Para onde ir',
  ld: {
    areaServed: ['Brasil', 'Mundo todo'],
    currency: 'BRL',
    university: 'Universidade Presbiteriana Mackenzie',
    engagements: (name) => `Formas de contratar a ${name} para Azure`,
    serviceType: 'Administração e otimização de custos do Microsoft Azure',
    packages: (name) => `Pacotes de sites da ${name}`,
  },
};

export const ui: Record<Locale, typeof en> = { en, pt };
