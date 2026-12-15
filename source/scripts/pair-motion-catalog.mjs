import fs from 'node:fs';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {opening} from './expansion-layout.mjs';
import {svgPlain} from './plain-layout.mjs';
import {svgReadable} from './readable-layout.mjs';
import {wxSubject} from './redrawn-subjects.mjs';
import {wxRoundSVG} from './round-svg.mjs';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const exp=read('scripts/expansion-bases.json').groups;
const expBy=new Map(exp.map(x=>[x.id,x]));
const refined=read('scripts/readable-data.json').groups;
const catalog=new Map(read('catalog.json').map(x=>[x.name,x]));
const variants=read('scripts/variants-data.json');
const proof=read('scripts/search-proof.json');
const legacyLinks={
 loader:['ui','loader'],refresh:['arrows-action','refresh'],sync:['arrows-action','switch-horizontal'],bell:['notifications','bell'],
 downloading:['arrows-action','download'],uploading:['arrows-action','upload'],'live-dot':['video','player-record'],
 checking:['security','shield-check'],'check-success':['ui','circle-check'],'error-nudge':['ui','alert-triangle'],
 retry:['arrows-action','reload'],connecting:['devices','wifi'],
 'search-focus':['search','search'],'favorite-pop':['like','heart'],'folder-peek':['folders','folder-open'],
 'eye-blink':['ui','eye'],'play-pulse':['video','player-play'],'trash-flip':['ui','trash'],
 'cart-drop':['shopping','shopping-cart'],'pencil-write':['notes','pencil'],'pin-hop':['map','map-pin'],
 'plane-send':['messages','send'],'expand-corners':['arrows-action','arrows-maximize'],'copy-stack':['files','copy']
};
function basis(category,slug){
 const g=expBy.get(category);assert.ok(g,category);
 if(category==='search'&&slug==='search'){
  const p=proof.find(x=>x.name==='search-outline-joined-plain');
  return {key:'families/search/'+p.name,file:'icons/families/search/'+p.name+'.svg',title:'基础放大镜',style:'line',svg:p.svg.trim()};
 }
 const cv=variants[category].find(r=>r[0]===slug);
 if(cv)return {key:'variants/'+category+'/'+slug,file:'icons/variants/'+category+'/'+slug+'.svg',title:cv[1],style:cv[2],svg:cv[4]};
 const r=refined[category]?.plain.find(e=>e.slug===slug+'-plain'&&!e.exactOnly);
 if(r)return {key:'refined/'+category+'/'+r.slug,file:'icons/refined/'+category+'/'+r.slug+'.svg',title:r.label,style:'line',svg:svgReadable(r)};
 const t=g.plainBases.find(v=>v[0]===slug);
 if(t&&!refined[category]){
  return {key:category+'/'+slug+'-plain',file:'icons/expansion/'+category+'/'+slug+'-plain.svg',title:t[1],style:'line',svg:svgPlain(g,t)};
 }
 const o=catalog.get(slug);assert.ok(o,category+'/'+slug);
 return {key:slug,file:'icons/'+slug+'.svg',title:o.zh||slug,style:'line',
  svg:wxRoundSVG(opening+wxSubject(slug,o.body)+'</svg>',slug),extra:true};
}
function mainReform(item,baseSVG){
 // Keep the animation element IDs/classes and every separately animated accent;
 // only replace the geometry inside the generated, rounded moving subject.
 const source=item.body;
 const m=source.match(/^<g class="(wxm-[^"]+-main)">/);
 assert.ok(m,item.id);
 const tags=/<g\b[^>]*>|<\/g>/g;
 let balance=0,part;
 while((part=tags.exec(source))){
  if(part[0][1]==='/')balance--;else balance++;
  if(balance===0)break;
 }
 assert.ok(part,item.id);
 const shape=baseSVG.slice(baseSVG.indexOf('>')+1,-6);
 assert.ok(shape&&!/<mask\b|<style\b/.test(shape),item.id);
 const width=Math.max(1.64,Number(baseSVG.match(/<svg[^>]*stroke-width="([^"]+)"/)?.[1])||1.8);
 return m[0]+'<g transform="translate(2 2) scale(.8333)" stroke-width="'+width+'">'+shape+'</g></g>'+source.slice(tags.lastIndex);
}
const profile=(name)=>variants.messages.find(x=>x[0]===name)[4];
const inner=s=>s.slice(s.indexOf('>')+1,-6);
function ticker(id,slug,kind,description){
 const raw=profile(slug),solid=slug.endsWith('-solid');
 const inside=inner(raw),n='wxm-'+id;
 let body,css;
 const step=(index)=>n+'-part-'+index;
 if(kind==='unread'){
  body=inside.replace(/<circle\b/, '<circle class="'+step(0)+'"');
  css='.'+step(0)+'{transform-origin:19.25px 5.65px;animation:'+n+'-pulse 2s ease-in-out infinite}@keyframes '+n+'-pulse{0%,58%,100%{transform:scale(1)}22%{transform:scale(.66)}36%{transform:scale(1.1)}}';
 }else{
  const bits=[];
  if(solid){
   // The animated bars/dots are still transparent holes in the filled silhouette.
   body=inside.replace(/<mask id="[^"]+"/,'<mask id="'+n+'-cut"').replace(/mask="url\(#[^)]+\)"/,'mask="url(#'+n+'-cut)"')
    .replace(/<mask[\s\S]*?<\/mask>/,mask=>mask.replace(/<path\b/g,tag=>{const i=bits.push(1)-1;return tag+' class="'+step(i)+'"';}));
  }else{
   const d=inside.match(/<path d="([^"]+)"/)?.[1];
   assert.ok(d,id);
   const end=d.indexOf('Z')+1;
   assert.ok(end>0,id);
   const outline=d.slice(0,end),parts=d.slice(end).trim().match(/M[^M]+/g);
   assert.ok(parts?.length,id);
   body='<path d="'+outline+'"/>'+parts.map((x,i)=>{bits.push(1);return '<path class="'+step(i)+'" d="'+x+'"/>';}).join('');
  }
  css=bits.map((_,i)=>'.'+step(i)+'{transform-origin:'+(kind==='voice'?[[6.5,11.5],[9.2,11.3],[12,11.3],[14.8,11.3],[17.5,11.3]][i][0]+'px '+[[6.5,11.5],[9.2,11.3],[12,11.3],[14.8,11.3],[17.5,11.3]][i][1]+'px':'12px 11.5px')+';animation:'+n+'-tick 1.5s ease-in-out '+(i*.13).toFixed(2)+'s infinite}').join('')+'@keyframes '+n+'-tick{0%,62%,100%{transform:'+(kind==='voice'?'scaleY(.76)':'translateY(0)')+'}25%{transform:'+(kind==='voice'?'scaleY(1.12)':'translateY(-1.5px)')+'}}';
 }
 return {id,zh:kind==='voice'?'语音波形':kind==='unread'?'未读轻跳':'正在输入',description,category:'messages',baseSlug:slug,
   style:solid?'solid':'line',body,css,origin:'original+paired-motion'};
}
const src=read('scripts/motion-icons.json');
assert.equal(src.length,98,'Run from a 2.0.1 motion source.');
const updated=[];const pairs={};
for(const item of src){
 const old=item.id, [category,slug]=legacyLinks[old]??[item.category,old==='messages-message-dots-wave'?'dialog-typing':item.baseSlug];
 const b=basis(category,slug);
 let next={...item,category,baseSlug:slug,staticFile:b.file};
 if(old==='messages-message-dots-wave'){
  next={...ticker(old,slug,'typing','圆润气泡内的三颗点依次轻跳。'),staticFile:b.file};
 }else if(!Object.hasOwn(legacyLinks,old)){
  next.body=mainReform(item,b.svg);
 }
 updated.push(next);
 pairs[old]={category,key:b.key,file:b.file,title:b.title,style:b.style,extra:!!b.extra};
}
for(const [id,slug,kind] of [
 ['messages-dialog-voice-wave','dialog-voice','voice'],['messages-dialog-voice-wave-solid','dialog-voice-solid','voice'],
 ['messages-message-dots-wave-solid','dialog-typing-solid','typing'],
 ['messages-unread-dot-pulse','message-unread-dot-gap','unread'],['messages-unread-dot-pulse-solid','message-unread-dot-gap-solid','unread']
]){
 const b=basis('messages',slug),d=kind==='voice'?'只让内部五条短圆声波律动，气泡与圆尾固定。':kind==='typing'?'实心气泡留白的三点依次轻跳。':'未读圆点轻跳，圆尾与气泡固定。';
 updated.push({...ticker(id,slug,kind,d),staticFile:b.file});
 pairs[id]={category:'messages',key:b.key,file:b.file,title:b.title,style:b.style,extra:false};
}
const oldReforms={
 'refresh': s=>s.replace('M19.4 4.2v5h-5','M19.4 4.2v3.7c0 .87-.43 1.3-1.3 1.3h-3.7'),
 'retry': s=>'<g transform="translate(.9 .9) scale(.925)">'+s.replace('M3.5 4.2V9h4.8','M3.5 4.2v3.5c0 .86.44 1.3 1.3 1.3h3.5')+'</g>',
 'pin-hop': s=>s.replace(/<path d="[^"]+"\/><circle cx="12" cy="9.6" r="2.15"\/>/, '<g transform="translate(1.44 1) scale(.88)">'+wxSubject('map-pin','')+'</g>'),
 'play-pulse': s=>s.replace('m10 9 5 3-5 3z','M9.9 9.7c0-.81.61-1.17 1.31-.75l3.46 2.08c.85.51.85 1.43 0 1.94l-3.46 2.08c-.7.42-1.31.06-1.31-.75Z'),
 'trash-flip': s=>s.replace('m6 9 .9 11h10.2L18 9m-8 3v5m4-5v5','M6 9l.67 8.75c.12 1.46 1.14 2.3 2.61 2.3h5.44c1.47 0 2.49-.84 2.61-2.3L18 9m-8 3v4.65m4-4.65v4.65'),
 'cart-drop': s=>s.replace('M3 6h2.7L8 16h10l2-6H7','M3 6h1.55c.72 0 1.04.29 1.2.95l1.88 7.86c.2.84.68 1.19 1.55 1.19h7.46c.9 0 1.39-.37 1.68-1.2l1.21-3.5c.24-.7-.13-1.3-.89-1.3H7'),
 'checking': s=>s.replace(/<path d="M12 2c[^"]+"\/>/,wxSubject('shield','')),
 'plane-send': s=>s.replace('m5 10 14-5-5 14-2.5-6.5L5 10Zm6.5 2.5 4-4','M5.5 10.12 17.9 5.68c.78-.28 1.3.2 1.02.98l-4.42 12.2c-.22.62-.81.64-1.06.03l-2.05-5.19a1.06 1.06 0 0 0-.62-.59l-5.28-2c-.61-.22-.59-.77.01-.99Zm6.3 2.18 3.7-3.7'),
 'expand-corners': s=>s.replaceAll('H5v4','H6.25C5.45 5 5 5.45 5 6.25V9').replaceAll('h4v4','h2.75c.8 0 1.25.45 1.25 1.25V9'),
};
for(const x of updated)if(oldReforms[x.id])x.body=oldReforms[x.id](x.body);
fs.writeFileSync('scripts/motion-icons.json',JSON.stringify(updated,null,2)+'\n');
fs.writeFileSync('scripts/motion-links.json',JSON.stringify(pairs,null,2)+'\n');
console.log('Paired',updated.length,'motions across',new Set(updated.map(x=>x.category)).size,'categories.');
