// Engine tests: validation, rendering, ids, month and size text, plates, direction, schema agreement.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validate, LIMITS, ENTRY_LIMITS, REQUIRED, TABS, entryIds, TOP_FIELDS, ENTRY_FIELDS } from '../skills/fieldguide-md/scripts/lib/validate.mjs';
import { renderGuide, renderPreview } from '../skills/fieldguide-md/scripts/lib/render.mjs';
import { loadGuide, parseMonths, parseSize, rulerScale, seasonRows, slug, roman, monthLetters, labelsFor } from '../skills/fieldguide-md/scripts/lib/guide.mjs';
import { PLATE_IDS, drawPlate } from '../skills/fieldguide-md/scripts/lib/plates.mjs';
import { langDir, esc } from '../skills/fieldguide-md/scripts/lib/text.mjs';
import { PAPERS, PAPER_IDS } from '../skills/fieldguide-md/scripts/lib/papers.mjs';
import { THEMES, THEME_IDS } from '../skills/fieldguide-md/scripts/themes/index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const exDir = path.join(root, 'examples');
const examples = fs.readdirSync(exDir).filter((f) => f.endsWith('.yaml'));
const load = (f) => loadGuide(path.join(exDir, f));

const entry = (over = {}) => ({ name: 'Oak', group: 'g', features: ['one', 'two'], ...over });
const base = (over = {}) => ({ title: 'Trees', groups: [{ id: 'g', name: 'Group' }], entries: [entry()], ...over });

test('there are at least five examples, and every one is valid with no look-alike left dangling', () => {
  assert.ok(examples.length >= 5);
  for (const f of examples) {
    const { errors } = validate(load(f), { baseDir: exDir });
    assert.deepEqual(errors, [], f);
  }
});

test('the examples cover five themes, and one is Japanese', () => {
  assert.equal(new Set(examples.map((f) => load(f).theme)).size, THEME_IDS.length);
  assert.ok(examples.some((f) => load(f).lang === 'ja'));
});

test('validate: required fields, unknown fields, limits, enums', () => {
  assert.deepEqual(validate(base()).errors, []);
  assert.match(validate({}).errors.join(), /"title" is required/);
  assert.match(validate(base({ colour: 'red' })).errors.join(), /unknown field "colour"/);
  assert.match(validate(base({ title: 'x'.repeat(81) })).errors.join(), /81 characters; the limit is 80/);
  assert.match(validate(base({ theme: 'neon' })).errors.join(), /"theme" is "neon"/);
  assert.match(validate(base({ paper: 'a4' })).errors.join(), /"paper" is "a4"/);
  assert.match(validate(base({ tabs: 'top' })).errors.join(), /"tabs"/);
  assert.match(validate(base({ lang: 'english!' })).errors.join(), /"lang"/);
  assert.match(validate(base({ cover: 'tree-giant' })).errors.join(), /"cover"/);
  assert.match(validate(base({ labels: { nope: 'x' } })).errors.join(), /unknown key "nope"/);
  assert.match(validate([]).errors.join(), /one guide/);
  assert.match(validate(base({ groups: [] })).errors.join(), /at least one group/);
  assert.match(validate(base({ entries: [] })).errors.join(), /at least one species/);
});

test('validate: entries', () => {
  const errs = (e, extra) => validate(base({ entries: [entry(e)], ...extra })).errors.join('|');
  assert.match(errs({ name: '' }), /"name" is required/);
  assert.match(errs({ group: 'nope' }), /not a group/);
  assert.match(errs({ features: ['one'] }), /2 to 4/);
  assert.match(errs({ features: ['a', 'b', 'c', 'd', 'e'] }), /2 to 4/);
  assert.match(errs({ features: ['a', 'x'.repeat(65)] }), /limit is 64/);
  assert.match(errs({ plate: 'tree-giant' }), /"plate" is "tree-giant"/);
  assert.match(errs({ tint: 'red' }), /hex colour/);
  assert.match(errs({ size: '12' }), /not a size/);
  assert.match(errs({ size: '9-3 cm' }), /smaller number first/);
  assert.match(errs({ season: 'smarch' }), /not a month/);
  assert.match(errs({ season: { a: 'jan', b: 'feb', c: 'mar', d: 'apr' } }), /limit is 3/);
  assert.match(errs({ alt: ['a', 'b', 'c', 'd', 'e'] }), /up to 4/);
  assert.match(errs({ colour: 'x' }), /unknown field "colour"/);
  assert.match(errs({ habitat: 'x'.repeat(ENTRY_LIMITS.habitat + 1) }), /habitat/);
  assert.match(errs({ id: 'Bad Id' }), /lowercase/);
  assert.match(validate(base({ entries: [entry({ id: 'a' }), entry({ id: 'a' })] })).errors.join(), /used twice/);
  assert.match(validate(base({ groups: [{ id: 'g', name: 'A' }, { id: 'g', name: 'B' }] })).errors.join(), /used twice/);
  assert.match(validate(base({ groups: [{ id: 'g', name: 'A', color: 'green' }] })).errors.join(), /hex colour/);
  assert.match(validate(base({ groups: Array.from({ length: 9 }, (_, i) => ({ id: `g${i}`, name: 'G' })) })).errors.join(), /limit is 8/);
});

