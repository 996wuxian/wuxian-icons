import fs from 'node:fs';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {plainBody} from './plain-layout.mjs';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const read=path=>JSON.parse(fs.readFileSync(path,'utf8'));
const expansion=read('scripts/expansion-bases.json');
const choices=read('scripts/category-motion-guide.json');
const legacy=read('scripts/motion-legacy.json');
const effects={
 nudge:['2.5s','0%,45%,100%{transform:translate(0,0)}14%{transform:translateX(-1.25px)}27%{transform:translateX(1.25px)}35%{transform:translateX(-.45px)}'],
 lift:['3s','0%,63%,100%{transform:translateY(0)}27%{transform:translateY(-2.2px)}43%{transform:translateY(-1.25px)}'],
 pop:['2.7s','0%,56%,100%{transform:scale(1)}15%{transform:scale(1.14)}29%{transform:scale(.96)}39%{transform:scale(1.035)}'],
 tilt:['3.2s','0%,63%,100%{transform:rotate(0)}22%{transform:rotate(-12deg)}42%{transform:rotate(7deg)}'],
 spin:['3.7s','0%,9%{transform:rotate(0)}65%,100%{transform:rotate(360deg)}'],
 swing:['2.8s','0%,67%,100%{transform:rotate(0)}14%{transform:rotate(-14deg)}28%{transform:rotate(12deg)}42%{transform:rotate(-7deg)}53%{transform:rotate(5deg)}'],
 breathe:['3s','0%,100%{transform:scale(.95);opacity:1}42%{transform:scale(1.065);opacity:.58}'],
 scan:['2.85s','0%,100%{opacity:1}35%{opacity:.74}'],
 spark:['3s','0%,69%,100%{transform:scale(1)}27%{transform:scale(1.09)}'],
 wave:['3s','0%,100%{transform:translate(0,0)}25%{transform:translate(-1.1px,-1.25px)}47%{transform:translate(1.05px,.4px)}69%{transform:translate(.45px,-.6px)}'],
 blink:['3.7s','0%,36%,49%,58%,100%{transform:scaleY(1)}41%,44%{transform:scaleY(.28)}52%,54%{transform:scaleY(.44)}'],
 step:['2.8s','0%,65%,100%{transform:translate(0,0)}23%,39%{transform:translate(DX,DY)}']
};
const accent={
 scan:['<path d="M4 5h16" stroke-width="1.25"/>','0%,7%,94%,100%{transform:translateY(0);opacity:0}20%{transform:translateY(2px);opacity:.8}62%{transform:translateY(13px);opacity:.76}74%{transform:translateY(15px);opacity:0}'],
 spark:['<path d="M19.5 2.2v4m-2-2h4" stroke-width="1.25"/>','0%,60%,100%{opacity:0;transform:scale(.3)}20%,33%{opacity:.95;transform:scale(1)}43%{opacity:.3;transform:scale(.8)}']
};
function delta(base){
 let dx=/left|back|west/.test(base)?-2.2:/right|forward|east/.test(base)?2.2:0;
 let dy=/up|north|upload/.test(base)?-2.2:/down|south|download/.test(base)?2.2:0;
 return [(dx===0&&dy===0?1.9:dx)+'px',dy+'px'];
}
function render(group,entry){
 const item=group.plainBases.find(x=>x[0]===entry.base)??group.bases.find(x=>x[0]===entry.base);
 assert.ok(item,group.id+' '+entry.base);assert.ok(effects[entry.effect],entry.effect);
 const id=group.id+'-'+entry.base+'-'+entry.effect,cs='wxm-'+id;
 const [duration,key]=effects[entry.effect], [dx,dy]=delta(entry.base);
 const frames=key.replace('DX',dx).replace('DY',dy);
 const main=plainBody(group,item);
 const extra=accent[entry.effect];
 const origin=entry.effect==='swing'?'12px 5px':'12px 12px';
 let body='<g class="'+cs+'-main"><g transform="translate(2 2) scale(.8333)">'+main+'</g></g>';
 let css='.'+cs+'-main{transform-origin:'+origin+';animation:'+cs+'-move '+duration+' ease-in-out infinite}@keyframes '+cs+'-move{'+frames+'}';
 if(extra){
  body+='<g class="'+cs+'-accent">'+extra[0]+'</g>';
  css+='.'+cs+'-accent{transform-origin:19.5px 4.2px;animation:'+cs+'-hint '+duration+' ease-in-out infinite}@keyframes '+cs+'-hint{'+extra[1]+'}';
 }
 return {id,zh:entry.zh,description:entry.description,body,css,category:group.id,origin:'tabler@3.59.0+motion',baseSlug:entry.base,effect:entry.effect};
}
const out=[...legacy];
for(const g of expansion.groups){
 const rows=choices[g.id];assert.ok(Array.isArray(rows)&&rows.length===2,g.id+' requires 2 records');
 assert.notEqual(rows[0].base,rows[1].base,g.id);
 for(const x of rows)out.push(render(g,x));
}
assert.equal(out.length,98);assert.equal(new Set(out.map(x=>x.id)).size,98);
fs.writeFileSync('scripts/motion-icons.json',JSON.stringify(out,null,1)+'\n');
console.log('Generated 74 category animations; 98 animated SVGs total.');
