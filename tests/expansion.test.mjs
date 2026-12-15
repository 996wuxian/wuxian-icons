import {withWorkflowVariants} from '../scripts/workflow-icons.mjs';
import {withPlainExtensions} from '../scripts/plain-extensions.mjs';
import {wxSoftDirectionVariant} from '../scripts/soft-direction.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const pkg=JSON.parse(fs.readFileSync('package.json'));
const require=createRequire(import.meta.url);
const meta=JSON.parse(fs.readFileSync('expansion-index.json'));
const added=withPlainExtensions(withWorkflowVariants(JSON.parse(fs.readFileSync('data/variants-data.json'))));
assert.equal(meta.total,1480);assert.equal(meta.groups.length,37);assert.equal(JSON.parse(fs.readFileSync('data/catalog.json')).length,3000);
assert.equal(Object.keys(await import(pkg.name)).length,3000);
const seen=new Set(),keys=new Set();
for(const g of meta.groups){
 const {default: icons,getIcon}=await import(pkg.name+'/categories/'+g.id);
 const common=require(pkg.name+'/categories/'+g.id);
 const variants=new Map(added[g.id].map(x=>[x[0],wxSoftDirectionVariant(x[0],x[4])]));
 assert.equal(Object.keys(icons).length,40+variants.size,g.id);
 assert.equal(g.actions.length,0);assert.equal(g.plainCount,40);assert.equal(g.stateCount,0);
 for(const [slug,body] of Object.entries(icons)){
  const key=g.id+'/'+slug;
  if(variants.has(slug)){assert.equal(body,variants.get(slug),key);assert.equal(common.getIcon(slug),body);continue;}
  assert.ok(slug.endsWith('-plain'),key);
  assert.equal(getIcon(slug),body);assert.equal(common.getIcon(slug),body);
  const file=require.resolve(pkg.name+'/icons/expansion/'+key+'.svg');
  assert.equal(fs.readFileSync(file,'utf8').trim(),body);
  assert.ok(body.includes('viewBox="0 0 24 24"')&&body.includes('stroke="currentColor"'));
  assert.ok(!/<(?:script|foreignObject|style|image|a|use)\b|\bon[a-z]+\s*=|url\s*\(/i.test(body),key);
  assert.ok(!body.includes('translate(14.8 14.35)'),key);
  const signature=createHash('sha256').update(body.replace(/[\s,]+/g,'')).digest('base64url');
  assert.ok(!seen.has(signature)&&!keys.has(key),key);
  seen.add(signature);keys.add(key);
 }
 assert.equal(getIcon('toString'),undefined);
}
assert.equal(seen.size,1480);
console.log('Verified 1,480 clean stateless expansion SVGs and category exports; zero badge-stamped status SVGs.');
