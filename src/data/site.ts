/* =========================================================================
   Vesta · site copy and data (single source)

   Every word the site renders lives in this file. Components import from
   here and never hard-code copy. Source: the flagship build spec
   (§5 home, §7 inner pages, §8 content decisions, §9 voice rules).

   Conventions
   - `confirmed: false` means "do not render". It is the owner's to-do list,
     not content. Filter lists with `confirmedOnly()`.
   - LABEL-style strings (section names, units, table labels, tags) are stored
     in sentence case. CSS uppercases them (§2.3), so screen readers, SEO and
     the verify gate read normal text.
   - Ranges use an en dash with no spaces: $500–$700, 5–7, Mon–Fri.
   - Voice: the actor is "Vesta" or "Vinícius". No first-person plural anywhere,
     WhatsApp prefills included. No gendered pronouns for the founder.
   - No live clocks anywhere (owner decision). Hours are always the static
     `contact.hours.label`.
   - Two fronts of equal weight, one brand: website creation and cloud
     operations on Azure. The home page (/) shows both on the first screen:
     the hero (`homeHero`) with one card per front and the founder's face,
     the two fronts side by side (`fronts`), three doors and the close
     (`homeFinale`). The detail lives on its own page: /websites/ (the
     website studio), /azure/ (cloud services, review, method),
     /engagements/ (how to start, FAQ) and /about/. Exports for the cloud
     front are prefixed `cloud`; the unprefixed hero/problem/services/...
     exports are the website studio's and render on /websites/.
   - Voice: executive. Short, factual sentences; no wordplay, no hype.
   - Brazilian Portuguese is the default language of the site: site.pt.ts
     mirrors this file for the root pages; this file serves /en/.
   - Internal links are root-absolute ("/about/", "/websites/#pricing") so they work
     from every page. Pass every href through `url()` from src/lib/url.ts so
     the GitHub Pages base path is applied. Hrefs that start with "#" are
     home-page-only anchors.
   - WhatsApp links: store the prefill text (`text`), build the href with
     `wa(text)` or the WaLink component.
   ========================================================================= */

/* ------------------------------------------------------------ shared types */

/** Anything that renders only when the owner has confirmed it. */
export interface Flagged {
  text: string;
  confirmed: boolean;
}

export interface Link {
  label: string;
  href: string;
}

/** A WhatsApp call to action: the visible label plus the prefilled message. */
export interface WaCta {
  label: string;
  /** Prefilled message. Build the href with `wa(text)`. */
  text: string;
}

/**
 * Section label row (§4 "Section heading"): livery stripe, numeral, name.
 * `index` is null on inner pages, which show the name only.
 */
export interface SectionLabel {
  index: string | null;
  name: string;
}

export interface Seo {
  title: string;
  description: string;
  noindex?: boolean;
}

/** A label/value row for hairline tables and fact lists. */
export interface Fact {
  label: string;
  value: string;
}

export type PackageId = 'landing' | 'google' | 'complete';

/** The fields of src/data/measurements.json that copy templates read. */
export interface Measurements {
  performance: number;
  accessibility: number;
  bestPractices: number;
  seo: number;
  lcpMs: number;
  tbtMs: number;
  cls: number;
  transferKb: number;
  requests: number;
  tool: string;
  date: string;
}

/** Keeps only the items the owner has confirmed. */
export function confirmedOnly<T extends { confirmed: boolean }>(items: readonly T[]): T[] {
  return items.filter((item) => item.confirmed);
}

/* ------------------------------------------------------------------ brand */

export interface Brand {
  name: string;
  legalName: string;
  cnpj: string;
  city: string;
  /** State code, for the JSON-LD address. */
  region: string;
  country: string;
  /** ISO country code, for the JSON-LD address. */
  countryCode: string;
  /** Brand line: OG image, meta tagline, footer. */
  tagline: string;
  /** Home meta description (§8.3). Also the JSON-LD description. */
  description: string;
  /** Home <title> and meta description (§8.3). */
  seo: Seo;
  /** Text on the generated OG image (scripts/gen-og.mjs). */
  og: { headline: string; sub: string };
  /** Values for the ProfessionalService JSON-LD in Base.astro. */
  schema: { priceRange: string; areaServed: string };
}

export const brand: Brand = {
  name: 'Vesta',
  legalName: 'Vesta Consultoria',
  cnpj: '61.465.539/0001-00',
  city: 'São Paulo',
  region: 'SP',
  country: 'Brazil',
  countryCode: 'BR',
  tagline: 'Website creation and cloud operations.',
  description:
    'Vesta builds websites for businesses and runs Microsoft Azure environments: administration, cost reduction, AKS, pipelines and 24/7 support. Every project starts with a free analysis.',
  seo: {
    title: 'Vesta — Website creation and cloud operations on Azure',
    description:
      'Business websites and Microsoft Azure operations by Vinícius Magno: administration, cost reduction, AKS and 24/7 support. Free first analysis.',
  },
  og: {
    headline: 'Website creation and cloud operations.',
    sub: 'Websites · Azure operations · One engineer',
  },
  schema: {
    /** The website packages, Launch to Pro (fixed prices). The Azure work is
        scoped after the free review, so it adds no range of its own. */
    priceRange: '$1,200–$3,400',
    areaServed: 'US, worldwide',
  },
};

/* ---------------------------------------------------------------- founder */

export const founder = {
  name: 'Vinícius Magno',
  firstName: 'Vinícius',
  role: 'Founder',
  /** The practice, as it reads under the name and in the Person JSON-LD jobTitle. */
  title: 'Website creation and Azure cloud operations',
  /** Person JSON-LD knowsAbout. Only what the owner has stated as the practice. */
  knowsAbout: [
    'Web development',
    'Microsoft Azure',
    'Azure administration',
    'Azure Kubernetes Service (AKS)',
    'CI/CD pipelines',
    'Cloud cost optimization',
    'FinOps',
    'Operational excellence',
    'Azure Well-Architected Framework',
  ],
  education: 'B.S. Computer Science, Mackenzie Presbyterian University',
  location: 'São Paulo, Brazil · UTC−3',
  /** Portrait (src/assets/vinicius-magno.jpg). Confirmed by the owner. */
  portrait: {
    confirmed: true,
    alt: 'Vinícius Magno, founder of Vesta',
  },
};

/* ---------------------------------------------------------------- contact */

export const contact = {
  whatsapp: {
    display: '+55 11 94372-7310',
    e164: '5511943727310',
    /** Generic link without a prefill (QR code on /contact/). */
    url: 'https://wa.me/5511943727310',
    confirmed: true,
  },
  linkedin: {
    url: 'https://www.linkedin.com/in/vinicius-magno-vesta/',
    /** Short link label used next to CTAs. */
    label: 'LinkedIn ↗',
    /** Longer label used in the footer contact column. */
    name: 'LinkedIn · Vinícius Magno',
    confirmed: true,
  },
  /** Not rendered anywhere until confirmed. */
  email: {
    address: 'vima8251273@gmail.com',
    /** Subject line for mailto: links. */
    subject: 'Website or cloud operations',
    label: 'Email',
    confirmed: true,
  },
  /** Calendly and any booking widget stay hidden until confirmed. */
  booking: {
    confirmed: false,
  },
  /** Static working hours. There are no live clocks on the site. */
  hours: {
    label: 'Mon–Fri, 9:00–18:00 São Paulo time (UTC−3)',
    short: 'Mon–Fri, 9:00–18:00',
    utcOffset: 'UTC−3',
    /** Footer line (§5.13). */
    offsetLine: 'São Paulo · UTC−3 · 1–2 hours ahead of New York',
  },
};

/* ------------------------------------------------------------- tracking */

/**
 * Google Tag Manager container and Search Console verification. Empty
 * strings render nothing. Conversions are pushed to window.dataLayer by
 * src/scripts/track.ts (whatsapp_click, email_click, build_sheet_send,
 * example_view, detail_open) and configured as GA4 events inside GTM.
 */
export const tracking = {
  gtmId: 'GTM-WLZCG4FQ',
  searchConsoleToken: '',
};

/** mailto: link to the professional address, with an optional subject and body. */
export function mail(subject: string = contact.email.subject, body = ''): string {
  const q = [`subject=${encodeURIComponent(subject)}`, body ? `body=${encodeURIComponent(body)}` : ''].filter(Boolean).join('&');
  return `mailto:${contact.email.address}?${q}`;
}

/** Builds a WhatsApp link with a prefilled message (§4 WaLink). */
export function wa(text: string): string {
  return `https://wa.me/${contact.whatsapp.e164}?text=${encodeURIComponent(text)}`;
}

/* ---------------------------------------------------------------- sources */

export interface Source {
  publisher: string;
  title: string;
  /** Year of publication, when the source has one. */
  year: number | null;
  /** When the page was read, for undated help pages. */
  accessed: string | null;
  url: string;
  /** Link text as rendered. */
  citation: string;
}

/** Every external source the site cites (§8.1), one entry each. */
export const sources: { deloitte: Source; googleLocalRanking: Source; wellArchitected: Source } = {
  deloitte: {
    publisher: 'Deloitte Digital',
    title: 'Milliseconds Make Millions',
    year: 2020,
    accessed: null,
    url: 'https://www.deloitte.com/ie/en/services/consulting/research/milliseconds-make-millions.html',
    citation: 'Deloitte Digital, "Milliseconds Make Millions", 2020',
  },
  googleLocalRanking: {
    publisher: 'Google Business Profile Help',
    title: 'Tips to improve your local ranking on Google',
    year: null,
    accessed: 'September 2026',
    url: 'https://support.google.com/business/answer/7091',
    citation: 'Google Business Profile Help, "Tips to improve your local ranking on Google", accessed September 2026',
  },
  wellArchitected: {
    publisher: 'Microsoft Learn',
    title: 'Azure Well-Architected Framework pillars',
    year: null,
    accessed: 'October 2026',
    url: 'https://learn.microsoft.com/en-us/azure/well-architected/pillars',
    citation: 'Microsoft Learn, "Azure Well-Architected Framework pillars", accessed October 2026',
  },
};

/* ------------------------------------------------------ WhatsApp prefills */

/** Configurator state (§5.8). Empty strings mean "not given". */
export interface ConfigSelection {
  packageId: PackageId;
  start: 'new' | 'rebuild';
  currentUrl: string;
  care: boolean;
  business: string;
  /** Optional industry (a concept niche, or 'Other'); '' = not given. */
  industry?: string;
}

export type FinaleIntentId = 'new' | 'rebuild' | 'google' | 'question';
export type CloudIntentId = 'cost' | 'admin' | 'ops' | 'website' | 'question';
export type QuickStartId = 'cost' | 'admin' | 'website';
export type HelperNeed = 'cost' | 'admin' | 'ops' | 'website' | 'question';
export type EngagementId = 'review' | 'optimize' | 'operate';

/** /contact/ message helper state. Empty strings mean "not given". */
export interface HelperInput {
  business: string;
  currentUrl: string;
  need: HelperNeed;
  extra: string;
}

export interface WaMessages {
  /** Pages that speak for both fronts: home, about, contact, privacy, footer. */
  general: string;
  /** Website studio: hero primary CTA, nav button, sticky bar. */
  hero: string;
  /** #visibility text-link CTA. */
  visibility: string;
  /** One per package column CTA. */
  pricing: Record<PackageId, string>;
  /** Care band CTA. */
  care: string;
  /** Founding-clients band CTA. */
  founding: string;
  /** Test Drive "Send your score" link. */
  testDrive: string;
  /** FAQ side link and "Just a question" intent. */
  question: string;
  /** Finale intent chips. */
  finale: Record<FinaleIntentId, string>;
  /** /contact/ quick-start buttons. */
  contact: Record<QuickStartId, string>;
  /** The cloud front. */
  cloud: {
    /** Home hero, nav button, sticky bar, mobile menu. */
    hero: string;
    engagements: Record<EngagementId, string>;
    question: string;
    finale: Record<CloudIntentId, string>;
  };
  /** Configurator build-sheet message (§5.8 template). */
  configurator: (sel: ConfigSelection) => string;
  /** /contact/ message helper. */
  contactHelper: (input: HelperInput) => string;
}

export const waMessages: WaMessages = {
  general: "Hi Vinícius, I found Vesta and I'd like to talk about a website or cloud operations.",
  hero: "Hi Vinícius, I found Vesta and I'd like a price for a website for my business.",
  visibility: "Hi Vinícius, I'd like help getting my business found on Google. My website is: ",
  pricing: {
    landing: "Hi Vinícius, I'd like to start with the free analysis for the Launch package ($1,200).",
    google: "Hi Vinícius, I'd like to start with the free analysis for the Growth package ($2,200).",
    complete: "Hi Vinícius, I'd like to start with the free analysis for the Pro package ($3,400).",
  },
  care: "Hi Vinícius, I'd like to ask about the Care plan.",
  founding: "Hi Vinícius, I'd like to ask about a founding-client place.",
  testDrive: "Hi Vinícius, I ran Google's test on my site. It scored __ on mobile. My site is: ",
  question: 'Hi Vinícius, I have a question about Vesta: ',
  finale: {
    new: "Hi Vinícius, I'd like a price for a new website for my business. The business is: ",
    rebuild: "Hi Vinícius, I'd like to rebuild my website. My current site is: ",
    google: "Hi Vinícius, I'd like help getting my business found on Google. My website is: ",
    question: 'Hi Vinícius, I have a question about Vesta: ',
  },
  contact: {
    cost: "Hi Vinícius, I'd like a free review of my Azure costs. My monthly Azure spend is roughly: ",
    admin: 'Hi Vinícius, I need help administering my Azure environment. It runs: ',
    website: 'Hi Vinícius, I need a website for my business. The business is: ',
  },
  cloud: {
    hero: "Hi Vinícius, I found Vesta and I'd like a free review of my Azure costs.",
    engagements: {
      review: "Hi Vinícius, I'd like the free Azure cost review.",
      optimize: "Hi Vinícius, I'd like to talk about an Azure optimization project.",
      operate: "Hi Vinícius, I'd like to ask about managed operations for my Azure environment.",
    },
    question: 'Hi Vinícius, I have a question about Azure: ',
    finale: {
      cost: "Hi Vinícius, I'd like to lower my Azure bill. My monthly spend is roughly: ",
      admin: 'Hi Vinícius, I need help administering my Azure environment. It runs: ',
      ops: "Hi Vinícius, I'd like help with monitoring and operations on Azure. Today: ",
      website: "Hi Vinícius, I'd like a price for a website for my business. The business is: ",
      question: 'Hi Vinícius, I have a question: ',
    },
  },
  configurator: configuratorMessage,
  contactHelper: contactHelperMessage,
};

/**
 * Configurator message (§5.8), lines joined by "\n":
 *   Hi Vinícius, I'd like to talk about a Vesta build.
 *   – Package: {name} ({price}, {days})
 *   – Starting point: {new website | rebuild my current site ({url})}
 *   – Options: {Care plan | none}
 *   – Business: {name | not given}
 *   Sent from the Vesta website configurator.
 */
function configuratorMessage(sel: ConfigSelection): string {
  const p = getPackage(sel.packageId);
  const url = sel.currentUrl.trim();
  const business = sel.business.trim();
  const start =
    sel.start === 'new' ? 'new website' : url ? `rebuild my current site (${url})` : 'rebuild my current site';
  return [
    "Hi Vinícius, I'd like to talk about a Vesta build.",
    `– Package: ${p.name} (${p.price.display}, ${p.daysLabel})`,
    `– Starting point: ${start}`,
    `– Options: ${sel.care ? 'Care plan' : 'none'}`,
    `– Business: ${business || 'not given'}`,
    ...(sel.industry?.trim() ? [`– Industry: ${sel.industry.trim()}`] : []),
    'Sent from the Vesta website configurator.',
  ].join('\n');
}

const helperNeeds: Record<HelperNeed, string> = {
  cost: 'a review of my Azure costs',
  admin: 'Azure administration',
  ops: 'monitoring and operations on Azure',
  website: 'a website',
  question: 'an answer to a question',
};

