// Render a guide to one self-contained HTML file: a cover, a "how to read" page,
// one page per species, and an index. Every page is the size of the paper, so the
// file prints as a booklet. A small inline script shrinks the text of a page that
// does not fit (data-fit="ok" on <html>); the checks read that flag.

import fs from 'node:fs';
import path from 'node:path';
import { esc, notesToHtml } from './text.mjs';
import { PAPERS, DEFAULT_PAPER } from './papers.mjs';
import { THEMES, THEME_IDS, DEFAULT_THEME } from '../themes/index.mjs';
import { drawPlate, PLATES, luminance } from './plates.mjs';
import { entryIds } from './validate.mjs';
import { seasonRows, parseSize, rulerScale, monthLetters, labelsFor, roman } from './guide.mjs';

const BASE_CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact;-webkit-text-size-adjust:100%}
body{background:#cfd1cb;min-height:100vh;display:flex;flex-wrap:wrap;gap:34px;justify-content:center;align-items:flex-start;padding:36px 16px}
.defs{position:absolute;width:0;height:0;overflow:hidden}
.page{position:relative;flex:none;width:var(--w);height:var(--h);overflow:hidden;line-height:1.3;overflow-wrap:anywhere;
  font-size:calc(var(--k) * var(--scale, 1) * var(--fs, 7pt));box-shadow:0 1px 2px rgba(0,0,0,.1),0 14px 34px rgba(0,0,0,.18);
  --m:calc(var(--k)*6mm);--mt:var(--m);--mb:calc(var(--k)*12.5mm);--ml:var(--m);--mr:var(--m)}
.page.tabs-right{--mr:calc(var(--k)*10mm)}
.page.tabs-left{--ml:calc(var(--k)*10mm)}
.pg-body{position:absolute;inset:var(--mt) var(--mr) var(--mb) var(--ml);display:flex;flex-direction:column;gap:calc(var(--k)*2.3mm);overflow:hidden}
.pg-body>*{flex:none}
.pf{position:absolute;left:var(--ml);right:var(--mr);bottom:calc(var(--k)*4mm);display:flex;align-items:center;justify-content:space-between;gap:calc(var(--k)*3mm);font-size:.78em}
.pf-notice{flex:1;min-width:0}
.pf-no{flex:none;min-width:2.4em;text-align:center}
.tab{position:absolute;top:calc(var(--k)*var(--ty)*1mm);height:calc(var(--k)*var(--th)*1mm);width:calc(var(--k)*3mm);background:var(--g);color:var(--gi);display:flex;align-items:center;justify-content:center;overflow:hidden}
.tabs-right .tab{right:0}
.tabs-left .tab{left:0}
.tab.on{width:calc(var(--k)*7.6mm)}
.tab span{display:none;writing-mode:vertical-rl;font-size:.82em;line-height:1;white-space:nowrap;overflow:hidden;max-height:100%}
.tab.on span{display:block}
.tabs-left .tab span{transform:rotate(180deg)}
.chip{display:inline-block;background:var(--g);color:var(--gi);white-space:nowrap}
.plate{position:relative;min-height:0;min-width:0}
.plate>svg,.plate>img{position:absolute;inset:0;width:100%;height:100%}
.plate>img{object-fit:contain}
.plate svg{overflow:visible}
.ph-note{position:absolute;left:0;right:0;bottom:2%;text-align:center;font-size:.9em}
.mk text{text-anchor:middle;dominant-baseline:central;font-size:6.6px;font-weight:700}
.marks ol{list-style:none}
.marks li{display:flex;gap:.55em;align-items:flex-start}
.marks li+li{margin-top:.5em}
.marks .n{flex:none;display:inline-block;width:1.7em;height:1.7em;text-align:center;line-height:1.7em;font-weight:700;font-size:.92em}
.ep{flex:1 1 0;min-height:calc(var(--k)*28mm);display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:calc(var(--k)*2.6mm)}
.marks{min-width:0;align-self:start}
.em{display:grid;grid-template-columns:minmax(0,1.18fr) minmax(0,1fr);gap:calc(var(--k)*3.2mm);align-items:start}
.sn-row+.sn-row{margin-top:.35em}
.sn-bar{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:calc(var(--k)*.4mm)}
.sn-bar i{font-style:normal;text-align:center;line-height:1.75;font-size:.8em}
.rl{display:block;width:100%;height:auto;overflow:visible}
.rl text{text-anchor:middle;font-size:5.6px}
.rl text.ts{text-anchor:start}
.rl text.te{text-anchor:end}
.tab{font-style:normal}
.ht-intro ul{list-style:none}
.ht-intro li::before{content:"–";margin-inline-end:.5em}
.al ul{list-style:none}
.al li+li{margin-top:.4em}
.al a{color:inherit;text-decoration:none}
.pg-title{flex:none}
.legend{display:grid;gap:calc(var(--k)*2.6mm)}
.lg{display:grid;grid-template-columns:calc(var(--k)*30mm) minmax(0,1fr);gap:calc(var(--k)*3mm);align-items:center}
.lg-demo{min-width:0}
.mk-demo{display:block;width:calc(var(--k)*8mm);height:calc(var(--k)*8mm);overflow:visible}
.tab-demo{display:block;width:calc(var(--k)*20mm);height:calc(var(--k)*4.6mm);background:var(--g)}
.grp-list{list-style:none;display:grid;gap:.45em}
.grp-list li{display:flex;align-items:baseline;gap:.7em}
.grp-list .pr{margin-inline-start:auto;white-space:nowrap}
.ix-list{list-style:none;display:flex;flex-direction:column}
.ix-list a{display:flex;align-items:baseline;gap:.45em;color:inherit;text-decoration:none}
.ix-lead{flex:1;min-width:1em;border-bottom:.2mm dotted currentColor;transform:translateY(-.25em);opacity:.5}
.ix-pg{flex:none;min-width:1.6em;text-align:end}
.dot{flex:none;width:.7em;height:.7em;border-radius:50%;background:var(--g);align-self:center}
.preview{display:flex;flex-direction:column;align-items:center;gap:14px;width:min-content;max-width:100%}
.preview-pages{display:flex;gap:18px}
.preview figcaption{font:500 14px/1.3 system-ui,-apple-system,"Segoe UI",sans-serif;color:#26282c}
.preview figcaption span{color:#5f6368;font-weight:400}
@media print{
  html,body{margin:0;padding:0;width:var(--page-w)}
  body{background:none;display:block;min-height:0;padding:0}
  .page{box-shadow:none;break-inside:avoid}
  .page+.page{break-before:page}
}`;

// A page overflows when its blocks stack taller than the page body, or when the list of
// marks is taller than the row that holds it. Layout boxes are measured (offsetTop), so a
// slightly rotated sticker does not count as overflow.
const FIT_SCRIPT = `(function(){function over(c){var b=c.querySelector('.pg-body');if(!b)return false;var m=0;for(var e=b.firstElementChild;e;e=e.nextElementSibling){var t=e.offsetTop+e.offsetHeight;if(t>m)m=t;}if(m>b.clientHeight+1)return true;var ep=b.querySelector('.ep'),mk=ep&&ep.querySelector('.marks');return !!(mk&&mk.getBoundingClientRect().bottom>ep.getBoundingClientRect().bottom+2);}
function fit(){var bad=0,min=1;document.querySelectorAll('.page').forEach(function(c){var s=1;c.style.setProperty('--scale','1');while(over(c)&&s>0.56){s=Math.round((s-0.03)*100)/100;c.style.setProperty('--scale',String(s));}c.setAttribute('data-scale',String(s));if(s<min)min=s;if(over(c))bad++;});document.documentElement.setAttribute('data-min-scale',String(min));document.documentElement.setAttribute('data-fit',bad?'overflow':'ok');}
fit();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);addEventListener('load',fit);addEventListener('beforeprint',fit);})();`;

const INDEX_ROWS = { a6: 19, a5: 19, letter: 17 };
const MIME = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml' };

function pickTheme(id) {
  const theme = THEMES[id];
  if (!theme) throw new Error(`unknown theme "${id}"; use one of: ${THEME_IDS.join(', ')}`);
  return theme;
}

function pickPaper(id) {
  const paper = PAPERS[id];
  if (!paper) throw new Error(`unknown paper "${id}"; use one of: ${Object.keys(PAPERS).join(', ')}`);
  return paper;
}

function fontLink(themes) {
  const families = [...new Set(themes.flatMap((t) => t.fonts || []))];
  if (!families.length) return '';
  return `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${families.map((f) => `family=${f}`).join('&amp;')}&amp;display=swap">`;
}

const tone = (hex) => {
  const l = luminance(hex);
  return l < 0.1 ? 0 : l < 0.28 ? 1 : l < 0.55 ? 2 : 3;
};
const num = (v) => String(+Number(v).toFixed(2));

// ---------------------------------------------------------------- pieces

function seasonHtml(rows, letters, longNames) {
  return rows
    .map((r) => {
      const on = r.months.map((x, i) => (x ? longNames[i] : '')).filter(Boolean);
      return `<div class="sn-row">${r.label ? `<p class="sn-label" dir="auto">${esc(r.label)}</p>` : ''}<div class="sn-bar" role="img" aria-label="${esc(on.join(', '))}">${r.months.map((x, i) => `<i${x ? ' class="on"' : ''}>${esc(letters[i])}</i>`).join('')}</div></div>`;
    })
    .join('');
}

function rulerSvg(size, { labels: withLabels = true } = {}) {
  const { end, step } = rulerScale(size);
  const X = (v) => 4 + (92 * v) / end;
  const ticks = [];
  for (let v = 0; v <= end + 1e-9; v += step) ticks.push(+v.toFixed(6));
  const axis = `M4 14H96${ticks.map((v) => `M${num(X(v))} 14V17.4`).join('')}`;
  const sub = [];
  for (let v = step / 2; v < end; v += step) sub.push(`M${num(X(v))} 14V15.8`);
  const labels = withLabels
    ? ticks.map((v, i) => `<text class="rl-txt${i === ticks.length - 1 ? ' te' : i === 0 ? ' ts' : ''}" x="${num(X(v))}" y="23.4">${esc(num(v))}</text>`).join('')
    : '';
  const bar =
    size.min === size.max
      ? `<path class="rl-bar" d="M${num(X(size.max))} 4.6L${num(X(size.max) + 3.6)} 9.3L${num(X(size.max))} 14L${num(X(size.max) - 3.6)} 9.3Z"/>`
      : `<rect class="rl-bar" x="${num(X(size.min))}" y="5" width="${num(X(size.max) - X(size.min))}" height="9" rx="1.2"/><path class="rl-cap" d="M${num(X(size.min))} 3.4V14M${num(X(size.max))} 3.4V14"/>`;
  return `<svg class="rl" viewBox="0 0 100 26" role="img" aria-label="${esc(sizeText(size))}">${bar}<path class="rl-axis" d="${axis}"/><path class="rl-sub" d="${sub.join('')}"/>${labels}</svg>`;
}

function sizeText(size) {
  const range = size.min === size.max ? num(size.min) : `${num(size.min)}–${num(size.max)}`;
  return `${range} ${size.unit}${size.of ? ` ${size.of}` : ''}`;
}

function imageData(file, baseDir) {
  if (!baseDir) return null;
  const full = path.resolve(baseDir, file);
  if (path.relative(baseDir, full).startsWith('..') || !fs.existsSync(full)) return null;
  const mime = MIME[path.extname(full).toLowerCase()];
  return mime ? `data:${mime};base64,${fs.readFileSync(full).toString('base64')}` : null;
}

// ---------------------------------------------------------------- the model

function buildModel(doc, theme, paper, { baseDir, uidBase = 0 } = {}) {
  const lang = doc.lang || 'en';
  const L = labelsFor(lang, theme.labels, doc.labels);
  const k = paper.w / 105;
  const palette = theme.palette;
  const groups = doc.groups.map((g, i) => {
    const color = g.color || palette[i % palette.length];
    return { ...g, color, ink: luminance(color) > 0.42 ? '#111111' : '#ffffff', style: `--g:${color};--gi:${luminance(color) > 0.42 ? '#111111' : '#ffffff'}` };
  });
  const gIndex = new Map(groups.map((g, i) => [g.id, i]));
  const ids = entryIds(doc.entries);
  const list = doc.entries.map((e, i) => ({ ...e, id: ids[i], gi: gIndex.get(e.group) ?? 0, order: i }));
  list.sort((a, b) => a.gi - b.gi || a.order - b.order);
  const first = 3;
  list.forEach((e, i) => {
    e.page = first + i;
    e.no = i + 1;
  });
  const byId = new Map(list.map((e) => [e.id, e]));
  const nEntry = list.length;
  const perIndex = INDEX_ROWS[paper.id];
  let collator;
  try {
    collator = new Intl.Collator(lang.split('-')[0]);
  } catch {
    collator = new Intl.Collator('en');
  }
  const rows = [];
  for (const e of list) {
    rows.push({ key: e.name, e, alt: false });
    for (const a of e.alt || []) rows.push({ key: a, e, alt: true });
  }
  rows.sort((a, b) => collator.compare(a.key, b.key));
  const pagesIx = [];
  for (let i = 0; i < rows.length; i += perIndex) pagesIx.push(rows.slice(i, i + perIndex));
  const total = first + nEntry - 1 + pagesIx.length;
  return { doc, theme, paper, k, lang, L, groups, list, byId, rows, pagesIx, total, baseDir, uidBase, letters: monthLetters(lang), longNames: longMonths(lang), pageH: paper.h / k };
}

function longMonths(lang) {
  try {
    const f = new Intl.DateTimeFormat(lang || 'en', { month: 'long', timeZone: 'UTC' });
    return Array.from({ length: 12 }, (_, m) => f.format(new Date(Date.UTC(2024, m, 15))));
  } catch {
    return Array.from({ length: 12 }, (_, m) => String(m + 1));
  }
}

function tabsHtml(M, activeGroup) {
  const n = M.groups.length;
  const avail = M.pageH - 34;
  const step = Math.min(24, avail / n);
  return `<div class="tabs" aria-hidden="true">${M.groups
    .map((g, i) => `<i class="tab${i === activeGroup ? ' on' : ''}" style="${g.style};--ty:${num(18 + i * step)};--th:${num(step - 1.2)}"><span dir="auto">${esc(g.name)}</span></i>`)
    .join('')}</div>`;
}

function pageOpen(M, cls, number, activeGroup, id = '') {
  const side = M.doc.tabs === 'left' ? 'left' : M.doc.tabs === 'alternate' ? (number % 2 ? 'right' : 'left') : 'right';
  const tabs = cls === 'pg-cover' ? '' : tabsHtml(M, activeGroup);
  const g = activeGroup >= 0 ? `${M.groups[activeGroup].style};` : '';
  return `<article${id ? ` id="e-${esc(id)}"` : ''} class="page ${cls} theme-${M.theme.id}${cls === 'pg-cover' ? '' : ` tabs-${side}`}" style="${g}--w:${M.paper.w}mm;--h:${M.paper.h}mm;--k:${M.k.toFixed(4)}" data-page="${number}">${tabs}`;
}

function footer(M, number, withNotice = true) {
  const n = withNotice ? M.doc.notice : '';
  return `<footer class="pf"><span class="pf-notice" dir="auto">${n ? esc(n) : ''}</span><span class="pf-no">${number}</span></footer>`;
}

function plateHtml(M, e, uid, { marks = 0, big = false } = {}) {
  const def = PLATES[e.plate || 'placeholder'] || PLATES.placeholder;
  const t1 = e.tint || def.t1;
  const t2 = e.tint2 || def.t2;
  const style = `--t1:${t1};--t2:${t2}`;
  const attrs = `data-t1="${tone(t1)}" data-t2="${tone(t2)}"`;
  const img = e.image ? imageData(e.image, M.baseDir) : null;
  if (img) return `<figure class="plate has-img" style="${style}" ${attrs}><img src="${img}" alt="${esc(e.name)}"></figure>`;
  const note = (e.plate || 'placeholder') === 'placeholder' && !big ? `<figcaption class="ph-note">${esc(M.L.noPicture)}</figcaption>` : '';
  return `<figure class="plate" style="${style}" ${attrs}>${drawPlate(e.plate || 'placeholder', { uid, label: esc(e.name), marks })}${note}</figure>`;
}

// ---------------------------------------------------------------- pages

function coverPage(M) {
  const d = M.doc;
  const art = { name: d.title, plate: d.cover || M.list[0].plate, tint: d.cover ? undefined : M.list[0].tint, tint2: d.cover ? undefined : M.list[0].tint2 };
  const meta = [d.author ? `${esc(M.L.by)} ${esc(d.author)}` : '', `${M.list.length} ${esc(M.L.species)}`, `${M.groups.length} ${esc(M.L.groups)}`].filter(Boolean).join(' · ');
  return (
    pageOpen(M, 'pg-cover', 1, -1) +
    `<div class="pg-body cv">${d.edition ? `<p class="cv-ed" dir="auto">${esc(d.edition)}</p>` : '<p class="cv-ed"></p>'}${plateHtml(M, art, M.uidBase + 1, { big: true }).replace('class="plate"', 'class="plate cv-art"')}<div class="cv-text"><h1 class="cv-title" dir="auto">${esc(d.title)}</h1>${d.subtitle ? `<p class="cv-sub" dir="auto">${esc(d.subtitle)}</p>` : ''}<p class="cv-meta" dir="auto">${meta}</p></div></div></article>`
  );
}

function howtoPage(M) {
  const d = M.doc;
  const demoMonths = [2, 3, 4, 5].map((m) => m);
  const demo = Array.from({ length: 12 }, (_, i) => `<i${demoMonths.includes(i) ? ' class="on"' : ''}>${esc(M.letters[i])}</i>`).join('');
  const ruler = rulerSvg({ min: 4, max: 9, unit: 'cm', of: '' }, { labels: false });
  const g0 = M.groups[0];
  const groupRows = M.groups
    .map((g, i) => {
      const es = M.list.filter((e) => e.gi === i);
      const pr = es.length ? (es.length > 1 ? `${esc(M.L.page)} ${es[0].page}–${es[es.length - 1].page}` : `${esc(M.L.page)} ${es[0].page}`) : '';
      return `<li><span class="chip" style="${g.style}" dir="auto">${esc(g.name)}</span><span class="gn">${es.length} ${esc(M.L.species)}</span><span class="pr">${pr}</span></li>`;
    })
    .join('');
  return (
    pageOpen(M, 'pg-howto', 2, -1) +
    `<div class="pg-body ht"><h2 class="pg-title" dir="auto">${esc(M.L.howto)}</h2>${d.intro ? `<div class="ht-intro">${notesToHtml(d.intro)}</div>` : ''}<div class="legend" style="${g0.style}">` +
    `<div class="lg"><div class="lg-demo"><svg class="mk-demo pl" viewBox="0 0 12 12" aria-hidden="true"><g class="mk"><circle cx="6" cy="6" r="5.4"/><text x="6" y="6.4">1</text></g></svg></div><p dir="auto">${esc(M.L.legendMarks)}</p></div>` +
    `<div class="lg"><div class="lg-demo"><div class="sn-bar" aria-hidden="true">${demo}</div></div><p dir="auto">${esc(M.L.legendSeason)}</p></div>` +
    `<div class="lg"><div class="lg-demo">${ruler}</div><p dir="auto">${esc(M.L.legendSize)}</p></div>` +
    `<div class="lg"><div class="lg-demo"><i class="tab-demo" style="${g0.style}"></i></div><p dir="auto">${esc(M.L.legendTabs)}</p></div>` +
    `</div><ul class="grp-list">${groupRows}</ul>${d.notice ? `<aside class="notice"><h3 dir="auto">${esc(M.L.notice)}</h3><p dir="auto">${esc(d.notice)}</p></aside>` : ''}</div>${footer(M, 2, false)}</article>`
  );
}

function entryPage(M, e, idx) {
  const g = M.groups[e.gi];
  const rows = seasonRows(e.season).rows || [];
  const size = e.size !== undefined ? parseSize(e.size) : null;
  const marks = e.features.map((f, i) => `<li><b class="n">${i + 1}</b><span dir="auto">${esc(f)}</span></li>`).join('');
  const alt = e.alt && e.alt.length ? `<span class="eh-alt" dir="auto">(${e.alt.map(esc).join(', ')})</span>` : '';
  const sci = e.sci ? `<p class="eh-sci"><i dir="auto">${esc(e.sci)}</i>${alt}</p>` : alt ? `<p class="eh-sci">${alt}</p>` : '';
  const lookalikes = (e.lookalikes || [])
    .map((l) => {
      const it = typeof l === 'string' ? { ref: l } : l;
      const target = it.ref ? M.byId.get(it.ref) : null;
      const tell = it.tell ? `<span class="al-tell" dir="auto">${esc(it.tell)}</span>` : '';
      if (target) return `<li><a href="#e-${esc(target.id)}"><b dir="auto">${esc(target.name)}</b> <span class="pg">${esc(M.L.page)} ${target.page}</span></a>${tell ? ' ' + tell : ''}</li>`;
      return `<li><b dir="auto">${esc(it.name)}</b>${tell ? ' ' + tell : ''}</li>`;
    })
    .join('');
  const meters =
    rows.length || size
      ? `<div class="em">${rows.length ? `<div class="sn"><h3 class="lb" dir="auto">${esc(M.L.season)}</h3>${seasonHtml(rows, M.letters, M.longNames)}</div>` : '<div></div>'}${size ? `<div class="sz"><h3 class="lb" dir="auto">${esc(M.L.size)}</h3>${rulerSvg(size)}<p class="sz-cap" dir="auto">${esc(sizeText(size))}</p></div>` : '<div></div>'}</div>`
      : '';
  return (
    pageOpen(M, 'pg-entry', e.page, e.gi, e.id) +
    `<div class="pg-body en"><header class="eh"><p class="eh-meta"><span class="eh-no"><span class="an">${esc(M.L.no)} ${e.no}</span><span class="rn" data-l="${esc(M.L.plate)}">${roman(e.no)}</span></span><span class="chip" dir="auto">${esc(g.name)}</span></p><h2 class="eh-name" dir="auto">${esc(e.name)}</h2>${sci}</header>` +
    `<div class="ep">${plateHtml(M, e, M.uidBase + 10 + idx, { marks: e.image ? 0 : e.features.length })}<div class="marks"><h3 class="lb" dir="auto">${esc(M.L.marks)}</h3><ol>${marks}</ol></div></div>` +
    meters +
    (e.habitat ? `<p class="hb"><b class="lb" dir="auto">${esc(M.L.habitat)}</b> <span dir="auto">${esc(e.habitat)}</span></p>` : '') +
    (lookalikes ? `<div class="al"><h3 class="lb" dir="auto">${esc(M.L.alike)}</h3><ul>${lookalikes}</ul></div>` : '') +
    (e.caution ? `<aside class="caution"><b dir="auto">${esc(M.L.caution)}</b> <span dir="auto">${esc(e.caution)}</span></aside>` : '') +
    `</div>${footer(M, e.page)}</article>`
  );
}

function indexPage(M, rows, n, page) {
  const items = rows
    .map((r) => {
      const gstyle = M.groups[r.e.gi].style;
      const link = `href="#e-${esc(r.e.id)}"`;
      if (r.alt) return `<li class="alt" style="${gstyle}"><a ${link}><i class="dot"></i><span class="ix-name" dir="auto">${esc(r.key)}</span><span class="ix-see" dir="auto">${esc(M.L.seeAlso)} ${esc(r.e.name)}</span><span class="ix-lead"></span><span class="ix-pg">${r.e.page}</span></a></li>`;
      return `<li style="${gstyle}"><a ${link}><i class="dot"></i><span class="ix-name" dir="auto">${esc(r.e.name)}</span>${r.e.sci ? `<i class="ix-sci" dir="auto">${esc(r.e.sci)}</i>` : ''}<span class="ix-lead"></span><span class="ix-pg">${r.e.page}</span></a></li>`;
    })
    .join('');
  return pageOpen(M, 'pg-index', page, -1) + `<div class="pg-body ix"><h2 class="pg-title" dir="auto">${esc(M.L.index)}${M.pagesIx.length > 1 ? ` <span class="ix-n">${n}/${M.pagesIx.length}</span>` : ''}</h2><ul class="ix-list">${items}</ul></div>${footer(M, page)}</article>`;
}

function allPages(M) {
  const pages = [coverPage(M), howtoPage(M)];
  M.list.forEach((e, i) => pages.push(entryPage(M, e, i)));
  M.pagesIx.forEach((rows, i) => pages.push(indexPage(M, rows, i + 1, M.list.length + 3 + i)));
  return pages;
}

function wrap({ doc, themes, paper, body, webfonts, total }) {
  const lang = doc.lang || 'en';
  const defs = themes.map((t) => t.defs || '').join('');
  const dir = /^(ar|he|fa|ur|ps|sd|ug|yi|dv|ckb)(-|$)/i.test(lang) ? 'rtl' : 'ltr';
  return `<!doctype html>
<html lang="${esc(lang)}" dir="${dir}" data-fit="pending" data-pages="${total}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(doc.title)}</title>
${webfonts ? fontLink(themes) : ''}
<style>
@page{size:${paper.w}mm ${paper.h}mm;margin:0}
:root{--page-w:${paper.w}mm;--page-h:${paper.h}mm}
${BASE_CSS}
${themes.map((t) => t.css).join('\n')}
</style>
</head>
<body>
<svg class="defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>${defs}</defs></svg>
${body}
<script>${FIT_SCRIPT}</script>
</body>
</html>
`;
}

/** Render the whole guide as one print-ready HTML file. Options override the document's theme and paper. */
export function renderGuide(doc, { theme, paper, webfonts = true, baseDir } = {}) {
  const t = pickTheme(theme || doc.theme || DEFAULT_THEME);
  const p = { ...pickPaper(paper || doc.paper || DEFAULT_PAPER), id: paper || doc.paper || DEFAULT_PAPER };
  const M = buildModel(doc, t, p, { baseDir });
  return wrap({ doc, themes: [t], paper: p, body: allPages(M).join('\n'), webfonts, total: M.total });
}

/** Show the cover and the first species page in several themes side by side, for the user to pick one. */
export function renderPreview(doc, { themes = THEME_IDS.slice(0, 3), paper, webfonts = true, baseDir } = {}) {
  const list = themes.map(pickTheme);
  const pid = paper || doc.paper || DEFAULT_PAPER;
  const p = { ...pickPaper(pid), id: pid };
  const body = list
    .map((t, i) => {
      const M = buildModel(doc, t, p, { baseDir, uidBase: (i + 1) * 1000 });
      const pages = allPages(M);
      return `<figure class="preview"><div class="preview-pages">${pages[0]}${pages[2]}</div><figcaption>${esc(t.id)} <span>· ${esc(t.label)}</span></figcaption></figure>`;
    })
    .join('\n');
  return wrap({ doc, themes: list, paper: p, body, webfonts, total: list.length * 2 });
}

export { buildModel, allPages };
