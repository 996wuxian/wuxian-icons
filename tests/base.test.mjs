import {wxSubject} from '../scripts/redrawn-subjects.mjs';
import {wxRoundSVG} from '../scripts/round-svg.mjs';
import {opening} from '../scripts/expansion-layout.mjs';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const read = f => readFileSync(f, 'utf8').trim();
const pkg = JSON.parse(read('package.json'));
const name = pkg.name;
const require = createRequire(import.meta.url);
const esm = await import(name);
const cjs = require(name);
const catalog = JSON.parse(read('data/catalog.json'));
const manifest = JSON.parse(read(require.resolve(name + '/manifest.json')));
const verifyCount = process.env.EXPECTED_ICONS;
if (verifyCount) assert.equal(catalog.length, Number(verifyCount));
assert.ok(catalog.length > 0);
assert.equal(manifest.length, catalog.length);
assert.equal(pkg.sideEffects, false);
for (const api of [esm, cjs]) assert.equal(Object.keys(api).length, catalog.length);
const indexTypes = read('dist/index.d.ts');
assert.equal(indexTypes, read('dist/index.d.cts'));
const svgFiles = readdirSync('icons').filter(f=>f.endsWith('.svg')).sort();
assert.deepEqual(svgFiles, catalog.map(i=>i.name+'.svg').sort());
const unique = new Set();
for (let i=0; i<catalog.length; i++) {
  const { name: key, body, ...meta } = catalog[i];
  const { exportName } = manifest[i];
  assert.deepEqual(manifest[i], { ...meta, name:key, exportName });
  const file = 'icons/' + key + '.svg';
  const svg = read(require.resolve(name + '/' + file));
  assert.equal(svg, read(file));
  assert.equal(svg, wxRoundSVG(opening + wxSubject(key,body.trim()) + '</svg>',key), key);
  for (const attr of ['viewBox="0 0 24 24"','stroke="currentColor"','stroke-linejoin="round"','stroke-linecap="round"','fill="none"']) {
    assert.ok(svg.includes(attr), key + ': ' + attr);
  }
  assert.ok(!/<(?:script|foreignObject|image|use|style|a)\b|\bon[a-z]+\s*=|url\s*\(/i.test(svg), key);
  assert.ok(!unique.has(svg), 'Duplicate SVG: ' + key);
  unique.add(svg);
  assert.equal(esm[exportName], svg, key);
  assert.equal(cjs[exportName], svg, key);
  const subpath = name + '/js/' + key;
  assert.equal((await import(subpath)).default, svg, key);
  assert.equal(require(subpath), svg, key);
  assert.ok(indexTypes.includes('export declare const ' + exportName + ': string;'), key);
  assert.ok(read('dist/js/' + key + '.d.ts').includes('export default svg;'));
  assert.ok(read('dist/js/' + key + '.d.cts').includes('export = svg;'));
}
console.log('Verified ' + unique.size + ' SVG files, metadata, named exports, single modules and declarations.');