/** /contact/ message helper. Same shape as the configurator message. */
function contactHelperMessage(input: HelperInput): string {
  const business = input.business.trim();
  const url = input.currentUrl.trim();
  const extra = input.extra.trim();
  const lines = [
    "Hi Vinícius, I found Vesta and I'd like to talk.",
    `– Company: ${business || 'not given'}`,
    `– Website: ${url || 'none'}`,
    `– What I need: ${helperNeeds[input.need]}`,
  ];
  if (extra) lines.push(`– Anything else: ${extra}`);
  lines.push('Sent from the Vesta contact page.');
  return lines.join('\n');
}

/* ------------------------------------------------------- nav and global UI */

export interface NavLink extends Link {
  /** Home section id for the sliding active bar; null for other pages. */
  section: string | null;
  /** One of the two business fronts: set brighter and apart in the nav. */
  front?: boolean;
}

/** Desktop nav links, in order (§4 Nav). The two fronts first, set apart. */
export const nav: NavLink[] = [
  { label: 'Websites', href: '/websites/', section: null, front: true },
  { label: 'Cloud operations', href: '/azure/', section: null, front: true },
  { label: 'Engagements', href: '/engagements/', section: null },
  { label: 'About', href: '/about/', section: null },
];

/** A page-level primary action: nav WhatsApp button, mobile menu, sticky bar. */
export interface PageCta {
  label: string;
  /** WhatsApp prefill. */
  text: string;
  /** Sticky bar, bone: what the first conversation gets you. */
  price: string;
}

/** Cloud pages (/azure/, /engagements/): the free cost review. */
export const primaryCta: Link & PageCta = {
  label: 'Free cost review on WhatsApp',
  text: waMessages.cloud.hero,
  href: wa(waMessages.cloud.hero),
  price: 'Free Azure cost review',
};

/** /websites/ swaps the page-level action for the studio's own. */
export const webCta: Link & PageCta = {
  label: 'Free analysis on WhatsApp',
  text: waMessages.hero,
  href: wa(waMessages.hero),
  price: 'Fixed from $1,200',
};

/** The default page-level action: both fronts. */
export const generalCta: Link & PageCta = {
  label: 'Talk to Vinícius on WhatsApp',
  text: waMessages.general,
  href: wa(waMessages.general),
  price: 'Free first analysis',
};

/** Small UI strings for the nav and layout chrome. */
export const navUi = {
  homeAria: 'Vesta, home',
  /** Desktop and tablet button label (with the WhatsApp glyph). */
  whatsapp: 'WhatsApp',
  /** Mobile icon-only button. */
  whatsappAria: 'Message Vinícius on WhatsApp',
  /** Desktop/tablet label beside the WhatsApp button. */
  email: 'Email',
  emailAria: 'Email Vinícius',
  menu: 'Menu',
  close: 'Close',
  skipToContent: 'Skip to content',
};

/** Full-screen mobile menu (§4). Links carry a 01–05 index in smoke. */
export const mobileMenu = {
  links: [
    { index: '01', label: 'Websites', href: '/websites/' },
    { index: '02', label: 'Cloud operations', href: '/azure/' },
    { index: '03', label: 'Engagements', href: '/engagements/' },
    { index: '04', label: 'About', href: '/about/' },
    { index: '05', label: 'Contact', href: '/contact/' },
  ],
  cta: generalCta,
  linkedin: { label: contact.linkedin.label, href: contact.linkedin.url },
  /** Static hours line where the spec had a live clock. */
  hours: contact.hours.label,
};

/** Mobile sticky WhatsApp bar (§4). Renders as `{price} · {note}`. Pages can
 *  override price and text with a PageCta (Base `cta` prop). */
export const stickyBar = {
  /** Bone. */
  price: generalCta.price,
  /** Ash. */
  note: 'Reply in one business day',
  button: 'WhatsApp',
  text: generalCta.text,
};

/* ------------------------------------------------ Concept 01 (fictional) */

/**
 * Halden Roofing: a fictional business used for every concept plate.
 * Always labelled fictional. Uses a .example domain and a 555-01xx number.
 */
export const concept = {
  number: 'Concept 01',
  name: 'Halden Roofing',
  domain: 'haldenroofing.example',
  phone: '(512) 555-0147',
  email: 'info@haldenroofing.example',
  city: 'Austin, TX',
  schemaType: 'RoofingContractor',
  /** Persistent caption wherever a plate appears (hero leader line). */
  caption: 'Concept 01 · A study by Vesta · Fictional business, not client work',
  /** aria-label for the plate (`role="img"`), per ConceptPlate mode. */
  aria: {
    hero: 'Concept 01: the website of Halden Roofing, a fictional business, before and after a rebuild by Vesta.',
    build: 'Concept 01 taken apart into six layers: code, design, speed, Google, contact buttons and tracking.',
    mini: 'Preview of your site, drawn as a Concept 01 plate.',
  },
  /** The 2016-template "before" site. Arial only, AA contrast, not a parody. */
  before: {
    /** Tiny text on the tan top bar (the phone number stays in the footer only, see A1). */
    topBar: 'info@haldenroofing.example',
    logo: 'Halden Roofing',
    welcome: 'Welcome to Halden Roofing',
    /** Three identical icon boxes. */
    boxes: ['Roofing', 'Repairs', 'Gutters'],
    footer: 'Halden Roofing · Austin, TX · (512) 555-0147',
  },
  /** The rebuilt site, as six stacked layers (see `build.layers[].plate`). */
  after: {
    headline: 'Roofing done once. Done right.',
    sub: 'Free inspections, written estimates, local crew.',
    nav: ['Services', 'About', 'Contact'],
    services: ['Roof repair', 'Roof replacement', 'Storm damage'],
    /** L1 wireframe box tags. */
    wireframeTags: ['NAV', 'H1', 'CTA', 'SERVICES'],
    /** L4 JSON-LD card lines. */
    jsonLd: ['"@type": "RoofingContractor"', '"areaServed": "Austin, TX"'],
    /** L4 sitemap tree. */
    sitemap: ['/', '/roof-repair/', '/roof-replacement/', '/storm-damage/', '/contact/'],
    /** L5 copper buttons. */
    buttons: ['Book a free inspection', 'Call (512) 555-0147', 'WhatsApp'],
    /** L6 event pins. */
    events: ['cta_click', 'call_click', 'form_submit'],
  },
  /** Numbered annotations on /work/concept-01/. */
  annotations: {
    before: [
      { id: 'A1', text: 'Phone number only in the footer.' },
      { id: 'A2', text: 'A slider of placeholder photos that says nothing specific.' },
      { id: 'A3', text: '"Welcome to Halden Roofing" instead of what the company does.' },
      { id: 'A4', text: 'No page title or description written for search.' },
    ],
    after: [
      { id: 'B1', text: 'One clear promise on the first screen.' },
      { id: 'B2', text: 'Call and inspection buttons within thumb reach.' },
      { id: 'B3', text: 'A page per service that Google can index.' },
      { id: 'B4', text: 'Structured data for a roofing contractor.' },
    ],
  },
};

/* =========================================================================
   HOME PAGE · both fronts. Then the cloud front's exports (/azure/,
   /engagements/). Copy rules as everywhere: no number without a source, no
   promised saving. Savings are always "estimated" in the review and
   "measured" after it.
   ========================================================================= */

/* --------------------------------------------------------------- #hero */

export const homeHero = {
  id: 'hero',
  meta: {
    left: 'Vesta · Two fronts, one engineer',
    right: null,
    mobile: 'Two fronts, one engineer',
  },
  h1: 'Website creation and cloud operations.',
  lead: 'Vesta builds websites for businesses and runs Microsoft Azure environments. One engineer answers for the work.',
  primary: { label: 'Talk to Vinícius on WhatsApp', text: waMessages.general } satisfies WaCta,
  email: { label: 'Email Vinícius', subject: 'Website or cloud operations' },
  micro: 'Both start with a free analysis: the right website package, or a read-only review of the Azure bill.',
  /** The face up front: the hero stage on desktop, a chip above the H1 on phones. */
  person: {
    name: founder.name,
    role: 'Founder · Websites and cloud',
    line: 'The engineer who does the work.',
    alt: 'Vinícius Magno, founder of Vesta',
    focus: ['Websites', 'Azure', 'FinOps'],
  },
};

/** /azure/ page head aside: an ILLUSTRATED cost review on a fictional subscription.
 *  The bars are a drawing (relative heights), never data. */
export interface CostFinding {
  name: string;
  /** Struck through once the review lands. */
  before: string;
  after: string;
}

export const costPlate = {
  title: 'Cost review',
  scope: 'Subscription · prod-01',
  tag: 'Illustration',
  aria: 'Illustration of an Azure cost review on a fictional subscription: monthly spend climbs until the review, then falls as six findings are fixed.',
  chart: { label: 'Monthly spend', marker: 'Review', before: 'Before', after: 'After' },
  /** Relative bar heights, 0–1. Twelve months; the review lands after month 8. */
  bars: [0.56, 0.6, 0.63, 0.68, 0.72, 0.79, 0.86, 1, 0.78, 0.7, 0.66, 0.65],
  reviewAfter: 8,
  findingsLabel: 'Findings',
  findings: [
    { name: 'Idle virtual machines', before: 'Running 24/7', after: 'Off out of hours' },
    { name: 'Oversized SKUs', before: 'Sized for a peak', after: 'Right-sized' },
    { name: 'Unattached disks', before: 'Left behind', after: 'Snapshot, deleted' },
    { name: 'Steady workloads', before: 'Pay-as-you-go', after: 'Reserved' },
    { name: 'Untagged resources', before: 'No owner', after: 'Owner and cost center' },
    { name: 'Budget alerts', before: 'None', after: 'On, per owner' },
  ] satisfies CostFinding[],
  caption: 'Illustration · Fictional subscription, not client data',
};

/* --------------------------------------------------------- the services */

export interface CatalogItem {
  /** Anchor of the full entry on /azure/. */
  id: string;
  index: string;
  title: string;
  /** One line: the home page tile. */
  short: string;
  /** The full entry on /azure/. */
  body: string;
  keys: string[];
}

/** The main services: tiles on the home page, full entries on /azure/. */
export const catalog = {
  home: {
    id: 'services',
    label: { index: '01', name: 'Main services' } satisfies SectionLabel,
    h2: 'What Vesta runs for you.',
    all: { label: 'Every service in detail', href: '/azure/#catalog' } satisfies Link,
  },
  page: {
    id: 'catalog',
    label: { index: '03', name: 'Services' } satisfies SectionLabel,
    h2: 'Six services, one engineer.',
    lead: 'Each one on its own or together, scoped after the free review.',
  },
  items: [
    {
      id: 'aks',
      index: '01',
      title: 'AKS management',
      short: 'Kubernetes on Azure kept current, sized and watched.',
      body: 'Azure Kubernetes Service run properly: version upgrades planned and tested, node pools and autoscaling sized to the real load, workload identity and network policies in place, and every cluster watched.',
      keys: ['Upgrades', 'Node pools and autoscaling', 'Monitoring'],
    },
    {
      id: 'cost',
      index: '02',
      title: 'Cost reduction',
      short: 'A line-by-line read of the bill, and every finding fixed.',
      body: 'Idle and oversized resources removed or right-sized, reservations and savings plans sized to real usage, budgets and alerts per owner. Savings are measured on your own bill, before and after.',
      keys: ['Right-sizing', 'Reservations and savings plans', 'Budgets'],
    },
    {
      id: 'cleanup',
      index: '03',
      title: 'Environment cleanup',
      short: 'Orphaned resources out. Naming, tags and policies in.',
      body: 'Subscriptions put in order: orphaned disks, IPs and snapshots removed, stale identities and role assignments revoked, naming and tags applied, and Azure Policy keeping it that way.',
      keys: ['Orphaned resources', 'Access review', 'Tags and Azure Policy'],
    },
    {
      id: 'sustaining',
      index: '04',
      title: 'Sustaining operations',
      short: 'Day-to-day administration, so nothing drifts.',
      body: 'Ongoing administration of subscriptions, identities and resources: patching and backups on a schedule, access reviewed, every change logged, and a monthly operations report.',
      keys: ['Patching and backups', 'Access reviews', 'Monthly report'],
    },
    {
      id: 'pipelines',
      index: '05',
      title: 'Build and pipeline optimization',
      short: 'CI/CD that builds faster and costs less.',
      body: 'Pipelines that stop wasting time and minutes: caching, parallel jobs, right-sized build agents, fewer redundant runs, and deployments that roll back cleanly.',
      keys: ['Caching', 'Parallel jobs', 'Build agents'],
    },
    {
      id: 'support',
      index: '06',
      title: '24/7 support',
      short: 'Incident response around the clock, response times in writing.',
      body: 'On-call incident response at any hour, with alerts routed to the engineer who knows the environment. Response times are written into the contract.',
      keys: ['On call', 'Incident response', 'Written response times'],
    },
  ] satisfies CatalogItem[],
};

/* ------------------------------------------------------- the two fronts */

export interface FrontItem {
  title: string;
  text: string;
  href: string;
}

export interface Front {
  id: 'websites' | 'cloud';
  index: string;
  title: string;
  /** One line: the hero card. */
  summary: string;
  /** Under the title in the two-column section. */
  intro: string;
  href: string;
  cta: string;
  list: FrontItem[];
  more: Link;
}

/** The home page's two fronts: a card each in the hero, a column each below. */
export const fronts = {
  id: 'services',
  label: { index: '01', name: 'Two fronts' } satisfies SectionLabel,
  h2: 'What Vesta delivers.',
  heroAria: 'The two fronts',
  items: [
    {
      id: 'websites',
      index: '01',
      title: 'Website creation',
      summary: 'New or rebuilt, in custom code, set up to be found on Google.',
      intro: 'Designed and built in custom code. The code and every login are yours.',
      href: '/websites/',
      cta: 'See website creation',
      list: [
        { title: 'Landing pages', text: 'One page, one offer.', href: '/websites/#pricing' },
        { title: 'Complete websites', text: 'Several pages, new or rebuilt.', href: '/websites/#pricing' },
        { title: 'Rebuilds', text: 'Same domain, old links redirected.', href: '/websites/#faq' },
        { title: 'Google setup', text: 'Search Console, sitemap and structured data.', href: '/websites/#visibility' },
        { title: 'Ads and tracking', text: 'Google Ads campaigns, Analytics and conversion events.', href: '/websites/#pricing' },
        { title: 'Care after launch', text: 'Hosting, updates and a monthly report.', href: '/websites/#pricing' },
      ],
      more: { label: 'Sites built by Vesta', href: '/work/' },
    },
    {
      id: 'cloud',
      index: '02',
      title: 'Cloud operations',
      summary: 'Azure administration, cost reduction, AKS, pipelines and 24/7 support.',
      intro: 'Microsoft Azure run day to day, with every change documented.',
      href: '/azure/',
      cta: 'See cloud operations',
      list: catalog.items.map((it) => ({ title: it.title, text: it.short, href: `/azure/#${it.id}` })),
      more: { label: 'How to start', href: '/engagements/' },
    },
  ] satisfies Front[],
};

/* --------------------------------------------------------------- #doors */

export interface Door {
  index: string;
  title: string;
  text: string;
  keys: string[];
  href: string;
  cta: string;
  /** Hairline glyph drawn in the corner of the card. */
  glyph: 'cost' | 'steps' | 'browser' | 'portrait';
}

/** Home page: the next step on each front, and the engineer. */
export const doors = {
  id: 'start',
  label: { index: '02', name: 'Next steps' } satisfies SectionLabel,
  h2: 'Where to start.',
  items: [
    {
      index: '01',
      title: 'Cloud engagements',
      text: 'A free, read-only cost review first. Then an optimization project or managed operations.',
      keys: ['Free review', 'Fixed price', 'Monthly'],
      href: '/engagements/',
      cta: 'See how to start',
      glyph: 'steps',
    },
    {
      index: '02',
      title: 'Website work',
      text: 'Live sites built by Vesta, and five studies of fictional businesses, labeled as such.',
      keys: ['Live sites', 'Concept studies', 'Before and after'],
      href: '/work/',
      cta: 'See the work',
      glyph: 'browser',
    },
    {
      index: '03',
      title: 'The engineer',
      text: 'Vinícius Magno: background, how Vesta works and the company behind it.',
      keys: ['Background', 'How Vesta works', 'Company'],
      href: '/about/',
      cta: 'Meet Vinícius',
      glyph: 'portrait',
    },
  ] satisfies Door[],
};

