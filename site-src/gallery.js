'use strict';
const by=id=>document.getElementById(id),read=id=>JSON.parse(by(id).textContent),meta=read('icon-meta');
const root=document.documentElement,nav=by('groups'),grid=by('grid'),search=by('q');
const blockSize=meta.oldBlockSize,oldCount=meta.oldCount;
const proof=meta.searchProof??[];
const styleName={all:'全部',line:'线性',solid:'面性'};
const motion=meta.motion??[],motionLinks=meta.motionLinks??{};
const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)');
const motionBy=new Map(),motionForKey=new Map();
for(const item of motion){
 const link=motionLinks[item.id];if(!link)continue;
 if(!motionBy.has(link.category))motionBy.set(link.category,[]);
 if(!motionForKey.has(link.key))motionForKey.set(link.key,[]);
 motionBy.get(link.category).push(item);motionForKey.get(link.key).push(item);
}
const uniqueMotionCount=motionForKey.size;
const groups=new Map(meta.groups.map(g=>[g.id,g]));
const total=oldCount+meta.groups.reduce((n,g)=>n+g.count-g.extraCount,0)+proof.length;
const labels=new Map(meta.groups.map(g=>[g.id,g.zh+' · '+g.en]));
const choices=[
 ['','全部图标','',total],
 ['motion','动效图标','Animated',Math.min(uniqueMotionCount,total)],
 ['favorites','我的收藏','Saved',0],
 ['old','原有图标','1.1.0',oldCount],
 ...meta.groups.map(g=>[g.id,g.zh,g.en,g.count+(g.id==='search'?proof.length:0)])
];
const normalize=x=>String(x??'').normalize('NFKC').toLowerCase().replace(/[-_]+/g,' ').replace(/\s+/g,' ').trim();
const fmt=n=>n.toLocaleString('zh-CN'),esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const oldCache=new Map(),groupCache=new Map(),motionDataCache=new Map();
const metrics={oldChunks:0,categoryChunks:0,svgHydrated:0,visiblePasses:0,searchRuns:0};
window.__wuxianPerf=metrics;

let current='',currentStyle='all',motionOnly=false,page=0,picked=null,token=0,debounce=0;
let hydrationFrame=0,observer=null,removeScroll=null,queue=[],pageItems=new Map(),pageOrder=[],lastSearch=null;
let viewMode=root.dataset.view==='grid'?'grid':'lens';
let globalStroke=null;
const fmtStroke=n=>Number(n).toFixed(2).replace(/\.?0+$/,'');
const strokeKey='wuxian-icons:stroke:v1';
try{
 const savedStroke=Number(localStorage.getItem(strokeKey));
 if(Number.isFinite(savedStroke)&&savedStroke>=1&&savedStroke<=2.8)globalStroke=savedStroke;
}catch{}

function pageSize(){return viewMode==='lens'?360:120;}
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
function itemRefined(g,entry){return {key:'refined/'+g.id+'/'+entry.slug,id:entry.slug,label:entry.label,group:g.id,action:'plain',refined:entry,base:entry};}
function plainItems(g,exact=false){return g.refined?g.refined.plain.filter(e=>!e.exactOnly||exact).map(e=>itemRefined(g,e)):g.plainBases.map(b=>itemPlain(g,b));}
function itemPlain(g,b){const id=b[0]+'-plain';return {key:g.id+'/'+id,id,label:b[1],group:g.id,action:'plain',base:b};}
function itemExtra(g,b){return {key:b[0],id:b[0],label:b[1],group:g.id,action:'plain',base:b,catalog:true};}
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
  key:'families/search/'+x.name,id:x.name,label:x.profile,group:'search',action:'plain',family:true,style:x.style,proof:true,
  base:{...x,label:x.profile,state:'base'}
 }));
}
function variantRows(g){
 return (g.variants??[]).filter(x=>currentStyle==='all'||x[2]===currentStyle).map(x=>({
  key:'variants/'+g.id+'/'+x[0],id:x[0],label:x[1],group:g.id,style:x[2],action:'plain',variant:x
 }));
}
function vector(x){
 if(x.variant)return x.variant[4];
 if(x.refined)return svgReadable(x.refined);
 if(x.proof)return x.base.svg.trim();
 return x.group==='old'||x.catalog?wxRoundSVG(opening+wxSubject(x.id,x.base[2])+'</svg>',x.id):svgPlain(groupChunk(x.group),x.base);
}

/* ==========================================================================
   Toast & Hover HUD
   ========================================================================== */
const toastEl=by('toast'),toastText=by('toast-text');
const hudEl=by('canvas-hud'),hudName=by('hud-name'),hudSlug=by('hud-slug'),hudTag=by('hud-tag');
let toastTimer=0,toastVisible=false;
function showToast(msg){
 clearTimeout(toastTimer);
 toastText.textContent=msg;
 toastVisible=true;
 hudEl.classList.remove('visible');
 toastEl.classList.add('show');
 toastTimer=setTimeout(()=>{toastEl.classList.remove('show');toastVisible=false;},1900);
}
function showHud(item,hasMotion){
 if(viewMode!=='lens'||toastVisible)return;
 hudName.textContent=item.label;
 hudSlug.textContent=item.id;
 hudTag.hidden=!hasMotion;
 hudEl.classList.add('visible');
}
function hideHud(){hudEl.classList.remove('visible');}

/* ==========================================================================
   Theme & View Mode
   ========================================================================== */
const themeToggle=by('theme-toggle'),sunIcon=by('theme-icon-sun'),moonIcon=by('theme-icon-moon');
function syncThemeIcons(){
 const dark=root.dataset.theme==='dark';
 sunIcon.hidden=!dark;moonIcon.hidden=dark;
 themeToggle.title=dark?'切换至浅色':'切换至深色';
 themeToggle.setAttribute('aria-label',themeToggle.title);
}
syncThemeIcons();
themeToggle.addEventListener('click',()=>{
 const next=root.dataset.theme==='dark'?'light':'dark';
 root.dataset.theme=next;
 try{localStorage.setItem('wuxian-icons:theme:v3',next);}catch{}
 syncThemeIcons();
 if(picked)paintAppearance();
});

function syncViewSwitch(){
 root.dataset.view=viewMode;
 for(const b of document.querySelectorAll('[data-view-mode]'))b.setAttribute('aria-pressed',String(b.dataset.viewMode===viewMode));
 by('end-meta').textContent=viewMode==='lens'
  ?'鼠标滑过画布放大预览与播放动效 · 点击打开详情'
  :'悬停预览缩放与动效 · 右上角按钮可快捷复制 SVG';
}
syncViewSwitch();
for(const b of document.querySelectorAll('[data-view-mode]')){
 b.addEventListener('click',()=>{
  const next=b.dataset.viewMode;
  if(next===viewMode)return;
  viewMode=next;
  try{localStorage.setItem('wuxian-icons:view:v3',next);}catch{}
  syncViewSwitch();hideHud();
  page=0;schedule();
 });
}

