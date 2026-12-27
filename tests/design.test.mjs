// Rules of the design of The Confluence (docs/engineering/04-design-system.md). No tool of this museum makes a file.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { coloursIn, declarations } from '#engine/tools/check/contrast.ts';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const read = (file) => readFileSync(join(ROOT, file), 'utf8');
const sheets = readdirSync(join(ROOT, 'site/styles')).filter((f) => f.endsWith('.css') && !f.startsWith('.'));
// The declarations of a style sheet, without the @font-face rules: those name a face, they do not set text.
const rulesOf = (file) => declarations(read(`site/styles/${file}`).replace(/\/\*[\s\S]*?\*\//g, '').replace(/@font-face\s*\{[^}]*\}/g, ''));

test('no style sheet but tokens.css types a colour', () => {
  for (const file of sheets.filter((f) => f !== 'tokens.css')) {
    const typed = declarations(read(`site/styles/${file}`)).filter((d) => coloursIn(d.prop, d.value).length);
    assert.deepEqual(typed.map((d) => `line ${d.line}: ${d.prop}: ${d.value}`), [], `${file} types a colour: use a token`);
  }
});

// The check `fonts` of the engine asks this of the built pages. This reads the sources, so it needs no build.
test('every stack of typefaces begins with a face that the museum serves', () => {
  const served = new Set(JSON.parse(read('site/fonts/fonts.json')).filter((r) => existsSync(join(ROOT, 'site/fonts', r.file))).map((r) => r.family));
  const all = sheets.flatMap((file) => rulesOf(file).map((d) => ({ ...d, file })));
  // A token that holds a stack: it names a family in quotes or ends in a generic one.
  const holds = all.filter((d) => d.prop.startsWith('--') && /^"|,\s*(serif|sans-serif|monospace)$/.test(d.value));
  const tokens = new Set(holds.map((d) => `var(${d.prop})`));
  const set = all.filter((d) => (d.prop === 'font-family' || d.prop === 'font') && d.value !== 'inherit');
  assert.ok(holds.length > 0 && set.length > 0, 'no stack was found');
  for (const d of [...holds, ...set]) {
    // The first family: what stands before the first comma, or the last word of a `font` without one.
    const first = /("[^"]*"|var\(--[\w-]+\)|[\w-]+)\s*(?:,|$)/.exec(d.value)?.[1] ?? '';
    assert.ok(tokens.has(first) || served.has(first.replaceAll('"', '')), `${d.file} line ${d.line}: "${d.prop}: ${d.value}" begins with no face of the museum`);
  }
});

// 04-design-system.md, section 1: "Two dye colours (`dyeOrange`, `dyeGreen`) are used for one thing: the two halves of
// the line that says a place's direction and its nearest neighbour."
test('§1: the two dye colours paint the two halves of that line and nothing else', () => {
  const uses = sheets.filter((f) => f !== 'tokens.css').flatMap((file) => rulesOf(file).filter((d) => d.value.includes('var(--dye-')));
  const by = (dye) => [...new Set(uses.filter((d) => d.value.includes(`var(--dye-${dye})`)).map((d) => d.key))];
  assert.deepEqual(by('orange'), ['.half.one']);
  assert.deepEqual(by('green'), ['.half.two']);
  // No template and no script paints one by itself.
  for (const dir of ['site/templates', 'site/scripts']) for (const f of readdirSync(join(ROOT, dir))) assert.doesNotMatch(read(`${dir}/${f}`), /--dye-/, `${dir}/${f}`);
});
