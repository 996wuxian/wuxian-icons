import {withWorkflowVariants} from './workflow-icons.mjs';
import {withPlainExtensions} from './plain-extensions.mjs';
import {wxSoftDirectionVariant} from './soft-direction.mjs';
import {mkdirSync,writeFileSync,readFileSync,readdirSync,rmSync} from 'node:fs';
import { fileURLToPath } from 'node:url';
import { svgPlain } from './plain-layout.mjs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const catalog=JSON.parse(readFileSync('data/expansion-bases.json','utf8'));
const packageJson=JSON.parse(readFileSync('package.json','utf8'));
const variants=withPlainExtensions(withWorkflowVariants(JSON.parse(readFileSync('data/variants-data.json','utf8'))));
assert.equal(catalog.version,packageJson.version);
assert.equal(catalog.groups.length,37);
mkdirSync('dist/categories',{recursive:true});
const meta={version:packageJson.version,source:catalog.baseVersion,groups:[],total:0};
const names=new Set(),bodies=new Set();
const put=(f,s)=>writeFileSync(f,s+'\n');
for(const g of catalog.groups){
 const dir='icons/expansion/'+g.id;
 rmSync(dir,{recursive:true,force:true});
 mkdirSync(dir,{recursive:true});
 const plain=g.plainBases;
 assert.equal(plain.length,40,g.id+' plain count');
 const js=[];
 const group={id:g.id,en:g.en,zh:g.zh,count:0,stateCount:0,plainCount:plain.length,head:g.headSlug,actions:[],plainBases:plain.map(x=>[x[0],x[1]])};
 for(const b of plain){
  assert.match(b[0],/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/);
  const slug=b[0]+'-plain',file=dir+'/'+slug+'.svg',svg=svgPlain(g,b);
  const sig=createHash('sha256').update(svg.replace(/[\s,]+/g,'')).digest('base64url');
  assert.ok(!names.has(file)&&!bodies.has(sig),'duplicate vector geometry: '+file);
  names.add(file);bodies.add(sig);put(file,svg);js.push([slug,svg]);group.count++;
 }
 assert.equal(group.count,40,g.id);
 assert.equal(readdirSync(dir).filter(x=>x.endsWith('.svg')).length,40,g.id+' directory count');
 const app=variants[g.id].map(([id,label,style,kind,svg])=>[id,label,style,kind,wxSoftDirectionVariant(id,svg)]);
 const existing=new Set(js.map(x=>x[0]));
 for(const v of app)assert.ok(!existing.has(v[0]),g.id+' already exports '+v[0]);
 const rec=JSON.stringify(Object.fromEntries([...js,...app.map(v=>[v[0],v[4]])]));
 put('dist/categories/'+g.id+'.js','export const icons=Object.freeze('+rec+');\nexport const getIcon=slug=>Object.hasOwn(icons,slug)?icons[slug]:undefined;\nexport default icons;');
 put('dist/categories/'+g.id+'.cjs','const icons=Object.freeze('+rec+');\nconst getIcon=slug=>Object.hasOwn(icons,slug)?icons[slug]:undefined;\nexports.icons=icons;exports.getIcon=getIcon;exports.default=icons;');
 const ds='export declare const icons: Readonly<Partial<Record<string,string>>>;\nexport declare function getIcon(slug: string): string | undefined;\n';
 put('dist/categories/'+g.id+'.d.ts',ds+'export default icons;');
 put('dist/categories/'+g.id+'.d.cts',ds);
 meta.total+=group.count;meta.groups.push(group);
}
assert.equal(meta.total,1480);
put('expansion-index.json',JSON.stringify(meta));
console.log('Built 37 categories, 1480 clean stateless expansion SVGs.');