/* ---------------------------------------------------------- /azure/ page */

export const azurePage = {
  seo: {
    title: 'Cloud operations on Azure · Vesta',
    description:
      'AKS management, cost reduction, environment cleanup, sustaining operations, pipeline optimization and 24/7 support for Microsoft Azure. One engineer.',
  } satisfies Seo,
  label: 'Cloud operations',
  h1: 'Cloud operations on Microsoft Azure.',
  lead: 'AKS management, cost reduction, environment cleanup, sustaining operations, build and pipeline optimization and 24/7 support. One engineer, every change documented.',
  next: { label: 'Next', title: 'Engagements', text: 'How to start: a free, read-only cost review.', href: '/engagements/' },
};

/* ---------------------------------------------------- /engagements/ page */

export const engagementsPage = {
  seo: {
    title: 'Engagements · Vesta',
    description:
      'Start with a free, read-only Azure cost review. Then an optimization project at a fixed price, or managed operations every month. Questions answered.',
  } satisfies Seo,
  label: 'Engagements',
  h1: 'Three ways to work. One free review first.',
  lead: 'The review is free and read-only. Whatever comes after is scoped from its findings and fixed in writing before any change is made.',
};

/* ------------------------------------------------------------- #problem */

export const cloudProblem = {
  id: 'problem',
  label: { index: '01', name: 'The problem' } satisfies SectionLabel,
  h2: 'Where Azure costs build up unnoticed.',
  rows: [
    {
      index: '01',
      title: 'The bill grows faster than the business.',
      body: 'Machines sized for a peak that never came, disks left behind by deleted VMs, test environments running all weekend. Nobody decided to pay for them, and nobody decided to stop.',
      keywords: ['Oversized VMs', 'Orphaned disks', 'Always-on test'],
    },
    {
      index: '02',
      title: 'Nobody can say who owns what.',
      body: 'No tags, no naming convention, one subscription for everything. When finance asks why the bill went up, the answer takes a week.',
      keywords: ['No tags', 'No ownership', 'No cost allocation'],
    },
    {
      index: '03',
      title: 'Customers find the problems first.',
      body: 'No alerts on what matters, backups never test-restored, access still open for people who left. It all works, until the day it does not.',
      keywords: ['No alerts', 'Untested backups', 'Stale access'],
    },
  ],
  closing: 'Vesta addresses all three.',
};

/* ------------------------------------------------------------ #services */

export const cloudServices = {
  id: 'services',
  label: { index: '02', name: 'What Vesta does' } satisfies SectionLabel,
  stance: {
    text: 'The cloud bills by the hour. It needs an owner.',
    desktop: ['The cloud bills', 'by the hour.', 'It needs an owner.'],
    mobile: ['The cloud', 'bills by', 'the hour.', 'It needs', 'an owner.'],
  },
  lead: 'Vesta runs the Azure side of a business as an operation, not a pile of resources: what it costs, who can touch it, and what happens when something breaks.',
  detail: {
    title: 'With your team or without',
    keywords: ['Works with your IT', 'Works with your MSP', 'Scripts you keep'],
  },
  bodyA:
    'Vesta runs the Azure side of a business as an operation, not a pile of resources: what it costs, who can touch it, and what happens when something breaks.',
  bodyB:
    'If you have an IT team or a managed service provider, Vesta works alongside them: findings, scripts and runbooks they can run themselves. If there is no one, Vesta covers it.',
  notOurWork: {
    label: "Not Vesta's work",
    items: ['Savings that cost uptime', 'Changes without a rollback', 'Reports nobody reads'],
    follow: 'Every recommendation comes with its estimated saving, its risk and the way back.',
  },
  stations: [
    {
      index: '01',
      title: 'Azure administration',
      body: 'Day-to-day care of subscriptions, identities and resources. Access reviewed, policies enforced, patching and backups on a schedule, every change written down.',
      deliverables: ['Entra ID and RBAC', 'Azure Policy and naming', 'Backup and patching'],
    },
    {
      index: '02',
      title: 'Cost optimization',
      body: 'A line-by-line read of the bill. Idle and oversized resources removed or right-sized, reservations and savings plans sized to real usage, budgets and alerts in place.',
      deliverables: ['Right-sizing and cleanup', 'Reservations and savings plans', 'Budgets and tagging'],
    },
    {
      index: '03',
      title: 'Operational excellence',
      body: 'Monitoring that warns before users do, runbooks for the incidents that repeat, and documentation a new engineer can follow on day one.',
      deliverables: ['Azure Monitor and alerts', 'Runbooks', 'Monthly operations report'],
    },
  ],
  modernize: 'Need a website as well? Website creation is Vesta\'s other front.',
};

/* -------------------------------------------------------------- #review */

export interface Pillar {
  index: string;
  name: string;
  checks: string[];
  /** The pillar the free review puts a price on. */
  priced: boolean;
}

export const pillars = {
  id: 'review',
  label: { index: '04', name: 'The review' } satisfies SectionLabel,
  h2: 'Read against the framework Microsoft publishes.',
  lead: 'The Azure Well-Architected Framework describes a healthy workload in five pillars. The free review reads your environment against each one, and estimates what every cost finding is worth per month.',
  pricedTag: 'Priced in the review',
  items: [
    {
      index: '01',
      name: 'Cost Optimization',
      checks: ['Idle and oversized resources', 'Reservation and savings plan coverage', 'Budgets, alerts and cost allocation tags', 'Storage tiers and retention'],
      priced: true,
    },
    {
      index: '02',
      name: 'Operational Excellence',
      checks: ['Monitoring and alert rules', 'Infrastructure as code coverage', 'Runbooks and change records', 'Naming and tagging standards'],
      priced: false,
    },
    {
      index: '03',
      name: 'Reliability',
      checks: ['Backup coverage and test restores', 'Zones and redundancy', 'Recovery targets in writing', 'Service health alerts'],
      priced: false,
    },
    {
      index: '04',
      name: 'Security',
      checks: ['Role assignments and stale access', 'Defender for Cloud recommendations', 'Public endpoints and network rules', 'Secrets kept in Key Vault'],
      priced: false,
    },
    {
      index: '05',
      name: 'Performance Efficiency',
      checks: ['SKUs that fit the real load', 'Autoscale rules', 'Database and storage throughput', 'Regions close to users'],
      priced: false,
    },
  ] satisfies Pillar[],
  output: {
    title: 'What the review hands you',
    items: [
      'A cost breakdown by service, resource group and tag',
      'Every finding with its estimated monthly saving and its risk',
      'Quick wins you can apply the same week',
      'A plan sorted by return, with the fix for each item',
    ],
  },
  source: {
    text: 'The five pillars are defined by Microsoft in the Azure Well-Architected Framework.',
    citation: sources.wellArchitected.citation,
    url: sources.wellArchitected.url,
  },
};

/* -------------------------------------------------------------- #method */

export interface MethodStep {
  index: string;
  title: string;
  body: string;
}

export const method = {
  id: 'method',
  label: { index: '05', name: 'Method' } satisfies SectionLabel,
  h2: 'Measure, fix, maintain.',
  sub: 'One engineer from the first call to the monthly report.',
  steps: [
    {
      index: '01',
      title: 'Call',
      body: 'Fifteen minutes on WhatsApp or video: what runs on Azure, roughly what it costs, what worries you.',
    },
    {
      index: '02',
      title: 'Read-only access',
      body: 'You grant Reader and Cost Management Reader on the subscriptions in scope. Nothing can be changed with them.',
    },
    {
      index: '03',
      title: 'Review',
      body: 'The bill and the resources are read against the five pillars. Every finding gets an estimated monthly saving and a risk.',
    },
    {
      index: '04',
      title: 'Plan',
      body: 'A plan in writing: what changes, in what order, with what rollback, and the fixed price to do it.',
    },
    {
      index: '05',
      title: 'Implement',
      body: 'Changes made in windows you approve, through scripts or infrastructure as code where it counts, each one logged.',
    },
    {
      index: '06',
      title: 'Keep it',
      body: 'Budgets, alerts and a monthly report stop the bill from creeping back. Managed operations, if you want them.',
    },
  ] satisfies MethodStep[],
  note: 'Savings are measured from your own Cost Management data, before and after.',
};

/* --------------------------------------------------------- #engagements */

export interface Engagement {
  id: EngagementId;
  index: string;
  name: string;
  tagline: string;
  /** Where a price would sit: never a number before the review. */
  price: string;
  recommended: Flagged | null;
  bestFor: string;
  includes: Flagged[];
  keys: string[];
  cta: string;
  waText: string;
  /** mailto: subject for the email companion. */
  subject: string;
}

export const engagements = {
  id: 'engagements',
  label: { index: '05', name: 'Engagements' } satisfies SectionLabel,
  h2: 'Three ways to work. One free review first.',
  lead: 'The review is free and read-only. Whatever comes after is scoped from its findings and fixed in writing before any change is made.',
  labels: { bestFor: 'Best for', includes: "What's included", price: 'Price' },
  models: [
    {
      id: 'review',
      index: '01',
      name: 'Cost review',
      tagline: 'A read-only analysis of your Azure bill and resources.',
      price: 'Free',
      recommended: null,
      bestFor: 'Any business paying for Azure whose bill has never been read line by line.',
      includes: [
        { text: 'Read-only access: Reader and Cost Management Reader', confirmed: true },
        { text: 'Cost breakdown by service, resource group and tag', confirmed: true },
        { text: 'Findings with estimated monthly savings', confirmed: true },
        { text: 'Quick wins you can apply the same week', confirmed: true },
        { text: 'A plan sorted by return', confirmed: true },
        { text: 'A call to walk through the report', confirmed: true },
      ],
      keys: ['Read-only', 'Findings', 'Plan'],
      cta: 'Request the free review',
      waText: waMessages.cloud.engagements.review,
      subject: 'Free Azure cost review',
    },
    {
      id: 'optimize',
      index: '02',
      name: 'Optimization project',
      tagline: 'The findings, implemented: cleanup, right-sizing, reservations and governance.',
      price: 'Fixed price after the review',
      recommended: { text: 'Recommended after the review', confirmed: true },
      bestFor: 'Environments with clear savings and nobody with the time to make the changes safely.',
      includes: [
        { text: 'Every change planned with its risk and rollback', confirmed: true },
        { text: 'Idle resources removed, oversized ones right-sized', confirmed: true },
        { text: 'Reservations and savings plans sized to usage', confirmed: true },
        { text: 'Tags, naming and Azure Policy in place', confirmed: true },
        { text: 'Budgets and cost alerts per owner', confirmed: true },
        { text: 'A before-and-after report from your own bill', confirmed: true },
      ],
      keys: ['Right-sizing', 'Reservations', 'Governance'],
      cta: 'Talk about a project',
      waText: waMessages.cloud.engagements.optimize,
      subject: 'Azure optimization project',
    },
    {
      id: 'operate',
      index: '03',
      name: 'Managed operations',
      tagline: 'Ongoing administration, so the savings and the structure stay in place.',
      price: 'Monthly, scoped to your environment',
      recommended: null,
      bestFor: 'Businesses that want one accountable engineer for their Azure environment.',
      includes: [
        { text: 'Subscriptions, identities and access administered', confirmed: true },
        { text: 'Monitoring, alerts and 24/7 incident response', confirmed: true },
        { text: 'Backup and patching routines checked', confirmed: true },
        { text: 'Monthly cost watch against budget', confirmed: true },
        { text: 'Every change in a log you own', confirmed: true },
        { text: 'A monthly operations report', confirmed: true },
      ],
      keys: ['Administration', '24/7 support', 'Monthly report'],
      cta: 'Ask about operations',
      waText: waMessages.cloud.engagements.operate,
      subject: 'Azure managed operations',
    },
  ] satisfies Engagement[],
  terms: [
    { value: 'Read-only', caption: 'Access for the review' },
    { value: 'Scoped', caption: 'Access for changes, removed at the end' },
    { value: 'EN', caption: 'Formal contract in English' },
    { value: 'USD', caption: 'Stripe, Wise or international wire' },
  ],
  emailLabel: 'Or by email',
};

/* -------------------------------------------------------------- #record */

/** One role on the owner's CV. Renders only when `confirmed`. */
export interface ExperienceEntry {
  role: string;
  company: string;
  /** As rendered: '2023–present'. */
  period: string;
  /** Results stated by the owner, each one checkable. No invented numbers. */
  highlights: string[];
  confirmed: boolean;
}

/** One certification. Renders only when `confirmed`; `url` = the public credential. */
export interface Credential {
  name: string;
  code: string | null;
  issuer: string;
  year: string | null;
  url: string | null;
  confirmed: boolean;
}

/**
 * The CV block (owner's to-do list). Copy each role and certification from
 * the LinkedIn profile, then set `confirmed: true`. The section renders only
 * when at least one entry is confirmed; nothing here is shown before that.
 */
export const record = {
  id: 'record',
  label: { index: null, name: 'Track record' } satisfies SectionLabel,
  h2: 'Experience, in the open.',
  lead: 'Roles and certifications, each one checkable on LinkedIn.',
  experienceTitle: 'Experience',
  credentialsTitle: 'Certifications',
  verify: 'Verify',
  experience: [
    {
      role: '',
      company: '',
      period: '',
      highlights: [],
      confirmed: false,
    },
  ] satisfies ExperienceEntry[],
  credentials: [
    { name: 'Azure Fundamentals', code: 'AZ-900', issuer: 'Microsoft', year: null, url: null, confirmed: false },
    { name: 'Azure Administrator Associate', code: 'AZ-104', issuer: 'Microsoft', year: null, url: null, confirmed: false },
    { name: 'Azure Solutions Architect Expert', code: 'AZ-305', issuer: 'Microsoft', year: null, url: null, confirmed: false },
    { name: 'FinOps Certified Practitioner', code: null, issuer: 'FinOps Foundation', year: null, url: null, confirmed: false },
  ] satisfies Credential[],
  linkedin: { label: 'Full history on LinkedIn', href: contact.linkedin.url } satisfies Link,
};

/* ----------------------------------------------------------------- #faq */

export const cloudFaqSection = {
  id: 'faq',
  label: { index: '01', name: 'Questions' } satisfies SectionLabel,
  h2: 'Frequently asked questions.',
  side: { label: 'Ask anything on WhatsApp →', text: waMessages.cloud.question } satisfies WaCta,
  email: { label: 'Or send it by email', subject: 'A question about Azure' },
};

export const cloudFaq: FaqItem[] = [
  {
    q: 'What does the free cost review need from me?',
    a: 'Read-only access to the subscriptions in scope: the Reader and Cost Management Reader roles. Nothing can be changed with them, and you can remove the access the moment the review is done.',
    confirmed: true,
  },
  {
    q: 'How much will I save?',
    a: 'Nobody can honestly promise a number before looking. The review lists every finding with its estimated monthly saving, and after the changes the saving is measured on your own bill, before and after.',
    confirmed: true,
  },
  {
    q: 'Will the changes cause downtime?',
    a: 'Every change in the plan carries its risk and its rollback. Anything that touches production runs in a window you approve. A saving that costs uptime is not a saving.',
    confirmed: true,
  },
  {
    q: 'Which parts of Azure do you cover?',
    a: 'Identity and access (Entra ID and RBAC), governance (Azure Policy, tags and management groups), compute, AKS, storage, networking, monitoring, backup, and the CI/CD pipelines that deploy to them. If something in your environment is outside that, the review says so.',
    confirmed: true,
  },
  {
    q: 'Is support really 24/7?',
    a: 'Yes. Incidents are answered at any hour, and the response times are written into the contract, so you know exactly what to expect and when.',
    confirmed: true,
  },
  {
    q: 'Do you work with my IT team or MSP?',
    a: 'Yes. Findings come with the exact steps or scripts, so your team can apply them, or Vesta can. Nothing is kept in a format only Vesta can read.',
    confirmed: true,
  },
  {
    q: 'Is my data safe?',
    a: 'The review reads configuration and billing, not your application data. Access is granted by you, scoped to the role the work needs, and removed when the work ends.',
    confirmed: true,
  },
  {
    q: 'How do I pay from the US?',
    a: 'In US dollars by Stripe invoice, Wise or international wire, under a formal agreement in English. A W-8BEN-E is available on request.',
    confirmed: true,
  },
  {
    q: 'What about the time difference?',
    a: 'São Paulo is one to two hours ahead of New York, depending on the season. Vesta works 9:00–18:00 local time, which covers most of the US Eastern and Central business day.',
    confirmed: true,
  },
  {
    q: 'Does Vesta also build websites?',
    a: 'Yes. Website creation is one of Vesta\'s two fronts: websites for businesses, new or rebuilt, set up to be found on Google. It has its own page, with packages, live client sites and five example studies.',
    confirmed: true,
  },
  {
    q: 'What happens if Vesta is unavailable?',
    a: 'Every change is documented and every script lives in your own repository or tenant, so any qualified engineer can take over.',
    confirmed: true,
  },
];

