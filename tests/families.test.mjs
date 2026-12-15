import {workflowCount,workflowGroups} from '../scripts/workflow-icons.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const req=createRequire(import.meta.url);
const m=JSON.parse(fs.readFileSync('family-index.json'));
const idx=JSON.parse(fs.readFileSync('animated-index.json'));
const {icons,getIcon}=await import('wuxian-outline-icons/animated');
assert.equal(Object.keys(icons).length,(6955+workflowCount));
assert.equal(idx.length,(6955+workflowCount));
for(const f of m.families){
 const family=await import('wuxian-outline-icons/families/'+f.id);
 assert.equal(Object.keys(family.icons).length,f.id==='search'?81:32);
 assert.equal(f.animated.length,16);
 for(const x of f.static){
  const actual=fs.readFileSync(req.resolve('wuxian-outline-icons/'+x.file),'utf8').trim();
  assert.equal(family.getIcon(x.id),actual,x.id);
  if(x.style==='solid'&&!['base','focus'].includes(x.state))assert.ok(actual.includes('<mask'),x.id);
 }
 for(const a of f.animated){
  const svg=fs.readFileSync(req.resolve('wuxian-outline-icons/'+a.file),'utf8').trim();
  assert.equal(getIcon(a.id),svg,a.id);assert.ok(svg.includes('prefers-reduced-motion'),a.id);
 }
}
assert.equal(m.families.length,37);
console.log('All 1,184 static and 592 animated family imports match standalone SVGs.');

const p=JSON.parse(fs.readFileSync('search-proof-index.json'));
const originals=JSON.parse(fs.readFileSync('data/search-proof.json','utf8'));
const search=await import('wuxian-outline-icons/families/search');
assert.equal(p.length,49);
assert.equal(p.filter(x=>x.style==='line').length,28);
assert.equal(p.filter(x=>x.style==='solid').length,21);
for(const x of p){
 const raw=fs.readFileSync(req.resolve('wuxian-outline-icons/'+x.file),'utf8');
 assert.equal(raw,originals.find(o=>o.name===x.id).svg,x.id);
 assert.equal(search.getIcon(x.id),raw.trim(),x.id);
}
console.log('49 approved Search proof SVGs are byte-identical to source and match category exports.');
