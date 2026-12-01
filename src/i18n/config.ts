/**
 * Locales and URL rules. No copy here: the words live in src/data/site.ts
 * (English) and src/data/site.pt.ts (Brazilian Portuguese).
 *
 * Brazilian Portuguese is the default and lives at the root. English mirrors
 * the site under /en/: each page there is a few-line wrapper in src/pages/en/
 * that renders the root page, and the components pick their copy from the
 * URL (src/i18n/index.ts).
 */
export type Locale = 'pt' | 'en';

export interface LocaleInfo {
  /** <html lang>, also hreflang. */
  lang: string;
  ogLocale: string;
  /** Path prefix, '' for the default locale. */
  prefix: string;
  /** BCP 47 tag for dates and numbers. */
  format: string;
  ogImage: string;
  /** Switcher text and the language's own name. */
  short: string;
  name: string;
}

export const defaultLocale: Locale = 'pt';

/** In switcher and hreflang order: PT | EN. */
export const locales: Record<Locale, LocaleInfo> = {
  pt: { lang: 'pt-BR', ogLocale: 'pt_BR', prefix: '', format: 'pt-BR', ogImage: '/og/default.png', short: 'PT', name: 'Português' },
  en: { lang: 'en', ogLocale: 'en_US', prefix: '/en', format: 'en-US', ogImage: '/og/default-en.png', short: 'EN', name: 'English' },
};

export const localeIds = Object.keys(locales) as Locale[];

/**
 * Pages that exist in both languages (every page except the 404). A new page
 * needs its wrapper in src/pages/en/ and, if it is not covered here, a line.
 */
const mirrored: RegExp[] = [
  /^\/$/,
  /^\/(azure|engagements|websites|about|contact|privacy|work)\/$/,
  /^\/work\/[^/]+\/$/,
  /^\/industries\/[^/]+\/$/,
];

const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

/** Astro.url.pathname without BASE_PATH: '/repo/en/about/' → '/en/about/'. */
function stripBase(pathname: string): string {
  return BASE && pathname.startsWith(BASE) ? pathname.slice(BASE.length) || '/' : pathname;
}

export function localeOf(url: URL): Locale {
  return /^\/en(\/|$)/.test(stripBase(url.pathname)) ? 'en' : defaultLocale;
}

/** The page's path without BASE_PATH and /en: the same in both languages. */
export function neutralPath(url: URL): string {
  const p = stripBase(url.pathname).replace(/^\/en(?=\/|$)/, '') || '/';
  return p.endsWith('/') ? p : `${p}/`;
}

export const isTranslated = (path: string): boolean => mirrored.some((re) => re.test(path));

/**
 * Points an internal, root-absolute href at that page in `locale`
 * ('/azure/#aks' → '/en/azure/#aks'). External links, mailto:, tel:, bare
 * #anchors and files come back unchanged.
 */
export function localizePath(href: string, locale: Locale): string {
  const { prefix } = locales[locale];
  if (!prefix || !href.startsWith('/') || href.startsWith('//')) return href;
  const cut = href.search(/[?#]/);
  const path = cut < 0 ? href : href.slice(0, cut);
  return isTranslated(path) ? `${prefix}${href}` : href;
}

/** Where the language switcher goes from `path`: the same page, or the home. */
export function switchPath(path: string, to: Locale): string {
  return localizePath(isTranslated(path) ? path : '/', to);
}
