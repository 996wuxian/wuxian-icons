import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync as read} from 'node:fs';
import {withWorkflowVariants,workflowCount,workflowGroups} from '../scripts/workflow-icons.mjs';
import {wxSoftDirectionVariant} from '../scripts/soft-direction.mjs';
const pkg='wuxian-outline-icons',rq=createRequire(import.meta.url);
const idx=rq(pkg+'/animated-index.json');
const pairs=new Map(idx.filter(x=>x.staticFile).map(x=>[x.staticFile,x]));
assert.equal(workflowCount,128);
assert.deepEqual(workflowGroups.map(x=>x.id),['tables','accessibility']);
const all=withWorkflowVariants({});
for(const [id,rows] of Object.entries(all)){
 const statics=await import(pkg+'/categories/'+id);
 const staticCjs=rq(pkg+'/variants/'+id);
 const motion=await import(pkg+'/animated/'+id);
 assert.equal(rows.filter(x=>x[2]==='line').length,rows.filter(x=>x[2]==='solid').length);
 for(const [slug,title,style,kind,svg] of rows){
  const key='icons/variants/'+id+'/'+slug+'.svg';
  const expectedSvg=wxSoftDirectionVariant(slug,svg);
  assert.equal(statics.getIcon(slug),expectedSvg,key);
  assert.equal(staticCjs.getIcon(slug),expectedSvg,key);
  assert.equal(read(rq.resolve(pkg+'/'+key),'utf8').trim(),expectedSvg);
  assert.equal(style==='solid',svg.slice(0,svg.indexOf('>')).includes('fill="currentColor" stroke="none"'));
  const hit=pairs.get(key);
  assert.ok(hit?.finite,key);
  assert.equal(hit.style,style);
  const animated=motion.getIcon(hit.id);
  assert.equal(animated,read(hit.file,'utf8').trim(),key);
  assert.ok(animated.includes('@media(prefers-reduced-motion:reduce)'),key);
  assert.ok(animated.includes('@keyframes wxm-'),key);
  if(slug.startsWith('grid-freeze')) {
   assert.equal(hit.timeline,'workflow-motion');
   assert.ok(animated.includes('-op-scroll-')&&animated.includes('translate'),slug);
  }
 }
}
console.log('128 workflow SVGs and same-category motion pairs verified in ESM/CJS.');
