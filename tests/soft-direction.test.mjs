import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {wxSoftDirection,wxSoftDirectionVariant} from '../scripts/soft-direction.mjs';
import {activeMotionCatalog} from '../scripts/motion-expansion.mjs';
import {svgMotion} from '../scripts/motion-layout.mjs';
const svg=f=>read(f,'utf8').trim();
for(const side of ['left','right','up','down','up-down','left-right']){
 const slug='caret-'+side, path='icons/'+slug+'.svg';
 const body=wxSoftDirection[slug];
 assert.match(body,/Q/);
 assert.ok(svg(path).includes(body),path);
 if(side!=='left-right'){
  assert.ok(svg('icons/expansion/arrows/'+slug+'-plain.svg').includes(body));
  assert.ok(svg('icons/expansion/arrows/'+slug+'-plain.svg').includes('scale(0.93)'));
  assert.ok(svg('icons/animated/in-arrows-'+slug+'-plain.svg').includes(body.match(/d="([^"]+)"/)[1]));
 }
}
for(const side of ['right','left','up','down'])for(const face of ['', '-solid']){
 const k='ribbon-arrow-'+side+face;
 const contents=svg('icons/variants/arrows/'+k+'.svg');
 assert.equal(wxSoftDirectionVariant(k,contents),contents);
 assert.match(contents,/c0-1.46/);
}
const {rows,links}=activeMotionCatalog();
for(const id of ['error-nudge','play-pulse','arrows-chevrons-up-lift','in-video-clip-play','in-messages-dialog-play-solid']){
 const r=rows.find(x=>x.id===id);
 assert.equal(svg('icons/animated/'+id+'.svg'),svgMotion(r),id);
 assert.ok(r.body.includes(svg(links[id].file).match(/d="(M[^"]+Q[^"]+)"/)?.[1]??r.body.match(/d="([^"]+)"/)[1]),id);
}
console.log(Object.keys(wxSoftDirection).length+' existing direction/media subject outlines, paired motions, and solid arrow exports checked.');
