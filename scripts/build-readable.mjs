import fs from 'node:fs';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {svgReadable} from './readable-layout.mjs';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const data=JSON.parse(fs.readFileSync('data/readable-data.json'));
const index=[];
fs.mkdirSync('dist/refined',{recursive:true});
const put=(file,x)=>fs.writeFileSync(file,x+'\n');
for(const [id,g] of Object.entries(data.groups)){
 const dir='icons/refined/'+id;
 fs.rmSync(dir,{recursive:true,force:true});
 fs.mkdirSync(dir,{recursive:true});
 const entries={};
 for(const e of g.plain){
  assert.match(e.slug,/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/);
  const svg=svgReadable(e);
  assert.ok(!/<(?:script|foreignObject|image|a|use|style|iframe|animate|set)\b|\bon[a-z]+\s*=|\bhref\s*=/i.test(svg),e.slug);
  const path=dir+'/'+e.slug+'.svg';
  assert.ok(!entries[e.slug],path);
  entries[e.slug]=svg;put(path,svg);
  index.push({category:id,slug:e.slug,label:e.label,file:path,exactOnly:e.exactOnly??false});
 }
 const json=JSON.stringify(entries);
 const ds='export declare const icons: Readonly<Partial<Record<string,string>>>;\nexport declare function getIcon(slug:string): string | undefined;';
 put('dist/refined/'+id+'.js','export const icons=Object.freeze('+json+');\nexport const getIcon=slug=>Object.hasOwn(icons,slug)?icons[slug]:undefined;\nexport default icons;');
 put('dist/refined/'+id+'.cjs','const icons=Object.freeze('+json+');\nexports.icons=icons;exports.getIcon=slug=>Object.hasOwn(icons,slug)?icons[slug]:undefined;exports.default=icons;');
 put('dist/refined/'+id+'.d.ts',ds+'\nexport default icons;');put('dist/refined/'+id+'.d.cts',ds);
}
assert.equal(index.length,data.plainTotal);
put('refined-index.json',JSON.stringify(index));
console.log('Built',index.length,'clean stateless refined SVGs in 11 groups.');