test('validate: look-alikes must name a species in the guide, and a missing link back is a warning', () => {
  const two = (a, b) => base({ entries: [entry({ id: 'oak', ...a }), entry({ id: 'ash', name: 'Ash', ...b })] });
  assert.match(validate(two({ lookalikes: [{ ref: 'elm', tell: 'x' }] }, {})).errors.join(), /"ref" is "elm", which is not a species in this guide/);
  assert.match(validate(two({ lookalikes: ['oak'] }, {})).errors.join(), /its own look-alike/);
  assert.match(validate(two({ lookalikes: [{ tell: 'x' }] }, {})).errors.join(), /needs "ref"/);
  assert.match(validate(two({ lookalikes: [{ ref: 'ash', bad: 1 }] }, {})).errors.join(), /unknown field "bad"/);
  const ok = validate(two({ lookalikes: ['ash'] }, {}));
  assert.deepEqual(ok.errors, []);
  assert.match(ok.warnings.join(), /does not list it back/);
  assert.deepEqual(validate(two({ lookalikes: ['ash'] }, { lookalikes: ['oak'] })).warnings.filter((w) => /back/.test(w)), []);
  assert.deepEqual(validate(two({ lookalikes: [{ name: 'Elm', tell: 'x' }] }, {})).errors, []);
});

test('validate: image files must exist, stay local and be small', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fg-img-'));
  fs.writeFileSync(path.join(dir, 'a.svg'), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 4"><rect width="4" height="4"/></svg>');
  const run = (image) => validate(base({ entries: [entry({ image })] }), { baseDir: dir }).errors.join();
  assert.equal(run('a.svg'), '');
  assert.match(run('b.svg'), /does not exist/);
  assert.match(run('https://example.com/a.png'), /relative path/);
  assert.match(run('/etc/a.png'), /relative path/);
  assert.match(run('../a.png'), /inside the guide/);
  assert.match(run('a.exe'), /must be .png/);
});

test('ids: made from names, kept unique', () => {
  assert.equal(slug('Café Crème!'), 'cafe-creme');
  assert.deepEqual(entryIds([{ name: 'Oak' }, { name: 'Oak' }, { name: '種' }, { id: 'x', name: 'Y' }]), ['oak', 'oak-2', 'sp3', 'x']);
});

test('months: names, numbers, ranges that wrap, and errors', () => {
  const on = (s) => parseMonths(s).months.map((v, i) => (v ? i + 1 : 0)).filter(Boolean);
  assert.deepEqual(on('apr-jun, sep'), [4, 5, 6, 9]);
  assert.deepEqual(on('nov-feb'), [1, 2, 11, 12]);
  assert.deepEqual(on([3, 4]), [3, 4]);
  assert.deepEqual(on('March to May'), [3, 4, 5]);
  assert.deepEqual(on('5月-7月'), [5, 6, 7]);
  assert.equal(on('all').length, 12);
  assert.ok(parseMonths('13').error);
  assert.ok(parseMonths('').error);
  assert.deepEqual(seasonRows('may').rows.map((r) => r.label), ['']);
  assert.deepEqual(seasonRows({ a: 'may', b: 'jun' }).rows.map((r) => r.label), ['a', 'b']);
  assert.equal(monthLetters('en').join(''), 'JFMAMJJASOND');
  assert.equal(monthLetters('ja')[2], '3');
});

test('sizes: ranges, units, notes, and a tidy ruler', () => {
  assert.deepEqual(parseSize('8-15 m tall'), { min: 8, max: 15, unit: 'm', of: 'tall' });
  assert.deepEqual(parseSize('12 cm'), { min: 12, max: 12, unit: 'cm', of: '' });
  assert.deepEqual(parseSize('10-30 cm くらい'), { min: 10, max: 30, unit: 'cm', of: 'くらい' });
  assert.ok(parseSize('tall').error);
  assert.ok(parseSize(5).error);
  for (const max of [0.8, 3, 12, 15, 40, 130]) {
    const { end, step } = rulerScale({ max });
    assert.ok(end >= max && end / step <= 6, `${max}: ${end}/${step}`);
  }
  assert.equal(roman(14), 'XIV');
});

