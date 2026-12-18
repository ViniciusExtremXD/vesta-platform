/**
 * Fotos dos cinco estudos (src/components/concepts/) para os filmes: o site
 * antigo, o refeito e cada uma das seis camadas, nos dois idiomas.
 *
 *   npm run dev            # em outro terminal
 *   node scripts/plate-shots.mjs http://localhost:4321
 *
 * Grava em src/assets/film/plates/<estudo>-<idioma>-<parte>.webp. A página
 * /lab/plate-<estudo>/ só existe no modo de desenvolvimento.
 */
import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';

const ORIGIN = (process.argv[2] || 'http://localhost:4321').replace(/\/$/, '');
const OUT = 'src/assets/film/plates';
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome'].find((p) => existsSync(p));
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--hide-scrollbars'] });
const files = [];

for (const [lang, base] of [['pt', ''], ['en', '/en']]) {
  for (const id of ['halden', 'dental', 'restaurant', 'law', 'fitness']) {
    const page = await browser.newPage();
    await page.setViewport({ width: 1340, height: 1800, deviceScaleFactor: 1 });
    await page.goto(`${ORIGIN}${base}/lab/plate-${id}/`, { waitUntil: 'networkidle0' });
    await page.addStyleTag({
      content: `html,body,.cp,.cp-frame,[data-shot="after"] .cp-screen{background:transparent!important}
        .cp-frame::after{display:none!important} .cp-screen{border-radius:0!important} *{animation:none!important;transition:none!important}`,
    });
    await page.evaluate(() => document.fonts.ready);
    const shot = async (name, sel, only, clear) => {
      // the finished site: without the loading bars of the speed layer
      await page.evaluate((n) => document.querySelectorAll('[data-shot="after"] .cp-layer').forEach((l) => { l.style.visibility = (n ? l.classList.contains(`cp-l${n}`) : !l.classList.contains('cp-l3')) ? 'visible' : 'hidden'; }), only);
      const el = await page.$(sel);
      const png = await el.screenshot({ type: 'png', omitBackground: clear });
      const data = await sharp(png).webp(clear ? { quality: 82, alphaQuality: 90 } : { quality: 80 }).toBuffer();
      files.push([`${OUT}/${id}-${lang}-${name}.webp`, data]);
    };
    await shot('before', '[data-shot="before"] .cp-screen', 0, false);
    await shot('after', '[data-shot="after"] .cp-screen', 0, false);
    for (let n = 1; n <= 6; n++) await shot(`l${n}`, '[data-shot="after"] .cp-screen', n, true);
    await page.close();
  }
}
await browser.close();
await mkdir(OUT, { recursive: true });
let total = 0;
for (const [file, data] of files) { await writeFile(file, data); total += data.length; }
console.log(files.length, 'imagens,', Math.round(total / 1024), 'kB');
