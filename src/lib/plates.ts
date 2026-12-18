/**
 * Pictures of the films. The studies' plates are photographed from their
 * drawings by scripts/plate-shots.mjs; the stills of each film (the first
 * screen, and the chapters of the plain page) by scripts/film-stills.mjs.
 */
import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import type { Locale } from '../i18n';

const plates = import.meta.glob<{ default: ImageMetadata }>('../assets/film/plates/*.webp', { eager: true });
const stills = import.meta.glob<{ default: ImageMetadata }>('../assets/film/stills/*.webp', { eager: true });

export type PlatePart = 'before' | 'after' | 'l1' | 'l2' | 'l3' | 'l4' | 'l5' | 'l6';
export const LAYERS: PlatePart[] = ['l1', 'l2', 'l3', 'l4', 'l5', 'l6'];

export function plate(id: string, locale: Locale, part: PlatePart): ImageMetadata {
  const hit = plates[`../assets/film/plates/${id}-${locale}-${part}.webp`];
  if (!hit) throw new Error(`Missing plate ${id}-${locale}-${part}: run scripts/plate-shots.mjs`);
  return hit.default;
}

/** Undefined until scripts/film-stills.mjs has run for a new film. */
export const still = (name: string): ImageMetadata | undefined => stills[`../assets/film/stills/${name}.webp`]?.default;

/** URLs for the scene's slabs: a smaller one for phones. */
export const slabs = (list: ImageMetadata[]): Promise<{ s: string; l: string }[]> =>
  Promise.all(
    list.map(async (src) => ({
      s: (await getImage({ src, width: 800, format: 'webp', quality: 74 })).src,
      l: (await getImage({ src, width: 1340, format: 'webp', quality: 80 })).src,
    }))
  );
