import {workflowGroups} from './workflow-icons.mjs';
import {activeMotionCatalog} from './motion-expansion.mjs';
import {mkdirSync,writeFileSync,rmSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {svgMotion} from './motion-layout.mjs';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const {rows}=activeMotionCatalog();
assert.ok(rows.length>5000,'unexpectedly low motion count: '+rows.length);
const animated={};const index=[];
rmSync('icons/animated',{recursive:true,force:true});
mkdirSync('icons/animated',{recursive:true});
mkdirSync('dist',{recursive:true});
const file=(name,text)=>writeFileSync(name,text+'\n');
for(const m of rows){
 assert.match(m.id,/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/);
 assert.ok(!animated[m.id],m.id);
 assert.ok(typeof m.zh==='string'&&m.zh&&typeof m.description==='string'&&m.description,m.id);
 assert.ok(!/<(?:script|foreignObject|image|a|use|style|iframe|animate|set)\b|\bon[a-z]+\s*=|\bhref\s*=|url\s*\(/i.test(m.body.replace(/url\(#wxm-[a-z0-9-]+\)/g,'')),m.id);
 assert.ok(!/<|&|@import|url\s*\(|expression\s*\(|javascript:|\\/i.test(m.css),m.id);
 assert.match(m.css,/@(?:-webkit-)?keyframes\s+wxm-/);
 animated[m.id]=svgMotion(m);index.push({id:m.id,zh:m.zh,description:m.description,file:'icons/animated/'+m.id+'.svg',category:m.category??null,baseSlug:m.baseSlug??null,staticFile:m.staticFile,style:m.style??'line',recipe:m.recipe??null,timeline:m.timeline??null,finite:m.finite??null,source:m.origin??'original'});
 file('icons/animated/'+m.id+'.svg',animated[m.id]);
}
assert.ok(rows.every(m=>existsSync('icons/animated/'+m.id+'.svg')));
const counts=new Map();for(const m of rows)if(m.category)counts.set(m.category,(counts.get(m.category)??0)+1);
assert.equal(counts.size,38+workflowGroups.length);assert.ok([...counts.values()].every(n=>n>=2));
const x=JSON.stringify(animated);
file('dist/animated.js','export const icons=Object.freeze('+x+');\nexport const getIcon=slug=>Object.hasOwn(icons,slug)?icons[slug]:undefined;\nexport default icons;');
file('dist/animated.cjs','const icons=Object.freeze('+x+');\nexports.icons=icons;exports.getIcon=slug=>Object.hasOwn(icons,slug)?icons[slug]:undefined;exports.default=icons;');
const declarations='export declare const icons: Readonly<Partial<Record<string,string>>>;\nexport declare function getIcon(slug:string): string|undefined;';
file('dist/animated.d.ts',declarations+'\nexport default icons;');
file('dist/animated.d.cts',declarations);
file('animated-index.json',JSON.stringify(index));
rmSync('dist/animated',{recursive:true,force:true});
mkdirSync('dist/animated',{recursive:true});
for(const category of counts.keys()){
 const items=index.filter(x=>x.category===category);
 const record=JSON.stringify(Object.fromEntries(items.map(x=>[x.id,animated[x.id]])));
 const stem='dist/animated/'+category;
 file(stem+'.js','export const icons=Object.freeze('+record+');\nexport const getIcon=slug=>Object.hasOwn(icons,slug)?icons[slug]:undefined;\nexport default icons;');
 file(stem+'.cjs','const icons=Object.freeze('+record+');\nconst getIcon=slug=>Object.hasOwn(icons,slug)?icons[slug]:undefined;\nmodule.exports={icons,getIcon,default:icons};');
 file(stem+'.d.ts',declarations+'\nexport default icons;');file(stem+'.d.cts',declarations);
}
file('recommended-status.json',JSON.stringify({total:0,groups:[]}));
console.log('Built and checked '+rows.length+' paired, standalone CSS-animated stateless SVGs.');