function applyGlobalStroke(val,save=true){
 globalStroke=val;
 const wrap=by('global-stroke-wrap'),input=by('global-stroke'),out=by('global-stroke-val');
 if(val===null){
  delete root.dataset.customStroke;
  root.style.removeProperty('--global-stroke-width');
  wrap.dataset.active='false';
  input.value='1.8';
  out.textContent='默认';
 }else{
  root.dataset.customStroke='true';
  root.style.setProperty('--global-stroke-width',String(val));
  wrap.dataset.active='true';
  input.value=String(val);
  out.textContent=fmtStroke(val);
 }
 if(save){
  try{if(val===null)localStorage.removeItem(strokeKey);else localStorage.setItem(strokeKey,String(val));}catch{}
 }
 syncControls();
 if(detailOpen&&picked){
  appearance.stroke=val;
  if(val!==null){outputMode='styled';renderExportMode();}
  paintAppearance();
 }
}
by('global-stroke').addEventListener('input',e=>applyGlobalStroke(Number(e.target.value)));
by('global-stroke-val').addEventListener('click',e=>{
 e.preventDefault();
 if(globalStroke!==null){applyGlobalStroke(null);showToast('已恢复默认粗细');}
});

/* ==========================================================================
   Favorites Persistence
   ========================================================================== */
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
function syncFavBadges(){
 const n=favorites.size;
 by('top-fav-count').textContent=n?String(n):'';
 by('top-favorites').setAttribute('aria-pressed',String(current==='favorites'));
 const navBadge=nav.querySelector('button[data-group="favorites"] b');
 if(navBadge)navBadge.textContent=fmt(n);
}

/* ==========================================================================
   Sidebar Navigation
   ========================================================================== */
const primaryIds=['','motion','favorites','old'];
const primaryIcons={
 '':'<svg class="group-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="6.8" height="6.8" rx="2.4"/><rect x="13.7" y="3.5" width="6.8" height="6.8" rx="2.4"/><rect x="3.5" y="13.7" width="6.8" height="6.8" rx="2.4"/><circle cx="17.1" cy="17.1" r="3.4"/></svg>',
 'motion':'<svg class="group-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8c2.6-2 5.4-2 8.5 0s5.9 2 8.5 0"/><path d="M3.5 12.5c2.6-2 5.4-2 8.5 0s5.9 2 8.5 0"/><path d="M3.5 17c2.6-2 5.4-2 8.5 0s5.9 2 8.5 0"/></svg>',
 'favorites':'<svg class="group-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.7 3.7c.54-1.18 2.06-1.18 2.6 0l1.64 3.58c.21.46.64.78 1.14.84l3.92.51c1.26.16 1.76 1.72.84 2.59l-2.87 2.71c-.37.35-.54.86-.44 1.36l.72 3.89c.23 1.24-1.08 2.2-2.2 1.59l-3.45-1.88a1.45 1.45 0 0 0-1.4 0l-3.45 1.88c-1.12.61-2.43-.35-2.2-1.59l.72-3.89c.1-.5-.07-1.01-.44-1.36L3.16 11.22c-.92-.87-.42-2.43.84-2.59l3.92-.51c.5-.06.93-.38 1.14-.84Z"/></svg>',
 'old':'<svg class="group-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.6"/><path d="M12 7.2v4.3c0 .45.22.87.6 1.12l2.9 1.9"/></svg>'
};
const sectionTitles=[
 ['界面与交互',['arrows','arrows-action','ui','search','list','notifications','settings','text-formatting','time','accessibility']],
 ['沟通与用户',['call','messages','users','faces','hands','like']],
 ['文件与工作',['files','folders','notes','tables','business','it','devices','security','tools','parts','video']],
 ['生活与公共',['home','building','map','food','shopping','money','medicine','school','sports']],
 ['自然与科学',['nature','weather','astronomy']]
];
const optionMap=new Map(choices.map(x=>[x[0],x]));
const chevronSvg='<svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18.75 8.55L13.343 14.518Q12 16 10.657 14.518L5.25 8.55"/></svg>';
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
function groupButton([id,zh,en,n],withIcon=false){
 const tip=en?zh+' · '+en:zh;
 const ico=withIcon?(primaryIcons[id]??''):'';
 return '<button type="button" class="group" data-group="'+esc(id)+'" title="'+esc(tip)+'"><span class="group-left">'+ico+'<span class="group-name">'+esc(zh)+'</span></span><b>'+fmt(n)+'</b></button>';
}
nav.innerHTML=
 '<div class="side-primary">'+primaryIds.map(id=>groupButton(optionMap.get(id),true)).join('')+'</div>'+
 '<div class="side-toolbar"><span class="side-kicker">图标分类</span><button type="button" class="side-toggle-all" data-toggle-all="true">全部展开</button></div>'+
 sectionTitles.map(([group,ids],i)=>{
  const open=!collapsedSections.has(i),listId='side-list-'+i;
  return '<section class="side-section" data-section="'+i+'" data-collapsed="'+(!open)+'">'+
   '<button type="button" class="side-head" data-section-toggle="'+i+'" aria-expanded="'+open+'" aria-controls="'+listId+'">'+
   '<span class="side-head-title">'+esc(group)+'</span>'+
   '<span class="side-head-meta"><span>'+ids.length+'</span>'+chevronSvg+'</span></button>'+
   '<div class="side-list" id="'+listId+'">'+ids.map(id=>groupButton(optionMap.get(id),false)).join('')+'</div></section>';
 }).join('');
syncFavBadges();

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
  collapsedSections.delete(idx);saveCollapsedSections();
 }
 syncSections();
 if(scroll){
  const active=[...nav.querySelectorAll('button[data-group]')].find(b=>b.dataset.group===current);
  active?.scrollIntoView({block:'nearest',behavior:reduced?.matches?'auto':'smooth'});
 }
}

const mobileNavBtn=by('mobile-nav-btn');
function closeMobileNav(){
 nav.classList.remove('drawer-open');
 mobileNavBtn.setAttribute('aria-expanded','false');
}
mobileNavBtn.addEventListener('click',()=>{
 const open=nav.classList.toggle('drawer-open');
 mobileNavBtn.setAttribute('aria-expanded',String(open));
});

function setGroup(id){current=id;page=0;closeMobileNav();}
function syncControls(){
 for(const b of document.querySelectorAll('[data-style]'))b.setAttribute('aria-pressed',String(b.dataset.style===currentStyle));
 by('motion-only').setAttribute('aria-pressed',String(motionOnly||current==='motion'));
 const hasFilter=Boolean(search.value.trim()||currentStyle!=='all'||motionOnly||current||globalStroke!==null);
 by('clear').hidden=!hasFilter;
 const hasQ=Boolean(search.value);
 by('search-clear').hidden=!hasQ;
 by('search-kbd').hidden=hasQ;
 syncFavBadges();
}
function applyHeading(){
 syncControls();
 for(const b of nav.querySelectorAll('button[data-group]'))b.setAttribute('aria-pressed',String(b.dataset.group===current));
 syncSections();
 const title=current==='motion'?'动效图标 · Animated':current==='favorites'?'我的收藏':current==='old'?'原有图标 · 1.1.0':labels.get(current)||'全部图标';
 by('heading').textContent=title;
}

/* ==========================================================================
   Scroll & Pagination Progress
   ========================================================================== */
const meter=by('page-progress'),fill=by('page-fill'),scrollFill=by('scroll-progress');
let progressFrame=0;
function queueScrollProgress(){
 if(progressFrame)return;
 progressFrame=requestAnimationFrame(()=>{
  progressFrame=0;
  const room=document.documentElement.scrollHeight-innerHeight;
  scrollFill.style.transform='scaleX('+(room>0?Math.max(0,Math.min(1,scrollY/room)):0)+')';
 });
}
function setPageMeter(value,max,pending=false){
 meter.setAttribute('aria-busy',String(pending));
 by('page').textContent=pending?'…':value+' / '+max;
 if(!pending){
  meter.setAttribute('aria-valuemax',max);
  meter.setAttribute('aria-valuenow',value);
  meter.setAttribute('aria-valuetext',value+' / '+max+' 页');
 }
 fill.style.transform='scaleX('+(pending?0:value/max)+')';
 queueScrollProgress();
}
addEventListener('scroll',queueScrollProgress,{passive:true});
addEventListener('resize',queueScrollProgress,{passive:true});

