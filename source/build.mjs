import {wxSubject} from './scripts/redrawn-subjects.mjs';
import {wxRoundSVG} from './scripts/round-svg.mjs';
// Run from the source directory. All generated files are reproducible from catalog.json.
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, writeFileSync, existsSync, unlinkSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('.', import.meta.url)));

const catalog = JSON.parse(readFileSync('catalog.json', 'utf8'));
const byName = new Set();
const byExport = new Set();
const byBody = new Map();
const validName = s => typeof s === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s)
  && !/^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])$/.test(s);
const pascal = s => s.split('-').map(t => t[0].toUpperCase() + t.slice(1)).join('').replace(/^(?=\d)/, 'Icon');

// Only simple vector primitives and their geometry/presentation attributes are allowed.
// No scripts, links, style sheets, data URLs, foreign markup or event handlers.
function checkBody(body, name) {
  const tags = /<(path|rect|circle|ellipse|line|polyline|polygon|g)\b([^<>]*)>|<\/(path|rect|circle|ellipse|line|polyline|polygon|g)>/gy;
  const attributes = /\s+(d|fill|stroke|stroke-width|stroke-linecap|stroke-linejoin|stroke-dasharray|stroke-dashoffset|fill-rule|clip-rule|opacity|fill-opacity|stroke-opacity|x|y|x1|x2|y1|y2|cx|cy|r|rx|ry|width|height|points|transform|vector-effect)\s*=\s*(?:"([\w .,()+%-]+)"|'([\w .,()+%-]+)')/gy;
  let count = 0;
  const stack = [];
  for (let i = 0; i < body.length;) {
    if (/\s/.test(body[i])) { i++; continue; }
    tags.lastIndex = i;
    const match = tags.exec(body);
    assert.ok(match, name + ': invalid SVG element at ' + i);
    const [, tag, raw, end] = match;
    if (end) {
      assert.equal(stack.pop(), end, name + ': unbalanced elements');
    } else {
      const found = new Set();
      const tail = raw.replace(/\/$/, '').trimEnd();
      for (let j = 0; j < tail.length;) {
        attributes.lastIndex = j;
        const attr = attributes.exec(tail);
        assert.ok(attr, name + ': invalid attribute: ' + tail.slice(j,j+80));
        const key = attr[1], value = attr[2] ?? attr[3];
        assert.ok(!found.has(key), name + ': duplicate ' + key);
        assert.ok(!/url\s*\(/i.test(value), name + ': URL not allowed');
        if (key === 'd') assert.ok(/^\s*[Mm][MmLlHhVvCcSsQqTtAaZzEe\d\s.,+-]+$/.test(value), name + ': invalid path data');
        found.add(key);
        j = attributes.lastIndex;
      }
      if (tag === 'path') assert.ok(found.has('d'), name + ': missing d');
      if (tag !== 'g') count++;
      if (!raw.endsWith('/')) stack.push(tag);
    }
    i = tags.lastIndex;
  }
  assert.ok(count > 0 && !stack.length, name + ': missing shapes or unbalanced elements');
}

assert.ok(Array.isArray(catalog) && catalog.length, 'catalog.json must be a non-empty array');
const icons = catalog.map(({name, body, ...meta}) => {
  assert.ok(validName(name), 'Invalid or Windows-reserved icon filename: ' + name);
  const exportName = pascal(name);
  assert.ok(!byName.has(name) && !byExport.has(exportName), 'Duplicate name or JS export: ' + name);
  byName.add(name);
  byExport.add(exportName);
  for (const key of ['source', 'category']) assert.ok(typeof meta[key] === 'string' && meta[key].trim(), name + ': missing ' + key);
  assert.equal(typeof body, 'string', name + ': body must be an SVG fragment');
  body = body.trim();
  checkBody(body, name);
  const signature = body.replace(/[\s,]+/g,' ').replace(/'/g,'"').replace(/>\s+</g,'><');
  assert.ok(!byBody.has(signature), name + ': same SVG as ' + byBody.get(signature));
  byBody.set(signature, name);
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>';
  return { name, exportName, meta, svg: wxRoundSVG(svg.replace(body,wxSubject(name,body)),name) };
});

const out = (file, text) => writeFileSync(file, text + '\n', 'utf8');
mkdirSync('icons', { recursive:true });
mkdirSync('dist/js', { recursive:true });
const suffixes = ['.js', '.cjs', '.d.ts', '.d.cts'];
// Remove only stale artifacts listed in the previous manifest. Never clear unrelated files.
if (existsSync('manifest.json')) {
  for (const {name} of JSON.parse(readFileSync('manifest.json','utf8'))) {
    if (!validName(name) || byName.has(name)) continue;
    for (const file of ['icons/' + name + '.svg', ...suffixes.map(ext => 'dist/js/' + name + ext)]) {
      if (existsSync(file)) unlinkSync(file);
    }
  }
}

const esm = [], cjs = [], types = [], manifest = [];
for (const {name, exportName, meta, svg} of icons) {
  const literal = JSON.stringify(svg);
  out('icons/' + name + '.svg', svg);
  const target = 'dist/js/' + name;
  out(target + '.js', 'export default ' + literal + ';');
  out(target + '.cjs', 'module.exports = ' + literal + ';');
  out(target + '.d.ts', 'declare const svg: string;\nexport default svg;');
  out(target + '.d.cts', 'declare const svg: string;\nexport = svg;');
  // A flat ESM entry avoids making a dev server traverse 1,000 module re-exports.
  esm.push('export const ' + exportName + ' = ' + literal + ';');
  cjs.push('exports.' + exportName + ' = ' + literal + ';');
  types.push('export declare const ' + exportName + ': string;');
  manifest.push({ ...meta, name, exportName });
}
out('dist/index.js', esm.join('\n'));
out('dist/index.cjs', cjs.join('\n'));
out('dist/index.d.ts', types.join('\n'));
out('dist/index.d.cts', types.join('\n'));
out('manifest.json', JSON.stringify(manifest, null, 2));
console.log('Built ' + icons.length + ' SVG, ESM, CJS and TypeScript entries.');

