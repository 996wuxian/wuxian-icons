'use strict';
const by=id=>document.getElementById(id),read=id=>JSON.parse(by(id).textContent),meta=read('icon-meta');
const nav=by('groups'),grid=by('grid'),search=by('q'),action=by('action');
const PAGE=360,blockSize=meta.oldBlockSize,oldCount=meta.oldCount;
let currentStyle='all';
const proof=meta.searchProof??[];
const styleName={all:'全部样式',line:'线性',solid:'面性'};
const motion=meta.motion??[],motionLinks=meta.motionLinks??{};
const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)');
const motionBy=new Map(),motionForKey=new Map();
for(const item of motion){
 const link=motionLinks[item.id];if(!link)continue;
 if(!motionBy.has(link.category))motionBy.set(link.category,[]);
 if(!motionForKey.has(link.key))motionForKey.set(link.key,[]);
 motionBy.get(link.category).push(item);motionForKey.get(link.key).push(item);
}
const groups=new Map(meta.groups.map(g=>[g.id,g])),badges=meta.badges;
const total=oldCount+meta.groups.reduce((n,g)=>n+g.count-g.extraCount,0)+proof.length;
const labels=new Map(meta.groups.map(g=>[g.id,g.zh+' · '+g.en]));
const choices=[['','全部图标','',total],['old','原有图标','1.1.0',oldCount],...meta.groups.map(g=>[g.id,g.zh,g.en,g.count+(g.id==='search'?proof.length:0)])];
const normalize=x=>String(x??'').normalize('NFKC').toLowerCase().replace(/[-_]+/g,' ').replace(/\s+/g,' ').trim();
const fmt=n=>n.toLocaleString('zh-CN'),esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const badgeSearch=Object.fromEntries(Object.entries(badges).map(([id,b])=>[id,normalize(id+' '+b[0])]));
const oldCache=new Map(), groupCache=new Map();
const metrics={oldChunks:0,categoryChunks:0,svgHydrated:0,visiblePasses:0,searchRuns:0};
window.__wuxianPerf=metrics;
let current='',page=0,picked=null,token=0,debounce=0,hydrationFrame=0,observer=null,removeScroll=null,queue=[],pageItems=new Map(),lastSearch=null;
function oldChunk(i){
 if(!oldCache.has(i)){oldCache.set(i,read('legacy-'+i));metrics.oldChunks++;}
 return oldCache.get(i);
}
function oldEntry(i){return oldChunk(Math.floor(i/blockSize))[i%blockSize];}
function groupChunk(id){
 if(!groupCache.has(id)){const g=groups.get(id);groupCache.set(id,{...g,...read('chunk-'+id)});metrics.categoryChunks++;}
 return groupCache.get(id);
}
function itemOld(b){return {key:b[0],id:b[0],label:b[1]||b[0],group:'old',base:b};}
function itemRefined(g,entry,kind){return {key:'refined/'+g.id+'/'+entry.slug,id:entry.slug,label:entry.label,group:g.id,action:kind,refined:entry,base:entry};}
function plainItems(g,exact=false){return g.refined?g.refined.plain.filter(e=>!e.exactOnly||exact).map(e=>itemRefined(g,e,'plain')):g.plainBases.map(b=>itemPlain(g,b));}
function itemNew(g,b,a){const id=b[0]+'-'+a;if(g.refined?.statuses[id])return itemRefined(g,g.refined.statuses[id],a);return {key:g.id+'/'+id,id,label:b[1]+' · '+badges[a][0],group:g.id,action:a,base:b};}
function itemPlain(g,b){const id=b[0]+'-plain';return {key:g.id+'/'+id,id,label:b[1],group:g.id,action:'plain',base:b};}
function itemExtra(g,b){return {key:b[0],id:b[0],label:b[1],group:g.id,action:'plain',base:b,catalog:true};}
const motionDataCache=new Map();
function motionVector(x,item){
 if(x.compile)return svgMotion(compilePairedGeometry(x,vector(item),motionLinks[x.id].title));
 if(!motionDataCache.has(x.category))motionDataCache.set(x.category,read('motion-chunk-'+x.category));
 const full=motionDataCache.get(x.category)[x.id];
 return svgMotion(full);
}
function motionsOf(x){return (motionForKey.get(x.key)??[]).filter(item=>!groups.has(current)||motionLinks[item.id].category===current);}
function extraItems(g){return (g.motionExtras??[]).map(x=>itemExtra(g,x));}
function approvedSearch(style=currentStyle){
  return proof.filter(x=>style==='all'||x.style===style).map(x=>({
   key:'families/search/'+x.name,id:x.name,label:x.state,group:'search',action:'plain',family:true,style:x.style,proof:true,
   base:{...x,label:x.profile,state:x.base?'base':x.name.split('-').at(-1)}
  }));
}
function variantRows(g,act=''){
 if(act&&act!=='plain'&&act!=='status')return [];
 return (g.variants??[]).filter(x=>(currentStyle==='all'||x[2]===currentStyle)&&(!act||x[3]===act)).map(x=>({
   key:'variants/'+g.id+'/'+x[0],id:x[0],label:x[1],group:g.id,style:x[2],action:x[3],variant:x
 }));
}
function vector(x){if(x.variant)return x.variant[4];if(x.refined)return svgReadable(x.refined);if(x.proof)return x.base.svg.trim();return x.group==='old'||x.catalog?wxRoundSVG(opening+wxSubject(x.id,x.base[2])+'</svg>',x.id):x.action==='plain'?svgPlain(groupChunk(x.group),x.base):svgFor(groupChunk(x.group),x.base,badges[x.action]);}
function setGroup(id){
 closeActionMenu();closeStyleMenu();
 current=id;page=0;const g=groups.get(id);by('filterrow').hidden=!g;
 action.replaceChildren(new Option('全部款式',''),new Option('无状态','plain'),new Option('常用状态','status'));
 if(g){for(const a of g.actions)action.add(new Option(badges[a][0],a));action.value=['tables','accessibility'].includes(id)?'':'plain';}
 action.hidden=true; /* Native value holder; the accessible listbox below handles interaction. */
}
const primaryIds=['','old'];
const sectionTitles=[
 ['界面与交互',['arrows','arrows-action','ui','search','list','notifications','settings','text-formatting','time','accessibility']],
 ['沟通与用户',['call','messages','users','faces','hands','like']],
 ['文件与工作',['files','folders','notes','tables','business','it','devices','security','tools','parts','video']],
 ['生活与公共',['home','building','map','food','shopping','money','medicine','school','sports']],
 ['自然与科学',['nature','weather','astronomy']]
];
const optionMap=new Map(choices.map(x=>[x[0],x]));
const chevronSvg='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4.5 6.2 3.5 3.6 3.5-3.6"/></svg>';
const sectionStateKey='wuxian-icons:nav-collapsed:v1';
const collapsedSections=new Set();
let hasSavedSectionState=false;
try{
 const saved=JSON.parse(localStorage.getItem(sectionStateKey)??'null');
 if(Array.isArray(saved)){
  hasSavedSectionState=true;
  for(const idx of saved)if(Number.isInteger(idx)&&idx>=0&&idx<sectionTitles.length)collapsedSections.add(idx);
 }
}catch{}
if(!hasSavedSectionState){
 for(let i=1;i<sectionTitles.length;i++)collapsedSections.add(i);
}
function saveCollapsedSections(){
 try{localStorage.setItem(sectionStateKey,JSON.stringify([...collapsedSections]));}catch{}
}
function groupButton([id,zh,en,n]){
 const tip=en?zh+' · '+en:zh;
 return '<button type="button" class="group" data-group="'+esc(id)+'" title="'+esc(tip)+'"><span class="group-name">'+esc(zh)+'</span><b>'+fmt(n)+'</b></button>';
}
nav.innerHTML=
 '<div class="side-primary">'+primaryIds.map(id=>groupButton(optionMap.get(id))).join('')+'</div>'+
 '<div class="side-toolbar"><span class="side-kicker">图标分类</span><button type="button" class="side-toggle-all" data-toggle-all="true">全部展开</button></div>'+
 sectionTitles.map(([group,ids],i)=>{
  const open=!collapsedSections.has(i),listId='side-list-'+i;
  return '<section class="side-section" data-section="'+i+'" data-collapsed="'+(!open)+'">'+
   '<button type="button" class="side-head" data-section-toggle="'+i+'" aria-expanded="'+open+'" aria-controls="'+listId+'">'+
   '<span class="side-head-title">'+esc(group)+'</span>'+
   '<span class="side-head-meta"><span>'+ids.length+'</span>'+chevronSvg+'</span></button>'+
   '<div class="side-list" id="'+listId+'">'+ids.map(id=>groupButton(optionMap.get(id))).join('')+'</div></section>';
 }).join('')+
 '<p class="aside-note">SVG OUTLINE · LOCAL EDITION</p>';
