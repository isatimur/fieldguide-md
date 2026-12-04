// Validate a guide document. Zero dependencies: this mirrors schema/fieldguide-md.schema.json,
// and test/engine.test.mjs keeps the two in step. It also checks what a schema cannot:
// that every look-alike points at a species in the guide, that ids are unique,
// that month and size text can be read, and that image files exist.

import fs from 'node:fs';
import path from 'node:path';
import { THEME_IDS } from '../themes/index.mjs';
import { PAPER_IDS } from './papers.mjs';
import { PLATE_IDS } from './plates.mjs';
import { charCount } from './text.mjs';
import { ID, HEX, slug, seasonRows, parseSize, LABEL_KEYS } from './guide.mjs';

export const TABS = ['right', 'left', 'alternate'];
export const IMAGE_EXT = ['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg'];
export const MAX_IMAGE_BYTES = 1500000;
export const MAX_GROUPS = 8;
export const MAX_ENTRIES = 60;
export const LIMITS = { title: 80, subtitle: 120, author: 60, edition: 40, intro: 700, notice: 200 };
export const ENTRY_LIMITS = { name: 40, sci: 60, habitat: 140, caution: 160, size: 40 };
export const FEATURE_MAX = 64;
export const TELL_MAX = 100;
export const REQUIRED = ['title', 'groups', 'entries'];
export const TOP_FIELDS = ['$schema', 'title', 'subtitle', 'author', 'edition', 'intro', 'notice', 'lang', 'theme', 'paper', 'tabs', 'labels', 'cover', 'groups', 'entries'];
export const GROUP_FIELDS = ['id', 'name', 'color'];
export const ENTRY_FIELDS = ['id', 'name', 'sci', 'alt', 'group', 'features', 'size', 'season', 'habitat', 'lookalikes', 'image', 'plate', 'tint', 'tint2', 'caution'];
const LANG = /^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/;
const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);

/** Give every entry its id: the one it names, or one made from its name. */
export function entryIds(entries) {
  const used = new Set(entries.filter((e) => isObj(e) && typeof e.id === 'string').map((e) => e.id));
  return entries.map((e, i) => {
    if (isObj(e) && typeof e.id === 'string') return e.id;
    let base = slug(isObj(e) ? e.name : '').slice(0, 36) || `sp${i + 1}`;
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    return id;
  });
}

