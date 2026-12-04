// Build the website assets from the real engine. Never hand-draw a sample.
//   site/examples/<example>-<theme>.html  every example in every theme
//   site/shots/<theme>-cover.jpg, <theme>-entry.jpg, <theme>-howto.jpg
//                                         the cover, the first species page and the "how to read" page
//                                         of the example written for that theme
//   site/sitemap.xml                      the home page plus every example page
// Run: npm run site            (shots need Playwright; skip them with --no-shots)
import { readdirSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderGuide } from '../skills/fieldguide-md/scripts/lib/render.mjs';
import { validate } from '../skills/fieldguide-md/scripts/lib/validate.mjs';
import { loadGuide } from '../skills/fieldguide-md/scripts/lib/guide.mjs';
import { THEME_IDS } from '../skills/fieldguide-md/scripts/themes/index.mjs';

const SITE_URL = 'https://isatimur.github.io/fieldguide-md/';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.join(root, 'site');
const exSrc = path.join(root, 'examples');
const exDir = path.join(site, 'examples');
const shotDir = path.join(site, 'shots');
rmSync(exDir, { recursive: true, force: true });
rmSync(shotDir, { recursive: true, force: true });
for (const d of [exDir, shotDir]) mkdirSync(d, { recursive: true });

const files = readdirSync(exSrc).filter((f) => /\.ya?ml$/.test(f)).sort();
const pages = [];
const native = {};
for (const file of files) {
  const name = file.replace(/\.ya?ml$/, '');
  const doc = loadGuide(path.join(exSrc, file));
  const { errors } = validate(doc, { baseDir: exSrc });
  if (errors.length) throw new Error(`${file}: ${errors.join('; ')}`);
  native[doc.theme] = name;
  for (const theme of THEME_IDS) {
    const out = path.join(exDir, `${name}-${theme}.html`);
    writeFileSync(out, renderGuide(doc, { theme, baseDir: exSrc }));
    pages.push({ out, name, theme });
  }
}
console.log(`rendered ${pages.length} pages into site/examples/`);

const today = new Date().toISOString().slice(0, 10);
const urls = [`  <url><loc>${SITE_URL}</loc><lastmod>${today}</lastmod></url>`].concat(pages.map((p) => `  <url><loc>${SITE_URL}examples/${path.basename(p.out)}</loc></url>`));
writeFileSync(path.join(site, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
console.log(`wrote site/sitemap.xml: ${urls.length} URLs`);

if (!process.argv.includes('--no-shots')) {
  const { loadPlaywright, openCard } = await import('./load-playwright.mjs');
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1400, height: 1000 }, deviceScaleFactor: 2 });
  const SHOTS = [['cover', 0], ['howto', 1], ['entry', 2]];
  for (const theme of THEME_IDS) {
    const name = native[theme];
    if (!name) throw new Error(`no example is written for the ${theme} theme`);
    const p = pages.find((x) => x.name === name && x.theme === theme);
    await openCard(page, p.out);
    const fit = await page.evaluate(() => document.documentElement.dataset.fit);
    if (fit !== 'ok') throw new Error(`${p.out}: the text does not fit the page`);
    const els = await page.$$('.page');
    for (const [label, idx] of SHOTS) {
      await els[idx].screenshot({ path: path.join(shotDir, `${theme}-${label}.jpg`), type: 'jpeg', quality: 88 });
      console.log(`shot site/shots/${theme}-${label}.jpg`);
    }
  }
  await browser.close();
}