/* ==========================================================================
   Data Plans & Search Engine
   ========================================================================== */
const afterPaint=()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));
const release=()=>new Promise(r=>setTimeout(r,0));
const planArray=a=>({size:a.length,get:i=>a[i]});
function mixes(parts){
 const size=parts.reduce((n,x)=>n+x.size,0);
 return {size,get(i){for(const p of parts){if(i<p.size)return p.get(i);i-=p.size;}}};
}
function groupPlan(id,mode='full'){
 const line=currentStyle!=='solid',g=groupChunk(id);
 const accepted=id==='search'?approvedSearch():[];
 const extra=mode==='global'||!line?[]:extraItems(g);
 return planArray([...accepted,...variantRows(g),...(line?[...plainItems(g),...extra]:[])]);
}
function filterMotionItems(plan){
 const list=[];
 for(let i=0;i<plan.size;i++){const x=plan.get(i);if(motionsOf(x).length)list.push(x);}
 return planArray(list);
}
function allMotionPlan(){
 const seen=new Set(),list=[],style=currentStyle;
 if(style!=='solid'){
  for(let start=0;start<oldCount;start+=blockSize){
   for(const b of oldChunk(start/blockSize)){
    const x=itemOld(b);
    if(motionForKey.has(x.key)&&!seen.has(x.key)){seen.add(x.key);list.push(x);}
   }
  }
 }
 for(const g of meta.groups){
  const plan=groupPlan(g.id,'full');
  for(let i=0;i<plan.size;i++){
   const x=plan.get(i);
   if(motionForKey.has(x.key)&&!seen.has(x.key)){seen.add(x.key);list.push(x);}
  }
 }
 return planArray(list);
}
function favoritesPlan(){
 const list=[...favorites.values()].reverse().map(findFavorite).filter(Boolean)
  .filter(x=>(currentStyle==='all'||(x.style??'line')===currentStyle)&&(!motionOnly||motionsOf(x).length>0));
 return planArray(list);
}
function directPlan(group){
 if(group==='favorites')return favoritesPlan();
 if(group==='motion')return allMotionPlan();
 if(motionOnly){
  if(group==='old'){
   const list=[];
   if(currentStyle!=='solid'){
    for(let i=0;i<oldCount;i++){const x=itemOld(oldEntry(i));if(motionForKey.has(x.key))list.push(x);}
   }
   return planArray(list);
  }
  if(group)return filterMotionItems(groupPlan(group));
  return allMotionPlan();
 }
 const oldPlan={size:currentStyle==='solid'?0:oldCount,get:i=>itemOld(oldEntry(i))};
 if(group==='old')return oldPlan;
 if(group)return groupPlan(group);
 const span=[],memo=new Map(),searchCount=approvedSearch().length;
 for(const g of meta.groups){
  const add=g.variantCounts;
  const size=(g.id==='search'?searchCount:0)+(currentStyle==='solid'?add.solid:g.count-g.extraCount-(currentStyle==='line'?add.solid:0));
  span.push({size,get:i=>{if(!memo.has(g.id))memo.set(g.id,groupPlan(g.id,'global'));return memo.get(g.id).get(i);}});
 }
 return mixes([oldPlan,...span]);
}

async function searchPlan(query,group,request){
 const onlyMotion=motionOnly||group==='motion';
 const cacheKey=JSON.stringify([query,group,currentStyle,onlyMotion,group==='favorites'?favorites.size:0]);
 if(lastSearch?.key===cacheKey)return lastSearch.plan;
 metrics.searchRuns++;
 const buckets=[[],[],[],[]],words=query.split(' ').filter(Boolean);
 const qualifies=(x,names,extra='',priority=1)=>{
  if(onlyMotion&&!motionsOf(x).length)return;
  names=names.map(normalize);
  if(words.every(w=>normalize(extra+' '+names.join(' ')).includes(w))){
   buckets[names.includes(query)?priority:names.some(n=>n.startsWith(query+' '))?2:3].push(x);
  }
 };
 if(group==='favorites'){
  for(const x of [...favorites.values()].reverse().map(findFavorite).filter(Boolean)){
   if(currentStyle!=='all'&&(x.style??'line')!==currentStyle)continue;
   qualifies(x,[x.id,x.label,x.key],groups.get(x.group)?.zh??'',0);
  }
  const plan=planArray(buckets.flat());
  if(request===token)lastSearch={key:cacheKey,plan};
  return plan;
 }
 const g=groups.get(group),style=currentStyle;
 if(style!=='solid'&&(!group||group==='old'||group==='motion')){
  for(let start=0;start<oldCount;start+=blockSize){
   for(const b of oldChunk(start/blockSize)){
    const x=itemOld(b);
    const aliases=b[0]==='house'?['home','homepage','首页','主页']:(b[3]??[]);
    qualifies(x,[b[0],b[1],...aliases,...motionsOf(x).map(m=>m.id)],(b[4]??[]).join(' '),0);
   }
   if((start/blockSize)%3===2){await release();if(request!==token)return null;}
  }
 }
 const list=group==='old'?[]:g?[g]:meta.groups;
 for(let j=0;j<list.length;j++){
  const m=list[j],context=m.en+' '+m.zh;
  const chunk=groupChunk(m.id);
  for(const x of variantRows(chunk)){
   const base=x.id.replace(/-solid$/,'');
   qualifies(x,[x.id,base,x.label,...(meta.workflowAliases?.[base]??[])],context+' '+styleName[x.style]+' 基础款',1);
  }
  if(m.id==='search')for(const x of approvedSearch(style)){
   qualifies(x,[x.id,x.label],context+' 搜索 校样 '+styleName[x.style]+' '+x.style+' '+x.base.profile);
  }
  if(style!=='solid'){
   for(const x of extraItems(chunk))qualifies(x,[x.id,x.label],context);
   for(const x of plainItems(chunk,m.id==='search'&&query==='search plain')){
    const b=x.base;
    qualifies(x,[x.id,x.label,x.refined?x.refined.slug:b[0]],context+' 基础款 '+(!x.refined?b[3].join(' '):''),x.refined?.exactOnly?0:1);
   }
  }
  const keys=new Map([
   ...(m.id==='search'?approvedSearch(style):[]),...variantRows(chunk),
   ...(style!=='solid'?[...plainItems(chunk,m.id==='search'),...extraItems(chunk)]:[])
  ].map(x=>[x.key,x]));
  for(const item of motionBy.get(m.id)??[]){
   const anchor=keys.get(motionLinks[item.id].key);if(!anchor)continue;
   qualifies(anchor,[item.id,item.zh],item.description+' 动效 动态 动画 '+context,0);
  }
  if(j%2===1){await release();if(request!==token)return null;}
 }
 const seen=new Set();
 const r=buckets.flat().filter(x=>{if(seen.has(x.key))return false;seen.add(x.key);return true;});
 const plan=planArray(r);
 if(request===token)lastSearch={key:cacheKey,plan};
 return plan;
}

