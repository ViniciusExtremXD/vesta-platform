/**
 * Imagens paradas do filme da home (src/assets/film/) e as capas de link
 * (public/og/default*.png), fotografadas do próprio filme.
 *
 *   npm run dev            # em outro terminal (ou qualquer endereço do site)
 *   node scripts/film-stills.mjs http://localhost:4321
 *
 * Precisa de uma máquina com placa de vídeo. As imagens aparecem para quem
 * abre sem 3D; a da rocha também segura o lugar enquanto a cena é preparada.
 */
import { existsSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';

const ORIGIN = (process.argv[2] || 'http://localhost:4321').replace(/\/$/, '');
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome'].find((p) => existsSync(p));
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--hide-scrollbars'] });

async function shot(path, size, scale, hide, p) {
  const page = await browser.newPage();
  await page.setViewport({ ...size, deviceScaleFactor: scale });
  await page.evaluateOnNewDocument(() => localStorage.setItem('vesta-consent-v2', 'denied'));
  await page.setRequestInterception(true);
  page.on('request', (r) => (/googletagmanager|google-analytics/.test(r.url()) ? r.abort() : r.continue()));
  await page.goto(ORIGIN + path, { waitUntil: 'load' });
  await page.waitForFunction(() => window.__film?.ready(), { timeout: 30000 });
  await page.addStyleTag({ content: `${hide}{display:none!important}.vf-lead{max-width:30ch!important}` });
  await page.evaluate((x) => window.__film.seek(x), p);
  await new Promise((r) => setTimeout(r, 2400));
  const png = await page.screenshot({ type: 'png' });
  await page.close();
  return sharp(png);
}

const ALL = '.vf-chapter,.vf-top,.vf-bar,.vf-hint';
const frame = { width: 1440, height: 900 };
// the rock's radius is 360 px in this frame; each crop is centred on it
const stills = [
  ['rocha', 0, { left: 576, top: 0, width: 864, height: 900 }],
  ['pagina', 0.248, { left: 612, top: 144, width: 776, height: 600 }],
  ['fogo', 0.428, { left: 576, top: 0, width: 864, height: 900 }],
];
// everything is shot first and written at the end: writing would reload the dev server
const files = await Promise.all([
  ...stills.map(async ([name, p, c]) => {
    const img = await shot('/?filme=limpo', frame, 2, ALL, p);
    return [`src/assets/film/${name}.webp`, await img.extract({ left: c.left * 2, top: c.top * 2, width: c.width * 2, height: c.height * 2 }).resize(1200).webp({ quality: 84 }).toBuffer()];
  }),
  ...[['/', 'default'], ['/en/', 'default-en']].map(async ([path, name]) => {
    const img = await shot(`${path}?filme`, { width: 1200, height: 630 }, 1, '.vf-menu,.lang,.vf-top .vf-btn,.vf-hint,.vf-actions,.vf-bar', 0);
    return [`public/og/${name}.png`, await img.png({ palette: true, quality: 92, compressionLevel: 9 }).toBuffer()];
  }),
]);
await browser.close();
for (const [file, data] of files) {
  await writeFile(file, data);
  console.log(file, Math.round(data.length / 1024), 'kB');
}