/** Check a document. Returns { errors, warnings }; errors block rendering. */
export function validate(doc, { baseDir } = {}) {
  const errors = [];
  const warnings = [];
  const err = (m) => errors.push(m);
  if (!isObj(doc)) return { errors: ['the file must hold one guide: a map of fields such as title, groups and entries'], warnings };
  for (const key of Object.keys(doc)) if (!TOP_FIELDS.includes(key)) err(`unknown field "${key}" (allowed: ${TOP_FIELDS.slice(1).join(', ')})`);

  const text = (obj, key, where, { required = false, max } = {}) => {
    const v = obj[key];
    if (v === undefined || v === null) {
      if (required) err(`${where}"${key}" is required`);
      return;
    }
    if (typeof v !== 'string') return err(`${where}"${key}" must be text`);
    if (required && v.trim() === '') return err(`${where}"${key}" is required and must be non-empty text`);
    if (max && charCount(v) > max) err(`${where}"${key}" has ${charCount(v)} characters; the limit is ${max}`);
  };

  text(doc, '$schema', '');
  text(doc, 'title', '', { required: true, max: LIMITS.title });
  for (const k of ['subtitle', 'author', 'edition', 'intro', 'notice']) text(doc, k, '', { max: LIMITS[k] });
  if (doc.lang !== undefined && (typeof doc.lang !== 'string' || !LANG.test(doc.lang))) err(`"lang" is "${doc.lang}"; use a language tag such as "en", "ja" or "pt-BR"`);
  if (doc.theme !== undefined && !THEME_IDS.includes(doc.theme)) err(`"theme" is "${doc.theme}"; use one of: ${THEME_IDS.join(', ')}`);
  if (doc.paper !== undefined && !PAPER_IDS.includes(doc.paper)) err(`"paper" is "${doc.paper}"; use one of: ${PAPER_IDS.join(', ')}`);
  if (doc.tabs !== undefined && !TABS.includes(doc.tabs)) err(`"tabs" is "${doc.tabs}"; use one of: ${TABS.join(', ')}`);
  if (doc.cover !== undefined && !PLATE_IDS.includes(doc.cover)) err(`"cover" is "${doc.cover}"; use a plate id (run "fieldguide-md plates")`);
  if (doc.labels !== undefined) {
    if (!isObj(doc.labels)) err('"labels" must be a map such as { index: "Contents" }');
    else {
      for (const [k, v] of Object.entries(doc.labels)) {
        if (!LABEL_KEYS.includes(k)) err(`labels: unknown key "${k}" (allowed: ${LABEL_KEYS.join(', ')})`);
        else if (typeof v !== 'string' || charCount(v) > 100) err(`labels: "${k}" must be text of at most 100 characters`);
      }
    }
  }

  // Groups.
  const groupIds = new Set();
  if (doc.groups !== undefined) {
    if (!Array.isArray(doc.groups) || doc.groups.length < 1) err('"groups" must be a list with at least one group');
    else {
      if (doc.groups.length > MAX_GROUPS) err(`"groups" has ${doc.groups.length} groups; the limit is ${MAX_GROUPS} (the page edge holds that many tabs)`);
      doc.groups.forEach((g, i) => {
        const w = `groups[${i}]: `;
        if (!isObj(g)) return err(`${w}must be a map with id and name`);
        for (const k of Object.keys(g)) if (!GROUP_FIELDS.includes(k)) err(`${w}unknown field "${k}" (allowed: ${GROUP_FIELDS.join(', ')})`);
        text(g, 'name', w, { required: true, max: 24 });
        if (typeof g.id !== 'string' || !ID.test(g.id)) err(`${w}"id" is required: lowercase letters, digits and hyphens, such as "broadleaf"`);
        else if (groupIds.has(g.id)) err(`${w}the id "${g.id}" is used twice`);
        else groupIds.add(g.id);
        if (g.color !== undefined && (typeof g.color !== 'string' || !HEX.test(g.color))) err(`${w}"color" must be a hex colour such as "#3a7d5c"`);
      });
    }
  }

  // Entries.
  if (doc.entries !== undefined) {
    if (!Array.isArray(doc.entries) || doc.entries.length < 1) err('"entries" must be a list with at least one species');
    else {
      if (doc.entries.length > MAX_ENTRIES) err(`"entries" has ${doc.entries.length} species; the limit is ${MAX_ENTRIES}. Split the guide in two.`);
      const ids = entryIds(doc.entries);
      const seen = new Map();
      doc.entries.forEach((e, i) => {
        if (isObj(e) && typeof e.id === 'string') {
          if (!ID.test(e.id)) err(`entries[${i}]: "id" is "${e.id}"; use lowercase letters, digits and hyphens`);
          if (seen.has(e.id)) err(`entries[${i}]: the id "${e.id}" is used twice`);
          seen.set(e.id, i);
        }
      });
      const idSet = new Set(ids);
      const names = new Set();
      doc.entries.forEach((e, i) => {
        const w0 = isObj(e) && typeof e.name === 'string' && e.name ? `"${e.name}": ` : `entries[${i}]: `;
        const w = w0;
        if (!isObj(e)) return err(`entries[${i}]: must be a map with name, group and features`);
        for (const k of Object.keys(e)) if (!ENTRY_FIELDS.includes(k)) err(`${w}unknown field "${k}" (allowed: ${ENTRY_FIELDS.join(', ')})`);
        text(e, 'name', w, { required: true, max: ENTRY_LIMITS.name });
        for (const k of ['sci', 'habitat', 'caution']) text(e, k, w, { max: ENTRY_LIMITS[k] });
        if (typeof e.name === 'string') {
          if (names.has(e.name.toLowerCase())) warnings.push(`${w}another species has the same name`);
          names.add(e.name.toLowerCase());
        }
        if (e.alt !== undefined) {
          if (!Array.isArray(e.alt) || e.alt.length > 4 || e.alt.some((a) => typeof a !== 'string' || a.trim() === '' || charCount(a) > 40)) err(`${w}"alt" must be a list of up to 4 names, each up to 40 characters`);
        }
        if (typeof e.group !== 'string' || e.group === '') err(`${w}"group" is required: one of ${[...groupIds].join(', ') || 'the group ids'}`);
        else if (groupIds.size && !groupIds.has(e.group)) err(`${w}"group" is "${e.group}", which is not a group; use one of: ${[...groupIds].join(', ')}`);
        if (!Array.isArray(e.features) || e.features.length < 2 || e.features.length > 4) err(`${w}"features" must be a list of 2 to 4 short ID marks`);
        else
          e.features.forEach((f, j) => {
            if (typeof f !== 'string' || f.trim() === '') err(`${w}features[${j}] must be text`);
            else if (charCount(f) > FEATURE_MAX) err(`${w}features[${j}] has ${charCount(f)} characters; the limit is ${FEATURE_MAX}`);
          });
        if (e.size !== undefined) {
          const r = parseSize(e.size);
          if (r.error) err(`${w}"size" ${r.error}`);
          else if (charCount(e.size) > ENTRY_LIMITS.size) err(`${w}"size" has ${charCount(e.size)} characters; the limit is ${ENTRY_LIMITS.size}`);
        } else warnings.push(`${w}no "size", so the page has no size ruler`);
        if (e.season !== undefined) {
          const r = seasonRows(e.season);
          if (r.error) err(`${w}"season" ${r.error}`);
          else if (r.rows.length > 3) err(`${w}"season" has ${r.rows.length} rows; the limit is 3`);
          else if (r.rows.some((x) => charCount(x.label) > 20)) err(`${w}"season" labels can have at most 20 characters`);
        } else warnings.push(`${w}no "season", so the page has no month bar`);
        if (e.plate !== undefined && !PLATE_IDS.includes(e.plate)) err(`${w}"plate" is "${e.plate}"; use a plate id (run "fieldguide-md plates")`);
        for (const k of ['tint', 'tint2']) if (e[k] !== undefined && (typeof e[k] !== 'string' || !HEX.test(e[k]))) err(`${w}"${k}" must be a hex colour such as "#d8453a"`);
        if (e.image !== undefined) {
          if (typeof e.image !== 'string' || e.image.trim() === '') err(`${w}"image" must be a file path`);
          else if (/^[a-z][a-z0-9+.-]*:/i.test(e.image) || path.isAbsolute(e.image)) err(`${w}"image" must be a relative path next to the guide file, not "${e.image}"`);
          else if (!IMAGE_EXT.includes(path.extname(e.image).toLowerCase())) err(`${w}"image" must be ${IMAGE_EXT.join(', ')}`);
          else if (baseDir) {
            const file = path.resolve(baseDir, e.image);
            if (path.relative(baseDir, file).startsWith('..')) err(`${w}"image" must stay inside the guide's folder`);
            else if (!fs.existsSync(file)) err(`${w}the image file "${e.image}" does not exist`);
            else if (fs.statSync(file).size > MAX_IMAGE_BYTES) err(`${w}the image "${e.image}" is over ${MAX_IMAGE_BYTES / 1000000} MB; shrink it so the guide stays small`);
          }
        }
        if (e.lookalikes !== undefined) {
          if (!Array.isArray(e.lookalikes) || e.lookalikes.length > 3) err(`${w}"lookalikes" must be a list of up to 3 items`);
          else
            e.lookalikes.forEach((l, j) => {
              const ww = `${w}lookalikes[${j}]: `;
              const item = typeof l === 'string' ? { ref: l } : l;
              if (!isObj(item)) return err(`${ww}must be an id or a map with ref (or name) and tell`);
              for (const k of Object.keys(item)) if (!['ref', 'name', 'tell'].includes(k)) err(`${ww}unknown field "${k}" (allowed: ref, name, tell)`);
              if (item.ref === undefined && item.name === undefined) err(`${ww}needs "ref" (a species in this guide) or "name" (one that is not)`);
              if (item.ref !== undefined) {
                if (typeof item.ref !== 'string' || !idSet.has(item.ref)) err(`${ww}"ref" is "${item.ref}", which is not a species in this guide. Known ids: ${ids.slice(0, 12).join(', ')}${ids.length > 12 ? ', ...' : ''}`);
                else if (item.ref === ids[i]) err(`${ww}a species cannot be its own look-alike`);
              }
              if (item.name !== undefined && (typeof item.name !== 'string' || item.name.trim() === '' || charCount(item.name) > 40)) err(`${ww}"name" must be text of at most 40 characters`);
              if (item.tell !== undefined && (typeof item.tell !== 'string' || charCount(item.tell) > TELL_MAX)) err(`${ww}"tell" must be text of at most ${TELL_MAX} characters`);
            });
        }
      });
      // A look-alike pair is easier to use when both pages point at each other.
      doc.entries.forEach((e, i) => {
        if (!isObj(e) || !Array.isArray(e.lookalikes)) return;
        for (const l of e.lookalikes) {
          const ref = typeof l === 'string' ? l : l?.ref;
          const j = ids.indexOf(ref);
          if (j < 0 || ref === ids[i]) continue;
          const other = doc.entries[j];
          const back = isObj(other) && Array.isArray(other.lookalikes) && other.lookalikes.some((x) => (typeof x === 'string' ? x : x?.ref) === ids[i]);
          if (!back) warnings.push(`"${e.name}" lists "${other?.name}" as a look-alike, but "${other?.name}" does not list it back`);
        }
      });
    }
  }
  return { errors, warnings };
}