/* ==========================================================================
   Optical Glyph Alignment & Lazy Hydration
   ========================================================================== */
function clearHydration(){
 stopHover();lensLayout=null;
 observer?.disconnect();observer=null;removeScroll?.();removeScroll=null;
 cancelAnimationFrame(hydrationFrame);hydrationFrame=0;queue=[];pageItems=new Map();pageOrder=[];
}
const opticalCache=new Map();
function createGlyphArt(slot,staticSvg){
 const art=document.createElement('span');
 art.className='glyph-art';
 art.innerHTML=staticSvg;
 slot.replaceChildren(art);
 return art;
}
function measureGlyph(art,key){
 const hit=opticalCache.get(key);if(hit)return hit;
 const svg=art.firstElementChild;
 if(!svg?.getBBox)return [1,0,0];
 let b;
 try{b=svg.getBBox();}catch{return [1,0,0];}
 if(![b.x,b.y,b.width,b.height].every(Number.isFinite)||Math.max(b.width,b.height)<1)return [1,0,0];
 const stroke=svg.getAttribute('stroke')==='none'||!svg.getAttribute('stroke')?0:Math.min(2.35,Number(svg.getAttribute('stroke-width'))||1.8);
 const w=b.width+stroke,h=b.height+stroke;
 const major=Math.max(w,h);
 const perceptual=major*.90+Math.sqrt(w*h)*.10;
 const k=Math.max(.84,Math.min(1.46,18.8/perceptual));
 const shift=v=>Math.max(-3,Math.min(3,v))*k*(100/24);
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
 while(queue.length&&n<12&&(n===0||performance.now()-t<6)){
  const tile=queue.shift();if(!tile.isConnected)continue;
  const slot=tile.querySelector('.glyph');
  if(slot?.dataset.loaded==='true')continue;
  const item=pageItems.get(tile.dataset.icon);if(!slot||!item)continue;
  const art=createGlyphArt(slot,vector(item));staged.push([art,item.key]);
  slot.dataset.loaded='true';slot.classList.remove('skeleton');metrics.svgHydrated++;n++;
 }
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
  },{rootMargin:'160px 0px'});
  for(const t of tiles)observer.observe(t);
 }else{
  let scheduled=0;
  const scan=()=>{scheduled=0;enqueue(tiles.filter(t=>{const b=t.getBoundingClientRect();return b.bottom>=-160&&b.top<=innerHeight+160;}));};
  const onscroll=()=>{if(!scheduled)scheduled=requestAnimationFrame(scan);};
  addEventListener('scroll',onscroll,{passive:true});addEventListener('resize',onscroll);
  removeScroll=()=>{removeEventListener('scroll',onscroll);removeEventListener('resize',onscroll);cancelAnimationFrame(scheduled);};onscroll();
 }
}

/* ==========================================================================
   Grid Rendering
   ========================================================================== */
const bones='<div class="tile loading-card" aria-hidden="true"><span class="glyph-wrap"><span class="glyph skeleton"></span></span></div>';
const copyMiniSvg='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667l0 -8.666"/><path d="M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1"/></svg>';
function pending(){
 clearHydration();applyHeading();grid.setAttribute('aria-busy','true');
 grid.innerHTML=bones.repeat(viewMode==='lens'?60:24);
 by('count').textContent='准备中…';
 setPageMeter(1,1,true);
 for(const id of ['prev','next','end-prev','end-next'])by(id).disabled=true;
}
async function renderRequest(request){
 await afterPaint();if(request!==token)return;
 try{
  const q=normalize(search.value);
  const plan=q?await searchPlan(q,current,request):directPlan(current);
  if(!plan||request!==token)return;
  const PAGE=pageSize();
  const n=Math.max(1,Math.ceil(plan.size/PAGE));page=Math.max(0,Math.min(page,n-1));
  by('count').textContent=fmt(plan.size)+' / '+fmt(total);
  setPageMeter(page+1,n);
  for(const id of ['prev','end-prev'])by(id).disabled=page===0;
  for(const id of ['next','end-next'])by(id).disabled=page+1>=n;
  if(!plan.size){
   const emptyTitle=current==='favorites'?'暂无收藏图标':'未找到匹配图标';
   const emptySub=current==='favorites'?'点击图标详情右上角的星标即可收藏。':'请尝试更简短的关键词，或点击重置筛选。';
   grid.innerHTML='<div class="empty"><p class="empty-title">'+emptyTitle+'</p><p class="empty-sub">'+emptySub+'</p></div>';
   grid.setAttribute('aria-busy','false');return;
  }
  const html=[];
  for(let i=page*PAGE,end=Math.min(plan.size,(page+1)*PAGE);i<end;i++){
   const x=plan.get(i);pageItems.set(x.key,x);pageOrder.push(x);
   const paired=motionsOf(x);
   html.push('<article class="tile" '+(paired.length?'data-paired-motion="'+paired.length+'" ':'')+
    (x.family?'data-family="true" ':'')+(x.refined?'data-refined="true" ':'')+(x.variant?'data-new-variant="true" ':'')+
    'data-icon-style="'+(x.style??'line')+'" data-icon="'+esc(x.key)+'">'+
    '<button type="button" class="tile-open" data-open-icon aria-controls="detail" aria-expanded="false" aria-label="'+esc('查看 '+x.label+' · '+styleName[x.style??'line']+' · '+x.id)+'">'+
    '<span class="glyph-wrap" aria-hidden="true"><span class="glyph skeleton"></span></span><span class="tile-label">'+esc(x.label)+'</span></button>'+
    '<button type="button" class="tile-quick-copy" data-quick-copy title="复制 SVG" aria-label="'+esc('复制 '+x.label+' SVG')+'">'+copyMiniSvg+'</button></article>');
  }
  grid.innerHTML=html.join('');
  if(detailOpen)paintSelected();
  queueScrollProgress();grid.setAttribute('aria-busy','false');
  observeGlyphs([...grid.querySelectorAll('[data-icon]')]);
 }catch(e){
  if(request!==token)return;
  grid.innerHTML='<div class="empty"><p class="empty-title">图标读取失败</p><p class="empty-sub">请重新打开完整的离线 HTML 文件后再试。</p></div>';
  by('count').textContent='读取失败';grid.setAttribute('aria-busy','false');console.error(e);
 }
}
function schedule(wait=0){
 clearTimeout(debounce);const request=++token;pending();
 debounce=setTimeout(()=>renderRequest(request),wait);
}
function topResults(){if(window.scrollY>120)window.scrollTo({top:0,behavior:reduced?.matches?'auto':'smooth'});}

/* ==========================================================================
   Filter, Navigation & Search Event Bindings
   ========================================================================== */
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

by('brand-home').addEventListener('click',()=>{
 search.value='';currentStyle='all';motionOnly=false;setGroup('');topResults();schedule();
});
by('top-favorites').addEventListener('click',()=>{
 setGroup(current==='favorites'?'':'favorites');topResults();schedule();
});
for(const b of document.querySelectorAll('[data-style]')){
 b.addEventListener('click',()=>{
  const next=b.dataset.style;if(next===currentStyle)return;
  currentStyle=next;page=0;schedule();
 });
}
by('motion-only').addEventListener('click',()=>{
 if(current==='motion'){setGroup('');motionOnly=false;}
 else motionOnly=!motionOnly;
 page=0;schedule();
});
by('clear').addEventListener('click',()=>{
 search.value='';currentStyle='all';motionOnly=false;if(globalStroke!==null)applyGlobalStroke(null);setGroup('');topResults();schedule();
});
by('search-clear').addEventListener('click',()=>{
 search.value='';page=0;search.focus();schedule();
});
search.addEventListener('input',()=>{page=0;syncControls();schedule(95);});