function syncSections(){
 const allExpanded=collapsedSections.size===0;
 const toggleAll=nav.querySelector('[data-toggle-all]');
 if(toggleAll)toggleAll.textContent=allExpanded?'全部收起':'全部展开';
 for(const sec of nav.querySelectorAll('.side-section')){
  const idx=Number(sec.dataset.section),open=!collapsedSections.has(idx);
  sec.dataset.collapsed=String(!open);
  sec.querySelector('.side-head').setAttribute('aria-expanded',String(open));
  sec.dataset.hasActive=String(sectionTitles[idx][1].includes(current));
 }
}
function ensureActiveSectionVisible(scroll=false){
 const idx=sectionTitles.findIndex(([,ids])=>ids.includes(current));
 if(idx!==-1&&collapsedSections.has(idx)){
  collapsedSections.delete(idx);
  saveCollapsedSections();
 }
 syncSections();
 if(scroll){
  const active=[...nav.querySelectorAll('button[data-group]')].find(b=>b.dataset.group===current);
  active?.scrollIntoView({block:'nearest',behavior:reduced?.matches?'auto':'smooth'});
 }
}
function syncFilters(){
 const g=groups.get(current);
 by('filterrow').hidden=!g;
 action.hidden=true; /* Native value holder; the accessible listbox below handles interaction. */
 for(const b of by('segments').querySelectorAll('button')){
  const kind=action.value==='plain'?'plain':action.value===''?'all':'status';
  b.setAttribute('aria-pressed',String(b.dataset.kind===kind));
 }
}
const actionPicker=by('action-picker'),actionButton=by('action-button'),actionMenu=by('action-menu'),actionLabel=by('action-label');
const menuTimers=new WeakMap();
function showMenu(menu,button){
 clearTimeout(menuTimers.get(menu));menuTimers.delete(menu);menu.hidden=false;
 menu.onanimationend=null;menu.removeAttribute('data-closing');menu.removeAttribute('aria-hidden');menu.inert=false;
 button.setAttribute('aria-expanded','true');
}
function hideMenu(menu,button,focus=false){
 if(button.getAttribute('aria-expanded')!=='true')return;
 button.setAttribute('aria-expanded','false');if(focus)button.focus({preventScroll:true});
 menu.inert=true;menu.setAttribute('aria-hidden','true');
 const end=()=>{clearTimeout(menuTimers.get(menu));menuTimers.delete(menu);menu.onanimationend=null;menu.hidden=true;menu.removeAttribute('data-closing');};
 if(reduced?.matches){end();return;}
 menu.dataset.closing='true';menu.onanimationend=e=>{if(e.target===menu&&e.animationName==='wuxian-menu-out')end();};menuTimers.set(menu,setTimeout(end,205));
}
function closeActionMenu(focus=false){hideMenu(actionMenu,actionButton,focus);}
function usableActions(){return [...action.options].filter(o=>o.value!=='plain');}
function syncActionPicker(){
 const visible=groups.has(current)&&action.value!=='plain';
 actionPicker.hidden=!visible;
 if(!visible)closeActionMenu();
 const label=action.selectedOptions[0]?.textContent??'筛选状态';actionLabel.textContent=label;
 actionButton.setAttribute('aria-label','筛选状态：'+label);
}
function openActionMenu(edge=0){
 if(actionPicker.hidden)return;closeStyleMenu();
 actionMenu.innerHTML=usableActions().map(o=>'<button type="button" role="option" tabindex="-1" class="action-option" data-action="'+esc(o.value)+'" aria-selected="'+(o.value===action.value)+'"><span>'+esc(o.textContent)+'</span></button>').join('');
 showMenu(actionMenu,actionButton);
 const items=[...actionMenu.querySelectorAll('[role=option]')];
 (edge<0?items.at(-1):edge>0?items[0]:items.find(x=>x.getAttribute('aria-selected')==='true')??items[0])?.focus();
}
actionButton.addEventListener('click',()=>{if(actionButton.getAttribute('aria-expanded')!=='true')openActionMenu();else closeActionMenu(true);});
actionButton.addEventListener('keydown',e=>{
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();openActionMenu(e.key==='ArrowDown'?1:-1);}
 if(e.key==='Escape')closeActionMenu(true);
});
actionMenu.addEventListener('keydown',e=>{
 const items=[...actionMenu.querySelectorAll('[role=option]')],i=items.indexOf(document.activeElement);
 if(e.key==='Escape'){e.preventDefault();closeActionMenu(true);return;}
 if(e.key==='Tab'){closeActionMenu(true);return;}
 const to=e.key==='Home'?0:e.key==='End'?items.length-1:e.key==='ArrowDown'?(i+1)%items.length:e.key==='ArrowUp'?(i+items.length-1)%items.length:null;
 if(to!==null){e.preventDefault();items[to]?.focus();}
});
actionMenu.addEventListener('click',e=>{
 const item=e.target.closest('[data-action]');if(!item)return;
 action.value=item.dataset.action;closeActionMenu(true);
 action.dispatchEvent(new Event('change',{bubbles:true}));
});
document.addEventListener('pointerdown',e=>{if(!actionPicker.contains(e.target))closeActionMenu();});
const stylePicker=by('style-picker'),styleButton=by('style-button'),styleMenu=by('style-menu'),styleLabel=by('style-label');
function closeStyleMenu(focus=false){hideMenu(styleMenu,styleButton,focus);}
function syncStylePicker(){
 styleLabel.textContent=styleName[currentStyle];styleButton.setAttribute('aria-label','样式：'+styleName[currentStyle]);
}
function openStyleMenu(edge=0){
 closeActionMenu();styleMenu.innerHTML=Object.entries(styleName).map(([id,label])=>'<button type="button" role="option" tabindex="-1" class="action-option" data-style="'+id+'" aria-selected="'+(id===currentStyle)+'"><span>'+label+'</span></button>').join('');
 showMenu(styleMenu,styleButton);
 const a=[...styleMenu.querySelectorAll('[role=option]')];(edge<0?a.at(-1):edge>0?a[0]:a.find(x=>x.getAttribute('aria-selected')==='true')??a[0])?.focus();
}
styleButton.addEventListener('click',()=>{if(styleButton.getAttribute('aria-expanded')!=='true'){closeActionMenu();openStyleMenu();}else closeStyleMenu(true);});
styleButton.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();openStyleMenu(e.key==='ArrowDown'?1:-1);}if(e.key==='Escape')closeStyleMenu(true);});
styleMenu.addEventListener('keydown',e=>{
 const a=[...styleMenu.querySelectorAll('[role=option]')],i=a.indexOf(document.activeElement);
 if(e.key==='Escape'){e.preventDefault();closeStyleMenu(true);return;}
 if(e.key==='Tab'){closeStyleMenu(true);return;}
 const next=e.key==='Home'?0:e.key==='End'?a.length-1:e.key==='ArrowDown'?(i+1)%a.length:e.key==='ArrowUp'?(i+a.length-1)%a.length:null;
 if(next!==null){e.preventDefault();a[next]?.focus();}
});
styleMenu.addEventListener('click',e=>{const opt=e.target.closest('[data-style]');if(!opt)return;currentStyle=opt.dataset.style;closeStyleMenu(true);page=0;schedule();});
document.addEventListener('pointerdown',e=>{if(!stylePicker.contains(e.target))closeStyleMenu();});
function applyHeading(){
 syncFilters();syncActionPicker();syncStylePicker();
 for(const b of nav.querySelectorAll('button[data-group]'))b.setAttribute('aria-pressed',String(b.dataset.group===current));
 syncSections();
 by('heading').textContent=labels.get(current)||(current==='old'?'原有图标':'全部图标');
}
const meter=by('page-progress'), fill=by('page-fill'), scrollFill=by('scroll-progress');
let progressFrame=0;
function queueScrollProgress(){
 if(progressFrame)return;progressFrame=requestAnimationFrame(()=>{
  progressFrame=0;const room=document.documentElement.scrollHeight-innerHeight;
  scrollFill.style.transform='scaleX('+(room>0?Math.max(0,Math.min(1,scrollY/room)):0)+')';
 });
}
function setPageMeter(value,max,pending=false){
 meter.setAttribute('aria-busy',String(pending));by('page').textContent=pending?'…':value+' / '+max+' 页';
 if(!pending){meter.setAttribute('aria-valuemax',max);meter.setAttribute('aria-valuenow',value);meter.setAttribute('aria-valuetext',value+' / '+max+' 页');}
 fill.style.transform='scaleX('+(pending?0:value/max)+')';
 queueScrollProgress();
}
addEventListener('scroll',queueScrollProgress,{passive:true});
addEventListener('resize',queueScrollProgress,{passive:true});
const afterPaint=()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));
const release=()=>new Promise(r=>setTimeout(r,0));
const planArray=a=>({size:a.length,get:i=>a[i]});
function mixes(parts){
 const size=parts.reduce((n,x)=>n+x.size,0);
 return {size,get(i){for(const p of parts){if(i<p.size)return p.get(i);i-=p.size;}}};
}
function groupPlan(id,act,mode='full'){
 const line=currentStyle!=='solid',g=groupChunk(id);
 const accepted=id==='search'?approvedSearch():[];
 const extra=mode==='global'||!line?[]:extraItems(g);
 const plain=[...accepted,...variantRows(g,'plain'),...(line?[...plainItems(g),...extra]:[])];
 if(act==='plain')return planArray(plain);
 const common=line?g.common.filter(x=>!act||act==='status'||x[1]===act):[];
 const states=[...variantRows(g,act||'status'),...common.map(([i,k])=>itemNew(g,g.bases[i],k))];
 return planArray(act?states:[...plain,...states]);
}
function directPlan(group,act){
 const oldPlan={size:currentStyle==='solid'?0:oldCount,get:i=>itemOld(oldEntry(i))};
 if(group==='old')return oldPlan;
 if(group)return groupPlan(group,act);
 const span=[],memo=new Map(),searchCount=approvedSearch().length;
 for(const g of meta.groups){
  const add=g.variantCounts;
  const size=(g.id==='search'?searchCount:0)+(currentStyle==='solid'?add.solid:g.count-g.extraCount-(currentStyle==='line'?add.solid:0));
  span.push({size,get:i=>{if(!memo.has(g.id))memo.set(g.id,groupPlan(g.id,'','global'));return memo.get(g.id).get(i);}});
 }
 return mixes([oldPlan,...span]);
}
async function searchPlan(query,group,act,request){
 const cacheKey=JSON.stringify([query,group,act,currentStyle]);if(lastSearch?.key===cacheKey)return lastSearch.plan;
 const buckets=[[],[],[],[]],words=query.split(' ').filter(Boolean);
 const qualifies=(x,names,extra='',priority=1)=>{
  names=names.map(normalize);
  if(words.every(w=>normalize(extra+' '+names.join(' ')).includes(w)))buckets[names.includes(query)?priority:names.some(n=>n.startsWith(query+' '))?2:3].push(x);
 };
 const g=groups.get(group),style=currentStyle;
 if(style!=='solid'&&(!group||group==='old')){
  for(let start=0;start<oldCount;start+=blockSize){
   for(const b of oldChunk(start/blockSize)){const x=itemOld(b);const aliases=b[0]==='house'?['home','homepage','首页','主页']:(b[3]??[]);qualifies(x,[b[0],b[1],...aliases,...motionsOf(x).map(m=>m.id)],(b[4]??[]).join(' '),0);}
   if((start/blockSize)%3===2){await release();if(request!==token)return null;}
  }
 }
 const list=group==='old'?[]:g?[g]:meta.groups;
 for(let j=0;j<list.length;j++){
  const m=list[j],context=m.en+' '+m.zh;
  if(!act||act==='plain'||act==='status'){
   const scope=groupChunk(m.id);
   for(const x of variantRows(scope,act)){
    const base=x.id.replace(/-solid$/,'');
    qualifies(x,[x.id,base,x.label,...(meta.workflowAliases?.[base]??[])],context+' '+styleName[x.style]+' '+(x.action==='status'?'常用状态':'基础款'),1);
   }
  }
  if(m.id==='search'&&(!act||act==='plain'))for(const x of approvedSearch(style)){
   qualifies(x,[x.id,x.label,x.base.state],context+' 搜索 校样 '+styleName[x.style]+' '+x.style+' '+x.base.profile);
  }
  if(style!=='solid'){
   const full=groupChunk(m.id);
   if(!act||act==='plain')for(const x of extraItems(full))qualifies(x,[x.id,x.label],context);
   if(!act||act==='plain')for(const x of plainItems(full,m.id==='search'&&query==='search plain')){
    const b=x.base;
    qualifies(x,[x.id,x.label,x.refined?x.refined.slug:b[0]],context+' 基础款 '+(!x.refined?b[3].join(' '):''),x.refined?.exactOnly?0:1);
   }
   if(act!=='plain')for(const [idx,k] of full.common){
    if(act&&act!=='status'&&act!==k)continue;
    const b=full.bases[idx], x=itemNew(full,b,k);
    qualifies(x,[b[0],b[1],x.id,x.label],context+' '+b[3].join(' ')+' '+k+' '+badges[k][0]);
   }
  }
  if(!act||act==='plain'||act==='status'||m.actions.includes(act)){
   const chunk=groupChunk(m.id);
   const keys=new Map([
    ...(m.id==='search'?approvedSearch(style):[]),...variantRows(chunk,'plain'),
    ...(style!=='solid'?[...plainItems(chunk,m.id==='search'),...extraItems(chunk),...chunk.common.filter(x=>!act||act==='status'||x[1]===act).map(([i,k])=>itemNew(chunk,chunk.bases[i],k))]:[]),...variantRows(chunk,'status')
   ].map(x=>[x.key,x]));
   for(const item of motionBy.get(m.id)??[]){
    const anchor=keys.get(motionLinks[item.id].key);if(!anchor||act==='plain'&&anchor.action!=='plain'||act==='status'&&anchor.action==='plain'||act&&act!=='plain'&&act!=='status'&&anchor.action!==act)continue;
    qualifies(anchor,[item.id,item.zh],item.description+' 动效 动态 动画 '+context,0);
   }
  }
  if(j%2===1){await release();if(request!==token)return null;}
 }
 const seen=new Set();const r=buckets.flat().filter(x=>{if(seen.has(x.key))return false;seen.add(x.key);return true;});const plan=planArray(r);
 if(request===token)lastSearch={key:cacheKey,plan};
 return plan;
}
function clearHydration(){
 stopHover();lensLayout=null;
 observer?.disconnect();observer=null;removeScroll?.();removeScroll=null;
 cancelAnimationFrame(hydrationFrame);hydrationFrame=0;queue=[];pageItems=new Map();
}
// Fit the visible artwork, not the outer viewBox. Keep intrinsic geometry
// (including the wide/shallow shape of a caret) and the exported SVG unchanged.
const opticalCache=new Map();
function createGlyphArt(slot,staticSvg){
 const art=document.createElement('span');
 art.className='glyph-art';
 art.innerHTML=staticSvg;
 slot.replaceChildren(art);
 return art;
}
function measureGlyph(art,key){
 const hit=opticalCache.get(key);
 if(hit)return hit;
 const svg=art.firstElementChild;
 if(!svg?.getBBox)return [1,0,0];
 let b;
 try{b=svg.getBBox();}catch{return [1,0,0];}
 if(![b.x,b.y,b.width,b.height].every(Number.isFinite)||Math.max(b.width,b.height)<1)return [1,0,0];
 const stroke=svg.getAttribute('stroke')==='none'||!svg.getAttribute('stroke')?0:
  Math.min(2.35,Number(svg.getAttribute('stroke-width'))||1.8);
 const w=b.width+stroke,h=b.height+stroke;
 const major=Math.max(w,h);
 // A small correction for narrow outlines helps them sit next to full circles;
 // the bound keeps intentionally compact shapes from looking unexpectedly heavy.
 const perceptual=major*.90+Math.sqrt(w*h)*.10;
 const k=Math.max(.84, Math.min(1.46,18.8/perceptual));
 const shift=(v)=>Math.max(-3,Math.min(3,v))*k*(100/24);
 const result=[k,shift(12-b.x-b.width/2),shift(12-b.y-b.height/2)];
 opticalCache.set(key,result);
 return result;
}
function applyGlyphFit(art,[k,x,y]){
 art.style.setProperty('--ink-fit',String(+k.toFixed(4)));
 art.style.setProperty('--ink-x',x.toFixed(3)+'%');
 art.style.setProperty('--ink-y',y.toFixed(3)+'%');
 art.dataset.fit='true';
}
function runHydrationFrame(){
 hydrationFrame=0;
 const t=performance.now();let n=0;const staged=[];
 while(queue.length&&n<10&&(n===0||performance.now()-t<5)){
  const tile=queue.shift();if(!tile.isConnected)continue;
  const slot=tile.querySelector('.glyph');
  if(slot?.dataset.loaded==='true')continue;
  const item=pageItems.get(tile.dataset.icon);if(!slot||!item)continue;
  const art=createGlyphArt(slot,vector(item));staged.push([art,item.key]);
  slot.dataset.loaded='true';slot.classList.remove('skeleton');metrics.svgHydrated++;n++;
 }
 // Read bounds as a group, then write transforms as a group.
 for(const [art,fit] of staged.map(([art,key])=>[art,measureGlyph(art,key)]))applyGlyphFit(art,fit);
 if(queue.length)hydrationFrame=requestAnimationFrame(runHydrationFrame);
}
function enqueue(list){
 for(const tile of list){if(!tile.dataset.queued){tile.dataset.queued='1';queue.push(tile);}}
 if(queue.length&&!hydrationFrame)hydrationFrame=requestAnimationFrame(runHydrationFrame);
}
function observeGlyphs(tiles){
 metrics.visiblePasses++;
 if('IntersectionObserver' in window){
  observer=new IntersectionObserver(entries=>{
   const visible=[];
   for(const e of entries)if(e.isIntersecting){observer?.unobserve(e.target);visible.push(e.target);}
   enqueue(visible);
  },{rootMargin:'110px 0px'});
  for(const t of tiles)observer.observe(t);
 }else{
  let scheduled=0;
  const scan=()=>{scheduled=0;enqueue(tiles.filter(t=>{const b=t.getBoundingClientRect();return b.bottom>=-110&&b.top<=innerHeight+110;}));};
  const onscroll=()=>{if(!scheduled)scheduled=requestAnimationFrame(scan);};
  addEventListener('scroll',onscroll,{passive:true});addEventListener('resize',onscroll);
  removeScroll=()=>{removeEventListener('scroll',onscroll);removeEventListener('resize',onscroll);cancelAnimationFrame(scheduled);};onscroll();
 }
}
const bones='<div class="tile loading-card" aria-hidden="true"><span class="glyph skeleton"></span></div>';
function pending(){
 clearHydration();applyHeading();grid.setAttribute('aria-busy','true');grid.innerHTML=bones.repeat(leadingSkeletonCount);
 by('count').textContent='正在准备图标…';
 setPageMeter(1,1,true);
 for(const id of ['prev','next','end-prev','end-next'])by(id).disabled=true;
}
const leadingSkeletonCount=24;
async function renderRequest(request){
 await afterPaint();if(request!==token)return;
 try{
  const q=normalize(search.value);
  const plan=q?await searchPlan(q,current,action.value,request):directPlan(current,action.value);
  if(!plan||request!==token)return;
  const n=Math.max(1,Math.ceil(plan.size/PAGE));page=Math.max(0,Math.min(page,n-1));
  by('count').textContent=fmt(plan.size)+' / '+fmt(total)+' 个图标';
  setPageMeter(page+1,n);
  for(const id of ['prev','end-prev'])by(id).disabled=page===0;
  for(const id of ['next','end-next'])by(id).disabled=page+1>=n;
  if(!plan.size){grid.innerHTML='<p class="empty">没有匹配结果。试试更短的关键词，或重置筛选。</p>';grid.setAttribute('aria-busy','false');return;}
  const html=[];
  for(let i=page*PAGE,end=Math.min(plan.size,(page+1)*PAGE);i<end;i++){
   const x=plan.get(i);pageItems.set(x.key,x);const paired=motionsOf(x);
   html.push('<article class="tile" '+(paired.length?'data-paired-motion="'+paired.length+'" ':'')+
    (x.family?'data-family="true" ':'')+(x.refined?'data-refined="true" ':'')+(x.variant?'data-new-variant="true" ':'')+
    'data-icon-style="'+(x.style??'line')+'" data-icon="'+esc(x.key)+'">'+
    '<button type="button" class="tile-open" data-open-icon aria-controls="detail" aria-expanded="false" aria-label="'+esc('查看 '+x.label+' · '+styleName[x.style??'line']+' · '+x.id)+'"><span class="glyph skeleton" aria-hidden="true"></span></button></article>');
  }
  grid.innerHTML=html.join('');if(!detail.hidden)paintSelected();queueScrollProgress();grid.setAttribute('aria-busy','false');observeGlyphs([...grid.querySelectorAll('[data-icon]')]);
 }catch(e){
  if(request!==token)return;
  grid.innerHTML='<p class="empty">图标读取失败。请重新打开完整的 HTML 文件后再试。</p>';by('count').textContent='读取失败';grid.setAttribute('aria-busy','false');console.error(e);
 }
}
function schedule(wait=0){
 clearTimeout(debounce);const request=++token;pending();
 debounce=setTimeout(()=>renderRequest(request),wait);
}
function topResults(){const section=grid.closest('section');if(section.getBoundingClientRect().top<0)section.scrollIntoView({block:'start'});}
for(const id of ['prev','end-prev','next','end-next'])by(id).addEventListener('click',()=>{page+=id.endsWith('next')?1:-1;topResults();schedule();});
nav.addEventListener('click',e=>{
 const toggleAll=e.target.closest('[data-toggle-all]');
 if(toggleAll){
  if(collapsedSections.size===0){for(let i=0;i<sectionTitles.length;i++)collapsedSections.add(i);}
  else collapsedSections.clear();
  saveCollapsedSections();syncSections();return;
 }
 const head=e.target.closest('[data-section-toggle]');
 if(head){
  const idx=Number(head.dataset.sectionToggle);
  if(collapsedSections.has(idx))collapsedSections.delete(idx);else collapsedSections.add(idx);
  saveCollapsedSections();syncSections();return;
 }
 const b=e.target.closest('[data-group]');if(!b)return;
 setGroup(b.dataset.group);topResults();schedule();
});
by('segments').addEventListener('click',e=>{const b=e.target.closest('[data-kind]');if(!b)return;closeActionMenu();action.value=b.dataset.kind==='all'?'':b.dataset.kind;page=0;topResults();schedule();});
action.addEventListener('change',()=>{page=0;topResults();schedule();});
search.addEventListener('input',()=>{page=0;schedule(100);});
by('clear').addEventListener('click',()=>{search.value='';currentStyle='all';setGroup('');topResults();schedule();});
// Hover playback is deliberately local to the gallery. Exported SVG timelines
// remain untouched, including finite motion and their reduced-motion rules.
let hoverJob=null, hoverTimer=0, hoverFrame=0, hoverProbe=0;
const detail=by('detail');
let lensNeighbors=new Set(),lensLayout=null;
function resetNeighbor(tile){
 tile.style.removeProperty('--lens-scale');tile.style.removeProperty('--lens-color');
 delete tile.dataset.lensNeighbor;
}
function clearLens(){
 for(const neighbor of lensNeighbors)resetNeighbor(neighbor);
 lensNeighbors.clear();
}
function readLensLayout(){
 const width=grid.clientWidth;
 if(lensLayout?.width===width)return lensLayout.cells;
 const bounds=grid.getBoundingClientRect();
 const cells=new Map();
 for(const tile of grid.querySelectorAll('[data-icon]')){
  const r=tile.getBoundingClientRect();
  cells.set(tile,[r.x+r.width/2-bounds.x,r.y+r.height/2-bounds.y,Math.max(r.width,r.height)]);
 }
 lensLayout={width,cells};return cells;
}
function updateLens(center){
 const cells=readLensLayout(),origin=cells.get(center);
 if(!origin){clearLens();return;}
 const [cx,cy,wide]=origin,radius=wide*2.28;
 const near=new Map(),base=[53,49,71],accent=[128,80,232];
 // Keep the old circle and scale; tint the same neighbors, easing toward
 // their original ink color. Cached boxes are relative to the scrolling grid.
 for(const [tile,[x,y]] of cells){
  if(tile===center)continue;
  const f=1-Math.hypot(x-cx,y-cy)/radius;
  if(f<=0)continue;
  const mix=Math.min(.78,1.02*f**.72);
  const ink=base.map((v,i)=>Math.round(v+(accent[i]-v)*mix));
  near.set(tile,[(1+.33*f**1.22).toFixed(3),'rgb('+ink.join(',')+')']);
 }
 for(const tile of lensNeighbors)if(!near.has(tile))resetNeighbor(tile);
 for(const [tile,[scale,color]] of near){
  tile.style.setProperty('--lens-scale',scale);
  tile.style.setProperty('--lens-color',color);
  tile.dataset.lensNeighbor='true';
 }
 lensNeighbors=new Set(near.keys());
}
function stopHover(){
 if(!hoverJob)return;
 const job=hoverJob;hoverJob=null;
 clearTimeout(hoverTimer);hoverTimer=0;
 cancelAnimationFrame(hoverFrame);hoverFrame=0;
 cancelAnimationFrame(hoverProbe);hoverProbe=0;
 delete job.card.dataset.hoverPreview;clearLens();
 if(job.card.isConnected && job.markup)job.art.innerHTML=job.still;
}
function replayHover(job){
 if(job!==hoverJob)return;
 if(!job.card.isConnected || document.hidden || reduced?.matches){stopHover();return;}
 job.art.innerHTML=job.markup;
 // Several paths may start at different times; loop the full composition
 // after the last one ends, not individual paths out of sync.
 if(!job.motion.finite)return;
 hoverFrame=requestAnimationFrame(()=>{
  hoverFrame=0;
  if(job!==hoverJob)return;
  const endings=(job.slot.getAnimations?.({subtree:true})??[])
   .map(a=>a.effect?.getComputedTiming().endTime).filter(x=>Number.isFinite(x)&&x>0);
  const end=endings.length?Math.max(...endings):950;
  hoverTimer=setTimeout(()=>{
   hoverTimer=0;if(hoverJob===job)replayHover(job);
  },end+140);
 });
}
function hoverCandidate(event){
 if(event.pointerType==='touch'||event.buttons||document.hidden)return;
 const card=event.target.closest?.('[data-icon]');
 if(!card||!grid.contains(card))return;
 if(hoverJob?.card===card){hoverJob.x=event.clientX;hoverJob.y=event.clientY;return;}
 const item=pageItems.get(card.dataset.icon),slot=card.querySelector('.glyph');
 if(!item||!slot)return;
 stopHover();
 // Honor the system preference for both the zoom and playback.
 if(reduced?.matches)return;
 const motion=motionsOf(item)[0];

 let art=slot.querySelector('.glyph-art');
 const still=art?.innerHTML??vector(item);
 if(!art){art=createGlyphArt(slot,still);applyGlyphFit(art,measureGlyph(art,item.key));}

 const markup=motion?motionVector(motion,item):null;
 const job={card,slot,art,still,markup,motion,x:event.clientX,y:event.clientY};
 hoverJob=job;
 card.dataset.hoverPreview='true';updateLens(card);
 slot.dataset.loaded='true';slot.classList.remove('skeleton');
 observer?.unobserve(card);
 if(markup)replayHover(job);
}
grid.addEventListener('pointerover',hoverCandidate);
grid.addEventListener('pointermove',hoverCandidate,{passive:true});
grid.addEventListener('pointerout',event=>{
 if(hoverJob?.card.contains(event.target)&&!hoverJob.card.contains(event.relatedTarget))stopHover();
});
grid.addEventListener('pointercancel',stopHover);
function checkHoverPosition(){
 if(!hoverJob||hoverProbe)return;
 hoverProbe=requestAnimationFrame(()=>{
  hoverProbe=0;
  if(hoverJob&&!hoverJob.card.contains(document.elementFromPoint(hoverJob.x,hoverJob.y)))stopHover();
 });
}
addEventListener('scroll',checkHoverPosition,{passive:true,capture:true});
addEventListener('resize',()=>{lensLayout=null;checkHoverPosition();if(hoverJob)updateLens(hoverJob.card);},{passive:true});
addEventListener('blur',stopHover);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopHover();});
// Keep the inspector independent from gallery focus, paging and hover playback.
let activeMotion=null,detailMotions=[],detailPaused=false,detailRaw='',detailTrigger=null,detailScroll=0;
let appearance={size:112,color:null,turns:0,flipX:false,flipY:false,background:'grid'};
let outputMode='raw',showFavorites=false,showCode=false,detailRevision=0;
const mode=by('motion-mode'),motionChoice=by('motion-choice'),pauseMotion=by('motion-pause'),visual=by('visual');
const shell=detail.closest('.shell'),compactDetail=matchMedia('(max-width:820px)');
const favKey='wuxian-icons:saved:v1';
const favorites=new Map();
try{
 for(const record of JSON.parse(localStorage.getItem(favKey)??'[]').slice(0,100)){
  if(Array.isArray(record)&&record.length===3&&record.every(x=>typeof x==='string'))favorites.set(record[0],record);
 }
}catch{}
function saveFavorites(){
 try{localStorage.setItem(favKey,JSON.stringify([...favorites.values()]));return true;}catch{return false;}
}
function categoryOf(x){
 if(groups.has(x.group))return x.group;
 return (motionForKey.get(x.key)??[]).find(m=>groups.has(m.category))?.category??'old';
}
function gatherCategory(id){
 if(!groups.has(id))return [];
 const g=groupChunk(id);
 const variants=(g.variants??[]).map(x=>({key:'variants/'+id+'/'+x[0],id:x[0],label:x[1],group:id,style:x[2],action:x[3],variant:x}));
 return [...variants,...plainItems(g,true),...extraItems(g),...g.common.map(([i,k])=>itemNew(g,g.bases[i],k)),...(id==='search'?approvedSearch('all'):[])];
}
function findFavorite([key,id,group]){
 if(pageItems.has(key))return pageItems.get(key);
 if(group!=='old')return gatherCategory(group).find(x=>x.key===key);
 for(let i=0;i<Math.ceil(oldCount/blockSize);i++){const match=oldChunk(i).find(b=>b[0]===id);if(match)return itemOld(match);}
}
function paintSelected(){
 const key=detail.hidden?null:picked?.key;
 for(const tile of grid.querySelectorAll('[data-icon]')){
  const selected=tile.dataset.icon===key;
  if(selected)tile.dataset.inspected='true';else if(tile.dataset.inspected)delete tile.dataset.inspected;
  tile.querySelector('.tile-open')?.setAttribute('aria-expanded',String(selected));
 }
}
function renderRelated(){
 by('related-label').textContent=showFavorites?'收藏的图标':'相关图标';
 by('show-favorites').textContent=showFavorites?'看相关':'我的收藏'+(favorites.size?' '+favorites.size:'');
 by('show-favorites').setAttribute('aria-pressed',String(showFavorites));
 const area=by('related');area.replaceChildren();
 let candidates;
 if(showFavorites)candidates=[...favorites.values()].reverse().map(findFavorite).filter(Boolean);
 else{
  const category=categoryOf(picked);
  const terms=x=>x.toLowerCase().split(/[-/]/).filter(t=>t.length>1&&!['plain','solid','line','outline'].includes(t));
  const lookup=new Set(terms(picked.id));
  const pool=category==='old'?[...pageItems.values()].filter(x=>terms(x.id).some(t=>lookup.has(t))):gatherCategory(category);
  const score=x=>terms(x.id).reduce((n,t)=>n+(lookup.has(t)?8:0),0)+(x.action==='plain'?1:0)+((x.style??'line')!==(picked.style??'line')?1:0);
  const unique=new Map(pool.filter(x=>x.key!==picked.key).map(x=>[x.key,x]));
  candidates=[...unique.values()].sort((a,b)=>score(b)-score(a)).slice(0,6);
 }
 if(!candidates.length){const hint=document.createElement('p');hint.textContent=showFavorites?'点右上角的星标，把常用图标留在这里。':'没有同类图标。试试按分类浏览。';area.append(hint);return;}
 for(const x of candidates){
  const button=document.createElement('button');button.type='button';button.className='inspect-icon inspect-related-choice';
  button.title=x.label+' · '+x.id;button.setAttribute('aria-label','查看 '+button.title);button.innerHTML=vector(x);
  button.addEventListener('click',()=>{openDetail(x,null,true);});area.append(button);
 }
}
function renderFavorite(){
 const saved=favorites.has(picked.key),button=by('favorite');
 button.setAttribute('aria-pressed',String(saved));button.title=saved?'取消收藏':'收藏图标';button.setAttribute('aria-label',button.title);
}
// Use one SVG serialization for customized preview, copy and download.
function styledSvg(raw,preview=false){
 const doc=new DOMParser().parseFromString(raw,'image/svg+xml'),s=doc.documentElement;
 if(s.localName!=='svg')throw new Error('Invalid SVG');
 const box=(s.getAttribute('viewBox')||'0 0 24 24').trim().split(/[\s,]+/).map(Number);
 if(box.length!==4||!box.every(Number.isFinite)||box[2]<=0||box[3]<=0)throw new Error('Invalid viewBox');
 const [x,y,w,h]=box,cx=x+w/2,cy=y+h/2;
 if(!s.hasAttribute('viewBox'))s.setAttribute('viewBox',box.join(' '));
 const scale=appearance.size/Math.max(w,h);
 s.setAttribute('width',String(+(w*scale).toFixed(3)));s.setAttribute('height',String(+(h*scale).toFixed(3)));
 if(appearance.color||preview)s.setAttribute('color',appearance.color??(appearance.background==='dark'?'#f7f3ff':'#27223d'));
 if(appearance.turns||appearance.flipX||appearance.flipY){
  const g=doc.createElementNS('http://www.w3.org/2000/svg','g');
  g.setAttribute('transform',`translate(${cx} ${cy}) scale(${appearance.flipX?-1:1} ${appearance.flipY?-1:1}) rotate(${appearance.turns*90}) translate(${-cx} ${-cy})`);
  for(const child of [...s.children])if(!['title','desc','metadata','style','defs'].includes(child.localName))g.append(child);
  s.append(g);
 }
 return new XMLSerializer().serializeToString(s);
}
function exportSvg(){return outputMode==='raw'?detailRaw:styledSvg(detailRaw);}
function paintCode(){
 by('code').hidden=!showCode;
 by('show-code').setAttribute('aria-expanded',String(showCode));
 by('show-code').textContent=showCode?'隐藏源码':'查看源码';
 if(showCode)by('code').value=exportSvg();
}
function renderExportMode(){
 for(const b of detail.querySelectorAll('[data-export-mode]'))b.setAttribute('aria-pressed',String(b.dataset.exportMode===outputMode));
 by('copy-label').textContent=outputMode==='raw'?'复制原始 SVG':'复制样式 SVG';
 paintCode();
}
function updatePause(){
 pauseMotion.hidden=!activeMotion;
 pauseMotion.disabled=!!reduced?.matches;
 pauseMotion.textContent=detailPaused?'继续播放':'暂停';
 pauseMotion.setAttribute('aria-pressed',String(detailPaused));
 visual.classList.toggle('paused-preview',detailPaused);
}
function paintAppearance(){
 by('icon-size').value=appearance.size;by('size-value').value=appearance.size+' px';
 by('icon-color').value=appearance.color??'#27223d';
 by('rotation-value').value=appearance.turns*90+'°';
 by('flip-x').setAttribute('aria-pressed',String(appearance.flipX));
 by('flip-y').setAttribute('aria-pressed',String(appearance.flipY));
 visual.dataset.backdrop=appearance.background;
 for(const b of detail.querySelectorAll('[data-backdrop-choice]'))b.setAttribute('aria-pressed',String(b.dataset.backdropChoice===appearance.background));
 visual.innerHTML=styledSvg(detailRaw,true);
 updatePause();paintCode();
}
function paintDetail(){
 const dynamic=!!activeMotion;
 detailRevision++;
 by('name').textContent=picked.label;
 by('slug').textContent=dynamic?'animated/'+activeMotion.id:picked.key;
 by('detail-style').textContent=styleName[dynamic?(activeMotion.style??picked.style??'line'):(picked.style??'line')];
 const description=dynamic?activeMotion.zh+' · '+activeMotion.description+(reduced?.matches?'（系统已减少动态）':''):'';
 by('motion-description').hidden=!description;
 by('motion-description').textContent=description;
 mode.textContent=dynamic?'返回静态':'播放动效';
 mode.setAttribute('aria-pressed',String(dynamic));
 detailRaw=dynamic?motionVector(activeMotion,picked):vector(picked);
 paintAppearance();renderExportMode();renderFavorite();
 by('message').textContent='';
}
function openDetail(item,trigger,inside=false){
 const wasOpen=!detail.hidden;
 stopHover();lensLayout=null;
 if(!wasOpen)detailScroll=window.scrollY;
 if(trigger)detailTrigger=trigger;
 picked=item;
 const candidates=motionForKey.get(item.key)??[];
 detailMotions=candidates.filter(m=>!groups.has(item.group)||m.category===item.group);
 if(!detailMotions.length)detailMotions=candidates;
 detailPaused=false;activeMotion=null;
 by('motion-controls').hidden=!detailMotions.length;
 motionChoice.replaceChildren(...detailMotions.map(x=>new Option(x.zh,x.id)));
 motionChoice.hidden=detailMotions.length<2;
 const category=categoryOf(item);
 by('detail-category').hidden=!groups.has(category);
 by('detail-category').textContent=groups.get(category)?.zh??'';
 detail.hidden=false;shell.classList.add('inspecting');paintSelected();
 paintDetail();renderRelated();
 if(!wasOpen||inside)detail.scrollTop=0;
 if(compactDetail.matches){if(!wasOpen||inside)window.scrollTo(0,0);by('name').focus({preventScroll:true});}
 else if(!wasOpen||inside)by('name').focus({preventScroll:true});
}
function closeDetail(restore=true){
 if(detail.hidden)return;
 detailRevision++;
 detail.hidden=true;shell.classList.remove('inspecting');
 visual.replaceChildren();picked=null;activeMotion=null;detailRaw='';lensLayout=null;paintSelected();
 if(restore){
  if(compactDetail.matches)window.scrollTo(0,detailScroll);
  const target=detailTrigger?.isConnected?detailTrigger:search;
  target.focus({preventScroll:true});
 }
 detailTrigger=null;
}
grid.addEventListener('click',e=>{
 const button=e.target.closest('[data-open-icon]');
 const tile=button?.closest('[data-icon]'),item=tile&&pageItems.get(tile.dataset.icon);
 if(item)openDetail(item,button);
});
by('close-detail').addEventListener('click',()=>closeDetail());
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!detail.hidden&&!e.defaultPrevented&&!document.querySelector('.action-button[aria-expanded="true"]')){
  e.preventDefault();closeDetail();
 }
});
compactDetail.addEventListener?.('change',()=>{if(!detail.hidden){if(compactDetail.matches){detailScroll=window.scrollY;window.scrollTo(0,0);}else window.scrollTo(0,detailScroll);}});
by('detail-category').addEventListener('click',()=>{
 if(!picked)return;const category=categoryOf(picked);if(!groups.has(category))return;
 closeDetail(false);setGroup(category);ensureActiveSectionVisible(true);topResults();schedule();by('heading').setAttribute('tabindex','-1');by('heading').focus({preventScroll:true});
});
mode.addEventListener('click',()=>{
 if(!picked||!detailMotions.length)return;
 activeMotion=activeMotion?null:detailMotions.find(x=>x.id===motionChoice.value)??detailMotions[0];
 detailPaused=false;paintDetail();
});
motionChoice.addEventListener('change',()=>{
 if(!picked)return;
 activeMotion=detailMotions.find(x=>x.id===motionChoice.value)??detailMotions[0];detailPaused=false;paintDetail();
});
pauseMotion.addEventListener('click',()=>{if(activeMotion){detailPaused=!detailPaused;updatePause();}});
reduced?.addEventListener('change',()=>{stopHover();if(picked)paintDetail();});
by('favorite').addEventListener('click',()=>{
 if(!picked)return;
 const added=!favorites.has(picked.key);
 if(!added)favorites.delete(picked.key);
 else{if(favorites.size>=100){by('message').textContent='最多收藏 100 枚图标。';return;}favorites.set(picked.key,[picked.key,picked.id,picked.group]);}
 const saved=saveFavorites();
 renderFavorite();renderRelated();
 by('message').textContent=(added?'已收藏。':'已取消收藏。')+(saved?'':'当前浏览器只保留本次收藏。');
});
by('show-favorites').addEventListener('click',()=>{showFavorites=!showFavorites;renderRelated();});
function tweak(change,affectsExport=true){
 Object.assign(appearance,change);
 if(affectsExport){outputMode='styled';renderExportMode();}
 paintAppearance();by('message').textContent='';
}
by('icon-size').addEventListener('input',e=>tweak({size:Number(e.target.value)}));
by('icon-color').addEventListener('input',e=>tweak({color:e.target.value}));
for(const b of detail.querySelectorAll('[data-backdrop-choice]'))b.addEventListener('click',()=>tweak({background:b.dataset.backdropChoice},false));
by('rotate-icon').addEventListener('click',()=>tweak({turns:(appearance.turns+1)%4}));
by('flip-x').addEventListener('click',()=>tweak({flipX:!appearance.flipX}));
by('flip-y').addEventListener('click',()=>tweak({flipY:!appearance.flipY}));
by('reset-appearance').addEventListener('click',()=>{
 tweak({size:112,color:null,turns:0,flipX:false,flipY:false,background:'grid'},false);
 outputMode='raw';renderExportMode();
});
for(const b of detail.querySelectorAll('[data-export-mode]'))b.addEventListener('click',()=>{outputMode=b.dataset.exportMode;renderExportMode();by('message').textContent='';});
by('show-code').addEventListener('click',()=>{showCode=!showCode;paintCode();});
async function copyDetailText(value,label){
 const revision=detailRevision;
 const done=()=>{if(revision===detailRevision)by('message').textContent='已复制'+label+'。';};
 try{await navigator.clipboard.writeText(value);done();return;}catch{}
 if(revision!==detailRevision)return;
 const previous=document.activeElement,tmp=document.createElement('textarea');
 tmp.readOnly=true;tmp.style.cssText='position:fixed;inset:0 auto auto 0;opacity:0;pointer-events:none';tmp.value=value;detail.append(tmp);
 tmp.focus({preventScroll:true});tmp.select();
 let worked=false;try{worked=document.execCommand('copy');}catch{}finally{tmp.remove();}
 if(worked){previous?.focus({preventScroll:true});done();return;}
 showCode=true;paintCode();
 const code=by('code');code.value=value;code.focus();code.select();
 by('message').textContent='已选中文本。按 Ctrl+C 或 ⌘C 复制。';
}
by('copy').addEventListener('click',()=>{if(picked)void copyDetailText(exportSvg(),outputMode==='raw'?'原始 SVG':'样式 SVG');});
by('copy-id').addEventListener('click',()=>{if(picked)void copyDetailText(activeMotion?'animated/'+activeMotion.id:picked.key,' ID');});
by('download').addEventListener('click',()=>{
 if(!picked)return;
 const u=URL.createObjectURL(new Blob([exportSvg()],{type:'image/svg+xml;charset=utf-8'})),a=document.createElement('a');
 a.href=u;a.download=(activeMotion?'animated/'+activeMotion.id:picked.key).replaceAll('/','--')+(outputMode==='styled'?'-styled':'')+'.svg';
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);
 by('message').textContent='已开始下载 SVG。';
});
setGroup('');schedule();
