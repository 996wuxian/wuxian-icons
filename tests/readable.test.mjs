import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const p=JSON.parse(fs.readFileSync('refined-index.json'));
assert.equal(p.length,63);assert.equal(new Set(p.map(x=>x.category)).size,11);
for(const x of p){
 const api=require('wuxian-outline-icons/refined/'+x.category);
 const svg=fs.readFileSync(require.resolve('wuxian-outline-icons/'+x.file),'utf8').trim();
 assert.equal(api.getIcon(x.slug),svg,x.file);
 assert.ok(!svg.includes('translate(6.4 6.4)'),x.file);
 assert.ok(x.slug.endsWith('-plain'),x.slug);
}
const echo=require('wuxian-outline-icons/families/search').getIcon('search-outline-joined-plain');
assert.equal(require('wuxian-outline-icons/refined/search').getIcon('search-plain'),echo);
console.log('All 63 pure single-subject refined SVGs match category exports; approved thin search base is preserved.');
