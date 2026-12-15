// Original choreography on the library's own round SVG artwork. These assets
// are self-contained; public IDs, paths, statics, and range of colors stay put.
const loopWords=/loading|spinner|downloading|uploading|scanning|ringing|syncing|wave|running|radar|signal|spinner|加载中|下载中|上传中|扫描中|正在|呼吸|信号|处理中|转圈/;
function withClass(tag,klass,normalize=false){
 const existing=/\bclass="([^"]*)"/.exec(tag);
 if(existing)tag=tag.replace(existing[0],'class="'+existing[1]+' '+klass+'"');
 else tag=tag.replace(/^<\w+/,m=>m+' class="'+klass+'"');
 if(normalize&&!/\bpathLength=/.test(tag))tag=tag.replace(/^<\w+/,m=>m+' pathLength="1"');
 return tag;
}
function strokes(body,n,mode,animateParts){
 let i=0;
 const blocks=[];
 // Preserve masked shapes, reused local resources, children and their attributes.
 let safe=body.replace(/<(mask|defs|clipPath)\b[^>]*>[\s\S]*?<\/\1>/gi,m=>{let k=blocks.length;blocks.push(m);return '<hold-'+k+'/>';});
 if(!/\bfill="(?!none")/.test(safe)){
  safe=safe.replace(/<path\b([^>]*?)\sd="([^"]+)"([^>]*?)\/>/g,(orig,a,d,b)=>{
   const parts=d.match(/M[^M]*/g);
   if(!parts||parts.length<2||parts.length>7||!d.startsWith('M')||/\b(?:id|class|stroke-dasharray)\s*=/.test(a+b))return orig;
   // Each absolute M starts a new independent subpath. Relative m stays with it.
   return parts.map(k=>'<path'+a+' d="'+k.trim()+'"'+b+'/>').join('');
  });
 }
 const motions=[];
 safe=safe.replace(/<(?:path|rect|circle|ellipse|line|polygon|polyline)\b[^>]*>/gi,tag=>{
  if(i>=18||/\b(?:pathLength|stroke-dasharray|stroke-dashoffset)\b/.test(tag))return tag;
  const filled=/\bfill="(?!none"|transparent")[^"]+"/.test(tag)&&!/\bstroke="currentColor"/.test(tag);
  const noStroke=/\bstroke="none"/.test(tag);
  const marker=n+'-p'+i;
  const duration=(mode==='sequence'?480:560)+(i===0?80:0);
  const delay=Math.min(i,8)*(mode==='sequence'?70:44);
  motions.push('.'+marker+'{animation:'+n+(filled||noStroke?'-settle ':'-draw ')+duration+'ms cubic-bezier(.25,.75,.32,1) '+delay+'ms both}');
  i++;
  return withClass(tag,marker,!(filled||noStroke));
 });
 safe=safe.replace(/<hold-(\d+)\/>/g,(_,k)=>blocks[+k]);
 let css=motions.join('');
 if(i){
  css+='@keyframes '+n+'-draw{0%{stroke-dasharray:1 1;stroke-dashoffset:.96;opacity:.19}100%{stroke-dasharray:1 1;stroke-dashoffset:0;opacity:1}}';
  css+='@keyframes '+n+'-settle{0%{opacity:.14}100%{opacity:1}}';
 }
 return {body:safe,css,num:i};
}
export function inkTimeline(body,n,preset,style,slug,title){
 const periodic=loopWords.test(slug+' '+title);
 if(style==='solid'){
  const g=n+'-fade',m=n+'-reveal';
  let output='<defs><linearGradient id="'+g+'"><stop offset=".85" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient></defs>'+
   '<mask id="'+m+'" x="0" y="0" width="24" height="24" maskUnits="userSpaceOnUse" mask-type="luminance"><rect x="0" y="0" width="32" height="24" fill="url(#'+g+')" class="'+n+'-sweep"/></mask>'+
   '<g mask="url(#'+m+')">'+body+'</g>';
  let css='.'+n+'-sweep{animation:'+n+'-unveil 680ms cubic-bezier(.24,.74,.3,1) both}@keyframes '+n+'-unveil{0%{transform:translateX(-29px)}100%{transform:translateX(0)}}';
  if(periodic&&/^(signal|speak|wake|breathe|muted)$/.test(preset)){
   output='<g class="'+n+'-breath">'+output+'</g>';
   css+='.'+n+'-breath{animation:'+n+'-pulse 2300ms ease-in-out 640ms infinite}@keyframes '+n+'-pulse{0%,100%{opacity:1}44%{opacity:.64}}';
  }
  return {body:output,css,timeline:'fill-reveal',finite:!css.includes('infinite')};
 }
 const laid=strokes(body,n,preset,periodic);
 let css=laid.css,output=laid.body;
 if(!laid.num){
  output='<g class="'+n+'-lit">'+output+'</g>';
  css+='.'+n+'-lit{animation:'+n+'-appear 620ms ease-out both}@keyframes '+n+'-appear{0%{opacity:.18}100%{opacity:1}}';
 }
 if(periodic && (preset==='scan'||preset==='seek')){
  output+='<path d="M5.5 6.8h13" fill="none" stroke="currentColor" stroke-width=".8" opacity="0" class="'+n+'-reader"/>';
  css+='.'+n+'-reader{animation:'+n+'-read 2200ms ease-in-out 720ms infinite}@keyframes '+n+'-read{0%,10%,83%,100%{opacity:0}24%{opacity:.52;transform:translateY(1px)}72%{opacity:.56;transform:translateY(10px)}80%{transform:translateY(11px)}}';
 }else if(periodic&&/^(signal|speak|breathe|wake|warn|muted)$/.test(preset)){
  let extra=0;
  output=output.replace(/<(?:path|circle|line|rect|polyline|ellipse)\b[^>]*>/g,tag=>{
   // Keep the frame still; only pulse the smallest content strokes.
   if(extra>=4||tag.length>165||!/\bclass="[^"]*-p[1-9]/.test(tag))return tag;
   const k=n+'-alive-'+extra++;
   css+='.'+k+'{animation:'+n+'-visible 530ms ease-out both,'+n+'-breath 1800ms ease-in-out '+(850+extra*115)+'ms infinite}';
   return withClass(tag,k);
  });
  if(extra)css+='@keyframes '+n+'-visible{0%{opacity:.18}100%{opacity:1}}@keyframes '+n+'-breath{0%,100%{opacity:1}44%{opacity:.48}}';
 }else if(periodic&&preset==='orbit'){
  output='<g transform="translate(2 2) scale(.8333)"><g class="'+n+'-orbit">'+output+'</g></g>';
  css+='.'+n+'-orbit{transform-origin:12px 12px;animation:'+n+'-turn 2900ms linear 740ms infinite}@keyframes '+n+'-turn{to{transform:rotate(360deg)}}';
 }
 return {body:output,css,timeline:'stroke-reveal',finite:!css.includes('infinite')};
}
// Exact interaction sequences for primary entries, in their original IDs.
export function authoredInk(item){
 const n='wxm-'+item.id;
 const draw=k=>' class="'+n+'-'+k+'" pathLength="1"';
 const dkey='@keyframes '+n+'-line{0%{stroke-dasharray:1 1;stroke-dashoffset:.98;opacity:.15}100%{stroke-dasharray:1 1;stroke-dashoffset:0;opacity:1}}';
 const reveal=(k,d,wait=0)=>'.'+n+'-'+k+'{animation:'+n+'-line '+d+'ms cubic-bezier(.24,.72,.35,1) '+wait+'ms both}';
 const wrap=(body,css,zh,description,finite=true,timeline='authored')=>({...item,body,css,zh:zh??item.zh,description,origin:item.origin,timeline,finite});
 if(item.id==='in-ui-menu-plain'){
  // The paired library menu has two strokes. They move to the center, then rotate.
  const body='<path class="'+n+'-top" d="M5 8.25h14"/><path class="'+n+'-bottom" d="M5 15.75h14"/>';
  const css='.'+n+'-top{transform-origin:12px 8.25px;animation:'+n+'-upper 460ms cubic-bezier(.25,.8,.3,1) both}.'+n+'-bottom{transform-origin:12px 15.75px;animation:'+n+'-lower 460ms cubic-bezier(.25,.8,.3,1) both}@keyframes '+n+'-upper{0%{transform:translateY(0) rotate(0)}35%{transform:translateY(3.75px) rotate(0)}100%{transform:translateY(3.75px) rotate(45deg)}}@keyframes '+n+'-lower{0%{transform:translateY(0) rotate(0)}35%{transform:translateY(-3.75px) rotate(0)}100%{transform:translateY(-3.75px) rotate(-45deg)}}';
  return wrap(body,css,'菜单变关闭','两条圆角菜单线先靠拢，再交叉变成关闭。',true,'morph');
 }
 if(item.id==='check-success'){
  const body='<circle'+draw('ring')+' cx="12" cy="12" r="9.05" transform="rotate(-90 12 12)"/><path'+draw('tick')+' d="m7.65 12.35 2.55 2.55q.35.34.68 0l5.68-6.07"/>';
  return wrap(body,reveal('ring',480)+reveal('tick',405,240)+dkey,'勾号描边','外圈先画出，勾号沿正确方向落笔并停住。');
 }
 if(item.id==='downloading'||item.id==='in-arrows-action-tray-receive'){
  const body='<path'+draw('tray')+' d="M3.45 15.5v1.3c0 2.22 1.25 3.4 3.45 3.4h10.2c2.2 0 3.45-1.18 3.45-3.4v-1.3"/>'+
    '<g class="'+n+'-drop"><path d="M12 3.9v10.3m-4.05-3.8 3.47 3.47q.58.57 1.16 0l3.47-3.47"/></g><path class="'+n+'-land" opacity="0" d="M9.5 17h5"/>';
  const css=reveal('tray',500)+dkey+'.'+n+'-drop{animation:'+n+'-fall 1900ms cubic-bezier(.3,.64,.28,1) infinite}.'+n+'-land{animation:'+n+'-landed 1900ms ease-out infinite}@keyframes '+n+'-fall{0%,12%{transform:translateY(-1.1px);opacity:.42}37%,54%{transform:translateY(1.6px);opacity:1}69%{transform:translateY(1.8px);opacity:0}93%,100%{transform:translateY(-1.1px);opacity:.42}}@keyframes '+n+'-landed{0%,34%,66%,100%{opacity:0}47%{opacity:.72}}';
  return wrap(body,css,'下载循环','托盘先描边，箭头落下，落点短亮后进入下一轮。',false,'task-loop');
 }
 if(item.id==='search-focus'){
  const body='<circle'+draw('circle')+' cx="10.15" cy="10.25" r="7.62" transform="rotate(-90 10.15 10.25)"/><path'+draw('grip')+' d="m15.61 15.71 3.31 3.31"/>';
  return wrap(body,reveal('circle',560)+reveal('grip',315,340)+dkey,'放大镜描边','先画镜圈，再画短柄；不用让整个放大镜来回晃。');
 }
 if(item.id==='favorite-pop'){
  const shape='M12 20.2c-1.6-.68-6.7-4.77-8.06-8.2-1.25-3.15.45-6.23 3.35-6.5 1.91-.17 3.47.78 4.71 2.47 1.24-1.69 2.8-2.64 4.71-2.47 2.9.27 4.6 3.35 3.35 6.5-1.36 3.43-6.46 7.52-8.06 8.2Z';
  const body='<path class="'+n+'-fill" fill="currentColor" stroke="none" opacity="0" d="'+shape+'"/><path'+draw('heart')+' d="'+shape+'"/>';
  const css=reveal('heart',540)+dkey+'.'+n+'-fill{animation:'+n+'-fill-in 380ms ease-out 400ms both}@keyframes '+n+'-fill-in{0%{opacity:0}100%{opacity:1}}';
  return wrap(body,css,'喜欢线面切换','圆角爱心先描边，再填色确认。',true,'morph');
 }
 if(item.id==='folder-peek'){
  const body='<path'+draw('back')+' d="M3.5 16V7.7A3.2 3.2 0 0 1 6.7 4.5h2.15c.78 0 1.38.31 1.9.86l1.08 1.12a2.17 2.17 0 0 0 1.55.65h4.1a2.55 2.55 0 0 1 2.55 2.55v1.12"/><path class="'+n+'-sheet" d="M8.1 12.25V8.05q0-1.1 1.1-1.1h4.5q1.15 0 1.15 1.15v4.04"/><path'+draw('front')+' d="M3.5 15.95 4.55 12q.4-1.5 1.9-1.5h12.6q1.74 0 1.33 1.6l-1.25 4.9a2.49 2.49 0 0 1-2.44 1.9H6.05a2.56 2.56 0 0 1-2.55-2.95Z"/>';
  const css=reveal('back',490)+reveal('front',520,170)+dkey+'.'+n+'-sheet{animation:'+n+'-peek 710ms cubic-bezier(.2,.64,.29,1) 320ms both}@keyframes '+n+'-peek{0%{opacity:0;transform:translateY(2.7px)}68%{opacity:1;transform:translateY(-1.3px)}100%{opacity:1;transform:translateY(-.7px)}}';
  return wrap(body,css,'展开文件夹','先画文件夹前后边，再让文件从里面露出。');
 }
 return item;
}
