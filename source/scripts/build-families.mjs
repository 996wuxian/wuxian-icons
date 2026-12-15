import {workflowCount,workflowGroups} from './workflow-icons.mjs';
import {activeMotionCatalog} from './motion-expansion.mjs';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {familyVariants,svgFamily,familyId} from './family-layout.mjs';
import {svgMotion} from './motion-layout.mjs';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const read=x=>JSON.parse(fs.readFileSync(x,'utf8'));
const data=read('scripts/family-data.json'), legacy=activeMotionCatalog().rows, proof=read('scripts/search-proof.json');
assert.equal(proof.length,49);
assert.equal(data.families.length,37);assert.equal(legacy.length,(6363+workflowCount));
const put=(p,v)=>fs.writeFileSync(p,v+'\n');
const declarations='export declare const icons: Readonly<Partial<Record<string,string>>>;\nexport declare function getIcon(slug:string): string|undefined;';
function module(dir,stem,map){
 const json=JSON.stringify(map);
 put(dir+'/'+stem+'.js','export const icons=Object.freeze('+json+');\nexport const getIcon=slug=>Object.hasOwn(icons,slug)?icons[slug]:undefined;\nexport default icons;');
 put(dir+'/'+stem+'.cjs','const icons=Object.freeze('+json+');\nexports.icons=icons;exports.getIcon=slug=>Object.hasOwn(icons,slug)?icons[slug]:undefined;exports.default=icons;');
 put(dir+'/'+stem+'.d.ts',declarations+'\nexport default icons;');put(dir+'/'+stem+'.d.cts',declarations);
}
fs.mkdirSync('dist/families',{recursive:true});
fs.mkdirSync('icons/animated',{recursive:true});
const animation=Object.fromEntries(legacy.map(x=>[x.id,svgMotion(x)]));
const index=legacy.map(m=>({id:m.id,zh:m.zh,description:m.description,file:'icons/animated/'+m.id+'.svg',category:m.category??null,baseSlug:m.baseSlug??null,staticFile:m.staticFile,style:m.style??'line',recipe:m.recipe??null,timeline:m.timeline??null,finite:m.finite??null,source:m.origin??'original'}));
const out={version:'2.4.0',families:[]}, shapes=new Set(), searchProof=[];
for(const f of data.families){
 const dist='icons/families/'+f.id, items=[], selection={};
 assert.ok(f.slot.length===3 && f.slot.every(Number.isFinite),f.id);
 for(const body of [f.outline,f.solid])assert.ok(!/<(?:script|foreignObject|image|a|use|style|iframe|animate|set)\b|\bon[a-z]+\s*=|\bhref\s*=|url\s*\(/i.test(body),f.id);
 assert.equal(f.states.length,12);
 fs.mkdirSync(dist,{recursive:true});
 for(const x of familyVariants(f,'all','static')){
  const name=x.style+'-'+x.state, raw=svgFamily(f,x,data.marks);
  const hash=createHash('sha256').update(raw.replaceAll(/family-[a-z0-9-]+-m/g,'mask')).digest('hex');
  if(shapes.has(hash))throw Error('Identical new SVG: '+f.id+'/'+name);
  shapes.add(hash);
  put(dist+'/'+name+'.svg',raw);
  items.push({id:name,label:x.label,style:x.style,state:x.state,file:dist+'/'+name+'.svg'});
  selection[name]=raw;
 }
 const moving=[];
 for(const x of familyVariants(f,'all','motion')){
  const name=familyId(x), raw=svgFamily(f,x,data.marks);
  assert.ok(!animation[name]&&raw.includes('@keyframes'),name);
  animation[name]=raw;
  const row={id:name,zh:f.zh+' · '+x.label,description:'图标族 '+(x.style==='line'?'线性':'面性')+' SVG，'+x.label+'动效。',category:f.id,style:x.style,state:x.state,source:'original',file:'icons/animated/'+name+'.svg'};
  put(row.file,raw);index.push(row);moving.push(row);
 }
 assert.equal(items.length,32);assert.equal(moving.length,16);
 if(f.id==='search')for(const p of proof){
  assert.match(p.name,/^search-(?:outline|solid)-[a-z-]+$/);
  assert.ok(['line','solid'].includes(p.style)&&!selection[p.name],p.name);
  assert.ok(!/<(?:script|foreignObject|image|a|use|style|iframe|animate|set)\b|\bon[a-z]+\s*=|\bhref\s*=/i.test(p.svg),p.name);
  const file=dist+'/'+p.name+'.svg';
  fs.writeFileSync(file,p.svg);
  selection[p.name]=p.svg.trim();
  searchProof.push({id:p.name,style:p.style,profile:p.profile,state:p.state,base:p.base,file});
 }
 module('dist/families',f.id,selection);
 out.families.push({id:f.id,zh:f.zh,static:items,animated:moving});
}
assert.equal(shapes.size,1184);assert.equal(index.length,(6955+workflowCount));assert.equal(fs.readdirSync('icons/animated').filter(x=>x.endsWith('.svg')).length,(6955+workflowCount));
module('dist','animated',animation);
put('animated-index.json',JSON.stringify(index));put('family-index.json',JSON.stringify({...out,searchProof}));put('search-proof-index.json',JSON.stringify(searchProof));
console.log('Original families: 37 × (32 static + 16 animated), animated catalog '+(6955+workflowCount)+'.');