/* ==========================================================================
   Signature Optical Lens Hover Wave + Motion Playback (Always Active!)
   ========================================================================== */
let hoverJob=null,hoverProbe=0;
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
 const cells=new Map();
 for(const tile of grid.querySelectorAll('[data-icon]')){
  cells.set(tile,[tile.offsetLeft+tile.offsetWidth/2,tile.offsetTop+tile.offsetHeight/2,Math.max(tile.offsetWidth,tile.offsetHeight)]);
 }
 lensLayout={width,cells};return cells;
}
function updateLens(center){
 if(viewMode!=='lens'){clearLens();return;}
 const cells=readLensLayout(),origin=cells.get(center);
 if(!origin){clearLens();return;}
 const [cx,cy,wide]=origin,radius=wide*2.4;
 const dark=root.dataset.theme==='dark';
 const near=new Map();
 const base=dark?[244,245,247]:[36,31,27];
 const accent=dark?[242,130,90]:[200,90,50];
 for(const [tile,[x,y]] of cells){
  if(tile===center)continue;
  const f=1-Math.hypot(x-cx,y-cy)/radius;
  if(f<=0.08)continue;
  const smooth=f*f*(3-2*f);
  const scale=1+.38*smooth;
  if(scale<1.02)continue;
  const mix=Math.min(.82,smooth*1.08);
  const ink=base.map((v,i)=>Math.round(v+(accent[i]-v)*mix));
  near.set(tile,[scale.toFixed(3),'rgb('+ink.join(',')+')']);
 }
 for(const tile of lensNeighbors)if(!near.has(tile))resetNeighbor(tile);
 for(const [tile,[scale,color]] of near){
  tile.style.setProperty('--lens-scale',scale);
  tile.style.setProperty('--lens-color',color);
  tile.dataset.lensNeighbor='true';
 }
 lensNeighbors=new Set(near.keys());
}
function stopHover(keepLens=false,animateBack=false){
 if(!hoverJob)return;
 const job=hoverJob;hoverJob=null;
 cancelAnimationFrame(hoverProbe);hoverProbe=0;
 delete job.card.dataset.hoverPreview;
 if(!keepLens)clearLens();
 hideHud();
 if(job.card.isConnected){
  if(job.markup)job.art.innerHTML=job.still;
  if(animateBack&&!reduced?.matches&&job.slot.animate){
   const backFrom=viewMode==='lens'?(52/24):(38/26);
   job.slot.getAnimations?.().forEach(a=>a.cancel());
   job.slot.animate([{transform:`translate3d(0,0,0) scale(${backFrom})`},{transform:'translate3d(0,0,0) scale(1)'}],{duration:170,easing:'cubic-bezier(.22,.8,.28,1)'});
  }
 }
}
function playHoverOnce(job){
 if(job!==hoverJob)return;
 if(!job.card.isConnected||document.hidden||reduced?.matches){stopHover();return;}
 job.art.innerHTML=job.markup;
}
function hoverCandidate(event){
 if(event.pointerType==='touch'||event.buttons||document.hidden)return;
 const card=event.target.closest?.('[data-icon]');
 if(!card||!grid.contains(card))return;
 if(hoverJob?.card===card){hoverJob.x=event.clientX;hoverJob.y=event.clientY;return;}
 const item=pageItems.get(card.dataset.icon),slot=card.querySelector('.glyph');
 if(!item||!slot)return;
 const prevCard=hoverJob?.card;
 stopHover(true,false);
 if(reduced?.matches)return;
 const m=motionsOf(item)[0];
 let art=slot.querySelector('.glyph-art');
 const still=art?.innerHTML??vector(item);
 if(!art){art=createGlyphArt(slot,still);applyGlyphFit(art,measureGlyph(art,item.key));}
 const markup=m?motionVector(m,item):null;
 const job={card,slot,art,still,markup,motion:m,x:event.clientX,y:event.clientY};
 hoverJob=job;
 const preScale=Number(card.style.getPropertyValue('--lens-scale'))||1;
 resetNeighbor(card);
 card.dataset.hoverPreview='true';
 if(viewMode==='lens')updateLens(card);
 if(slot.animate){
  const fromScale=viewMode==='lens'?(24*preScale/52):(26/38);
  slot.getAnimations?.().forEach(a=>a.cancel());
  slot.animate([{transform:`translate3d(0,0,0) scale(${fromScale})`},{transform:'translate3d(0,0,0) scale(1)'}],{duration:200,easing:'cubic-bezier(.22,.8,.28,1)'});
 }
 if(prevCard&&prevCard!==card&&prevCard.isConnected&&viewMode==='lens'){
  const prevSlot=prevCard.querySelector('.glyph');
  const nextScale=Number(prevCard.style.getPropertyValue('--lens-scale'))||1;
  if(prevSlot?.animate){
   prevSlot.getAnimations?.().forEach(a=>a.cancel());
   prevSlot.animate([{transform:`translate3d(0,0,0) scale(${52/24})`},{transform:`translate3d(0,0,0) scale(${nextScale})`}],{duration:190,easing:'cubic-bezier(.22,.8,.28,1)'});
  }
 }
 showHud(item,Boolean(m));
 slot.dataset.loaded='true';slot.classList.remove('skeleton');
 observer?.unobserve(card);
 if(markup)playHoverOnce(job);
}
grid.addEventListener('pointerover',hoverCandidate);
grid.addEventListener('pointermove',hoverCandidate,{passive:true});
grid.addEventListener('pointerout',event=>{
 if(hoverJob?.card.contains(event.target)&&!hoverJob.card.contains(event.relatedTarget)){
  const next=event.relatedTarget?.closest?.('[data-icon]');
  if(!next||!grid.contains(next))stopHover(false,true);
 }
});
grid.addEventListener('pointercancel',()=>stopHover(false,true));
function checkHoverPosition(){
 if(!hoverJob||hoverProbe)return;
 hoverProbe=requestAnimationFrame(()=>{
  hoverProbe=0;
  if(hoverJob&&!hoverJob.card.contains(document.elementFromPoint(hoverJob.x,hoverJob.y)))stopHover();
 });
}
addEventListener('scroll',checkHoverPosition,{passive:true,capture:true});
addEventListener('resize',()=>{lensLayout=null;checkHoverPosition();if(hoverJob&&viewMode==='lens')updateLens(hoverJob.card);},{passive:true});
addEventListener('blur',stopHover);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopHover();});

/* ==========================================================================
   Clipboard Helper
   ========================================================================== */
async function copyText(value,toastMsg){
 try{await navigator.clipboard.writeText(value);showToast(toastMsg);return true;}catch{}
 const previous=document.activeElement,tmp=document.createElement('textarea');
 tmp.readOnly=true;tmp.style.cssText='position:fixed;inset:0 auto auto 0;opacity:0;pointer-events:none';
 tmp.value=value;document.body.append(tmp);tmp.focus({preventScroll:true});tmp.select();
 let ok=false;try{ok=document.execCommand('copy');}catch{}finally{tmp.remove();}
 previous?.focus?.({preventScroll:true});
 if(ok){showToast(toastMsg);return true;}
 showToast('请展开代码框手动按 Ctrl+C 复制');
 return false;
}

