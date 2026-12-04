// Read a guide file and turn its small text formats into data:
// month ranges, sizes, ids, and the words the pages use (labels).

import fs from 'node:fs';
import path from 'node:path';
import { parseYaml } from './yaml.mjs';

/** Read .yaml, .yml, .json, or .md (YAML front matter, then the intro text). */
export function loadGuide(file) {
  let text;
  try {
    text = fs.readFileSync(file, 'utf8');
  } catch (e) {
    throw new Error(`cannot read ${file}: ${e.code === 'ENOENT' ? 'no such file' : e.message}`);
  }
  text = text.replace(/^﻿/, '');
  const ext = path.extname(file).toLowerCase();
  try {
    if (ext === '.json' || (ext !== '.yaml' && ext !== '.yml' && ext !== '.md' && text.trimStart().startsWith('{'))) return JSON.parse(text);
    if (ext === '.md') {
      const m = /^---[ \t]*\n([\s\S]*?)\n---[ \t]*(?:\n([\s\S]*))?$/.exec(text.replace(/\r\n?/g, '\n'));
      if (!m) throw new Error('a .md guide must start with a --- front matter block');
      const doc = parseYaml(m[1]) || {};
      const body = (m[2] || '').trim();
      if (body && doc.intro === undefined) doc.intro = body;
      return doc;
    }
    return parseYaml(text);
  } catch (e) {
    throw new Error(`${file} is not a valid guide file: ${e.message}`);
  }
}

// ---------------------------------------------------------------- ids

