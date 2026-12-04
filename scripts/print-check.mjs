// Prove the print layout: render every example in every theme on every paper, print each
// to PDF in Chromium, and require one PDF page per guide page with text that fits.
// Run: npm run print-check [-- outDir]   (needs Playwright, see load-playwright.mjs)
import { readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadPlaywright, openCard, countPdfPages } from './load-playwright.mjs';
import { renderGuide } from '../skills/fieldguide-md/scripts/lib/render.mjs';
import { validate } from '../skills/fieldguide-md/scripts/lib/validate.mjs';
import { loadGuide } from '../skills/fieldguide-md/scripts/lib/guide.mjs';
import { PAPER_IDS } from '../skills/fieldguide-md/scripts/lib/papers.mjs';
import { THEME_IDS } from '../skills/fieldguide-md/scripts/themes/index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const exDir = path.join(root, 'examples');
const outDir = process.argv[2] || path.join(root, '.cache', 'print-check');
mkdirSync(outDir, { recursive: true });

// Below this the fit script has shrunk a page's text too far to read.
const MIN_SCALE = 0.7;

const examples = readdirSync(exDir).filter((f) => /\.ya?ml$/.test(f)).sort();
if (!examples.length) throw new Error('no examples/*.yaml to check');

const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const page = await browser.newPage();
let failures = 0;
let total = 0;
for (const file of examples) {
  const doc = loadGuide(path.join(exDir, file));
  const { errors } = validate(doc, { baseDir: exDir });
  if (errors.length) throw new Error(`${file}: ${errors.join('; ')}`);
  for (const theme of THEME_IDS) {
    for (const paper of PAPER_IDS) {
      const name = `${path.basename(file).replace(/\.ya?ml$/, '')}-${theme}-${paper}`;
      const html = path.join(outDir, `${name}.html`);
      writeFileSync(html, renderGuide(doc, { theme, paper, baseDir: exDir }));
      await openCard(page, html);
      await page.emulateMedia({ media: 'print' });
      const fit = await page.evaluate(() => ({
        fit: document.documentElement.dataset.fit,
        scale: Number(document.documentElement.dataset.minScale || 0),
        want: Number(document.documentElement.dataset.pages),
        have: document.querySelectorAll('.page').length,
      }));
      const pdf = await page.pdf({ path: path.join(outDir, `${name}.pdf`), preferCSSPageSize: true, printBackground: true });
      await page.emulateMedia({ media: 'screen' });
      const pages = countPdfPages(pdf);
      const ok = pages === fit.want && fit.have === fit.want && fit.fit === 'ok' && fit.scale >= MIN_SCALE;
      total++;
      if (!ok) failures++;
      console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}: ${pages}/${fit.want} pages, fit=${fit.fit}, min scale=${fit.scale}`);
    }
  }
}
await browser.close();
console.log(failures ? `${failures} of ${total} layouts failed` : `all ${total} layouts print with one PDF page per guide page at a readable size (PDFs in ${path.relative(root, outDir) || outDir})`);
process.exit(failures ? 1 : 0);