/* ==========================================================================
   Floating Architectural Inspector Sheet
   ========================================================================== */
const detail=by('detail'),backdrop=by('inspector-backdrop');
const mode=by('motion-mode'),motionChoice=by('motion-choice'),pauseMotion=by('motion-pause'),visual=by('visual');
const stageBox=by('stage-box'),contextPreview=by('context-preview');
let detailOpen=false,activeMotion=null,detailMotions=[],detailPaused=false,detailRaw='',detailTrigger=null;
let appearance={size:112,stroke:null,color:null,turns:0,flipX:false,flipY:false,background:'grid'};
let outputMode='raw',codeFormat='svg',showFavorites=false,showCode=false,showKeylines=false;

function categoryOf(x){
 if(groups.has(x.group))return x.group;
 return (motionForKey.get(x.key)??[]).find(m=>groups.has(m.category))?.category??'old';
}
function gatherCategory(id){
 if(!groups.has(id))return [];
 const g=groupChunk(id);
 const variants=(g.variants??[]).map(x=>({key:'variants/'+id+'/'+x[0],id:x[0],label:x[1],group:id,style:x[2],action:'plain',variant:x}));
 return [...variants,...plainItems(g,true),...extraItems(g),...(id==='search'?approvedSearch('all'):[])];
}
function findFavorite([key,id,group]){
 if(pageItems.has(key))return pageItems.get(key);
 if(group!=='old')return gatherCategory(group).find(x=>x.key===key);
 for(let i=0;i<Math.ceil(oldCount/blockSize);i++){const match=oldChunk(i).find(b=>b[0]===id);if(match)return itemOld(match);}
}
function paintSelected(){
 const key=detailOpen?picked?.key:null;
 for(const tile of grid.querySelectorAll('[data-icon]')){
  const selected=tile.dataset.icon===key;
  if(selected)tile.dataset.inspected='true';else if(tile.dataset.inspected)delete tile.dataset.inspected;
  tile.querySelector('.tile-open')?.setAttribute('aria-expanded',String(selected));
 }
}
function renderRelated(){
 by('related-label').textContent=showFavorites?'已收藏的图标':'相关图标';
 by('show-favorites').textContent=showFavorites?'看相关':'我的收藏'+(favorites.size?' '+favorites.size:'');
 by('show-favorites').setAttribute('aria-pressed',String(showFavorites));
 const area=by('related');area.replaceChildren();
 let candidates;
 if(showFavorites)candidates=[...favorites.values()].reverse().map(findFavorite).filter(Boolean).slice(0,12);
 else{
  const category=categoryOf(picked);
  const terms=x=>x.toLowerCase().split(/[-/]/).filter(t=>t.length>1&&!['plain','solid','line','outline'].includes(t));
  const lookup=new Set(terms(picked.id));
  const pool=category==='old'?[...pageItems.values()].filter(x=>terms(x.id).some(t=>lookup.has(t))):gatherCategory(category);
  const score=x=>terms(x.id).reduce((n,t)=>n+(lookup.has(t)?8:0),0)+(x.action==='plain'?1:0)+((x.style??'line')!==(picked.style??'line')?1:0);
  const unique=new Map(pool.filter(x=>x.key!==picked.key).map(x=>[x.key,x]));
  candidates=[...unique.values()].sort((a,b)=>score(b)-score(a)).slice(0,6);
 }
 if(!candidates.length){
  const hint=document.createElement('p');
  hint.textContent=showFavorites?'点击右上角星标收藏常用图标。':'暂无同类图标。';
  area.append(hint);return;
 }
 for(const x of candidates){
  const button=document.createElement('button');
  button.type='button';button.className='inspect-icon inspect-related-choice';
  button.title=x.label+' · '+x.id;button.setAttribute('aria-label','查看 '+button.title);
  button.innerHTML=vector(x);
  button.addEventListener('click',()=>openDetail(x,null,true));
  area.append(button);
 }
}
function renderFavorite(){
 const saved=favorites.has(picked.key),button=by('favorite');
 button.setAttribute('aria-pressed',String(saved));
 button.title=saved?'取消收藏':'收藏图标';
 button.setAttribute('aria-label',button.title);
 syncFavBadges();
}

