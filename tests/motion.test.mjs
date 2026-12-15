import {activeMotionCatalog} from '../scripts/motion-expansion.mjs';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const pkg=JSON.parse(fs.readFileSync('package.json'));
const require=createRequire(import.meta.url);
const m=await import(pkg.name+'/animated'),c=require(pkg.name+'/animated');
const expected=activeMotionCatalog().rows.length+74;
assert.equal(Object.keys(m.icons).length,expected);
for(const [slug,svg] of Object.entries(m.icons)){
 assert.equal(c.getIcon(slug),svg);
 assert.match(svg,/<style>[^<]*@keyframes/);
 assert.match(svg,/@media\(prefers-reduced-motion:reduce\)/);
 assert.equal(fs.readFileSync(require.resolve(pkg.name+'/icons/animated/'+slug+'.svg'),'utf8').trim(),svg);
}
console.log('Verified '+expected+' stateless animated SVG files, JS/TS-compatible exports and reduced-motion styles.');