/* -------------------------------------------------------------- #finale */

export const cloudFinale = {
  id: 'finale',
  h2: 'Send a few lines. Get a free cost review.',
  body: 'What runs on Azure, roughly what you pay, what worries you. The answer comes from the engineer who would do the work.',
  intentsLabel: 'What do you need?',
  intents: [
    { id: 'cost', label: 'Lower my Azure bill', text: waMessages.cloud.finale.cost },
    { id: 'admin', label: 'Azure administration', text: waMessages.cloud.finale.admin },
    { id: 'ops', label: 'Monitoring and operations', text: waMessages.cloud.finale.ops },
    { id: 'website', label: 'A website', text: waMessages.cloud.finale.website },
    { id: 'question', label: 'Just a question', text: waMessages.cloud.finale.question },
  ] satisfies FinaleIntent[],
  button: {
    label: 'Open WhatsApp',
    text: waMessages.cloud.hero,
    withIntent: (intentLabel: string): string => `Open WhatsApp: ${intentLabel}`,
  },
  email: { label: 'Email', address: contact.email.address, aria: 'Email Vinícius at', subject: contact.email.subject },
  number: {
    display: contact.whatsapp.display,
    copy: 'Copy number',
    copied: 'Copied',
    copiedMs: 1600,
  },
  reassurance: 'A Brazilian number. WhatsApp messages are free from any country.',
  secondary: [
    { label: contact.linkedin.label, href: contact.linkedin.url },
    { label: 'See the engagements', href: '/engagements/' },
  ] satisfies Link[],
};

/** The close for pages that speak for both fronts (home, /about/). */
export const homeFinale = {
  id: 'finale',
  h2: 'Send a few lines. Get a free first analysis.',
  body: 'The business, what you need and any deadline. The answer comes from the engineer who would do the work.',
  intentsLabel: 'What do you need?',
  intents: [
    { id: 'new', label: 'A new website', text: waMessages.finale.new },
    { id: 'rebuild', label: 'Rebuild my website', text: waMessages.finale.rebuild },
    { id: 'admin', label: 'Cloud operations', text: waMessages.cloud.finale.admin },
    { id: 'cost', label: 'Lower my Azure bill', text: waMessages.cloud.finale.cost },
    { id: 'question', label: 'Just a question', text: waMessages.finale.question },
  ] satisfies FinaleIntent[],
  button: {
    label: 'Open WhatsApp',
    text: waMessages.general,
    withIntent: (intentLabel: string): string => `Open WhatsApp: ${intentLabel}`,
  },
  email: { label: 'Email', address: contact.email.address, aria: 'Email Vinícius at', subject: contact.email.subject },
  number: {
    display: contact.whatsapp.display,
    copy: 'Copy number',
    copied: 'Copied',
    copiedMs: 1600,
  },
  reassurance: 'A Brazilian number. WhatsApp messages are free from any country.',
  secondary: [
    { label: contact.linkedin.label, href: contact.linkedin.url },
    { label: 'Website packages', href: '/websites/#pricing' },
    { label: 'Cloud engagements', href: '/engagements/' },
  ] satisfies Link[],
};

/* ----------------------------------------------------- /websites/ page */

export const websitesPage = {
  seo: {
    title: 'Website creation · Vesta',
    description:
      'Vesta designs and builds websites for businesses, sets them up for Google Search, Analytics and Ads, and launches them in three business days. Fixed prices from $1,200.',
  } satisfies Seo,
};

/* =========================================================================
   WEBSITE STUDIO (/websites/): one export per section, in page order.
   These were the home page until the Azure practice moved there; ids and
   anchors (#pricing, #configure, …) are unchanged and now live on /websites/.
   ========================================================================= */

/* ------------------------------------------------------------ 5.1 #hero */

export const hero = {
  id: 'hero',
  meta: {
    left: 'Vesta · Website creation',
    /** Removed by the owner (2026-09-23): no audience or coordinates line. */
    right: null,
    /** At 390px the meta row collapses to this. */
    mobile: 'Website creation',
  },
  h1: 'Websites that match the business.',
  lead: 'Vesta designs and builds websites for businesses, new or rebuilt, sets them up to be found on Google, and launches them in three business days.',
  primary: { label: 'Free analysis on WhatsApp', text: waMessages.hero } satisfies WaCta,
  secondary: { label: 'See packages', href: '#pricing' } satisfies Link,
  /** Beside WhatsApp: the professional email. */
  email: { label: 'Email Vinícius', subject: 'Website analysis' },
  /** Ash, under the CTAs. */
  micro: 'Every project starts with a free analysis. Fixed prices from $1,200, and you talk to the founder, who builds every site.',
  /** Smoke, static. Replaces the live clock line. */
  status: 'Replies Mon–Fri, 9:00–18:00 São Paulo time (UTC−3).',
  plate: {
    /** Top bar text (URL only, no browser dots). */
    url: concept.domain,
    caption: concept.caption,
    aria: concept.aria.hero,
    tags: { before: 'Before', after: 'Rebuilt by Vesta' },
    /** Narrow plates (phones): the tags ride the URL bar, so they stay short. */
    tagsShort: { before: 'Before', after: 'After' },
    handleAria: 'Compare the old and rebuilt website. Use the arrow keys.',
    /** No-JS thumbnail caption. */
    insetCaption: 'Before',
  },
  /** The five-niche switcher under the hero plate (order = concepts 01–05). */
  showcase: {
    label: 'Concept studies by niche',
    /** Round 4: the switcher's visible heading, and its prev/next buttons. */
    title: 'See 5 example sites',
    prev: 'Previous example',
    next: 'Next example',
    tabs: { halden: 'Roofing', dental: 'Dental', restaurant: 'Restaurant', law: 'Law', fitness: 'Fitness' },
  },
};

/* ------------------------------------------------ spec band (part of #hero) */

export interface SpecCell {
  /** Final value, present in the HTML. */
  value: string;
  /** Unit label (CSS uppercase); null for the text-only cell. */
  unit: string | null;
  caption: string;
  /** Count-up target for `data-count`; null when the value rises instead. */
  count: { to: number; prefix: string; suffix: string } | null;
}

export const specBand: { cells: SpecCell[]; footnote: string } = {
  cells: [
    {
      value: 'Free',
      unit: 'Analysis',
      caption: 'Every project starts with a look at your business and your current site.',
      count: null,
    },
    {
      value: '20+',
      unit: 'Sites',
      caption: 'Built by Vesta for businesses in Brazil.',
      count: { to: 20, prefix: '', suffix: '+' },
    },
    {
      value: '100%',
      unit: 'Yours',
      caption: 'Code, design, content and every login.',
      count: { to: 100, prefix: '', suffix: '%' },
    },
    {
      value: '3 business days',
      unit: null,
      caption: 'From kickoff to launch, in every package.',
      count: null,
    },
  ],
  footnote: 'Launch $1,200 · Growth $2,200 · Pro $3,400. Fixed prices in US dollars.',
};

/* --------------------------------------------------------- 5.2 #problem */

export const problem = {
  id: 'problem',
  label: { index: '01', name: 'The problem' } satisfies SectionLabel,
  h2: 'Where business websites fall short.',
  rows: [
    {
      index: '01',
      title: 'It looks older than the business is.',
      body: 'Customers judge the company by its site before they ever call. A dated layout and stock photos say the wrong thing about good work.',
      /** Round 2: visible keywords; the body sits in the Expand box. */
      keywords: ['Dated layout', 'Stock photos', 'Lost trust'],
    },
    {
      index: '02',
      title: "Google can't tell what you do, or where.",
      body: 'No page titles written for search, no structured data, no Business Profile linked. The people searching for exactly what you sell never see it.',
      keywords: ['No search titles', 'No structured data', 'No Business Profile'],
    },
    {
      index: '03',
      title: 'It makes people work to reach you.',
      body: 'The phone number hides in the footer, the form asks for nine things, and on a phone the menu covers everything.',
      keywords: ['Hidden phone', 'Nine-field form', 'Broken mobile menu'],
    },
  ],
  closing: 'Vesta addresses all three in one project.',
};

/* -------------------------------------------------------- 5.3 #services */

export const services = {
  id: 'services',
  label: { index: '02', name: 'What Vesta does' } satisfies SectionLabel,
  /** A. Stance stage (carbon). */
  stance: {
    /** Full statement, for the accessible name and no-JS. */
    text: 'Ads are rented. A website is yours.',
    /** One `.ln` span per entry. */
    desktop: ['Ads are rented.', 'A website', 'is yours.'],
    mobile: ['Ads are', 'rented.', 'A website', 'is yours.'],
  },
  /** Round 2: the one visible line after the stage (bodyA/bodyB/follow move into `detail`). */
  lead: 'Vesta builds the website people judge your business by, sets it up so Google can find it, and sets up the ads that send people to it.',
  /** Round 2: the Expand box under the lead (holds bodyB + notOurWork.follow). */
  detail: {
    title: 'With ads or without',
    keywords: ['Google Ads setup', 'Google and Maps', 'Tracking'],
  },
  /** Lead, bone. */
  bodyA:
    'Vesta builds the website people judge your business by, sets it up so Google can find it, and in Growth and Pro sets up the Google Ads campaign that sends people to it.',
  /** Ash. */
  bodyB:
    "If you run ads, they finally land somewhere worth the click. If you don't, the website keeps working every day: on Google, on Maps, and every time someone looks you up before they call.",
  notOurWork: {
    label: "Not Vesta's work",
    /** Rendered struck through. */
    items: ['Monthly ad budget management', 'Social media management', 'Content calendars'],
    follow:
      'In Growth and Pro, Vesta sets up a Google Ads search campaign with conversion tracking. The ad spend is yours, paid to Google, and managing it month to month stays with you or your ads manager unless you ask Vesta to.',
  },
  /** B. Stations (paper). */
  stations: [
    {
      index: '01',
      title: 'Design',
      body: 'A site designed around your offer, your customers and your brand. Phone and desktop designed as equals.',
      deliverables: ['Structure and copy direction', 'Visual design', 'Two revision rounds'],
    },
    {
      index: '02',
      title: 'Build',
      body: 'Custom code, written for your site. No page builders, no themes, no plugin stack. The repository and every login are yours at launch.',
      deliverables: ['Custom code', 'WhatsApp, call and form wiring', 'Analytics and conversion tracking'],
    },
    {
      index: '03',
      title: 'Get found',
      body: 'A beautiful site nobody finds is a brochure in a drawer. Search Console, Business Profile, structured data and, in Growth and Pro, a Google Ads campaign are set up before launch.',
      deliverables: ['Local SEO', 'Google Ads setup', 'Care after launch'],
    },
  ],
  modernize: 'Already have a website? Most projects are rebuilds: same domain, same business, a site that finally matches it.',
};

/* ----------------------------------------------------------- 5.4 #build */

export interface BuildLayer {
  index: string;
  name: string;
  /** Callout text (15px). */
  text: string;
  /** Minimal text drawn on this plate layer (plate table, §5.4). */
  plate: string[];
}

export const build = {
  id: 'build',
  label: { index: '03', name: 'How it is built' } satisfies SectionLabel,
  h2: 'Inside a Vesta website.',
  lead: 'Six layers, one builder. Scroll to see what sits inside a Vesta site.',
  /** Renders as `{label} {n} {total}`, e.g. "Layer 3 / 6". */
  counter: { label: 'Layer', total: '/ 6' },
  layers: [
    {
      index: '01',
      name: 'Code',
      text: 'Custom HTML, CSS and TypeScript, written for this site. Pages are pre-built, so there is no page builder or plugin stack to patch.',
      plate: concept.after.wireframeTags,
    },
    {
      index: '02',
      name: 'Design',
      text: 'Layout, type, colour and image direction made for the brand. Phone and desktop designed together.',
      plate: [concept.after.headline],
    },
    {
      index: '03',
      name: 'Speed',
      text: "Images sized for each screen, fonts self-hosted, nothing loaded that the page doesn't use. Measured with Lighthouse before launch.",
      /** Image frames and a load-waterfall graphic: bars only, no text. */
      plate: [],
    },
    {
      index: '04',
      name: 'Google',
      text: 'Search Console, XML sitemap, structured data and metadata. Indexing requested on launch day.',
      plate: [...concept.after.jsonLd, ...concept.after.sitemap],
    },
    {
      index: '05',
      name: 'Contact buttons',
      text: 'WhatsApp, call and form buttons where the thumb lands. Leads arrive in the inbox you already use.',
      plate: concept.after.buttons,
    },
    {
      index: '06',
      name: 'Tracking',
      text: 'Analytics and conversion events installed, so you can see what the site actually does.',
      plate: concept.after.events,
    },
  ] satisfies BuildLayer[],
  final: 'Assembled. Handed over with the repository, the domain access and every login.',
  /** 12px smoke, always visible. */
  caption: 'Concept 01 is a study by Vesta for a fictional roofing company. It is not client work.',
  skip: { label: 'Skip to Google visibility ↓', href: '#visibility' } satisfies Link,
};

/* ------------------------------------------------------ 5.5 #visibility */

export interface VisibilityItem {
  title: string;
  text: string;
  /** Package tag as rendered (LABEL, ink-3). */
  tag: string;
  packages: PackageId[];
  confirmed: boolean;
}

const allPackages: PackageId[] = ['landing', 'google', 'complete'];
const googlePackages: PackageId[] = ['google', 'complete'];

export const visibility = {
  id: 'visibility',
  label: { index: '04', name: 'Google visibility' } satisfies SectionLabel,
  h2: 'Show up when they search for what you do.',
  lead: "The technical and local SEO that tells Google what you do, where, and when you're open.",
  /** Six `<button>` rows; each drives one panel state. */
  items: [
    {
      title: 'Search Console verified, sitemap submitted',
      text: 'Google is told the site exists and which pages matter.',
      tag: 'All packages',
      packages: allPackages,
      confirmed: true,
    },
    {
      title: 'Titles and descriptions written for people',
      text: 'The result says what you do instead of "Home".',
      tag: 'All packages',
      packages: allPackages,
      confirmed: true,
    },
    {
      title: 'Structured data',
      text: 'Hours, services, location and FAQs in the schema.org format Google reads.',
      tag: 'Growth · Pro',
      packages: googlePackages,
      confirmed: true,
    },
    {
      title: 'Google Business Profile tuned up',
      text: 'Categories, hours, photos and your website link, so the business can appear in map results.',
      tag: 'All packages',
      packages: allPackages,
      confirmed: true,
    },
    {
      title: 'Fast on mobile',
      text: 'Core Web Vitals checked before launch. The Lighthouse report is yours.',
      tag: 'All packages',
      packages: allPackages,
      confirmed: true,
    },
    {
      title: 'Calls and messages tracked',
      text: 'Analytics plus call and WhatsApp events, so you can see what the site brings in.',
      tag: 'All packages',
      packages: allPackages,
      confirmed: true,
    },
  ] satisfies VisibilityItem[],
  /** Search panel illustration. Vesta colours only: no Google logo, blue or fonts. */
  panel: {
    label: 'Illustration',
    query: 'roof repair austin',
    before: {
      title: 'Home',
      url: 'haldenroofing.example/index.html',
      snippet: 'Welcome to Halden Roofing! Click here to learn more.',
    },
    after: {
      title: 'Halden Roofing · Roof repair and replacement in Austin, TX',
      url: concept.domain,
      snippet: 'Free inspections, written estimates, local crew. Call (512) 555-0147 or message on WhatsApp.',
      hours: 'Open · Closes 6 pm',
      faq: ['Do you handle storm damage claims?', 'Do you offer free inspections?'],
    },
    /** No stars and no review counts. */
    map: {
      name: 'Halden Roofing',
      category: 'Roofing contractor',
      status: 'Open',
      actions: ['Website', 'Directions', 'Call'],
    },
    /** State 5: 56px gauge showing this site's measured performance. */
    gaugeLabel: 'Speed',
    /** State 5 when this page's own score is under 90: an illustrated vitals check, no number claimed. */
    vitals: { metrics: ['LCP', 'INP', 'CLS'], note: 'Core Web Vitals, checked before launch' },
    /** State 6. */
    tracked: 'Calls tracked',
  },
  honesty:
    'No one can honestly promise a ranking. What Vesta promises is that every item above is done, and you can check each one.',
  source: {
    text: 'Google says local results are based mainly on relevance, distance and prominence.',
    citation: sources.googleLocalRanking.citation,
    url: sources.googleLocalRanking.url,
    accessed: 'September 2026',
  },
  replay: 'Replay',
  /** One line over the checklist; rows outside every package carry their own tag. */
  listHead: 'In every package, unless marked',
  /** Expand box holding the honesty line and the source. */
  more: { title: 'No ranking promises', keywords: ['Every item checkable', 'How Google ranks local results'] },
  cta: { label: 'Get my business found on Google →', text: waMessages.visibility } satisfies WaCta,
};