export function slug(text) {
  return String(text ?? '')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const ID = /^[a-z0-9][a-z0-9-]{0,39}$/;
export const HEX = /^#[0-9a-fA-F]{6}$/;

// ---------------------------------------------------------------- months

const MONTH_NAMES = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const MONTH_FULL = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

function monthIndex(token) {
  const t = token.trim().toLowerCase().replace(/\.$/, '').replace(/月$/, '');
  if (/^\d{1,2}$/.test(t)) {
    const n = Number(t);
    return n >= 1 && n <= 12 ? n - 1 : -1;
  }
  const a = MONTH_NAMES.indexOf(t.slice(0, 3));
  return a !== -1 && (t.length === 3 || MONTH_FULL[a] === t || t === 'sept') ? a : -1;
}

/** "apr-jun, sep" or [4, 5, 6] -> { months: boolean[12] } or { error }. Ranges may wrap past December. */
export function parseMonths(spec) {
  if (Array.isArray(spec)) spec = spec.map(String).join(',');
  if (typeof spec === 'number') spec = String(spec);
  if (typeof spec !== 'string' || spec.trim() === '') return { error: 'needs months such as "apr-jun, sep"' };
  const on = Array(12).fill(false);
  if (/^(all|year-round|all year|every month)$/i.test(spec.trim())) return { months: on.fill(true) };
  for (const part of spec.split(',')) {
    const bits = part.split(/\s*(?:-|–|—|~|\bto\b)\s*/i).filter((b) => b.trim() !== '');
    if (bits.length < 1 || bits.length > 2) return { error: `"${part.trim()}" is not a month or a range such as "apr-jun"` };
    const a = monthIndex(bits[0]);
    const b = bits.length === 2 ? monthIndex(bits[1]) : a;
    if (a < 0 || b < 0) return { error: `"${part.trim()}" is not a month (use jan to dec, or 1 to 12)` };
    for (let m = a; ; m = (m + 1) % 12) {
      on[m] = true;
      if (m === b) break;
    }
  }
  return { months: on };
}

/** The `season` field as rows: [{ label, months }]. A text value is one row without a label. */
export function seasonRows(season) {
  if (season === undefined || season === null) return { rows: [] };
  if (typeof season === 'object' && !Array.isArray(season)) {
    const rows = [];
    for (const [label, spec] of Object.entries(season)) {
      const r = parseMonths(spec);
      if (r.error) return { error: `"${label}": ${r.error}` };
      rows.push({ label, months: r.months });
    }
    return { rows };
  }
  const r = parseMonths(season);
  return r.error ? { error: r.error } : { rows: [{ label: '', months: r.months }] };
}

/** Narrow month names for a language: J F M ... in English, 1 2 3 ... in Japanese, Chinese and Korean. */
export function monthLetters(lang) {
  const base = String(lang || 'en').toLowerCase().split('-')[0];
  const numeric = ['ja', 'zh', 'ko'].includes(base);
  try {
    const f = new Intl.DateTimeFormat(lang || 'en', { month: numeric ? 'numeric' : 'narrow', timeZone: 'UTC' });
    return Array.from({ length: 12 }, (_, m) => f.format(new Date(Date.UTC(2024, m, 15))).replace(/月$/, ''));
  } catch {
    return 'JFMAMJJASOND'.split('');
  }
}

// ---------------------------------------------------------------- size

export const UNITS = ['mm', 'cm', 'm', 'in', 'ft'];
const SIZE = /^\s*(\d+(?:\.\d+)?)(?:\s*(?:-|–|—|to)\s*(\d+(?:\.\d+)?))?\s*(mm|cm|m|in|ft)\b\s*(.*)$/i;

/** "8-15 m tall" -> { min, max, unit, of } or { error }. */
export function parseSize(spec) {
  if (typeof spec !== 'string') return { error: 'must be text such as "8-15 m tall"' };
  const m = SIZE.exec(spec);
  if (!m) return { error: `"${spec}" is not a size; write numbers and a unit, such as "8-15 m tall" or "12 cm"` };
  const min = Number(m[1]);
  const max = m[2] === undefined ? min : Number(m[2]);
  if (max < min) return { error: `"${spec}" has a larger first number; write the smaller number first` };
  if (max === 0) return { error: 'the size must be above zero' };
  return { min, max, unit: m[3].toLowerCase(), of: m[4].trim() };
}

/** A tidy ruler for a size: the axis end and the tick step, in the size's unit. */
export function rulerScale(size) {
  const top = size.max * 1.25;
  const pow = 10 ** Math.floor(Math.log10(top / 4));
  const step = [1, 2, 2.5, 5, 10].map((k) => k * pow).find((s) => top / s <= 5) || pow * 10;
  const end = Math.ceil(top / step) * step;
  return { end: +end.toFixed(6), step: +step.toFixed(6) };
}

// ---------------------------------------------------------------- words

export const LABELS = {
  en: {
    marks: 'ID marks', season: 'Season', size: 'Size', habitat: 'Habitat', alike: 'Look-alikes', caution: 'Caution',
    index: 'Index', howto: 'How to read this guide', species: 'species', groups: 'groups', no: 'No.', page: 'p.', seeAlso: 'see',
    noPicture: 'No picture yet', plate: 'Plate', notice: 'Please note', by: 'Compiled by',
    legendMarks: 'A number on the drawing matches the same number in the list of marks.',
    legendSeason: 'A filled month is a month when you can expect to find it.',
    legendSize: 'The bar shows the usual size against a ruler.',
    legendTabs: 'The coloured tab on the page edge shows the group. Find a group by its tab.',
  },
  ja: {
    marks: '見分けるポイント', season: '見られる時期', size: '大きさ', habitat: '生育地', alike: '似たもの', caution: '注意',
    index: 'さくいん', howto: 'このガイドの使い方', species: '種', groups: 'グループ', no: 'No.', page: 'p.', seeAlso: '→',
    noPicture: '絵はまだありません', plate: '図版', notice: 'ご注意', by: '編',
    legendMarks: '図の中の数字は、見分けるポイントの同じ番号に対応します。',
    legendSeason: '色のついた月が、見られる時期です。',
    legendSize: 'ものさしの上の帯が、ふつうの大きさの幅です。',
    legendTabs: 'ページの端の色つきの見出しが、グループを表します。',
  },
};
export const LABEL_KEYS = Object.keys(LABELS.en);

/** Words for a language: built-in text, then the theme's wording (English only), then the guide's own `labels`. */
export function labelsFor(lang, themeLabels, own) {
  const base = String(lang || 'en').toLowerCase().split('-')[0];
  const set = { ...LABELS.en, ...(LABELS[base] || {}) };
  if (base === 'en') Object.assign(set, themeLabels || {});
  if (own && typeof own === 'object') for (const [k, v] of Object.entries(own)) if (LABEL_KEYS.includes(k) && typeof v === 'string') set[k] = v;
  return set;
}

/** The page number as a Roman numeral, for the engraving theme. */
export function roman(n) {
  const t = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  let out = '';
  for (const [v, s] of t) while (n >= v) { out += s; n -= v; }
  return out;
}
