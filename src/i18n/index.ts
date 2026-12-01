/**
 * The one place that decides what a page says. Components call
 * `useI18n(Astro.url)` instead of importing src/data/site directly; the URL
 * (/en/… is English) picks the language, so no prop has to be passed down.
 *
 * Build time only: client scripts never import this (they read their strings
 * from data attributes and JSON blocks, as before).
 */
import * as siteEn from '../data/site';
import * as sitePt from '../data/site.pt';
import { concepts as conceptsEn, type Concept, type ConceptId } from '../data/concepts';
import { halden } from '../data/concepts/halden';
import { dental, dentalArt } from '../data/concepts/dental';
import { restaurant, ombra } from '../data/concepts/restaurant';
import { law, lawDrawing } from '../data/concepts/law';
import { fitness, fitnessPlate } from '../data/concepts/fitness';
import * as conceptsPt from '../data/concepts/pt';
import { formatDate, url } from '../lib/url';
import { locales, localeOf, localizePath, type Locale } from './config';
import { ui } from './ui';

export * from './config';

/** Every language mirrors the English module (checked by `npm run check`). */
export type Copy = typeof siteEn;
const copy: Record<Locale, Copy> = { en: siteEn, pt: sitePt };

/** Same shape, any words: for the `as const` string sets of the drawings. */
type Words<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends readonly (infer U)[]
      ? readonly Words<U>[]
      : T extends object
        ? { readonly [K in keyof T]: Words<T[K]> }
        : T;

interface Art {
  halden: Concept;
  dental: Concept;
  restaurant: Concept;
  law: Concept;
  fitness: Concept;
  dentalArt: Words<typeof dentalArt>;
  ombra: Words<typeof ombra>;
  lawDrawing: Words<typeof lawDrawing>;
  fitnessPlate: Words<typeof fitnessPlate>;
}

const art: Record<Locale, Art> = {
  en: { halden, dental, restaurant, law, fitness, dentalArt, ombra, lawDrawing, fitnessPlate },
  pt: conceptsPt,
};

const concepts: Record<Locale, readonly Concept[]> = {
  en: conceptsEn,
  pt: [conceptsPt.halden, conceptsPt.dental, conceptsPt.restaurant, conceptsPt.law, conceptsPt.fitness],
};

export function useI18n(pageUrl: URL) {
  const locale = localeOf(pageUrl);
  const list = concepts[locale];
  return {
    locale,
    info: locales[locale],
    /** The copy: same names as src/data/site. */
    t: copy[locale],
    ui: ui[locale],
    art: art[locale],
    concepts: list,
    /** Unknown ids fall back to Concept 01, as getConcept() does. */
    getConcept: (id: ConceptId | string = 'halden'): Concept => list.find((c) => c.id === id) ?? list[0],
    /** url() for this language: English pages gain /en, then BASE_PATH. */
    href: (path: string): string => url(localizePath(path, locale)),
    /** Long date in this language. */
    date: (value: Date | string): string => formatDate(value, locales[locale].format),
    /** For strings that live next to a drawing: both versions in place. */
    pick: <T>(en: T, pt: Words<T>): T => (locale === 'pt' ? (pt as T) : en),
  };
}