/* ------------------------------------------------------ 5.6 #test-drive */

export type ScoreKey = 'performance' | 'accessibility' | 'seo' | 'bestPractices';

/** The Test Drive section renders only if all four scores are at or above this (§5.6). */
const TEST_DRIVE_MIN_SCORE = 90;

export const testDrive = {
  id: 'test-drive',
  minScore: TEST_DRIVE_MIN_SCORE,
  /** Build-time gate. With today's measurements (best practices 82) this is false. */
  renders(m: Measurements): boolean {
    return [m.performance, m.accessibility, m.bestPractices, m.seo].every((v) => v >= TEST_DRIVE_MIN_SCORE);
  },
  label: { index: '05', name: 'Telemetry' } satisfies SectionLabel,
  h2: 'This page, measured.',
  lead: "You're looking at a Vesta build right now. Here is its technical data, measured and not promised.",
  gauges: [
    { key: 'performance', label: 'Speed' },
    { key: 'accessibility', label: 'Accessibility' },
    { key: 'seo', label: 'Google SEO' },
    { key: 'bestPractices', label: 'Code quality' },
  ] satisfies { key: ScoreKey; label: string }[],
  /** "{n}/100" under each gauge. */
  score: (n: number): string => `${n}/100`,
  gaugeCaption: 'Scored by Google Lighthouse on a simulated phone. The 90–100 band is marked good.',
  table: [
    { label: 'Main content visible in', value: (m: Measurements) => `${(m.lcpMs / 1000).toFixed(1)} s` },
    { label: 'Time the page is blocked', value: (m: Measurements) => `${m.tbtMs} ms` },
    { label: 'Layout movement while loading', value: (m: Measurements) => String(m.cls) },
    { label: 'Home page weight, compressed', value: (m: Measurements) => `${m.transferKb} KB` },
    { label: 'Files requested', value: (m: Measurements) => String(m.requests) },
  ],
  /** Pass a formatted date (formatDate(m.date)) and m.tool. */
  footnote: (date: string, tool: string): string =>
    `Measured ${date} with ${tool}, median of three runs. Rebuilt and re-measured on every deploy. If the numbers get worse, this table says so.`,
  research: {
    text: 'Why speed matters: a 0.1-second faster mobile site lifted retail conversions by 8.4%.',
    source: { label: sources.deloitte.citation, href: sources.deloitte.url } satisfies Link,
  },
  /** Check module: a plain GET form to PageSpeed Insights. */
  check: {
    title: 'Now test the site you have.',
    body: "Paste its address. Google's free tool scores it on a simulated phone connection. Anything under 50 is marked poor.",
    form: { action: 'https://pagespeed.web.dev/analysis', method: 'get', name: 'url', target: '_blank', rel: 'noopener' },
    input: { label: 'Your website', placeholder: 'yourbusiness.com' },
    button: "Run Google's free test",
    follow: { label: 'Send your score to Vinícius →', text: waMessages.testDrive } satisfies WaCta,
  },
};

/* --------------------------------------------------------- 5.7 packages */

export interface Price {
  /** Lowest price, in `currency`. */
  min: number;
  /** Highest price; null when the price is "from" (quoted after a brief). */
  max: number | null;
  /** True when the price reads "from X". */
  from: boolean;
  /** USD on the English pages, BRL on the Portuguese ones (site.pt.ts). */
  currency: 'USD' | 'BRL';
  /** Exactly as rendered on the package: '$1,200', '$500–$700', 'from $750'. */
  display: string;
  /** Sub-line under the price, or null. */
  sub: string | null;
  /** Owner-gated note under the price, or null. */
  note: Flagged | null;
}

export interface Package {
  id: PackageId;
  name: string;
  /** Short name for tight spots (mobile sticky summary). */
  shortName: string;
  tagline: string;
  /** Rosso flag above the column. Render only when confirmed. */
  recommended: Flagged | null;
  price: Price;
  /** Lead time on the dimension line (CSS uppercase): '3 business days'. */
  daysLabel: string;
  /** Compact lead time for the sticky summary: '3 days'. */
  daysShort: string;
  /** Lead time in business days [min, max]. Dimension line width = max / pricing.dayScaleMax. */
  dayRange: [number, number];
  bestFor: string;
  /** Exactly six rows, no checkmarks. */
  includes: Flagged[];
  /** Google setup included: the configurator shows the fixed "Google setup · included" row. */
  googleIncluded: boolean;
  /** WhatsApp CTA label. */
  cta: string;
  /** WhatsApp prefill for the CTA. */
  waText: string;
  /** Secondary link: the configurator with this package preselected. */
  configure: Link;
  /** Radio label in configurator step 01. */
  optionLabel: string;
}

/*
 * The English offer (owner, dez/2026): three fixed prices, every package live
 * in three business days. The clock starts when content and logins arrive;
 * that is said once, in the process note. Ids stay 'landing' | 'google' |
 * 'complete' (anchors, configurator, analytics); only the words changed.
 * site.pt.ts keeps its own Brazilian prices and lead times.
 */
const THREE_DAYS = '3 business days';

export const packages: Package[] = [
  {
    id: 'landing',
    name: 'Launch',
    shortName: 'Launch',
    tagline: 'A one-page site, designed and coded for your business, with every call and form tracked.',
    recommended: null,
    price: { min: 1200, max: 1200, from: false, currency: 'USD', display: '$1,200', sub: null, note: null },
    daysLabel: THREE_DAYS,
    daysShort: '3 days',
    dayRange: [3, 3],
    bestFor: 'A new business, a single service, or a business that needs one sharp page live this week.',
    includes: [
      { text: 'One page, custom design and code, mobile-first', confirmed: true },
      { text: 'Click-to-call, WhatsApp and form wired to your inbox', confirmed: true },
      { text: 'Google Analytics 4 and conversion tracking', confirmed: true },
      { text: 'Search Console set up', confirmed: true },
      { text: 'Google Business Profile tune-up', confirmed: true },
      { text: 'Code and accounts delivered to you', confirmed: true },
    ],
    googleIncluded: false,
    cta: 'Start with a free analysis →',
    waText: waMessages.pricing.landing,
    configure: { label: 'Configure', href: '#configure?model=landing' },
    optionLabel: 'Launch · $1,200',
  },
  {
    id: 'google',
    name: 'Growth',
    shortName: 'Growth',
    tagline: 'Everything in Launch, a page for each main service, local SEO and a Google Ads campaign ready to run.',
    recommended: { text: 'Recommended', confirmed: true },
    price: { min: 2200, max: 2200, from: false, currency: 'USD', display: '$2,200', sub: null, note: null },
    daysLabel: THREE_DAYS,
    daysShort: '3 days',
    dayRange: [3, 3],
    bestFor: 'Local businesses that want to be found on Google and to start ads on a site built to convert.',
    includes: [
      { text: 'Everything in Launch', confirmed: true },
      { text: 'Up to 6 pages, one per main service', confirmed: true },
      { text: 'Local SEO and structured data (schema.org)', confirmed: true },
      { text: 'Redirects from your old site', confirmed: true },
      { text: 'A Google Ads search campaign, set up with conversion tracking', confirmed: true },
      { text: 'Ad spend paid by you, straight to Google', confirmed: true },
    ],
    googleIncluded: true,
    cta: 'Start with a free analysis →',
    waText: waMessages.pricing.google,
    configure: { label: 'Configure', href: '#configure?model=google' },
    optionLabel: 'Growth · $2,200',
  },
  {
    id: 'complete',
    name: 'Pro',
    shortName: 'Pro',
    tagline: 'Everything in Growth, more pages, the copy written for you, and 30 days of care after launch.',
    recommended: null,
    price: { min: 3400, max: 3400, from: false, currency: 'USD', display: '$3,400', sub: null, note: null },
    daysLabel: THREE_DAYS,
    daysShort: '3 days',
    dayRange: [3, 3],
    bestFor: 'Businesses with several services, locations or audiences, and anyone who wants the words written too.',
    includes: [
      { text: 'Everything in Growth', confirmed: true },
      { text: 'Up to 12 pages', confirmed: true },
      { text: 'Copywriting for every page', confirmed: true },
      { text: '2 extra landing pages for your ads', confirmed: true },
      { text: '30 days of care after launch', confirmed: true },
      { text: 'A launch report', confirmed: true },
    ],
    googleIncluded: true,
    cta: 'Start with a free analysis →',
    waText: waMessages.pricing.complete,
    configure: { label: 'Configure', href: '#configure?model=complete' },
    optionLabel: 'Pro · $3,400',
  },
];

/** Looks up a package by id. */
export function getPackage(id: PackageId): Package {
  const found = packages.find((p) => p.id === id);
  if (!found) throw new Error(`Unknown package: ${id}`);
  return found;
}

/* ---------------------------------------------------------- 5.7 #pricing */

export const pricing = {
  id: 'pricing',
  label: { index: '06', name: 'Pricing' } satisfies SectionLabel,
  h2: 'Three packages. Three business days.',
  lead: 'Every project starts with a free analysis of the business and the site you have. The package and its fixed price are then written into the agreement before work starts.',
  /** The prices, once, near the packages: the dial draws Launch to Pro. */
  rangeNote: {
    title: 'What a project costs',
    text: 'Launch is $1,200, Growth $2,200 and Pro $3,400, fixed, in US dollars. Google Ads spend is separate and paid by you, straight to Google.',
    range: '$1,200–$3,400',
  },
  analysisCta: 'Request a free analysis',
  /** Not rendered in English (each package shows its own price). */
  priceLabel: 'Fixed price',
  /** Ink-2, under the lead. */
  differentiator:
    'Launch is one page. Growth adds a page per main service, local SEO and a Google Ads campaign. Pro adds the copy, landing pages for ads and 30 days of care.',
  labels: {
    bestFor: 'Best for',
    /** 11px label next to the price. */
    currency: 'USD',
    /** Expandable box toggle under each package. */
    includes: "What's included",
  },
  /** Business days that fill a full column on the dimension line (one working week). */
  dayScaleMax: 5,
  /** Round 2: keyword chips on each package and the visible keywords of the detail boxes (CSS uppercases). */
  keys: {
    landing: ['One page', 'GA4', 'Business Profile'],
    google: ['Up to 6 pages', 'Local SEO', 'Google Ads'],
    complete: ['Up to 12 pages', 'Copywriting', '30 days of care'],
    compare: ['Pages', 'Google Ads', 'Copywriting', 'Ownership'],
    care: ['Hosting', 'Monitoring', 'Updates', 'Monthly report'],
    founding: ['Reduced price', 'Published case study'],
    paperwork: ['50/50', 'Contract in English', 'W-8BEN-E', 'USD'],
  } satisfies Record<PackageId | 'compare' | 'care' | 'founding' | 'paperwork', string[]>,
};

export type CompareCell = boolean | string;

export interface CompareRow {
  label: string;
  /** [Launch, Growth, Pro]. true = ■, false = —. */
  values: [CompareCell, CompareCell, CompareCell];
  confirmed: boolean;
}

export const compare = {
  /** <caption> (can be visually hidden). */
  caption: 'What each package includes',
  /** First header cell (can be visually hidden). */
  rowHeader: 'Included',
  columns: ['Launch', 'Growth', 'Pro'] as [string, string, string],
  /** Mobile <details> summary. */
  summary: 'Compare all three',
  included: { glyph: '■', label: 'Included' },
  notIncluded: { glyph: '—', label: 'Not included' },
  rows: [
    { label: 'Price', values: ['$1,200', '$2,200', '$3,400'], confirmed: true },
    { label: 'Business days to launch', values: ['3', '3', '3'], confirmed: true },
    { label: 'Pages', values: ['One', 'Up to 6', 'Up to 12'], confirmed: true },
    { label: 'Custom design and code, mobile-first', values: [true, true, true], confirmed: true },
    { label: 'Click-to-call, WhatsApp and form wiring', values: [true, true, true], confirmed: true },
    { label: 'Google Analytics 4 and conversion tracking', values: [true, true, true], confirmed: true },
    { label: 'Search Console', values: [true, true, true], confirmed: true },
    { label: 'Google Business Profile tune-up', values: [true, true, true], confirmed: true },
    { label: 'Local SEO and structured data', values: [false, true, true], confirmed: true },
    { label: 'Redirects from an old site', values: [false, true, true], confirmed: true },
    { label: 'Google Ads search campaign, set up', values: [false, true, true], confirmed: true },
    { label: 'Copywriting', values: [false, false, true], confirmed: true },
    { label: 'Extra landing pages for ads', values: [false, false, '2'], confirmed: true },
    { label: 'Care after launch', values: [false, false, '30 days'], confirmed: true },
    { label: 'Launch report', values: [false, false, true], confirmed: true },
    { label: 'Revision rounds', values: ['2', '2', '2'], confirmed: true },
    { label: 'You own the code and accounts', values: ['100%', '100%', '100%'], confirmed: true },
  ] satisfies CompareRow[],
};

/** Care plan band (pricing) and every "Care" mention. */
export const care = {
  title: 'Care, after launch.',
  body: 'Hosting, monitoring, updates and a short monthly report. Pro includes the first 30 days. After that, or with Launch and Growth, Care is priced with your project.',
  /** Care has no public price; it is always "priced with your project". */
  priced: 'with your project',
  cta: { label: 'Ask about Care →', text: waMessages.care } satisfies WaCta,
};

export type SlotStatus = 'open' | 'taken';

export interface FoundingSlot {
  n: number;
  status: SlotStatus;
}

/** Founding-clients program (confirmed). Never show a discount amount. */
export const founding = {
  confirmed: true,
  title: 'Founding clients: three places.',
  body: 'Vesta has built more than 20 sites in Brazil and is opening its first three international places. Those three projects are built at a reduced price, in exchange for permission to publish the work and its measured before-and-after.',
  /** Rendered as "01 Open · 02 Open · 03 Open". */
  slots: [
    { n: 1, status: 'open' },
    { n: 2, status: 'open' },
    { n: 3, status: 'open' },
  ] satisfies FoundingSlot[],
  statusLabels: { open: 'Open', taken: 'Taken' } satisfies Record<SlotStatus, string>,
  cta: { label: 'Ask about a founding place →', text: waMessages.founding } satisfies WaCta,
};

/** Alias with the name used in spec §8.1. */
export const launchEdition = { slots: founding.slots };

/** "The fine print, printed large." Six cells, value / caption. The euro
    equivalents are stated here and nowhere else. */
