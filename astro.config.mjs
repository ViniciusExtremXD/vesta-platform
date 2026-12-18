// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages serves a project site from /<repo>/. On the custom domain
// (vesta-consult.com.br) BASE_PATH is empty. The deploy workflow sets both.
const BASE_PATH = process.env.BASE_PATH || '';
const SITE = process.env.SITE_URL || 'https://vesta-consult.com.br';

export default defineConfig({
  site: SITE,
  base: BASE_PATH || undefined,
  trailingSlash: 'always',
  output: 'static',
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      // noindex pages (404, fictional concept studies, labs) stay out of the sitemap
      filter: (page) => !/\/(404|lab\/|work\/concept-)/.test(page),
      // Portuguese at the root, English under /en/ (src/i18n/config.ts)
      i18n: { defaultLocale: 'pt', locales: { pt: 'pt-BR', en: 'en' } },
    }),
  ],
  image: {
    responsiveStyles: true,
  },
  // One self-hosted variable family (Mona Sans, SIL OFL): wdth 75–125 and
  // wght 200–900 in a single latin file. Display type runs at wdth 115, text at
  // 100, and the Stance statement scrubs the width axis live.
  fonts: [
    {
      name: 'Mona Sans',
      cssVariable: '--font-sans',
      provider: fontProviders.google(),
      weights: ['200 900'],
      styles: ['normal'],
      subsets: ['latin'],
      display: 'swap',
      fallbacks: ['Arial', 'Helvetica Neue', 'sans-serif'],
      options: { experimental: { variableAxis: { wdth: [['75', '125']] } } },
    },
    // The emphasis in the home film's titles (src/components/film/).
    {
      name: 'Instrument Serif',
      cssVariable: '--font-serif',
      provider: fontProviders.google(),
      weights: [400],
      styles: ['italic'],
      subsets: ['latin'],
      display: 'swap',
      fallbacks: ['Georgia', 'serif'],
    },
  ],
  devToolbar: { enabled: false },
});
