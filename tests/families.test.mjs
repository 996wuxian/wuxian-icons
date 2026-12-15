import {activeMotionCatalog} from '../scripts/motion-expansion.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const req=createRequire(import.meta.url);
const m=JSON.parse(fs.readFileSync('family-index.json'));
const idx=JSON.parse(fs.readFileSync('animated-index.json'));
const {icons,getIcon}=await import('wuxian-outline-icons/animated');
const expected=activeMotionCatalog().rows.length+74;
assert.equal(Object.keys(icons).length,expected);
assert.equal(idx.length,expected);
for(const f of m.families){
 const family=await import('wuxian-outline-icons/families/'+f.id);
 assert.equal(Object.keys(family.icons).length,f.id==='search'?15:8);
 assert.equal(f.animated.length,2);
 for(const x of f.static){
  const actual=fs.readFileSync(req.resolve('wuxian-outline-icons/'+x.file),'utf8').trim();
  assert.equal(family.getIcon(x.id),actual,x.id);
  assert.ok(['base','frame','round','focus'].includes(x.state),x.id);
  if(x.style==='solid'&&!['base','focus'].includes(x.state))assert.ok(actual.includes('<mask'),x.id);
 }
 for(const a of f.animated){
  const svg=fs.readFileSync(req.resolve('wuxian-outline-icons/'+a.file),'utf8').trim();
  assert.equal(getIcon(a.id),svg,a.id);assert.ok(svg.includes('prefers-reduced-motion'),a.id);
 }
}
assert.equal(m.families.length,37);
console.log('All 296 stateless static and 74 animated family imports match standalone SVGs.');

const p=JSON.parse(fs.readFileSync('search-proof-index.json'));
const originals=JSON.parse(fs.readFileSync('data/search-proof.json','utf8'));
const search=await import('wuxian-outline-icons/families/search');
assert.equal(p.length,7);
assert.equal(p.filter(x=>x.style==='line').length,4);
assert.equal(p.filter(x=>x.style==='solid').length,3);
for(const x of p){
 const raw=fs.readFileSync(req.resolve('wuxian-outline-icons/'+x.file),'utf8');
 assert.equal(raw,originals.find(o=>o.name===x.id).svg,x.id);
 assert.equal(search.getIcon(x.id),raw.trim(),x.id);
}
console.log('7 stateless Search proof SVGs are byte-identical to source and match category exports.');
