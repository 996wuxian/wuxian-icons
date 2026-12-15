import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {wxRoundSVG} from '../scripts/round-svg.mjs';
const require=createRequire(import.meta.url);
const marks=JSON.parse(fs.readFileSync('data/rounded-picks.json','utf8'));
const name='wuxian-outline-icons';
const esm=await import(name+'/rounded'),cjs=require(name+'/rounded');
const index=require(name+'/rounded-index.json');
assert.equal(index.length,24);
for(const {id,svg} of marks){
 assert.equal(esm.getIcon(id),svg);
 assert.equal(cjs.getIcon(id),svg);
 assert.equal(fs.readFileSync(require.resolve(name+'/icons/rounded/'+id+'.svg'),'utf8').trim(),svg);
}
assert.equal(cjs.getIcon('__proto__'),undefined);
const svg=d=>'<svg><path d="'+d+'"/></svg>';
assert.match(wxRoundSVG(svg('M2 2h8v8H2z')),/Q10 2 /);
assert.match(wxRoundSVG(svg('M2 3a3 3 0 011 5l4 2 5-7')),/A3 3 0 0 1 3 8.*Q/);
assert.match(wxRoundSVG('<svg><rect width="6" height="7"/></svg>'),/rx="1.05"/);
assert.match(wxRoundSVG('<svg><polygon points="2,3 9,3 9,9"/></svg>'),/<path d="M[^"]*Q/);
for(const value of [
 svg('M2 2h1v1'),svg('M2 2C4 2 4 8 9 8'),
 '<svg><path d="M2 2h8v8" pathLength="1"/></svg>',
 '<svg><defs><rect width="6" height="7"/></defs><path d="M1 3H5"/></svg>',
])assert.equal(wxRoundSVG(value),value);
assert.equal(wxRoundSVG(svg('M2 2h8v8'),'brand-example'),svg('M2 2h8v8'));
console.log('Hand-drawn sources and geometry pass verified.');
