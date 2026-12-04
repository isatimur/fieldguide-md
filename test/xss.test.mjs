// Every piece of user text must reach the page escaped. Two layers:
//   1. known attack strings in every text field, theme and paper;
//   2. a seeded property test with random hostile text (replay with the seed).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderGuide, renderPreview } from '../skills/fieldguide-md/scripts/lib/render.mjs';
import { THEME_IDS } from '../skills/fieldguide-md/scripts/themes/index.mjs';
import { PAPER_IDS } from '../skills/fieldguide-md/scripts/lib/papers.mjs';

const ATTACKS = [
  '<script>alert(1)</script>',
  '<img src=x onerror=alert(1)>',
  '"><svg onload=alert(1)>',
  "'><iframe src=javascript:alert(1)>",
  '</title><script>alert(1)</script>',
  '</style><script>alert(1)</script>',
  '- <b onmouseover=alert(1)>list item</b>',
  '&lt;script&gt; already escaped &amp; stays text',
];

/** Every text field a guide has, with `v` in the field under test. */
function guide(field, v) {
  const doc = {
    title: 'T', subtitle: 'S', author: 'A', edition: 'E', intro: 'I', notice: 'N',
    groups: [{ id: 'g', name: 'G' }],
    entries: [
      { id: 'a', name: 'Alpha', sci: 'Sci', alt: ['Other'], group: 'g', features: ['f1', 'f2'], size: '3-4 cm tall', season: { row: 'may-jun' }, habitat: 'H', caution: 'C', lookalikes: [{ ref: 'b', tell: 'tell' }, { name: 'Out', tell: 'tell' }] },
      { id: 'b', name: 'Beta', group: 'g', features: ['g1', 'g2'] },
    ],
  };
  const [scope, key] = field.split('.');
  if (scope === 'doc') doc[key] = v;
  else if (scope === 'group') doc.groups[0].name = v;
  else if (scope === 'entry') doc.entries[0][key] = v;
  else if (scope === 'altitem') doc.entries[0].alt = [v];
  else if (scope === 'feature') doc.entries[0].features = [v, 'ok'];
  else if (scope === 'rowlabel') doc.entries[0].season = { [v]: 'may-jun' };
  else if (scope === 'tell') doc.entries[0].lookalikes = [{ name: v, tell: v }];
  else if (scope === 'label') doc.labels = { [key]: v };
  else if (scope === 'size') doc.entries[0].size = `3-4 cm ${v}`;
  return doc;
}

const FIELDS = [
  'doc.title', 'doc.subtitle', 'doc.author', 'doc.edition', 'doc.intro', 'doc.notice', 'group.name',
  'entry.name', 'entry.sci', 'entry.habitat', 'entry.caution', 'altitem.x', 'feature.x', 'rowlabel.x', 'tell.x',
  'label.marks', 'label.index', 'label.howto', 'label.legendTabs', 'label.noPicture', 'size.x',
];

/** The only <script> in a page is the fit script; no tag carries an on* handler; no payload tag survives. */
function assertSafe(html, label) {
  assert.equal((html.match(/<script\b/gi) || []).length, 1, `${label}: one script only`);
  // Look at attribute names only: drop quoted values, which hold escaped text.
  for (const [tag] of html.matchAll(/<[a-z][^>]*>/gi)) {
    const bare = tag.replace(/"[^"]*"/g, '""');
    assert.doesNotMatch(bare, /\son[a-z]+\s*=/i, `${label}: event handler attribute in ${tag.slice(0, 80)}`);
    assert.doesNotMatch(bare, /javascript:/i, `${label}: javascript: URL in ${tag.slice(0, 80)}`);
  }
  assert.doesNotMatch(html, /<(iframe|object|embed)\b/i, `${label}: injected tag`);
  assert.doesNotMatch(html, /<img src=x|<svg onload|<b onmouseover/i, `${label}: injected payload`);
  assert.doesNotMatch(html, /alert\(1\)<\/script>/, `${label}: payload script`);
}

test('attack strings in every text field, theme and paper are escaped', () => {
  for (const attack of ATTACKS) {
    for (const field of FIELDS) {
      for (const theme of THEME_IDS) {
        const paper = PAPER_IDS[(field.length + theme.length) % PAPER_IDS.length];
        assertSafe(renderGuide(guide(field, attack), { theme, paper }), `${field}/${theme}/${paper}: ${attack}`);
      }
    }
  }
});

test('escaped text is visible as text', () => {
  const html = renderGuide(guide('entry.name', ATTACKS[1]), { theme: 'ranger' });
  assert.match(html, /&lt;img src=x onerror=alert\(1\)&gt;/);
});

test('the lang attribute cannot break out of its quotes', () => {
  const html = renderGuide({ ...guide('doc.title', 'T'), lang: 'en" onload="alert(1)' });
  assert.match(html, /lang="en&quot; onload=&quot;alert\(1\)"/);
  assertSafe(html, 'lang');
});

test('hostile ids and colours are rejected by validation, so they never reach a style or an anchor', async () => {
  const { validate } = await import('../skills/fieldguide-md/scripts/lib/validate.mjs');
  const bad = guide('doc.title', 'T');
  bad.entries[0].id = 'a"><script>';
  bad.entries[0].tint = 'red;background:url(x)';
  bad.groups[0].color = '#fff"onload="x';
  const errs = validate(bad).errors.join('|');
  assert.match(errs, /lowercase letters/);
  assert.match(errs, /"tint" must be a hex colour/);
  assert.match(errs, /"color" must be a hex colour/);
});

test('preview escapes too', () => {
  assertSafe(renderPreview(guide('doc.title', ATTACKS[0])), 'preview');
  assertSafe(renderPreview(guide('entry.name', ATTACKS[2]), { themes: THEME_IDS }), 'preview all');
});

// mulberry32: small, fast, deterministic.
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PIECES = ['<', '>', '"', "'", '&', '/', '=', 'script', 'onerror', ' ', '\n', '\n\n', '- ', 'مرحبا', 'שלום', '種', '🌱', 'é', 'x', String.fromCharCode(0x202e), String.fromCharCode(0)];

test('property: random hostile text never injects markup', () => {
  const SEED = 20261204;
  const CASES = 120;
  const r = rng(SEED);
  const text = (max) => Array.from({ length: 1 + Math.floor(r() * max) }, () => PIECES[Math.floor(r() * PIECES.length)]).join('');
  for (let i = 0; i < CASES; i++) {
    const field = FIELDS[Math.floor(r() * FIELDS.length)];
    const doc = guide(field, text(30));
    const theme = THEME_IDS[i % THEME_IDS.length];
    try {
      assertSafe(renderGuide(doc, { theme }), `case ${i}`);
    } catch (e) {
      e.message += `\n(seed ${SEED}, case ${i}, field ${field})`;
      throw e;
    }
  }
});
