import {withWorkflowVariants,workflowGroups} from '../scripts/workflow-icons.mjs';
import {wxSoftDirectionVariant} from '../scripts/soft-direction.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createRequire} from 'node:module';
const rq=createRequire(import.meta.url),name='wuxian-outline-icons';
const index=rq(name+'/variants-index.json');
const data=withWorkflowVariants(JSON.parse(fs.readFileSync('data/variants-data.json','utf8')));
assert.equal(index.length,37+workflowGroups.length);
for(const group of index){
 const p=name+'/variants/'+group.id;
 const esm=await import(p),cjs=rq(p),category=await import(name+'/categories/'+group.id);
 assert.equal(Object.keys(esm.icons).length,group.items.length);
 assert.equal(fs.readdirSync('icons/variants/'+group.id).filter(x=>x.endsWith('.svg')).length,group.items.length);
 assert.ok(group.items.some(x=>x.style==='line')&&group.items.some(x=>x.style==='solid'),group.id);
 for(const x of group.items){
  const s=fs.readFileSync(rq.resolve(name+'/'+x.file),'utf8').trim();
  assert.equal(esm.getIcon(x.slug),s);assert.equal(cjs.getIcon(x.slug),s);assert.equal(category.getIcon(x.slug),s);
  assert.equal(s,wxSoftDirectionVariant(x.slug,data[group.id].find(y=>y[0]===x.slug)[4]));
 }
 assert.equal(esm.getIcon('__proto__'),undefined);
}
console.log('All 39 categories, solid/line styles and original SVG exports verified.');