export const paperwork = {
  title: 'Terms, stated up front.',
  cells: [
    { value: '50/50', caption: 'Half to start, half at launch' },
    { value: '2', caption: 'Revision rounds included' },
    { value: '100%', caption: 'Your code, design, content and accounts' },
    { value: 'EN', caption: 'Formal contract in English' },
    { value: 'W-8BEN-E', caption: 'On request, for your accountant' },
    { value: 'USD', caption: 'Stripe, Wise or international wire. In euros: €1,100 / €2,000 / €3,100' },
  ],
};

export const terms = {
  /** Renders under the paperwork cells only when confirmed. */
  assurance: {
    text: "If the direction isn't right after the first design review, you pay only the first half and keep what was made.",
    confirmed: true,
  } satisfies Flagged,
};

/* -------------------------------------------------------- 5.8 #configure */

export interface SheetRow {
  key: 'package' | 'start' | 'options' | 'price' | 'delivery' | 'payment';
  label: string;
  value: string;
  /** Extra line under the value (Care note under the price), or null. */
  note: string | null;
}

/** Build-sheet rows for a selection (§5.8). Used by the static sheet and configure.ts. */
function buildSheetRows(sel: ConfigSelection): SheetRow[] {
  const p = getPackage(sel.packageId);
  const url = sel.currentUrl.trim();
  const start = sel.start === 'new' ? 'New website' : url ? `Rebuild: ${url}` : 'Rebuild my current site';
  return [
    { key: 'package', label: 'Package', value: p.name, note: null },
    { key: 'start', label: 'Starting point', value: start, note: null },
    { key: 'options', label: 'Options', value: sel.care ? 'Care plan' : 'None', note: null },
    {
      key: 'price',
      label: 'Price',
      value: 'Fixed price',
      note: sel.care ? 'Care priced with your project' : packages.map((k) => `${k.name} ${k.price.display}`).join(' · '),
    },
    { key: 'delivery', label: 'Delivery', value: p.daysLabel, note: null },
    { key: 'payment', label: 'Payment', value: '50% to start, 50% at launch', note: null },
  ];
}

/** Lowercase [a-z0-9], at most 24 characters (§5.8). Accents are stripped first. */
export function slugify(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 24);
}

const configDefaults: ConfigSelection = {
  packageId: 'google',
  start: 'new',
  currentUrl: '',
  care: false,
  business: '',
};

export const configure = {
  id: 'configure',
  label: { index: '07', name: 'Configure' } satisfies SectionLabel,
  h2: 'Configure your website.',
  lead: 'Pick, name it, send. The build sheet arrives filled in.',
  /** No-JS state: Growth preselected. */
  defaults: configDefaults,
  steps: {
    /** Round 2: optional first step. Options = the five concept niches + other. */
    industry: {
      index: '01',
      legend: 'Industry (optional)',
      other: 'Other',
      sheetLabel: 'Industry',
    },
    package: {
      index: '02',
      legend: 'Package',
      options: packages.map((p) => ({ id: p.id, label: p.optionLabel })),
    },
    start: {
      index: '03',
      legend: 'Starting point',
      options: [
        { id: 'new', label: 'New website' },
        { id: 'rebuild', label: 'Rebuild my current site' },
      ] satisfies { id: ConfigSelection['start']; label: string }[],
      /** Revealed when Rebuild is chosen. */
      currentUrl: { label: 'Current website (optional)', placeholder: 'yourbusiness.com' },
    },
    options: {
      index: '04',
      legend: 'Options',
      care: 'Care plan after launch · priced with your project',
      /** Fixed row for packages with `googleIncluded`. */
      googleIncluded: 'Local SEO and Google Ads setup · included',
    },
    name: {
      index: '05',
      legend: 'Your name on it',
      business: { label: 'Business name (optional)', placeholder: 'Halden Roofing', maxLength: 48 },
    },
  },
  preview: {
    siteLabel: 'Your site · Preview',
    listingLabel: 'How it could appear on Google · Illustration',
    aria: concept.aria.mini,
    /** Pro fans the plate into these page plates. */
    fanPages: ['Home', 'Services', 'About', 'Contact', 'Locations'],
    /** Rebuild slides out a hairline ghost plate with this tag. */
    ghostLabel: 'Before',
    /** Round 4: the niche switcher on the preview, synced with the Industry step
     *  (tab names reuse `hero.showcase.tabs`). */
    examples: {
      hint: 'See 5 examples',
      aria: 'Example sites by niche',
      prev: 'Previous example',
      next: 'Next example',
    },
    /** Round 2: the clickable page deck (Pro). */
    pages: {
      navLabel: 'Pages',
      navAria: 'Bring a page of the preview to the front',
      paths: ['', '/services', '/about', '/contact', '/locations'],
      services: { title: 'Services', sub: 'Free estimates. Clear prices.', cta: 'Get a quote' },
      about: { title: 'About', sub: 'Local, licensed, family-run.', years: ['2009', '2016', 'Today'] },
      contact: { title: 'Contact', fields: ['Name', 'Phone', 'Message'], send: 'Send', pin: 'Visit' },
      locations: { title: 'Locations', places: ['Downtown', 'North side', 'East side'], hours: 'Open today' },
    },
  },
  listing: {
    defaultUrl: concept.domain,
    defaultName: concept.name,
    /** `{slug}.com`, or the concept domain when the name is empty. */
    url(name: string): string {
      const slug = slugify(name);
      return slug ? `${slug}.com` : concept.domain;
    },
    /** `{Name} · Official website`. */
    title(name: string): string {
      return `${name.trim() || concept.name} · Official website`;
    },
    text: 'Vesta sets up everything Google needs to list your site. No one can honestly guarantee rankings.',
    /** Shown (smoke) instead of `text` when Launch is selected. */
    landingText: 'Growth and Pro add the local SEO and structured data behind a listing like this.',
  },
  sheet: {
    title: 'Your build',
    rows: buildSheetRows,
  },
  cta: 'Send build sheet on WhatsApp',
  /** Round 2: secondary CTA, mailto with the build sheet as the body. */
  ctaEmail: 'Send by email',
  emailSubject: 'Build sheet · Vesta',
  note: 'Nothing is stored or sent until you press send.',
  message: configuratorMessage,
  /** Prefill for the no-JS CTA: the message for the default selection. */
  noJsText: configuratorMessage(configDefaults),
  /** Mobile sticky bar inside #configure, e.g. "Growth · $2,200 · 3 days". */
  sticky: {
    summary(id: PackageId): string {
      const p = getPackage(id);
      return `${p.shortName} · ${p.price.display} · ${p.daysShort}`;
    },
    send: 'Send',
  },
};

/* ---------------------------------------------------------- 5.9 #process */

export interface Milestone {
  /** Time label above the rail: 'Day 0', 'Days 1–4', 'After'. */
  time: string;
  title: string;
  body: string;
  /** Business days from the first message [start, end], for proportional placement. null = after launch. */
  span: [number, number] | null;
}

export interface ProcessPlan {
  id: PackageId;
  /** Tab label. */
  tab: string;
  /** Total lead time, same as the package. */
  total: string;
  /** Rail length in business days. */
  railDays: number;
  milestones: Milestone[];
  /** One-line version for no-JS (non-default plans render as this line). */
  summary: string;
}

const step = {
  conversation: 'A WhatsApp chat or a 15-minute call: the free analysis of the business and the site you have. You get the package and its fixed price in writing.',
  kickoff: 'A short agreement in English and the first half. You send your logo, photos, services, prices and logins.',
  design: 'The real design with your real content. First revision round.',
  build: 'Custom code, click-to-call, WhatsApp and forms wired, Google Analytics 4 and conversion tracking installed. Second revision round.',
  google: 'Local SEO, structured data, redirects from the old site, and the Google Ads search campaign set up with conversion tracking.',
  launch: 'Domain connected, Search Console and Business Profile set, repository and every login handed over. Second half due.',
  care: 'Hosting, monitoring, changes and a monthly report.',
};

function plan(id: PackageId, railDays: number, milestones: Milestone[]): ProcessPlan {
  const p = getPackage(id);
  return {
    id,
    tab: p.name,
    total: p.daysLabel,
    railDays,
    milestones,
    summary: `${p.name}: ${milestones.map((m) => `${m.time} ${m.title}`).join(' · ')}`,
  };
}

/**
 * Named `process` per the spec. Inside a component that imports it, the
 * Node global of the same name is shadowed; alias it if that matters.
 * Three business days for every package (owner, dez/2026). Day 0 is the day
 * the content and logins arrive; spans place the milestones on the rail.
 *
 * Process.astro keys each milestone by the English title at the same
 * position, for both languages, and site.pt.ts keeps the longer Brazilian
 * timeline. So the first milestones keep their roles in this order:
 * landing conversation, kickoff, design, build, launch; google conversation,
 * kickoff, design, build, google, launch, care; complete conversation,
 * design, build, content, launch (then care, English only).
 */
export const process = {
  id: 'process',
  confirmed: true,
  label: { index: '08', name: 'Process' } satisfies SectionLabel,
  h2: 'From first message to launch.',
  sub: 'One person, start to finish. No hand-offs.',
  defaultPlan: 'google' as PackageId,
  plans: {
    landing: plan('landing', 3, [
      { time: 'Before', title: 'Conversation', body: step.conversation, span: [0, 0] },
      { time: 'Day 0', title: 'Kickoff', body: step.kickoff, span: [1, 1] },
      { time: 'Day 1', title: 'Design', body: step.design, span: [1, 2] },
      { time: 'Day 2', title: 'Build', body: step.build, span: [2, 3] },
      { time: 'Day 3', title: 'Launch', body: step.launch, span: [3, 4] },
    ]),
    /** Default tab. */
    google: plan('google', 3, [
      { time: 'Before', title: 'Conversation', body: step.conversation, span: [0, 0] },
      { time: 'Day 0', title: 'Agreement and kickoff', body: step.kickoff, span: [1, 1] },
      { time: 'Day 1', title: 'Design', body: step.design, span: [1, 2] },
      { time: 'Day 2', title: 'Build', body: step.build, span: [2, 3] },
      { time: 'Days 2–3', title: 'Google setup and ads', body: step.google, span: [2.5, 3.5] },
      { time: 'Day 3', title: 'Launch and handover', body: step.launch, span: [3.5, 4] },
      { time: 'After', title: 'Care, if you want it', body: step.care, span: null },
    ]),
    complete: plan('complete', 3, [
      {
        time: 'Before',
        title: 'Conversation and brief',
        body: 'A WhatsApp chat or a 15-minute call, a short brief, the agreement and the first half. You send logins and material; Vesta writes the copy.',
        span: [0, 1],
      },
      { time: 'Day 1', title: 'Design', body: step.design, span: [1, 2] },
      { time: 'Day 2', title: 'Build', body: step.build, span: [2, 3] },
      {
        time: 'Days 2–3',
        title: 'Content, redirects, Google and ads',
        body: 'Copy on every page, redirects from your old site, local SEO, structured data, and the Google Ads campaign with its two landing pages.',
        span: [2.5, 3.5],
      },
      {
        time: 'Day 3',
        title: 'Launch',
        body: 'Domain connected, launch report delivered, repository and every login handed over. Second half due.',
        span: [3.5, 4],
      },
      { time: 'After', title: 'Care, 30 days included', body: 'Hosting, monitoring and changes for the first 30 days, then a short report.', span: null },
    ]),
  } satisfies Record<PackageId, ProcessPlan>,
  whatYouBring: {
    title: 'What you bring',
    items: [
      'Your logo and any brand material',
      'Your offer, prices and service area',
      'Photos of real work and real people, or a budget to shoot them',
      'Logins for your domain and Google Business Profile',
      'Access to Google Analytics and Google Ads, if you have them',
    ],
    closing: 'Everything else is on Vesta.',
    /** Visible on the closed Expand box. */
    keywords: ['Logo', 'Offer and prices', 'Photos', 'Logins'],
  },
  /** SMALL, ink-3. The one place that says when the three days start. */
  note: 'The clock starts when your content and logins arrive.',
};

/* ------------------------------------------------------------- 5.11 #faq */

export interface FaqItem {
  q: string;
  a: string;
  /** false = hidden, and left out of the FAQPage JSON-LD. */
  confirmed: boolean;
}

/** Section chrome for the FAQ. The questions are in `faq`. */
export const faqSection = {
  id: 'faq',
  label: { index: '10', name: 'Questions' } satisfies SectionLabel,
  h2: 'Frequently asked questions.',
  side: { label: 'Ask anything on WhatsApp →', text: waMessages.question } satisfies WaCta,
  /** Round 2: the same question by email (mailto via mail()). */
  email: { label: 'Or send it by email', subject: 'A question about Vesta' },
};

/** Render `confirmedOnly(faq)`. FAQPage JSON-LD uses the same filtered list. */
export const faq: FaqItem[] = [
  {
    q: 'Do you set up Google Ads?',
    a: "Yes, in Growth and Pro: a Google Ads search campaign built around your main services and set up with conversion tracking, so every call and form is counted. The ad spend is yours, paid straight to Google. Vesta doesn't manage the budget month to month unless you ask.",
    confirmed: true,
  },
  {
    q: 'Can you rebuild the website I already have?',
    a: 'Yes, and most projects start that way. The site is rebuilt in modern custom code on the same domain, with redirects so links and search results pointing to old pages keep working.',
    confirmed: true,
  },
  {
    q: 'Will I be on the first page of Google?',
    a: 'Nobody can honestly promise that. Vesta guarantees the technical work: a fast, indexable site submitted to Search Console on launch day, your Business Profile tuned up and, in Growth and Pro, local SEO and structured data. Where you rank then depends on your market and your content.',
    confirmed: true,
  },
  {
    q: 'How much does it cost?',
    a: 'Launch is $1,200, Growth $2,200 and Pro $3,400, in US dollars. The prices are fixed. Every project starts with a free analysis that confirms the right package, and the price is written into the agreement before work starts. Google Ads spend is separate and paid by you.',
    confirmed: true,
  },
  {
    q: 'How long does it take?',
    a: 'Three business days, for Launch, Growth and Pro alike. The launch date is written into the scope.',
    confirmed: true,
  },
  {
    q: 'Who owns the site?',
    a: 'You do: 100% of the code, design and content, and the Analytics and Ads accounts, all in your name with every login.',
    confirmed: true,
  },
  {
    q: 'How do I pay from the US?',
    a: 'In US dollars by Stripe invoice, Wise or international wire. Half to start, half at launch. A W-8BEN-E is available on request.',
    confirmed: true,
  },
  {
    q: 'Is there a contract?',
    a: 'Yes. A formal service agreement in English covering scope, timeline, payment, revisions and ownership, signed before work starts.',
    confirmed: true,
  },
  {
    q: 'What about the time difference?',
    a: 'São Paulo is one to two hours ahead of New York, depending on the season. Vesta works 9:00–18:00 local time, which covers most of the US Eastern and Central business day.',
    confirmed: true,
  },
  {
    q: 'What happens if Vesta is unavailable after launch?',
    a: 'You own the code, the domain and every login from launch day, so any developer can take the site over.',
    confirmed: true,
  },
  {
    q: 'Are the concept studies real clients?',
    a: "No. They are five studies by Vesta for fictional businesses in five different niches, labeled everywhere they appear. Real client sites are listed on the work page, each with a link to the live site. Measured before-and-after case studies are published only with the client's permission.",
    confirmed: true,
  },
  /* Hidden until the owner writes or approves the answers (§10 item 11). */
  {
    q: 'Can I update text, hours and prices myself?',
    a: '',
    confirmed: false,
  },
  {
    q: 'Where is the site hosted, and what does hosting cost?',
    a: '',
    confirmed: false,
  },
  {
    q: 'Why does a studio in Brazil cost less than a US agency?',
    a: 'One person, no account managers and lower overhead in São Paulo. The price reflects the structure, not shortcuts.',
    confirmed: false,
  },
];

/* ---------------------------------------------------------- 5.12 #finale */

export interface FinaleIntent {
  id: FinaleIntentId | CloudIntentId;
  label: string;
  text: string;
}