function applyStrokeToDoc(s,targetStroke){
 if(targetStroke===null||targetStroke===undefined)return;
 const rootStroke=s.getAttribute('stroke');
 if(rootStroke==='none'||!rootStroke)return;
 const orig=Number(s.getAttribute('stroke-width'))||1.8;
 const ratio=targetStroke/orig;
 s.setAttribute('stroke-width',fmtStroke(targetStroke));
 for(const el of s.querySelectorAll('[stroke-width]')){
  const inner=Number(el.getAttribute('stroke-width'));
  if(Number.isFinite(inner)&&inner>0)el.setAttribute('stroke-width',fmtStroke(inner*ratio));
 }
}
function quickStrokeSvg(raw,stroke){
 if(stroke===null||stroke===undefined)return raw;
 try{
  const doc=new DOMParser().parseFromString(raw,'image/svg+xml'),s=doc.documentElement;
  if(s.localName!=='svg')return raw;
  applyStrokeToDoc(s,stroke);
  return new XMLSerializer().serializeToString(s);
 }catch{return raw;}
}
function styledSvg(raw,preview=false,overrideSize=null,inheritColor=false){
 const doc=new DOMParser().parseFromString(raw,'image/svg+xml'),s=doc.documentElement;
 if(s.localName!=='svg')throw new Error('Invalid SVG');
 const box=(s.getAttribute('viewBox')||'0 0 24 24').trim().split(/[\s,]+/).map(Number);
 if(box.length!==4||!box.every(Number.isFinite)||box[2]<=0||box[3]<=0)throw new Error('Invalid viewBox');
 const [x,y,w,h]=box,cx=x+w/2,cy=y+h/2;
 if(!s.hasAttribute('viewBox'))s.setAttribute('viewBox',box.join(' '));
 const targetSize=overrideSize??appearance.size;
 const scale=targetSize/Math.max(w,h);
 s.setAttribute('width',String(+(w*scale).toFixed(3)));
 s.setAttribute('height',String(+(h*scale).toFixed(3)));
 if(appearance.stroke!==null)applyStrokeToDoc(s,appearance.stroke);
 if(!inheritColor&&(appearance.color||preview)){
  const defaultInk=appearance.background==='dark'||(appearance.background==='grid'&&root.dataset.theme==='dark')?'#f4f5f7':'#241f1b';
  s.setAttribute('color',appearance.color??defaultInk);
 }
 if(appearance.turns||appearance.flipX||appearance.flipY){
  const g=doc.createElementNS('http://www.w3.org/2000/svg','g');
  g.setAttribute('transform',`translate(${cx} ${cy}) scale(${appearance.flipX?-1:1} ${appearance.flipY?-1:1}) rotate(${appearance.turns*90}) translate(${-cx} ${-cy})`);
  for(const child of [...s.children])if(!['title','desc','metadata','style','defs'].includes(child.localName))g.append(child);
  s.append(g);
 }
 return new XMLSerializer().serializeToString(s);
}
function exportSvg(){return outputMode==='raw'?detailRaw:styledSvg(detailRaw);}
function toJSX(svg){
 return svg
  .replace(/\bclass=/g,'className=')
  .replace(/\b(stroke-width|stroke-linecap|stroke-linejoin|stroke-dasharray|stroke-dashoffset|stroke-miterlimit|stroke-opacity|fill-rule|clip-rule|fill-opacity|stop-color|stop-opacity|vector-effect)=/g,
   (_,a)=>a.replace(/-([a-z])/g,(__,c)=>c.toUpperCase())+'=');
}
function toVue(svg){return `<template>\n  ${svg}\n</template>`;}
function toDataUrl(svg){
 const compact=svg.replace(/\s+/g,' ').replace(/>\s+</g,'><').trim();
 return `url("data:image/svg+xml,${encodeURIComponent(compact)}")`;
}
function exportFormatted(){
 const svg=exportSvg();
 if(codeFormat==='jsx')return toJSX(svg);
 if(codeFormat==='vue')return toVue(svg);
 if(codeFormat==='css')return toDataUrl(svg);
 return svg;
}
function highlightCode(str){
 const safe=esc(str);
 if(codeFormat==='css')return '<span class="tok-tag">url</span>(<span class="tok-val">'+safe.slice(4,-1)+'</span>)';
 return safe.replace(/(&lt;\/?[a-zA-Z0-9:-]+)([\s\S]*?)(\/?&gt;)/g,(_,open,attrs,close)=>{
  const coloredAttrs=attrs.replace(/([a-zA-Z0-9:-]+)=(&quot;.*?&quot;)/g,'<span class="tok-attr">$1</span>=<span class="tok-val">$2</span>');
  return '<span class="tok-tag">'+open+'</span>'+coloredAttrs+'<span class="tok-tag">'+close+'</span>';
 });
}
function paintCode(){
 by('code-box').hidden=!showCode;
 by('show-code').setAttribute('aria-expanded',String(showCode));
 by('show-code').textContent=showCode?'收起代码':'查看代码';
 if(showCode)by('code-view').innerHTML=highlightCode(exportFormatted());
}
function renderExportMode(){
 for(const b of detail.querySelectorAll('[data-export-mode]'))b.setAttribute('aria-pressed',String(b.dataset.exportMode===outputMode));
 for(const b of detail.querySelectorAll('[data-code-format]'))b.setAttribute('aria-pressed',String(b.dataset.codeFormat===codeFormat));
 const fmtLabel={svg:'SVG',jsx:'JSX',vue:'Vue',css:'DataURL'}[codeFormat];
 const verLabel=outputMode==='raw'?'原始':'样式';
 by('copy-label').textContent=`复制${verLabel} ${fmtLabel}`;
 paintCode();
}
function updatePause(){
 pauseMotion.hidden=!activeMotion;
 pauseMotion.disabled=!!reduced?.matches;
 pauseMotion.textContent=detailPaused?'继续播放':'暂停';
 pauseMotion.setAttribute('aria-pressed',String(detailPaused));
 visual.classList.toggle('paused-preview',detailPaused);
 contextPreview.classList.toggle('paused-preview',detailPaused);
}
function paintAppearance(){
 by('icon-size').value=appearance.size;
 by('size-value').value=appearance.size+' px';
 const headerTag=detailRaw.slice(0,detailRaw.indexOf('>')+1);
 const hasStroke=/\bstroke="(?!none")/.test(headerTag);
 by('stroke-row').hidden=!hasStroke;
 const nativeStroke=Number(headerTag.match(/\bstroke-width="([^"]+)"/)?.[1])||1.8;
 by('icon-stroke').value=appearance.stroke??nativeStroke;
 by('stroke-value').value=appearance.stroke!==null?fmtStroke(appearance.stroke)+' px':'默认';
 const col=appearance.color??'#141413';
 by('icon-color').value=col;
 by('color-chip-swatch').style.background=col;
 by('color-chip-hex').textContent=appearance.color?appearance.color.toUpperCase():'自选';
 by('rotation-value').value=appearance.turns*90+'°';
 by('flip-x').setAttribute('aria-pressed',String(appearance.flipX));
 by('flip-y').setAttribute('aria-pressed',String(appearance.flipY));
 for(const b of detail.querySelectorAll('[data-preset-color]'))b.setAttribute('aria-pressed',String((b.dataset.presetColor||null)===appearance.color));
 for(const b of detail.querySelectorAll('[data-backdrop-choice]'))b.setAttribute('aria-pressed',String(b.dataset.backdropChoice===appearance.background));

 const isCtx=appearance.background==='context';
 visual.hidden=isCtx;
 contextPreview.hidden=!isCtx;
 by('toggle-keylines').hidden=isCtx;
 stageBox.dataset.keylines=String(!isCtx&&showKeylines);

 if(isCtx){
  const ctxPx=Math.round(12+((appearance.size-24)/152)*22);
  contextPreview.style.setProperty('--ctx-size',ctxPx+'px');
  if(appearance.color){
   contextPreview.style.setProperty('--ctx-ink',appearance.color);
   contextPreview.style.setProperty('--ctx-accent',appearance.color);
  }else{
   contextPreview.style.removeProperty('--ctx-ink');
   contextPreview.style.removeProperty('--ctx-accent');
  }
  const ctxSvg=styledSvg(detailRaw,false,ctxPx,true);
  for(const slot of contextPreview.querySelectorAll('[data-ctx-slot]'))slot.innerHTML=ctxSvg;
  by('ctx-chip-name').textContent=picked?.label??'图标';
 }else{
  visual.dataset.backdrop=appearance.background;
  visual.innerHTML=styledSvg(detailRaw,true);
 }
 updatePause();paintCode();
}
function updateStepButtons(){
 const idx=picked?pageOrder.findIndex(x=>x.key===picked.key):-1;
 by('nav-prev-icon').disabled=idx<=0;
 by('nav-next-icon').disabled=idx===-1||idx>=pageOrder.length-1;
}
function paintDetail(){
 const dynamic=!!activeMotion;
 by('name').textContent=picked.label;
 by('slug').textContent=dynamic?'animated/'+activeMotion.id:picked.key;
 by('detail-style').textContent=styleName[dynamic?(activeMotion.style??picked.style??'line'):(picked.style??'line')];
 by('detail-motion-tag').hidden=!detailMotions.length;
 const description=dynamic?activeMotion.zh+' · '+activeMotion.description+(reduced?.matches?'（系统已减少动态）':''):'';
 by('motion-description').hidden=!description;
 by('motion-description').textContent=description;
 mode.textContent=dynamic?'切回静态':'播放动效';
 mode.setAttribute('aria-pressed',String(dynamic));
 detailRaw=dynamic?motionVector(activeMotion,picked):vector(picked);
 paintAppearance();renderExportMode();renderFavorite();updateStepButtons();
}
function openDetail(item,trigger,inside=false){
 stopHover();lensLayout=null;
 if(trigger)detailTrigger=trigger;
 picked=item;
 const candidates=motionForKey.get(item.key)??[];
 detailMotions=candidates.filter(m=>!groups.has(item.group)||m.category===item.group);
 if(!detailMotions.length)detailMotions=candidates;
 detailPaused=false;
 appearance.stroke=globalStroke;
 if(globalStroke!==null)outputMode='styled';
 activeMotion=detailMotions.length&&(current==='motion'||motionOnly)&&!reduced?.matches?detailMotions[0]:null;
 by('motion-controls').hidden=!detailMotions.length;
 motionChoice.replaceChildren(...detailMotions.map(x=>new Option(x.zh,x.id)));
 motionChoice.hidden=detailMotions.length<2;
 const category=categoryOf(item);
 by('detail-category').hidden=!groups.has(category);
 by('detail-category').textContent=groups.has(category)?'分类：'+groups.get(category).zh:'';
 detailOpen=true;
 detail.classList.add('open');detail.setAttribute('aria-hidden','false');
 backdrop.classList.add('open');
 paintSelected();paintDetail();renderRelated();
 if(!inside)detail.querySelector('.inspector-scroll').scrollTop=0;
 by('name').focus({preventScroll:true});
}
function closeDetail(restore=true){
 if(!detailOpen)return;
 detailOpen=false;
 detail.classList.remove('open');detail.setAttribute('aria-hidden','true');
 backdrop.classList.remove('open');
 visual.replaceChildren();picked=null;activeMotion=null;detailRaw='';paintSelected();
 if(restore)(detailTrigger?.isConnected?detailTrigger:search).focus({preventScroll:true});
 detailTrigger=null;
}
function stepDetail(delta){
 if(!detailOpen||!picked)return;
 const idx=pageOrder.findIndex(x=>x.key===picked.key);
 const next=pageOrder[idx+delta];
 if(next)openDetail(next,null,true);
}

