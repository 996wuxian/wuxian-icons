import fs from 'node:fs';
import { messageWorkflows } from './message-workflows.mjs';
import { solidExtras } from './solid-extras.mjs';
const combined={};
for (const [file,key] of [['catalog','catalogIdeas'],['core','coreIdeas'],['qa','qaIdeas']]) {
 const data=(await import('./'+file+'.mjs'))[key];
 for (const [id,rows] of Object.entries(data)) {
  if (Object.hasOwn(combined,id)) throw Error('Repeated category '+id);
  combined[id]=rows;
 }
}
for (const [id,rows] of Object.entries(messageWorkflows))combined[id]=[...combined[id],...rows];
fs.writeFileSync(process.argv[2],JSON.stringify({combined,solidExtras}));