export const finale = {
  id: 'finale',
  h2: 'Send your current website. Get a free analysis.',
  body: 'Paste the link, or the business name if there is no site yet. The answer comes from the person who would build it.',
  /** Radio group label for the chips. */
  intentsLabel: 'What do you need?',
  intents: [
    { id: 'new', label: 'New website', text: waMessages.finale.new },
    { id: 'rebuild', label: 'Rebuild my website', text: waMessages.finale.rebuild },
    { id: 'google', label: 'Google visibility', text: waMessages.finale.google },
    { id: 'question', label: 'Just a question', text: waMessages.finale.question },
  ] satisfies FinaleIntent[],
  button: {
    label: 'Open WhatsApp',
    /** Prefill before any chip is chosen. */
    text: waMessages.hero,
    /** Label after a chip is chosen: "Open WhatsApp: {intent}". */
    withIntent: (intentLabel: string): string => `Open WhatsApp: ${intentLabel}`,
  },
  /** Round 2: email next to WhatsApp. Subject = the chosen chip's label
      (before a choice: contact.email.subject); body = the same prefill. */
  email: { label: 'Email', address: contact.email.address, aria: 'Email Vinícius at', subject: 'Website analysis' },
  number: {
    display: contact.whatsapp.display,
    copy: 'Copy number',
    copied: 'Copied',
    /** How long "Copied" shows. */
    copiedMs: 1600,
  },
  reassurance: 'A Brazilian number. WhatsApp messages are free from any country.',
  secondary: [
    { label: contact.linkedin.label, href: contact.linkedin.url },
    { label: 'See the packages', href: '/websites/#pricing' },
  ] satisfies Link[],
};

/* ------------------------------------------------------------ 5.13 footer */

export const footer = {
  brand: {
    blurb: 'Website creation and cloud operations on Azure. São Paulo.',
    tagline: brand.tagline,
  },
  columns: {
    /** The two fronts, then the company. */
    websites: {
      title: 'Websites',
      links: [
        { label: 'Website creation', href: '/websites/' },
        { label: 'Packages', href: '/websites/#pricing' },
        { label: 'Sites and studies', href: '/work/' },
      ] satisfies Link[],
    },
    cloud: {
      title: 'Cloud operations',
      links: [
        { label: 'Cloud operations', href: '/azure/' },
        { label: 'AKS management', href: '/azure/#aks' },
        { label: 'Cost reduction', href: '/azure/#cost' },
        { label: 'Environment cleanup', href: '/azure/#cleanup' },
        { label: 'Sustaining operations', href: '/azure/#sustaining' },
        { label: 'Build and pipelines', href: '/azure/#pipelines' },
        { label: '24/7 support', href: '/azure/#support' },
        { label: 'Engagements', href: '/engagements/' },
      ] satisfies Link[],
    },
    studio: {
      title: 'Vesta',
      links: [
        { label: 'About', href: '/about/' },
        { label: 'Contact', href: '/contact/' },
        { label: 'Privacy', href: '/privacy/' },
      ] satisfies Link[],
    },
    contact: {
      title: 'Contact',
      whatsapp: { label: `WhatsApp ${contact.whatsapp.display}`, text: waMessages.general } satisfies WaCta,
      linkedin: { label: contact.linkedin.name, href: contact.linkedin.url } satisfies Link,
      /** Static hours where the spec had a live clock. */
      hours: contact.hours.label,
      offset: contact.hours.offsetLine,
    },
  },
  /**
   * The orbit diagram (SPEC_COSMOS §4): Mars, 4 Vesta and Jupiter to scale.
   * Semi-major axes in AU; Vesta's eccentricity drawn true.
   */
  orbit: {
    caption: '4 Vesta · a 2.36 AU · 3.63-year orbit',
    bodies: [
      { name: 'Mars', a: 1.52, e: 0.093 },
      { name: '4 Vesta', a: 2.36, e: 0.089 },
      { name: 'Jupiter', a: 5.2, e: 0.049 },
    ],
  },
  /** SMALL dim. Pass measurements.performance and a formatted date. */
  buildLine: (performance: number, date: string): string =>
    `Designed, built and run by Vinícius Magno in São Paulo. This page: Lighthouse mobile performance ${performance}, measured ${date}.`,
  /** Labels for the existing `data-motion-toggle` (motion.ts sets them at runtime too). */
  motion: {
    on: 'Motion: on',
    off: 'Motion: off',
    ariaReduce: 'Reduce motion',
    ariaRestore: 'Turn motion on',
  },
  backToTop: 'Back to top ↑',
};

/* =========================================================================
   INNER PAGES (§7)
   ========================================================================= */

/* ------------------------------------------------------------------ about */

export const about = {
  seo: {
    title: 'About · Vesta',
    description:
      'Vesta is one engineer: Vinícius Magno, who builds websites and runs Azure environments. Background, company facts and how Vesta works.',
  } satisfies Seo,
  label: { index: null, name: 'About' } satisfies SectionLabel,
  h1: 'One engineer, accountable for the work.',
  lead: 'Vinícius Magno builds websites and runs Azure environments, personally.',
  /** Portrait section (same `founder.portrait.confirmed` gate). */
  bio: [
    'Most small Azure environments are run by whoever set them up, years ago, with nobody reading the bill. Vesta is the opposite: one accountable engineer, every change documented, a fixed price in writing.',
    'Vinícius holds a B.S. in Computer Science from Mackenzie Presbyterian University in São Paulo, and works on Microsoft Azure administration, cost optimization and cloud operations.',
    'One engineer means nothing gets lost between the review and the change. The person who reads the bill is the person who fixes it.',
  ],
  howVestaWorks: {
    title: 'How Vesta works',
    items: [
      'A free analysis first. Then a fixed price.',
      'The person you talk to does the work.',
      'Every change has a reason, a risk and a rollback, in writing.',
      'Measured, not claimed: savings come from your own bill, before and after.',
      'Two fronts, one standard: websites and cloud operations.',
    ],
  },
  /** Static replacement for the spec's live 24-hour bands. */
  hours: {
    title: "Your hours and São Paulo's",
    body: 'São Paulo is one to two hours ahead of New York, depending on the season. Working hours cover most of the US Eastern and Central business day.',
    hours: contact.hours.label,
  },
  companyFacts: {
    title: 'Company facts',
    rows: [
      { label: 'Legal name', value: brand.legalName },
      { label: 'CNPJ', value: brand.cnpj },
      { label: 'Based in', value: 'São Paulo, Brazil' },
      { label: 'Contracts', value: 'Formal agreement in English' },
      { label: 'Invoicing', value: 'USD via Stripe, Wise or international wire' },
      { label: 'Tax form', value: 'W-8BEN-E on request' },
    ] satisfies Fact[],
  },
  theName: {
    title: 'The name',
    text: 'Vesta is named after 4 Vesta, the brightest asteroid in the sky and the only one sometimes visible to the naked eye. Heinrich Olbers found it on 29 March 1807. It circles the Sun between Mars and Jupiter every 3.63 years.',
    /** One line on the older meaning of the name. */
    closing: { text: "Long before the asteroid, Vesta was the Roman goddess of the hearth, whose fire was never allowed to go out.", confirmed: true } satisfies Flagged,
    source: {
      publisher: 'NASA Science',
      title: '4 Vesta',
      year: null,
      accessed: 'September 2026',
      url: 'https://science.nasa.gov/solar-system/asteroids/4-vesta/',
      citation: 'NASA Science, "4 Vesta", accessed September 2026',
    },
  },
  /** Closing: render the finale module in compact form (reuse `finale`). */
  /** Round 2: the detail lives in expandable boxes; titles + keywords stay visible. */
  more: {
    builder: { title: 'One engineer', keywords: ['Documented changes', 'No hand-offs'] },
    background: { title: 'Background', keywords: ['B.S. Computer Science', 'Mackenzie', 'Microsoft Azure'] },
    entity: { title: 'Legal entity', keywords: ['Vesta Consultoria', 'CNPJ'] },
    paperwork: { title: 'Contracts and invoicing', keywords: ['In English', 'USD', 'W-8BEN-E'] },
    overlap: { keywords: ['1–2 hours ahead of New York'] },
    story: { title: 'The story', keywords: ['Found in 1807', '3.63-year orbit', 'Goddess of the hearth'] },
    orbit: { title: 'The orbit, to scale', keywords: ['2.36 AU', '3.63 years', 'Mars to Jupiter'] },
  },
  /** Round 3: the 3D asteroid in "The name" (NASA Dawn shape figures). */
  asteroid: { name: '4 Vesta', dims: '572 × 557 × 446 km', mean: '≈ 525 km', hint: 'Drag to turn it' },
  /** Label beside the Sun in the orbit diagram. */
  sun: 'Sun',
  /** Closing: the email companion to the WhatsApp button. */
  emailButton: 'Send an email',
};

/* ---------------------------------------------------------------- contact */

export interface QuickStart {
  id: QuickStartId;
  label: string;
  text: string;
}

export const contactPage = {
  seo: {
    title: 'Contact · Vesta',
    description:
      'Message Vinícius Magno on WhatsApp or by email about a website or Azure operations. Free first analysis. Replies Mon–Fri, 9:00–18:00 São Paulo time.',
  } satisfies Seo,
  label: { index: null, name: 'Contact' } satisfies SectionLabel,
  h1: 'Talk to the engineer who does the work.',
  lead: 'WhatsApp or email, straight to Vinícius. Replies Mon–Fri, 9:00–18:00 São Paulo time (UTC−3).',
  /** The email line under the lead: the address set large, copyable. */
  email: { label: 'Email', write: 'Write an email', copy: 'Copy address', copied: 'Copied' },
  /** Faceted violet panel: the number at N2, then three starlight quick-starts. */
  panel: {
    label: 'WhatsApp',
    number: contact.whatsapp.display,
    quickStarts: [
      { id: 'website', label: 'I need a website', text: waMessages.contact.website },
      { id: 'admin', label: 'I need cloud operations', text: waMessages.contact.admin },
      { id: 'cost', label: 'Review my Azure costs', text: waMessages.contact.cost },
    ] satisfies QuickStart[],
  },
  /** Desktop QR code for the generic link, generated at build time. */
  qr: {
    target: contact.whatsapp.url,
    caption: 'Scan to continue on your phone.',
  },
  /** Optional composer; stores nothing. Hidden without JS. */
  helper: {
    title: 'Message helper',
    fields: {
      business: { label: 'Company name' },
      currentUrl: { label: 'Company website (optional)', placeholder: 'yourcompany.com' },
      need: {
        legend: 'What you need',
        options: [
          { id: 'website', label: 'Website' },
          { id: 'admin', label: 'Administration' },
          { id: 'ops', label: 'Operations' },
          { id: 'cost', label: 'Azure costs' },
          { id: 'question', label: 'A question' },
        ] satisfies { id: HelperNeed; label: string }[],
      },
      extra: { label: 'Anything else' },
    },
    button: 'Open in WhatsApp',
    emailButton: 'Send by email',
    preview: 'Your message',
    note: 'Nothing is sent to Vesta or stored. Each button opens your app with the message ready; you choose whether to send it.',
    message: contactHelperMessage,
  },
  include: {
    title: 'What to include in your first message',
    items: [
      { index: '01', text: 'What the company does and where' },
      { index: '02', text: 'What runs on Azure, roughly' },
      { index: '03', text: 'Your monthly Azure spend, roughly' },
      { index: '04', text: 'What worries you, and any deadline' },
    ],
  },
  linkedin: { title: 'LinkedIn', label: contact.linkedin.name, href: contact.linkedin.url },
  /** Static hours; the spec's four clocks are removed. */
  hours: { title: 'Hours', text: contact.hours.label, offset: contact.hours.offsetLine },
  company: {
    title: 'Company',
    rows: [
      { label: 'Legal name', value: brand.legalName },
      { label: 'CNPJ', value: brand.cnpj },
      { label: 'Based in', value: 'São Paulo, Brazil' },
    ] satisfies Fact[],
  },
  configureLink: { label: 'Or configure a website build →', href: '/websites/#configure' } satisfies Link,
  /** Round 2: keywords for the expandable boxes on /contact/. */
  more: {
    include: { keywords: ['The company', 'What runs', 'Spend', 'Deadline'] },
    company: { keywords: ['CNPJ', 'São Paulo, Brazil'] },
  },
};

/* ------------------------------------------------------------------- work */

export const work = {
  seo: {
    title: 'Work · Vesta',
    description:
      'Live websites built by Vesta for businesses in Brazil, five concept studies, and three founding-client places for international projects.',
  } satisfies Seo,
  label: { index: null, name: 'Work' } satisfies SectionLabel,
  h1: 'Client sites, live today.',
  lead: "Every site below is live and was built by Vesta. Measured before-and-after case studies still need the client's permission, and three international places are open for them.",
  /** Founding-clients list and CTA: reuse `founding.slots`, `founding.statusLabels`, `founding.cta`. */
  founding: {
    title: founding.title,
    cta: founding.cta,
  },
  concept: {
    title: 'Concept 01 · A study',
    /** LABEL in rosso-hi. */
    label: 'Concept · Fictional business',
    text: 'A fictional roofing company in Austin, TX, and its website before and after a rebuild. Not client work.',
    link: { label: 'Open the study →', href: '/work/concept-01/' } satisfies Link,
  },
  /** Round 2: the five-study gallery on /work/ (data: src/data/concepts). */
  studies: {
    label: 'Concept studies · Fictional businesses',
    title: 'Five niches, five rebuilds.',
    lead: 'Fictional businesses, common problems. Each study shows the old site, the rebuild and how it is built.',
    open: 'Open the study',
    before: 'Before',
    foundingMore: { title: 'How a founding place works', keys: ['Reduced price', 'Published case study'] },
  },
};

/* ------------------------------------------------------ live client sites */

export interface LiveSite {
  name: string;
  sector: string;
  /** City and country, as rendered. */
  place: string;
  /** The live site. The row shows its host without "www.". */
  url: string;
}

export interface LiveSites {
  /** Anchor of the full list on /work/. */
  id: string;
  /** /work/: the full list, under the page head. */
  label: string;
  h2: string;
  lead: string;
  /** Screen readers, after each outbound link. */
  newTab: string;
  /** /websites/: the short version, under the hero's concept studies. */
  teaser: { label: string; h2: string; lead: string; more: Link };
  items: LiveSite[];
}

/**
 * Sites built by Vesta and live today. English pages only: site.pt.ts sets
 * this to null, and the /en/ wrappers of /work/ and /websites/ pass the
 * sections in, so the Portuguese pages do not change. Every URL answered
 * 200 when it was listed (2026-12-13); drop any that stops answering. No
 * numbers here: measured before-and-after case studies still need the
 * client's permission (src/content/cases).
 */
export const liveSites: LiveSites | null = {
  id: 'sites',
  label: 'Client sites',
  h2: 'Sites built by Vesta.',
  lead: 'Live sites for businesses in Brazil. Each link opens the site itself, as it runs today.',
  newTab: '(opens in a new tab)',
  teaser: {
    label: 'Client sites',
    h2: 'Built by Vesta, live today.',
    lead: 'The study above is a fictional business. These are client sites in Brazil, built by Vesta and running now.',
    more: { label: 'See all the work', href: '/work/#sites' },
  },
  items: [
    { name: 'Stratux Consultoria', sector: 'Accounting and business consulting', place: 'São Paulo, Brazil', url: 'https://www.stratuxconsultoria.com.br/' },
    { name: 'Hibero Extintores', sector: 'Fire safety', place: 'Carapicuíba, Brazil', url: 'https://hiberoextintores.com.br/' },
    { name: 'Dutra 100 Extintores', sector: 'Fire safety', place: 'Arujá, Brazil', url: 'https://dutra100-extintores.com.br/' },
    { name: 'AGN Extintores', sector: 'Fire safety', place: "Santa Bárbara d'Oeste, Brazil", url: 'https://agnextintores.com.br/' },
    { name: 'Grupo Alvo', sector: 'Growth marketing agency', place: 'Brazil', url: 'https://alvomkt.com/' },
    { name: 'Extintores Condor', sector: 'Fire safety', place: 'Campinas, Brazil', url: 'https://www.extintorescondor.com.br/' },
  ] satisfies LiveSite[],
};

/* ------------------------------------------------------ /work/concept-01/ */

