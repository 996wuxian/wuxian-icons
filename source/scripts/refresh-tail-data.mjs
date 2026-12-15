import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {wxApplyTailProfiles} from './round-tails.mjs';
import {wxRoundSVG} from './round-svg.mjs';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const files=['scripts/variant-sources/core.mjs','scripts/variant-sources/message-workflows.mjs','scripts/variant-sources/solid-extras.mjs'];
for(const f of files){const a=fs.readFileSync(f,'utf8'),b=wxApplyTailProfiles(a);if(a!==b)fs.writeFileSync(f,b);}

const path='scripts/variants-data.json',data=JSON.parse(fs.readFileSync(path,'utf8'));
const related=new Set(['messages','like','notes','nature','map','files','folders','notifications','security']);
let count=0;
for(const [group,rows] of Object.entries(data))for(const row of rows){
 const prior=row[4];let svg=wxApplyTailProfiles(prior);
 if(related.has(group)&&!/(?:^|-)(?:send|arrow|forward|route|north|sign|chevron|compass|pointer|triangle|link|split)(?:$|-)/.test(row[0])){
  svg=wxRoundSVG(svg,group+' / '+row[0]);
 }
 if(svg!==prior){row[4]=svg;count++;}
}
fs.writeFileSync(path,JSON.stringify(data)+'\n');
console.log('Softened '+count+' variant contours.');
