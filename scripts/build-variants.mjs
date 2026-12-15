import {withWorkflowVariants,workflowGroups} from './workflow-icons.mjs';
import {withPlainExtensions} from './plain-extensions.mjs';
import {wxSoftDirectionVariant} from './soft-direction.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const variants=withPlainExtensions(withWorkflowVariants(read('data/variants-data.json')));
const groups=[...read('data/expansion-bases.json').groups,...workflowGroups];
const put=(path,value)=>fs.writeFileSync(path,value+'\n');
fs.mkdirSync('dist/variants',{recursive:true});
const index=[];
const declarations='export declare const icons: Readonly<Partial<Record<string,string>>>;\nexport declare function getIcon(slug:string):string|undefined;\nexport default icons;';
for(const {id,en,zh} of groups){
 const rows=variants[id],icons=Object.create(null),items=[];
 assert.ok(rows?.length>=16,id);
 const folder='icons/variants/'+id;
 fs.rmSync(folder,{recursive:true,force:true});
 fs.mkdirSync(folder,{recursive:true});
 for(const [slug,label,style,kind,svg] of rows){
  const finalSvg=wxSoftDirectionVariant(slug,svg);
  assert.match(slug,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.ok(label&&['line','solid'].includes(style)&&kind==='plain',id+'/'+slug);
  assert.ok(!Object.hasOwn(icons,slug),id+'/'+slug);
  assert.match(svg,/^<svg [\s\S]+<\/svg>$/);
  assert.ok(!/<(?:script|foreignObject|iframe|image|style|a|use|animate|set)\b|\bon[a-z]+\s*=|\bhref\s*=/i.test(svg),slug);
  const file=folder+'/'+slug+'.svg';
  icons[slug]=finalSvg;put(file,finalSvg);items.push({slug,label,style,kind,file});
 }
 const js=JSON.stringify(icons),stem='dist/variants/'+id;
 put(stem+'.js','export const icons=Object.freeze('+js+');\nexport const getIcon=slug=>Object.hasOwn(icons,slug)?icons[slug]:undefined;\nexport default icons;');
 put(stem+'.cjs','const icons=Object.freeze('+js+');\nconst getIcon=slug=>Object.hasOwn(icons,slug)?icons[slug]:undefined;\nmodule.exports={icons,getIcon,default:icons};');
 put(stem+'.d.ts',declarations);put(stem+'.d.cts',declarations);
 if(workflowGroups.some(g=>g.id===id)){
  fs.mkdirSync('dist/categories',{recursive:true});
  put('dist/categories/'+id+'.js','export {icons,getIcon,default} from "../variants/'+id+'.js";');
  put('dist/categories/'+id+'.cjs','module.exports=require("../variants/'+id+'.cjs");');
  for(const suffix of ['ts','cts'])put('dist/categories/'+id+'.d.'+suffix,declarations);
 }
 index.push({id,en,zh,items});
}
assert.equal(index.length,37+workflowGroups.length);
put('variants-index.json',JSON.stringify(index,null,2));
console.log('Built '+index.reduce((n,g)=>n+g.items.length,0)+' stateless variants across '+index.length+' groups.');