grid.addEventListener('click',e=>{
 const quick=e.target.closest('[data-quick-copy]');
 if(quick){
  e.stopPropagation();
  const tile=quick.closest('[data-icon]'),item=tile&&pageItems.get(tile.dataset.icon);
  if(item){
   const svg=quickStrokeSvg(vector(item),globalStroke);
   const suffix=globalStroke!==null?` (粗细 ${fmtStroke(globalStroke)})`:'';
   void copyText(svg,`已复制「${item.label}」SVG${suffix}`);
  }
  return;
 }
 const button=e.target.closest('[data-open-icon]');
 const tile=button?.closest('[data-icon]'),item=tile&&pageItems.get(tile.dataset.icon);
 if(item)openDetail(item,button);
});

by('close-detail').addEventListener('click',()=>closeDetail());
backdrop.addEventListener('click',()=>closeDetail());
by('nav-prev-icon').addEventListener('click',()=>stepDetail(-1));
by('nav-next-icon').addEventListener('click',()=>stepDetail(1));
by('toggle-keylines').addEventListener('click',()=>{
 showKeylines=!showKeylines;
 by('toggle-keylines').setAttribute('aria-pressed',String(showKeylines));
 stageBox.dataset.keylines=String(showKeylines&&appearance.background!=='context');
});
by('detail-category').addEventListener('click',()=>{
 if(!picked)return;
 const category=categoryOf(picked);if(!groups.has(category))return;
 closeDetail(false);setGroup(category);ensureActiveSectionVisible(true);topResults();schedule();
});
mode.addEventListener('click',()=>{
 if(!picked||!detailMotions.length)return;
 activeMotion=activeMotion?null:detailMotions.find(x=>x.id===motionChoice.value)??detailMotions[0];
 detailPaused=false;paintDetail();
});
motionChoice.addEventListener('change',()=>{
 if(!picked)return;
 activeMotion=detailMotions.find(x=>x.id===motionChoice.value)??detailMotions[0];
 detailPaused=false;paintDetail();
});
pauseMotion.addEventListener('click',()=>{if(activeMotion){detailPaused=!detailPaused;updatePause();}});
reduced?.addEventListener('change',()=>{stopHover();if(picked)paintDetail();});

by('favorite').addEventListener('click',()=>{
 if(!picked)return;
 const added=!favorites.has(picked.key);
 if(!added)favorites.delete(picked.key);
 else{
  if(favorites.size>=100){showToast('最多收藏 100 枚图标');return;}
  favorites.set(picked.key,[picked.key,picked.id,picked.group]);
 }
 saveFavorites();renderFavorite();renderRelated();
 showToast(added?`已收藏「${picked.label}」`:`已取消收藏「${picked.label}」`);
 if(current==='favorites')schedule();
});
by('show-favorites').addEventListener('click',()=>{showFavorites=!showFavorites;renderRelated();});

function tweak(change,affectsExport=true){
 Object.assign(appearance,change);
 if(affectsExport){outputMode='styled';renderExportMode();}
 paintAppearance();
}
by('icon-size').addEventListener('input',e=>tweak({size:Number(e.target.value)}));
by('icon-stroke').addEventListener('input',e=>tweak({stroke:Number(e.target.value)}));
by('icon-color').addEventListener('input',e=>tweak({color:e.target.value}));
for(const b of detail.querySelectorAll('[data-preset-color]'))b.addEventListener('click',()=>tweak({color:b.dataset.presetColor||null}));
for(const b of detail.querySelectorAll('[data-backdrop-choice]'))b.addEventListener('click',()=>tweak({background:b.dataset.backdropChoice},false));
by('rotate-icon').addEventListener('click',()=>tweak({turns:(appearance.turns+1)%4}));
by('flip-x').addEventListener('click',()=>tweak({flipX:!appearance.flipX}));
by('flip-y').addEventListener('click',()=>tweak({flipY:!appearance.flipY}));
by('reset-appearance').addEventListener('click',()=>{
 tweak({size:112,stroke:null,color:null,turns:0,flipX:false,flipY:false,background:'grid'},false);
 outputMode='raw';renderExportMode();showToast('已还原默认样式');
});
for(const b of detail.querySelectorAll('[data-export-mode]'))b.addEventListener('click',()=>{outputMode=b.dataset.exportMode;renderExportMode();});
for(const b of detail.querySelectorAll('[data-code-format]'))b.addEventListener('click',()=>{codeFormat=b.dataset.codeFormat;renderExportMode();});
by('show-code').addEventListener('click',()=>{showCode=!showCode;paintCode();});
by('copy').addEventListener('click',()=>{
 if(!picked)return;
 const fmtLabel={svg:'SVG',jsx:'JSX',vue:'Vue',css:'DataURL'}[codeFormat];
 void copyText(exportFormatted(),`已复制「${picked.label}」${fmtLabel}`);
});
by('copy-id').addEventListener('click',()=>{
 if(!picked)return;
 const id=activeMotion?'animated/'+activeMotion.id:picked.key;
 void copyText(id,`已复制 ID：${id}`);
});
by('download').addEventListener('click',()=>{
 if(!picked)return;
 const u=URL.createObjectURL(new Blob([exportSvg()],{type:'image/svg+xml;charset=utf-8'})),a=document.createElement('a');
 a.href=u;a.download=(activeMotion?'animated/'+activeMotion.id:picked.key).replaceAll('/','--')+(outputMode==='styled'?'-styled':'')+'.svg';
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);
 showToast(`已下载「${picked.label}」.svg`);
});

document.addEventListener('keydown',e=>{
 const tag=document.activeElement?.tagName;
 const typing=tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT';
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){
  e.preventDefault();search.focus();search.select();return;
 }
 if(!typing&&e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!e.altKey){
  e.preventDefault();search.focus();search.select();return;
 }
 if(e.key==='Escape'){
  if(detailOpen){e.preventDefault();closeDetail();return;}
  if(nav.classList.contains('drawer-open')){e.preventDefault();closeMobileNav();return;}
  if(document.activeElement===search&&search.value){e.preventDefault();search.value='';page=0;schedule();}
  return;
 }
 if(detailOpen&&!typing){
  if(e.key==='ArrowLeft'){e.preventDefault();stepDetail(-1);}
  else if(e.key==='ArrowRight'){e.preventDefault();stepDetail(1);}
 }
});

applyGlobalStroke(globalStroke,false);
setGroup('');schedule();