export const conceptPage = {
  seo: {
    title: 'Concept 01, a study · Vesta',
    description:
      'Concept 01 is a study by Vesta: a fictional roofing company and its website, before and after a rebuild. Not client work.',
    noindex: true,
  } satisfies Seo,
  /** Persistent top banner (graphite). */
  banner: 'Concept study. Halden Roofing is a fictional business. This is not client work.',
  label: { index: null, name: 'Concept 01' } satisfies SectionLabel,
  h1: 'Halden Roofing, rebuilt.',
  lead: 'A study by Vesta. The business is fictional. The problems it shows are common.',
  brief: {
    title: 'The brief (fictional)',
    text: 'Halden Roofing, a roofing company in Austin, TX, is rebuilding a 2016 template site.',
  },
  before: { title: 'Before', annotations: concept.annotations.before },
  after: { title: 'After', annotations: concept.annotations.after },
  /** Static exploded view: reuse `build.layers`. */
  layers: { title: 'The six layers' },
  pricing: {
    title: 'How it would be priced',
    text: 'This scope would be Pro: $3,400, fixed after a free analysis.',
    cta: { label: 'Ask for a quote on WhatsApp →', text: waMessages.pricing.complete } satisfies WaCta,
  },
  /** Round 2: the study template (/work/concept-NN/), shared by all five concepts. */
  study: {
    banner: (name: string) => `Concept study. ${name} is a fictional business. This is not client work.`,
    seoTitle: (n: string) => `Concept ${n}, a study · Vesta`,
    seoDescription: (niche: string, city: string) =>
      `A study by Vesta: a fictional ${niche.toLowerCase()} in ${city} and its website, before and after a rebuild. Not client work.`,
    facts: { niche: 'Niche', city: 'City', domain: 'Domain', phone: 'Phone', status: 'Status' },
    status: 'Fictional',
    before: { kicker: 'The old template', title: 'Before' },
    after: { kicker: 'Rebuilt by Vesta', title: 'After' },
    findings: 'Findings',
    layers: { kicker: 'How it is built', title: 'The six layers', more: 'What each layer does' },
    pricing: {
      kicker: 'Price',
      title: 'How it would be priced',
      line: '$3,400, fixed after a free analysis.',
      text: 'This scope, a rebuild with new copy, a page per service and redirects from the old site, would be Pro. The price is fixed, and written into the agreement after a free analysis.',
      cta: 'Request a free analysis',
      mail: 'Or write by email',
    },
    next: { label: 'Next study', all: 'All five studies' },
  },
};

/* ---------------------------------------------------------------- privacy */

export interface PrivacyClause {
  id: string;
  title: string;
  paragraphs: string[];
  links: Link[];
}

export const privacy = {
  seo: {
    title: 'Privacy · Vesta',
    description: 'What this website collects (visit statistics through Google Analytics, only with your permission) and how to ask Vesta about your data.',
  } satisfies Seo,
  h1: 'Privacy',
  /** ISO date; render as "Last updated {formatDate(updated)}". */
  updated: '2026-12-01',
  updatedLabel: 'Last updated',
  /** Sticky clause index title. */
  indexTitle: 'On this page',
  clauses: [
    {
      id: 'who',
      title: 'Who runs this site',
      paragraphs: [`This site is run by ${brand.legalName}, CNPJ ${brand.cnpj}, based in São Paulo, Brazil.`],
      links: [],
    },
    {
      /* Keep this clause true: update it the day any cookie, analytics or third-party font is added. */
      id: 'collects',
      title: 'What this site collects',
      paragraphs: [
        'This site uses Google Tag Manager and Google Analytics to count visits and to see which buttons lead to a conversation (for example, a click on WhatsApp or email). Measurement cookies are set only if you accept them in the notice; without your permission Google receives only cookieless signals with technical data about the visit. When Vesta runs Google Ads, the Google Ads conversion tag counts which ad clicks led to a conversation, only with your permission; no remarketing or ad personalization is used, and nothing you type in the configurator is sent.',
        'Your choice is kept in this browser and can be changed at any time with the button below.',
        'Fonts are served from this site, not from a third party.',
      ],
      links: [{ label: 'How Google uses data ↗', href: 'https://policies.google.com/technologies/partner-sites' }],
    },
    {
      id: 'configurator',
      title: 'The configurator and message helper',
      paragraphs: [
        'Both run entirely in your browser. Nothing you type is stored or sent to Vesta.',
        'The button opens WhatsApp with your message ready. Nothing is sent until you press send there.',
      ],
      links: [],
    },
    {
      id: 'third-parties',
      title: 'WhatsApp and LinkedIn',
      paragraphs: [
        'Links to WhatsApp and LinkedIn open services run by third parties, under their own privacy policies.',
        'Messages you send there are used only to answer you and, if you hire Vesta, to deliver the project.',
      ],
      links: [
        { label: 'WhatsApp privacy policy ↗', href: 'https://www.whatsapp.com/legal/privacy-policy' },
        { label: 'LinkedIn privacy policy ↗', href: 'https://www.linkedin.com/legal/privacy-policy' },
      ],
    },
    {
      id: 'hosting',
      title: 'Hosting',
      paragraphs: [
        'The site is hosted on GitHub Pages. GitHub may keep standard server logs, such as IP address, browser and requested page, for security.',
      ],
      links: [
        {
          label: 'GitHub privacy statement ↗',
          href: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
        },
      ],
    },
    {
      id: 'requests',
      title: 'Your requests',
      paragraphs: [
        'To ask what Vesta holds about you, or to have it corrected or deleted, message Vinícius on WhatsApp or LinkedIn.',
      ],
      links: [
        { label: 'WhatsApp', href: contact.whatsapp.url },
        { label: 'LinkedIn ↗', href: contact.linkedin.url },
      ],
    },
  ] satisfies PrivacyClause[],
};

/* -------------------------------------------------------------------- 404 */

export const notFound = {
  seo: {
    title: 'Page not found · Vesta',
    description: 'This page was not found.',
    noindex: true,
  } satisfies Seo,
  numeral: '404',
  /** Label on the framing dimension lines (CSS uppercase). */
  dimension: 'Route not found',
  text: 'This page was not found.',
  links: [
    { label: 'Home', href: '/' },
    { label: 'Websites', href: '/websites/' },
    { label: 'Cloud operations', href: '/azure/' },
  ] satisfies Link[],
  cta: generalCta,
};

/* ------------------------------------------------------------------ legal */

export const legal = {
  privacyUrl: '/privacy/',
  copyright: `© ${new Date().getFullYear()} ${brand.legalName} · CNPJ ${brand.cnpj} · ${brand.city}, ${brand.country}`,
};

/* ------------------------------------------------------ the home film */

/**
 * The home page (src/components/film/): one continuous 3D film led by the
 * scroll. The rock is 4 Vesta; the fire inside it is the goddess of the
 * hearth (about.theName). Titles come in two parts: plain, then the emphasis.
 * Every fact here is stated elsewhere in this file.
 */
export interface FilmTitle {
  a: string;
  b: string;
}
export interface FilmRow {
  name: string;
  text: string;
  value: string;
  href: string;
}

export const film = {
  menu: [
    { label: 'Websites', href: '/websites/' },
    { label: 'Azure cloud', href: '/azure/' },
    { label: 'Engagements', href: '/engagements/' },
    { label: 'About', href: '/about/' },
  ] satisfies Link[],
  calm: 'View without motion',
  moving: 'View with motion',
  hint: 'Scroll',
  hero: {
    title: { a: 'Websites and Azure cloud,', b: 'by one engineer.' } satisfies FilmTitle,
    lead: 'Vesta builds websites for businesses and runs Microsoft Azure environments. The person you talk to is the one who does the work.',
    cta: 'Talk to Vinícius',
    more: 'See what Vesta does',
  },
  sites: {
    title: { a: 'Websites', b: 'made to measure.' } satisfies FilmTitle,
    lead: 'New or rebuilt, in custom code, set up to be found on Google. Fixed prices from $1,200.',
    more: { label: 'See website creation', href: '/websites/' } satisfies Link,
  },
  /** Drawn on the carved slab: a page for nobody in particular. */
  page: { brand: 'Your business', nav: ['Services', 'About', 'Contact'], h1: 'Your business,', h2: 'well presented.', text: ['What you do, for whom', 'and how to reach you.'], button: 'WhatsApp' },
  fire: {
    title: { a: 'A fire that', b: 'never goes out.' } satisfies FilmTitle,
    lead: 'In ancient Rome, Vesta was the goddess of the hearth, whose fire was never allowed to go out. Vesta looks after your Azure with the same care.',
  },
  cloud: {
    title: { a: 'Your Azure,', b: 'in order.' } satisfies FilmTitle,
    more: { label: 'See cloud operations', href: '/azure/' } satisfies Link,
  },
  steps: {
    title: { a: 'From the first message', b: 'to delivery.' } satisfies FilmTitle,
    items: [
      { title: 'Conversation', text: 'You say what you need on WhatsApp. The answer comes from the engineer who would do the work.' },
      { title: 'Free analysis', text: 'The right website package, or a read-only review of the Azure bill.' },
      { title: 'Price in writing', text: 'Scope, timeline and price agreed before work starts.' },
      { title: 'Delivery', text: 'The site live in your accounts, or the Azure changes documented, each with its rollback.' },
    ],
  },
  engineer: {
    title: { a: 'One engineer,', b: 'start to finish.' } satisfies FilmTitle,
    lead: 'Vinícius Magno holds a B.S. in Computer Science from Mackenzie and builds websites and runs Azure environments himself.',
    more: { label: 'Meet Vinícius', href: '/about/' } satisfies Link,
  },
  start: {
    title: { a: 'Where', b: 'to start.' } satisfies FilmTitle,
    groups: [
      {
        name: 'Websites',
        rows: packages.map((p) => ({ name: p.name, text: p.tagline, value: p.price.display, href: '/websites/#pricing' })) as FilmRow[],
        more: { label: 'Sites built by Vesta', href: '/work/' } satisfies Link,
      },
      {
        name: 'Azure cloud',
        rows: engagements.models.map((m) => ({ name: m.name, text: m.tagline, value: m.price, href: '/engagements/' })) as FilmRow[],
        more: { label: 'How an engagement works', href: '/engagements/' } satisfies Link,
      },
    ],
  },
  faq: {
    title: { a: 'Common', b: 'questions.' } satisfies FilmTitle,
    items: [faq[3], faq[4], faq[1], faq[5], cloudFaq[0], cloudFaq[1]],
  },
  contact: {
    title: { a: 'Send a few lines.', b: 'Get a free first analysis.' } satisfies FilmTitle,
    lead: homeFinale.body,
  },
  end: { line: 'Websites and Azure cloud, by one engineer.', cta: 'Talk on WhatsApp' },
};

/* ------------------------------------------------- the other pages' films */

/** Cuts an existing title in two: what comes before, and the emphasis. */
export function titled(text: string, emphasis: string): FilmTitle {
  if (!text.endsWith(emphasis)) throw new Error(`titled: "${text}" does not end with "${emphasis}"`);
  return { a: text.slice(0, -emphasis.length).trim(), b: emphasis };
}

/**
 * Titles and the few lines that exist only in the films of the inner pages
 * (src/components/film/, src/scripts/film/). Everything else on those pages
 * comes from the sections above.
 */
export const pages = {
  websites: {
    hero: titled(hero.h1, 'the business.'),
    problem: titled(problem.h2, 'fall short.'),
    rebuild: { a: 'All three, solved', b: 'in one project.' } satisfies FilmTitle,
    layers: { a: 'Inside', b: 'a Vesta website.' } satisfies FilmTitle,
    stance: { a: 'Ads are rented.', b: 'A website is yours.' } satisfies FilmTitle,
    visibility: titled(visibility.h2, 'what you do.'),
    pricing: titled(pricing.h2, 'Three business days.'),
    configure: titled(configure.h2, 'your website.'),
    process: titled(process.h2, 'to launch.'),
    contact: titled(finale.h2, 'Get a free analysis.'),
    live: titled('Built by Vesta, live today.', 'live today.'),
    more: 'See packages',
    details: 'Compare the three',
    end: 'Websites that match the business.',
  },
  azure: {
    hero: titled(azurePage.h1, 'on Microsoft Azure.'),
    cta: 'Free cost review',
    more: 'See the six services',
    problem: titled(cloudProblem.h2, 'unnoticed.'),
    stance: { a: 'The cloud bills by the hour.', b: 'It needs an owner.' } satisfies FilmTitle,
    pillars: titled(pillars.h2, 'Microsoft publishes.'),
    catalog: titled(catalog.page.h2, 'one engineer.'),
    review: { a: 'What the free review', b: 'hands you.' } satisfies FilmTitle,
    costs: { a: 'What a review', b: 'usually finds.' } satisfies FilmTitle,
    costsHead: ['Finding', 'Before', 'After'],
    method: titled(method.h2, 'maintain.'),
    stanceMore: { a: 'With your team', b: 'or without.' } satisfies FilmTitle,
    contact: titled(cloudFinale.h2, 'Get a free cost review.'),
    next: { label: 'See the engagements', href: '/engagements/' } satisfies Link,
    end: 'Cloud operations on Microsoft Azure, by one engineer.',
  },
  engagements: {
    hero: titled(engagementsPage.h1, 'One free review first.'),
    more: 'See the three',
    models: [
      { a: 'Cost review,', b: 'free.' },
      { a: 'Optimization project,', b: 'at a fixed price.' },
      { a: 'Managed operations,', b: 'every month.' },
    ] satisfies FilmTitle[],
    includes: { a: 'What each one', b: 'includes.' } satisfies FilmTitle,
    terms: { a: 'Terms', b: 'in writing.' } satisfies FilmTitle,
    end: 'It starts with a free, read-only review.',
  },
  about: {
    hero: titled(about.h1, 'accountable for the work.'),
    more: 'Where the name comes from',
    name: { a: 'The name comes', b: 'from an asteroid.' } satisfies FilmTitle,
    nameLead: '4 Vesta is the brightest asteroid in the sky and the only one sometimes visible to the naked eye. Heinrich Olbers found it on 29 March 1807.',
    size: 'Size',
    orbit: { a: 'Around the Sun', b: 'every 3.63 years.' } satisfies FilmTitle,
    orbitLead: 'It circles between Mars and Jupiter, at 2.36 AU from the Sun. One AU is the average distance from the Earth to the Sun.',
    fire: { a: 'And from the goddess', b: 'of the hearth.' } satisfies FilmTitle,
    bio: { a: 'The person who reads the bill', b: 'is the person who fixes it.' } satisfies FilmTitle,
    works: { a: 'How Vesta', b: 'works.' } satisfies FilmTitle,
    facts: { a: 'Company', b: 'facts.' } satisfies FilmTitle,
    record: { a: 'Experience,', b: 'in the open.' } satisfies FilmTitle,
    end: 'One engineer, accountable for the work.',
  },
  contact: {
    hero: titled(contactPage.h1, 'who does the work.'),
    cta: 'Open WhatsApp',
    starts: { a: 'Start with', b: 'one line.' } satisfies FilmTitle,
    helper: { a: 'Or put together', b: 'your message.' } satisfies FilmTitle,
    details: { a: 'Hours', b: 'and details.' } satisfies FilmTitle,
    end: 'The answer comes from the engineer who does the work.',
  },
  work: {
    hero: titled(work.studies.title, 'five rebuilds.'),
    more: 'See the first study',
    clients: titled(work.h1, 'live today.'),
    clientsLead: work.lead,
    founding: { a: 'Founding clients:', b: 'three places.' } satisfies FilmTitle,
    all: 'All five studies',
    contact: titled(finale.h2, 'Get a free analysis.'),
    end: 'Websites that match the business.',
  },
  study: {
    emphasis: ['rebuilt.'],
    before: { a: 'The old', b: 'template.' } satisfies FilmTitle,
    after: { a: 'Rebuilt', b: 'by Vesta.' } satisfies FilmTitle,
    layers: { a: 'The six', b: 'layers.' } satisfies FilmTitle,
    brief: { a: 'The brief,', b: 'also fictional.' } satisfies FilmTitle,
    pricing: { a: 'How it would', b: 'be priced.' } satisfies FilmTitle,
    next: { a: 'The other', b: 'studies.' } satisfies FilmTitle,
  },
  notFound: { a: 'This page', b: 'was not found.' } satisfies FilmTitle,
};
