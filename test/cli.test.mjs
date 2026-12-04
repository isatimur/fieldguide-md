// CLI tests: run the real entry point as a user would and check exit codes and files.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { VERSION } from '../skills/fieldguide-md/scripts/fieldguide-md.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLI = path.join(root, 'cli', 'fieldguide-md.mjs');
const ENGINE = path.join(root, 'skills', 'fieldguide-md', 'scripts', 'fieldguide-md.mjs');
const example = path.join(root, 'examples', 'marlowe-green-trees.yaml');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'fieldguide-md-cli-'));
const run = (args, bin = CLI) => spawnSync(process.execPath, [bin, ...args], { encoding: 'utf8', cwd: tmp });
const write = (name, value) => {
  const p = path.join(tmp, name);
  fs.writeFileSync(p, typeof value === 'string' ? value : JSON.stringify(value));
  return p;
};
const tiny = { title: 'T', groups: [{ id: 'g', name: 'G' }], entries: [{ name: 'A', group: 'g', features: ['x', 'y'] }] };

test('help and version', () => {
  const r = run(['help']);
  assert.equal(r.status, 0);
  assert.match(r.stdout, /Usage:/);
  assert.equal(run([]).status, 0);
  assert.equal(run(['--version']).stdout.trim(), VERSION);
});

test('the wrapper and the engine inside the skill give the same result', () => {
  assert.equal(run(['themes'], ENGINE).stdout, run(['themes']).stdout);
  const list = JSON.parse(run(['themes', '--json']).stdout);
  assert.equal(list.length, 5);
  assert.ok(list.every((t) => t.id && t.label && t.mood));
  const plates = JSON.parse(run(['plates', '--json']).stdout);
  assert.ok(plates.length >= 40 && plates.every((p) => p.id && p.label));
  assert.match(run(['plates']).stdout, /bird-robin/);
});

test('validate: ok exits 0; a bad file exits 1 and lists every problem', () => {
  const ok = run(['validate', example]);
  assert.equal(ok.status, 0, ok.stderr);
  assert.match(ok.stdout, /is valid \(11 species, 4 groups\)/);
  const bad = run(['validate', write('bad.json', { title: '', groups: [{ id: 'g', name: 'G' }], entries: [{ name: 'A', group: 'x', features: ['1'], lookalikes: ['zzz'] }], theme: 'neon' })]);
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /5 problems/);
  assert.match(bad.stderr, /"zzz", which is not a species in this guide/);
  const broken = run(['validate', write('broken.yaml', 'title: "open')]);
  assert.equal(broken.status, 1);
  assert.match(broken.stderr, /not a valid guide file: line 1/);
  assert.match(run(['validate', 'missing.yaml']).stderr, /no such file/);
  assert.equal(run(['validate', write('bom.json', String.fromCharCode(0xfeff) + JSON.stringify(tiny))]).status, 0);
});

test('validate prints warnings and still exits 0', () => {
  const r = run(['validate', write('warn.json', tiny)]);
  assert.equal(r.status, 0);
  assert.match(r.stderr, /warning: "A": no "size"/);
});

test('render writes one HTML file; theme and paper flags apply', () => {
  const out = path.join(tmp, 'out', 'guide.html');
  const r = run(['render', example, '--theme', 'mycology', '--paper', 'letter', '--out', out]);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /theme mycology, paper US Letter, 11 species/);
  const html = fs.readFileSync(out, 'utf8');
  assert.match(html, /class="page pg-cover theme-mycology"/);
  assert.match(html, /@page\{size:215.9mm 279.4mm/);
});

test('render defaults the output next to the input file, and reads Markdown', () => {
  const input = write('note.json', tiny);
  assert.equal(run(['render', input]).status, 0);
  assert.ok(fs.existsSync(path.join(tmp, 'note.html')));
  assert.ok(fs.existsSync(input), 'keeps the input');
  const md = write('guide.md', '---\ntitle: M\ngroups:\n  - id: g\n    name: G\nentries:\n  - name: A\n    group: g\n    features: [x, y]\n---\nWalk slowly.\n');
  assert.equal(run(['render', md]).status, 0);
  assert.match(fs.readFileSync(path.join(tmp, 'guide.html'), 'utf8'), /Walk slowly\./);
});

test('render inlines an image next to the guide file', () => {
  fs.writeFileSync(path.join(tmp, 'pic.svg'), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 4"><rect width="4" height="4"/></svg>');
  const doc = { ...tiny, entries: [{ ...tiny.entries[0], image: 'pic.svg' }] };
  const r = run(['render', write('pic.json', doc)]);
  assert.equal(r.status, 0, r.stderr);
  assert.match(fs.readFileSync(path.join(tmp, 'pic.html'), 'utf8'), /data:image\/svg\+xml;base64,/);
  assert.equal(run(['validate', write('nopic.json', { ...tiny, entries: [{ ...tiny.entries[0], image: 'gone.png' }] })]).status, 1);
});

test('preview shows three themes by default, starting with the guide theme', () => {
  const out = path.join(tmp, 'prev.html');
  const r = run(['preview', example, '--out', out]);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /3 theme previews \(victorian, ranger, sketchbook\)/);
  assert.equal((fs.readFileSync(out, 'utf8').match(/<figure class="preview"/g) || []).length, 3);
  const two = run(['preview', example, '--themes', 'mycology,detective', '--out', out]);
  assert.match(two.stdout, /2 theme previews \(mycology, detective\)/);
  assert.equal(run(['preview', example, '--themes', 'neon']).status, 2);
});

test('usage errors exit 2', () => {
  assert.equal(run(['bogus']).status, 2);
  assert.equal(run(['render']).status, 2);
  assert.equal(run(['render', example, '--theme', 'neon']).status, 2);
  assert.equal(run(['render', example, '--paper', 'a4']).status, 2);
  assert.equal(run(['render', example, '--paper']).status, 2);
  assert.equal(run(['pdf']).status, 2);
});

test('pdf of a missing file exits 1 with a clear message', () => {
  const r = run(['pdf', 'nope.html']);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /no such file/);
});
