import {inkTimeline} from './ink-motion.mjs';
// Move only the operation detail. The frame, optical size, and locked row
// or column stay in place. Finish exactly on the shipped static geometry.
function operationTimeline(body,n){
 const used=new Set();
 const output=body.replace(/data-work-motion="(scroll-x|scroll-y|settle|confirm)"/g,(_,kind)=>{
  used.add(kind);return 'class="'+n+'-op-'+kind+'"';
 });
 if(!used.size)return null;
 const keyframes={
  'scroll-x':'0%{opacity:.58;transform:translateX(-.78px)}46%{opacity:1;transform:translateX(.62px)}100%{opacity:1;transform:translateX(0)}',
  'scroll-y':'0%{opacity:.58;transform:translateY(.81px)}46%{opacity:1;transform:translateY(-.62px)}100%{opacity:1;transform:translateY(0)}',
  'settle':'0%{opacity:.28;transform:scale(.88)}62%{opacity:1;transform:scale(1.025)}100%{opacity:1;transform:scale(1)}',
  'confirm':'0%{opacity:.2}45%{opacity:.76}100%{opacity:1}',
 };
 const css=[...used].map(k=>{
  const sel=n+'-op-'+k, anim=n+'-cue-'+k;
  return '.'+sel+'{transform-box:fill-box;transform-origin:center;animation:'+anim+' 680ms cubic-bezier(.25,.72,.35,1) both}@keyframes '+anim+'{'+keyframes[k]+'}';
 }).join('');
 return {body:output,css,finite:true,timeline:'workflow-motion'};
}
// Shared by npm builds and offline previews, so playback and downloaded bytes
// agree without embedding a second copy of every static path in the gallery.
export function compilePairedGeometry(item,svg,title){
 const header=svg.slice(0,svg.indexOf('>')),slug=item.baseSlug;
 const style=item.style??(/\bfill="currentColor"\s+stroke="none"/.test(header)||slug.endsWith('-solid')?'solid':'line');
 const width=Number(header.match(/stroke-width="([^"]+)"/)?.[1])||1.65;
 const n='wxm-'+item.id;
 const content=svg.slice(svg.indexOf('>')+1,svg.lastIndexOf('</svg>'));
 const src=content.replace(/id="([a-z0-9-]+)"/gi,(_,old)=>'id="'+n+'-m-'+old+'"').replace(/url\(#([a-z0-9-]+)\)/gi,(_,old)=>'url(#'+n+'-m-'+old+')');
 const r=item.recipe==='identity'
  ? {body:'<g class="'+n+'-reveal">'+src+'</g>',css:'.'+n+'-reveal{animation:'+n+'-once 560ms ease-out both}@keyframes '+n+'-once{0%{opacity:.18}100%{opacity:1}}',timeline:'identity-reveal',finite:true}
  : operationTimeline(src,n)??inkTimeline(src,n,item.recipe,style,slug,title);
 const paint=style==='solid'&&/\bstroke="currentColor"/.test(header)?'mixed':undefined;
 return {...item,style,width,paint,...r,origin:'static+semantic-motion'};
}
