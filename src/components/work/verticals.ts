/**
 * Industry labels for case studies and /industries/[slug]/.
 *
 * TODO_SITE: site.ts no longer exports `verticals` (the old paid-traffic
 * vertical list was removed in the rewrite). Until the owner confirms an
 * industries list, labels come from this map, falling back to the slug in
 * sentence case ("home-services" → "Home services"). Move this into site.ts
 * (e.g. `industries: { slug, label, h1, lead }[]`) when the first confirmed
 * case lands.
 */
export const TODO_SITE_VERTICAL_LABELS: Record<string, string> = {
  hvac: 'HVAC',
  roofing: 'Roofing',
  dental: 'Dental',
  legal: 'Legal',
  'home-services': 'Home services',
};

const VERTICAL_LABELS_PT: Record<string, string> = {
  hvac: 'Climatização',
  roofing: 'Telhados',
  dental: 'Odontologia',
  legal: 'Advocacia',
  'home-services': 'Serviços residenciais',
};

export function verticalLabel(slug: string, locale: 'pt' | 'en' = 'pt'): string {
  const known = (locale === 'pt' ? VERTICAL_LABELS_PT : TODO_SITE_VERTICAL_LABELS)[slug];
  if (known) return known;
  const words = slug.replace(/[-_]+/g, ' ').trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/**
 * TODO_SITE: /industries/[slug]/ copy. The old page sold "businesses that
 * buy traffic" (the retired paid-traffic positioning), so it is rewritten
 * here in the current voice. Move into site.ts with the list above.
 */
const INDUSTRY_EN = {
  seoTitle: (label: string) => `${label} websites · Vesta`,
  seoDescription: (label: string) =>
    `High-end websites for ${label.toLowerCase()} businesses, built by Vesta at fixed prices from $500. Measured case studies from the same industry.`,
  h1: (label: string) => `Websites for ${label.toLowerCase()} businesses.`,
  lead: 'The same packages and the same fixed prices. The case studies below were measured, and each number carries its tool and date.',
  casesTitle: 'Case studies',
  pricesTitle: 'Prices',
  pricesLink: { label: 'See every package', href: '/websites/#pricing' },
};

/** TODO_SITE: /work/ and case-page strings not in site.ts. */
const CASES_EN = {
  /** /work/ section title above confirmed cases (renders only when one exists). */
  listTitle: 'Client work',
  /** Case page field labels. */
  measured: 'Measured',
  problem: 'Problem',
  built: 'What was built',
  liveSite: 'Live site ↗',
  launched: 'Launched',
  before: 'Before',
  after: 'After',
  tool: 'Tool and date',
  back: 'All work',
  coverAlt: (client: string) => `${client}: the page Vesta built`,
};

/* Portuguese: no price in the description (the English one quotes an old
   "from $500"). Case texts themselves come from src/content/cases. */
const INDUSTRY_PT: typeof INDUSTRY_EN = {
  seoTitle: (label) => `Sites para ${label.toLowerCase()} · Vesta`,
  seoDescription: (label) =>
    `Sites para empresas de ${label.toLowerCase()}, feitos pela Vesta. Cases medidos do mesmo ramo.`,
  h1: (label) => `Sites para empresas de ${label.toLowerCase()}.`,
  lead: 'Os mesmos pacotes. Os cases abaixo foram medidos, e cada número traz a ferramenta e a data.',
  casesTitle: 'Cases',
  pricesTitle: 'Preços',
  pricesLink: { label: 'Ver todos os pacotes', href: '/websites/#pricing' },
};

const CASES_PT: typeof CASES_EN = {
  listTitle: 'Trabalhos para clientes',
  measured: 'Medido',
  problem: 'Problema',
  built: 'O que foi feito',
  liveSite: 'Site no ar ↗',
  launched: 'Lançado em',
  before: 'Antes',
  after: 'Depois',
  tool: 'Ferramenta e data',
  back: 'Todos os projetos',
  coverAlt: (client) => `${client}: a página feita pela Vesta`,
};

export const industryCopy = (locale: 'pt' | 'en') => (locale === 'pt' ? INDUSTRY_PT : INDUSTRY_EN);
export const casesCopy = (locale: 'pt' | 'en') => (locale === 'pt' ? CASES_PT : CASES_EN);