test('plates: every id draws without errors, and marks match the count asked for', () => {
  assert.ok(PLATE_IDS.length >= 40);
  for (const id of PLATE_IDS) {
    const svg = drawPlate(id, { uid: 1, label: 'x', marks: 3 });
    assert.doesNotMatch(svg, /NaN|undefined|Infinity/, id);
    assert.equal((svg.match(/class="mk"/g) || []).length, 3, id);
    assert.match(svg, /^<svg class="pl"/);
  }
  assert.match(drawPlate('no-such-plate'), /<svg/);
});

test('render: cover, reading page, one page per species and an index', () => {
  const doc = load(examples[0]);
  for (const theme of THEME_IDS) {
    for (const paper of PAPER_IDS) {
      const html = renderGuide(doc, { theme, paper });
      const p = PAPERS[paper];
      assert.match(html, new RegExp(`@page\\{size:${p.w}mm ${p.h}mm;margin:0\\}`));
      const n = (html.match(/<article\b/g) || []).length;
      assert.equal(n, 2 + doc.entries.length + 1, `${theme}/${paper}`);
      assert.match(html, new RegExp(`data-pages="${n}"`));
      assert.equal((html.match(/class="page pg-entry/g) || []).length, doc.entries.length);
      assert.match(html, new RegExp(`theme-${theme}`));
      assert.match(html, /data-fit="pending"/);
    }
  }
});

test('render: look-alike links carry real page numbers, and every link has a target', () => {
  const html = renderGuide(load('marlowe-green-trees.yaml'), { webfonts: false });
  const ids = new Set([...html.matchAll(/<article id="e-([^"]+)"/g)].map((m) => m[1]));
  const links = [...html.matchAll(/href="#e-([^"]+)"/g)].map((m) => m[1]);
  assert.ok(links.length > 10);
  for (const l of links) assert.ok(ids.has(l), l);
  const page = (id) => Number(new RegExp(`<article id="e-${id}"[^>]*data-page="(\\d+)"`).exec(html)[1]);
  assert.match(html, new RegExp(`href="#e-hornbeam"><b dir="auto">Hornbeam</b> <span class="pg">p\\. ${page('hornbeam')}</span>`));
});

test('render: the group tab marks the active group; the index lists names and other names', () => {
  const html = renderGuide(load('marlowe-green-trees.yaml'));
  const willow = html.slice(html.indexOf('id="e-weeping-willow"'), html.indexOf('id="e-rowan"'));
  assert.equal((willow.match(/class="tab on"/g) || []).length, 1);
  assert.equal((willow.match(/class="tab"/g) || []).length, 3);
  assert.match(html, /<span class="ix-name" dir="auto">Mountain ash<\/span><span class="ix-see" dir="auto">see Rowan<\/span>/);
});

test('render: tab side follows the guide', () => {
  assert.match(renderGuide(base(), {}), /tabs-right/);
  assert.match(renderGuide(base({ tabs: 'left' })), /tabs-left/);
  const alt = renderGuide(base({ tabs: 'alternate' }));
  assert.match(alt, /pg-howto[^"]* tabs-left/);
  assert.match(alt, /pg-entry[^"]* tabs-right/);
});

test('render: a notice and a caution show on the page; a long index runs onto more pages', () => {
  const html = renderGuide(base({ notice: 'Never eat it.', entries: [entry({ caution: 'Poisonous.' })] }));
  assert.equal((html.match(/Never eat it\./g) || []).length, 3, 'reading page, species page, index page');
  assert.match(html, /<aside class="caution">/);
  const many = base({ entries: Array.from({ length: 40 }, (_, i) => entry({ name: `Plant ${i}` })) });
  const out = renderGuide(many, { paper: 'a6' });
  assert.equal((out.match(/class="page pg-index/g) || []).length, 3);
});

test('render: a user image becomes an inline data URI; a drawn plate is used without one', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fg-img-'));
  fs.writeFileSync(path.join(dir, 'a.svg'), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 4"><rect width="4" height="4"/></svg>');
  const doc = base({ entries: [entry({ image: 'a.svg' }), entry({ name: 'Elm', plate: 'tree-round' })] });
  const html = renderGuide(doc, { baseDir: dir });
  assert.match(html, /<img src="data:image\/svg\+xml;base64,/);
  assert.match(html, /aria-label="Elm"/);
  assert.doesNotMatch(html, /file:|\.\/a\.svg/);
});

test('render: options override the document; unknown theme throws; webfonts can be off', () => {
  assert.match(renderGuide(base({ theme: 'ranger' })), /class="page pg-cover theme-ranger"/);
  assert.match(renderGuide(base({ theme: 'ranger' }), { theme: 'mycology' }), /theme-mycology/);
  assert.throws(() => renderGuide(base(), { theme: 'neon' }), /unknown theme/);
  assert.throws(() => renderGuide(base(), { paper: 'a3' }), /unknown paper/);
  assert.doesNotMatch(renderGuide(base(), { webfonts: false }), /fonts\.googleapis/);
  assert.match(renderGuide(base()), /fonts\.googleapis/);
});

test('preview: the cover and a species page for each theme, with labels', () => {
  const html = renderPreview(base());
  assert.equal((html.match(/<figure class="preview">/g) || []).length, 3);
  assert.equal((html.match(/<article\b/g) || []).length, 6);
  for (const id of THEME_IDS.slice(0, 3)) assert.match(html, new RegExp(`${id} <span>· ${esc(THEMES[id].label)}`));
  assert.equal((renderPreview(base(), { themes: ['mycology'] }).match(/<figure class="preview"/g) || []).length, 1);
});

test('right-to-left and non-Latin text', () => {
  assert.equal(langDir('ar'), 'rtl');
  assert.equal(langDir('pt-BR'), 'ltr');
  const ar = base({ lang: 'ar', title: 'دليل الأشجار', entries: [entry({ name: 'شجرة البلوط', sci: 'Quercus', features: ['أوراق عريضة', 'ثمار صغيرة'] })] });
  assert.deepEqual(validate(ar).errors, []);
  const html = renderGuide(ar);
  assert.match(html, /<html lang="ar" dir="rtl"/);
  assert.match(html, /<h2 class="eh-name" dir="auto">شجرة البلوط<\/h2>/);
  const ja = renderGuide(load('aozora-city-wildflowers.yaml'));
  assert.match(ja, /<html lang="ja" dir="ltr"/);
  assert.match(ja, /<h2 class="eh-name" dir="auto">タンポポ<\/h2>/);
  assert.match(ja, /見分けるポイント/);
  assert.equal(labelsFor('ja').index, 'さくいん');
  assert.equal(labelsFor('en', { index: 'Contents' }).index, 'Contents');
  assert.equal(labelsFor('ja', { index: 'Contents' }).index, 'さくいん', 'theme wording is English only');
  assert.equal(labelsFor('en', {}, { index: 'Mine' }).index, 'Mine');
});

test('the skill copy of the schema matches schema/, and both match the engine', () => {
  const a = fs.readFileSync(path.join(root, 'schema/fieldguide-md.schema.json'), 'utf8');
  const b = fs.readFileSync(path.join(root, 'skills/fieldguide-md/schema.json'), 'utf8');
  assert.equal(b, a, 'copy schema/fieldguide-md.schema.json to skills/fieldguide-md/schema.json');
  const s = JSON.parse(a);
  assert.deepEqual(s.properties.theme.enum, THEME_IDS);
  assert.deepEqual(s.properties.paper.enum, PAPER_IDS);
  assert.deepEqual(s.properties.tabs.enum, TABS);
  assert.deepEqual(s.$defs.plate.enum, PLATE_IDS);
  assert.deepEqual(s.required, REQUIRED);
  assert.deepEqual(Object.keys(s.properties), TOP_FIELDS);
  assert.deepEqual(Object.keys(s.$defs.entry.properties), ENTRY_FIELDS);
  for (const [k, max] of Object.entries(LIMITS)) assert.equal(s.properties[k].maxLength, max, k);
  for (const [k, max] of Object.entries(ENTRY_LIMITS)) assert.equal(s.$defs.entry.properties[k].maxLength, max, k);
});

test('every theme has an id, label, mood, fonts, a palette and scoped CSS', () => {
  for (const [id, t] of Object.entries(THEMES)) {
    assert.equal(t.id, id);
    for (const k of ['label', 'mood', 'css']) assert.equal(typeof t[k], 'string', `${id}.${k}`);
    assert.ok(Array.isArray(t.fonts) && t.fonts.length);
    assert.ok(Array.isArray(t.palette) && t.palette.length >= 8 && t.palette.every((c) => /^#[0-9a-f]{6}$/i.test(c)));
    for (const rule of t.css.split('}').map((r) => r.trim()).filter(Boolean)) {
      assert.match(rule, new RegExp(`^\\.theme-${id}`), `${id}: scope every rule to .theme-${id}: ${rule.slice(0, 60)}`);
    }
  }
});
