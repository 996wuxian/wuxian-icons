import {workflowGroups,withWorkflowVariants,workflowAliases} from './workflow-icons.mjs';
import {withPlainExtensions,plainExtensionAliases} from './plain-extensions.mjs';
import {wxSoftDirectionVariant} from './soft-direction.mjs';
import {activeMotionCatalog} from './motion-expansion.mjs';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const read=x=>JSON.parse(fs.readFileSync(x,'utf8'));
const old=read('data/catalog.json'),a=read('data/search-aliases.json'),m=read('data/search-metadata.json'),exp=read('data/expansion-bases.json');
exp.groups.push(...workflowGroups);
const searchProof=read('data/search-proof.json');
const variants=Object.fromEntries(
 Object.entries(withPlainExtensions(withWorkflowVariants(read('data/variants-data.json'))))
  .map(([g,rows])=>[g,rows.map(([id,label,style,kind,svg])=>[id,label,style,kind,wxSoftDirectionVariant(id,svg)])])
);
const refined=read('data/readable-data.json').groups;
const countPlain=(id,plainBases)=>refined[id]?refined[id].plain.filter(x=>!x.exactOnly).length:plainBases.length;
const {rows: motion,links: motionLinks}=activeMotionCatalog();
const generated=m=>['stroke-reveal','fill-reveal','identity-reveal','workflow-motion'].includes(m.timeline);
const extras=new Map(exp.groups.map(g=>[g.id,new Map()]));
const oldBy=new Map(old.map(x=>[x.name,x]));
for(const p of Object.values(motionLinks))if(p.extra){
 const x=oldBy.get(p.key);if(!x)throw new Error('Missing static pair: '+p.key);
 extras.get(p.category).set(p.key,[x.name,x.zh??p.title,x.body]);
}
const block=120,legacy=old.map(i=>[i.name,i.zh??'',i.body,a.terms?.[i.name]??[],i.tags??m[i.name]?.tags??[]]);
const node=(id,data)=>'<script id="'+id+'" type="application/json">'+JSON.stringify(data).replaceAll('<','\\u003c')+'</script>';
const chunks=[];
for(let i=0;i<legacy.length;i+=block)chunks.push(node('legacy-'+i/block,legacy.slice(i,i+block)));
for(const g of exp.groups)chunks.push(node('chunk-'+g.id,{head:g.head,plainBases:g.plainBases,refined:refined[g.id]?{plain:refined[g.id].plain}:null,variants:variants[g.id],motionExtras:[...extras.get(g.id).values()]}));
for(const g of exp.groups)chunks.push(node('motion-chunk-'+g.id,Object.fromEntries(motion.filter(m=>m.category===g.id&&!generated(m)).map(x=>[x.id,x]))));
const variantCounts=id=>{const rows=variants[id];return {line:rows.filter(x=>x[2]==='line').length,solid:rows.filter(x=>x[2]==='solid').length};};
const variantAliases={...workflowAliases,...plainExtensionAliases};
const meta={workflowAliases:variantAliases,oldCount:old.length,oldBlockSize:block,motion:motion.map(m=>({id:m.id,zh:m.zh,category:m.category,description:m.description,finite:m.finite,...(generated(m)?{baseSlug:m.baseSlug,style:m.style,recipe:m.recipe,compile:true}:{})})),motionLinks,searchProof,groups:exp.groups.map(({id,en,zh,plainBases})=>({id,en,zh,variantCounts:variantCounts(id),count:countPlain(id,plainBases)+variants[id].length+extras.get(id).size,extraCount:extras.get(id).size,plainCount:countPlain(id,plainBases)}))};
const layout=fs.readFileSync('scripts/expansion-layout.mjs','utf8').replace(/^import .*\n/gm,'').replace(/^export /gm,'');
const plain=fs.readFileSync('scripts/plain-layout.mjs','utf8').replace(/^import .*\n/gm,'').replace(/^export /gm,'');
const ink=fs.readFileSync('scripts/ink-motion.mjs','utf8').replace(/^export /gm,'');
const paired=fs.readFileSync('scripts/paired-motion.mjs','utf8').replace(/^import .*\n/gm,'').replace(/^export /gm,'');
const motionLayout=fs.readFileSync('scripts/motion-layout.mjs','utf8').replace(/^import .*\n/gm,'').replace(/^export /gm,'');
const readableLayout=fs.readFileSync('scripts/readable-layout.mjs','utf8').replace(/^import .*\n/gm,'').replace(/^export /gm,'');
const tails=fs.readFileSync('scripts/round-tails.mjs','utf8').replace(/^export /gm,'');
const rounding=fs.readFileSync('scripts/round-svg.mjs','utf8').replace(/^import .*\n/gm,'').replace(/^export /gm,'');
const softDirection=fs.readFileSync('scripts/soft-direction.mjs','utf8').replace(/^import .*\n/gm,'').replace(/^export /gm,'');
const subjects=fs.readFileSync('scripts/redrawn-subjects.mjs','utf8').replace(/^import .*\n/gm,'').replace(/^export /gm,'');
const runtime=fs.readFileSync('site-src/gallery.js','utf8');
const template=fs.readFileSync('site-src/index.html.tpl','utf8');
// Both assets are embedded so file:// previews need no neighboring files.
const brandLogo='data:image/svg+xml;base64,'+fs.readFileSync('brand/wuxian-icons-logo.svg').toString('base64');
const faviconIco='data:image/x-icon;base64,'+fs.readFileSync('brand/favicon.ico').toString('base64');

const placeholder='<div class="tile loading-card" aria-hidden="true"><span class="glyph skeleton"></span></div>';
const html=template.replace('%%BRAND_LOGO%%',()=>brandLogo).replace('%%FAVICON_ICO%%',()=>faviconIco).replace('%%SKELETON%%',()=>placeholder.repeat(24)).replace('%%CHUNKS%%',()=>[node('icon-meta',meta),...chunks].join('\n')).replace('%%LAYOUT%%',()=>tails+'\n'+rounding+'\n'+softDirection+'\n'+subjects+'\n'+layout+'\n'+plain+'\n'+ink+'\n'+paired+'\n'+motionLayout+'\n'+readableLayout).replace('%%RUNTIME%%',()=>runtime);
fs.writeFileSync(process.argv[2]??'docs/index.html',html+'\n<!--\n'+fs.readFileSync('LICENSE-TABLER','utf8')+'\n-->\n');
