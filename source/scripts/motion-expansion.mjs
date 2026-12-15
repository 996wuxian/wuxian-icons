import {withWorkflowVariants,workflowGroups} from './workflow-icons.mjs';
import {wxSoftDirection,wxSoftDirectionVariant} from './soft-direction.mjs';
import {authoredInk} from './ink-motion.mjs';
import {compilePairedGeometry} from './paired-motion.mjs';
import {opening} from './expansion-layout.mjs';
import {wxRoundSVG} from './round-svg.mjs';
import {wxSubject} from './redrawn-subjects.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {collectCommon} from './curation.mjs';
import {svgFor} from './expansion-layout.mjs';
import {svgPlain} from './plain-layout.mjs';
import {svgReadable} from './readable-layout.mjs';

const read=f=>JSON.parse(fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'));
// Modes are picked by function, not round-robined by row. Motion never replaces
// the static reference, adds a status badge, or edits its original SVG.
const defaults=Object.freeze({
 arrows:'travel','arrows-action':'travel',astronomy:'orbit',building:'arrive',business:'progress',call:'signal',
 devices:'wake',faces:'express',files:'scan',folders:'unfold',food:'settle',hands:'gesture',home:'wake',
 it:'scan',like:'express',list:'sequence',map:'locate',medicine:'breathe',messages:'speak',
 money:'progress',nature:'sway',notes:'write',notifications:'ring',parts:'orbit',school:'sequence',
 search:'seek',security:'secure',settings:'adjust',shopping:'settle',sports:'spring','text-formatting':'sequence',
 time:'tick',tools:'work',ui:'unfold',users:'arrive',video:'play',weather:'drift',
});
function recipe(group,title,slug,action=''){
 const s=slug+' '+title, test=r=>r.test(s);
 if(/^(warn|alert|error|invalid|cancel|fail|remove|delete|blocked)$/.test(action)||test(/failed|retry|urgent|warning|alert|error|异常|失败|紧急/))return 'warn';
 if(/^(check|done|approve|success|complete|verified)$/.test(action)||test(/approval|verified|delivered|check-success|核验成功|验证成功|已送达|已处理/))return 'confirm';
 if(/^(offline|mute|silent|disabled|unavailable)$/.test(action)||test(/muted|silent|do-not-disturb|静音|禁用|免打扰/))return 'muted';
 if(test(/maximize|restore-window|layout-sidebar|对角展开|对角收拢|双列看板/))return 'unfold';
 if(/^(download|upload|send|forward|back|reply|export|import)$/.test(action)||test(/arrow|chevron|direction|旋转|收拢|展开箭头|下载|上传|发送|转发/)){
  if(!test(/rotate|spin|旋转/))return 'travel';
 }
 if(test(/rotat|spin|refresh|orbit|gear|settings|沙漏|刷新|转动|运转/))return 'orbit';
 if(test(/tick|time|countdown|clock|timer|倒计时|计时|秒表/) && group!=='search')return 'tick';
 if(test(/scan|capture|analy|detect|barcode|终端排查|识别|扫/) || /^(scan|inspect|filter)$/.test(action))return 'scan';
 if(test(/voice|wave|typing|speak|音轨|转录|语音|输入中/))return 'speak';
 if(test(/broadcast|wifi|radio|antenna|signal|信号|广播/))return 'signal';
 if(test(/alarm|bell|ring|chime|响铃|来电/))return 'ring';
 if(test(/map-pin|location|waypoint|地标|定位/))return 'locate';
 if(test(/lock|vault|shield|保险|加密|密钥/))return 'secure';
 if(test(/list|column|rows-|sequence|timeline|目录|清单|逐行|排序|列表|队列|步骤/))return 'sequence';
 if(test(/layer|stack|batch|copy|多份|叠放|批量|复制/))return 'stack';
 if(test(/folder|drawer|window|窗|文件夹|抽屉/))return 'unfold';
 if(test(/paint|pencil|pen-|stylus|书写|铅笔|标注|荧光/))return 'write';
 if(test(/cart|inbox|book|deliver|arrival|入库|收货|到达/))return 'arrive';
 if(test(/play|start-video|record|播放|录像/))return 'play';
 if(test(/sun|moon|cloud|meteor|leaf|seed|光照|漂流|落叶|升起/))return group==='astronomy'?'orbit':group==='nature'?'sway':'drift';
 if(test(/trend|chart|stats|增长|账|金额|统计/))return 'progress';
 return defaults[group];
}
const oldSemantics={
 development:'it','version control':'it',database:'it',logic:'it',commerce:'shopping','e-commerce':'shopping',currencies:'money',business:'business',charts:'business',
 health:'medicine',transport:'map',vehicles:'map',map:'map',location:'map',
 interface:'ui',layout:'ui',system:'settings',shapes:'ui',status:'ui',navigation:'arrows',arrows:'arrows',
 document:'files',files:'files',communication:'messages',text:'text-formatting',photography:'video',media:'video',
 devices:'devices',computers:'devices',electrical:'parts',design:'tools',gestures:'hands',faces:'faces',mood:'faces',people:'users',
 time:'time',security:'security',weather:'weather',nature:'nature',animals:'nature',food:'food',education:'school',math:'school',
 home:'home',laundry:'home',sport:'sports',games:'sports',buildings:'building',zodiac:'astronomy',badges:'like',
};
function motionData(key,title,category,file,svg,action,used,semantic=category){
 const slug=key.split('/').at(-1);
 let id='in-'+category+'-'+slug;
 if(used.has(id))id='in-'+category+'-'+key.split('/')[0]+'-'+slug;
 assert.ok(!used.has(id),id);used.add(id);
 const mode=semantic==='identity'?'identity':(recipe(semantic,title,slug,action)??'sequence');
 const style=/\bfill="currentColor"\s+stroke="none"/.test(svg.slice(0,svg.indexOf('>')))||slug.endsWith('-solid')||/^search-solid-/.test(slug)?'solid':'line';
 const item=compilePairedGeometry({id,zh:title+' · '+(style==='solid'?'动态面性':'动态线性'),category,baseSlug:slug,staticFile:file,style,recipe:mode},svg,title);
 item.description=item.timeline==='workflow-motion'?'局部动作对应实际操作，播完可重播。':(item.timeline==='fill-reveal'?'面性轮廓渐显，保留图形原本的镂空。':item.timeline==='identity-reveal'?'整体显现，保持标志的形状。':'分段描边，静态轮廓保持原样。')+(item.finite?' 播完可重播。':' 处理中的部分持续循环。');
 return [item,{category,key,file,title,style,extra:false}];
}
export function activeMotionCatalog(){
 const rows=read('scripts/motion-icons.json'),links=read('scripts/motion-links.json');
 // Keep existing curated motion IDs and choreography, but use the fixed contours.
 const alerts=rows.find(x=>x.id==='error-nudge'), lift=rows.find(x=>x.id==='arrows-chevrons-up-lift'), play=rows.find(x=>x.id==='play-pulse');
 alerts.body='<g class="wxm-error-nudge-shake"><g transform="translate(.4 .4) scale(.9667)">'+wxSoftDirection['alert-triangle']+'</g></g>';
 alerts.css=alerts.css.replace(/1.25px/g,'.95px');
 lift.body='<g class="wxm-arrows-chevrons-up-lift-main"><g transform="translate(1.5 1.5) scale(.875)" stroke-width="2.04">'+wxSoftDirection['chevrons-up']+'</g></g>';
 play.body='<g class="wxm-play-pulse-main">'+wxSoftDirection['player-play']+'</g>';
 play.description='圆角播放键朝播放方向轻点，回到原轮廓。';
 play.css='.wxm-play-pulse-main{animation:wxm-play-pulse 550ms cubic-bezier(.25,.7,.3,1) both}@keyframes wxm-play-pulse{0%{transform:translateX(0)}40%{transform:translateX(1.35px)}100%{transform:translateX(0)}}';
 play.finite=true;
 const reserved=new Set(Object.values(links).map(x=>x.key)), used=new Set(rows.map(x=>x.id));
 const groups=read('scripts/expansion-bases.json').groups, badges=read('scripts/expansion-bases.json').badges;
 const refined=read('scripts/readable-data.json').groups,variants=withWorkflowVariants(read('scripts/variants-data.json')),guide=read('scripts/status-guide.json');
 const tallies={};
 function add(g,key,title,file,svg,action='',semantic=g.id){
  if(reserved.has(key))return;
  assert.ok(/^<svg [\s\S]+<\/svg>$/.test(svg),key);
  const [item,link]=motionData(key,title,g.id,file,svg,action,used,semantic);
  reserved.add(key);rows.push(item);links[item.id]=link;tallies[g.id]=(tallies[g.id]??0)+1;
 }
 for(const g of [...groups,...workflowGroups]){
  for(const [slug,title,style,kind,svg] of variants[g.id])add(g,'variants/'+g.id+'/'+slug,title,'icons/variants/'+g.id+'/'+slug+'.svg',wxSoftDirectionVariant(slug,svg),kind==='status'?slug.split('-').at(-1):'');
  if(refined[g.id]){
   for(const r of refined[g.id].plain.filter(x=>!x.exactOnly))add(g,'refined/'+g.id+'/'+r.slug,r.label,'icons/refined/'+g.id+'/'+r.slug+'.svg',svgReadable(r));
  }else{
   for(const r of g.plainBases)add(g,g.id+'/'+r[0]+'-plain',r[1],'icons/expansion/'+g.id+'/'+r[0]+'-plain.svg',svgPlain(g,r));
  }
  for(const [i,k] of collectCommon(g,guide[g.id])){
   const r=g.bases[i],slug=r[0]+'-'+k,p=refined[g.id]?.statuses[slug];
   if(p)add(g,'refined/'+g.id+'/'+slug,p.label,'icons/refined/'+g.id+'/'+slug+'.svg',svgReadable(p),k);
   else add(g,g.id+'/'+slug,r[1]+' · '+badges[k][0],'icons/expansion/'+g.id+'/'+slug+'.svg',svgFor(g,r,badges[k]),k);
  }
 }
 const old=read('catalog.json');
 const original={id:'original'};
 for(const v of old){
  if(reserved.has(v.name))continue;
  const source=wxRoundSVG(opening+wxSubject(v.name,v.body)+'</svg>',v.name);
  const semantic=/(^brand-|^logo-)/.test(v.name)?'identity':oldSemantics[String(v.category).toLowerCase()]??'ui';
  add(original,v.name,v.zh||v.name,'icons/'+v.name+'.svg',source,'',semantic);
 }
 const search={id:'search'};
 for(const p of read('scripts/search-proof.json')){
  add(search,'families/search/'+p.name,p.state,'icons/families/search/'+p.name+'.svg',p.svg.trim());
 }
 for(const r of refined.search.plain.filter(x=>x.exactOnly)){
  add(search,'refined/search/'+r.slug,r.label,'icons/refined/search/'+r.slug+'.svg',svgReadable(r));
 }
 return {rows:rows.map(authoredInk),links,tallies};
}
