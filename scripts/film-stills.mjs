/**
 * Imagens paradas dos filmes (src/assets/film/) e as capas de link
 * (public/og/), fotografadas dos próprios filmes.
 *
 *   npm run dev            # em outro terminal (ou qualquer endereço do site)
 *   node scripts/film-stills.mjs http://localhost:4321            # todas
 *   node scripts/film-stills.mjs http://localhost:4321 azure og   # só as que têm esses nomes
 *
 * Precisa de uma máquina com placa de vídeo. As imagens aparecem para quem
 * abre sem 3D; a da primeira tela também segura o lugar enquanto a cena é
 * preparada. Depois de mudar um filme, refaça as dele.
 */
import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';

const ORIGIN = (process.argv[2] || 'http://localhost:4321').replace(/\/$/, '');
const only = process.argv.slice(3);
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome'].find((p) => existsSync(p));
const ALL = '.vf-chapter,.vf-top,.vf-bar,.vf-hint,.vf-note,.vf-pin';
const COVER = '.vf-menu,.lang,.vf-top .vf-btn,.vf-hint,.vf-actions,.vf-bar,.vf-note';
const studies = { halden: '01', dental: '02', restaurant: '03', law: '04', fitness: '05' };
const langs = [['pt', ''], ['en', '/en']];

/* [file, page, moment of the film, a crop of its own] */
const stills = [
  ['film/rocha', '/', 0],
  ['film/pagina', '/', 0.248, { left: 612, top: 144, width: 776, height: 600 }],
  ['film/fogo', '/', 0.428, { left: 576, top: 0, width: 864, height: 900 }],
  ...langs.flatMap(([l, b]) => [
    [`film/stills/sites-${l}`, `${b}/websites/`, 0],
    [`film/stills/sites-camadas-${l}`, `${b}/websites/`, 3.42],
    [`film/stills/work-${l}`, `${b}/work/`, 0],
    ...Object.entries(studies).flatMap(([id, n]) => [[`film/stills/study-${id}-${l}`, `${b}/work/concept-${n}/`, 0], [`film/stills/study-${id}-camadas-${l}`, `${b}/work/concept-${n}/`, 3.42]]),
  ]),
  ['film/stills/azure', '/azure/', 0],
  ['film/stills/azure-problema', '/azure/', 1.82],
  ['film/stills/azure-horas', '/azure/', 2.5],
  ['film/stills/azure-orbitas', '/azure/', 3.4],
  ['film/stills/engagements', '/engagements/', 0],
  ['film/stills/engagements-review', '/engagements/', 1.5],
  ['film/stills/engagements-optimize', '/engagements/', 2.5],
  ['film/stills/engagements-operate', '/engagements/', 3.8],
  ['film/stills/about-orbita', '/about/', 2.5],
  ['film/stills/contact', '/contact/', 0],
  ['film/stills/rocha', '/privacy/', 0],
];
const covers = langs.flatMap(([l, b]) => [['default', '/'], ...['websites', 'azure', 'engagements', 'about', 'contact', 'work'].map((p) => [p, `/${p}/`])].map(([name, path]) => [`og/${name}${l === 'en' ? '-en' : ''}`, b + path]));

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--hide-scrollbars'] });
async function shot(path, size, scale, hide, x) {
  const own = await browser.createBrowserContext(); // a window of its own: a hidden tab does not draw
  const page = await own.newPage();
  try {
    await page.setViewport({ ...size, deviceScaleFactor: scale });
    await page.evaluateOnNewDocument(() => localStorage.setItem('vesta-consent-v2', 'denied'));
    await page.setRequestInterception(true);
    page.on('request', (r) => (/googletagmanager|google-analytics/.test(r.url()) ? r.abort() : r.continue()));
    await page.goto(ORIGIN + path, { waitUntil: 'load' });
    await page.waitForFunction(() => window.__film?.ready(), { timeout: 40000 });
    await page.addStyleTag({ content: `${hide}{display:none!important}.vf-lead{max-width:30ch!important}` });
    await page.evaluate((v) => window.__film.seek(v), x);
    await new Promise((r) => setTimeout(r, 2400));
    const at = await page.evaluate((v) => window.__film.place(v), x);
    return { img: sharp(await page.screenshot({ type: 'png' })), at };
  } finally { await own.close(); }
}

const jobs = [
  ...stills.map(([name, path, x, crop]) => [name, async () => {
    const { img, at } = await shot(`${path}?filme=limpo`, { width: 1440, height: 900 }, 2, ALL, x);
    // the box the styles give the still: 2.4 × 2.5 radii round its centre, inside the screen
    const l = Math.max(0, Math.round(at.x - 1.2 * at.r)), t = Math.max(0, Math.round(at.y - 1.25 * at.r));
    const c = crop || { left: l, top: t, width: Math.min(1440 - l, Math.round(2.4 * at.r)), height: Math.min(900 - t, Math.round(2.5 * at.r)) };
    return [`src/assets/${name}.webp`, await img.extract({ left: c.left * 2, top: c.top * 2, width: c.width * 2, height: c.height * 2 }).resize(1200).webp({ quality: 84 }).toBuffer()];
  }]),
  ...covers.map(([name, path]) => [name, async () => {
    const { img } = await shot(`${path}?filme`, { width: 1200, height: 630 }, 1, COVER, 0);
    if (name.startsWith('og/default')) return [`public/${name}.png`, await img.png({ palette: true, quality: 92, compressionLevel: 9 }).toBuffer()];
    return [`public/${name}.jpg`, await img.jpeg({ quality: 86, mozjpeg: true }).toBuffer()]; // WhatsApp skips heavy covers
  }]),
].filter(([name]) => !only.length || only.some((o) => name.includes(o)));

// everything is shot first and written at the end: writing would reload the dev server
const files = [];
await Promise.all([0, 1, 2, 3].map(async () => { for (let job; (job = jobs.shift()); ) files.push(await job[1]()); }));
await browser.close();
await mkdir('src/assets/film/stills', { recursive: true });
for (const [file, data] of files.sort()) {
  await writeFile(file, data);
  console.log(file, Math.round(data.length / 1024), 'kB');
}
