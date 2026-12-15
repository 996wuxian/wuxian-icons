import {wxSubject} from './redrawn-subjects.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {collectCommon} from './curation.mjs';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const read=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const choices=read('scripts/readable-choices.json'), marks=read('scripts/readable-marks.json'), exp=read('scripts/expansion-bases.json'), approved=read('scripts/search-proof.json');
const guide=read('scripts/status-guide.json');
const role={
 search:'<circle cx="10" cy="10" r="6"/><path d="m14.4 14.4 5.3 5.3"/>',
 notifications:wxSubject('bell',''),
 call:'<path d="M4.8 3.8c-2 1.9-.4 6.5 3.1 10 3.6 3.6 8.1 5 10 3.1l2.6-2.5-5-3-2 2a15 15 0 0 1-5-5l2-2-3-5Z"/>',
 files:wxSubject('file',marks.file.body),folders:wxSubject('folder',marks.folder.body),like:marks.heart.body,users:marks.user.body,messages:wxSubject('message-circle',marks.message.body),
 list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
 notes:'<path d="M5 3h14v13l-5 5H5zm9 18v-5h5M8 7h8m-8 4h6"/>',
 settings:'<path d="M5 3v18m7-18v18m7-18v18M2 8h6m1 8h6m1-6h6"/>'
};
const easy={
 notifications:{clock:'定时提醒',calendar:'日程提醒',mail:'邮件提醒','message-circle':'消息提醒',volume:'声音提醒',heart:'关注提醒',notification:'应用通知'},
 search:{photo:'搜索图片',user:'搜索用户',file:'搜索文件',folder:'搜索文件夹',mail:'搜索邮件',message:'搜索消息','map-pin':'搜索地点',clock:'搜索时间',video:'搜索视频',music:'搜索音乐',tag:'搜索标签',code:'搜索代码'},
 call:{headset:'耳机通话','device-mobile':'手机通话',microphone:'通话麦克风',video:'视频通话',clock:'通话记录',wifi:'网络通话'},
 folders:{file:'文件目录',user:'个人文件夹',photo:'照片文件夹',music:'音乐文件夹',video:'视频文件夹',download:'下载文件夹',cloud:'云端文件夹',code:'代码文件夹'}
};
const native={
 search:['search'], notifications:['bell','notification'], call:['phone','device-mobile'],files:['file','file-text','files','file-stack','file-pencil','file-info','file-zip','file-chart','file-spreadsheet','file-music','file-type-pdf','file-type-doc','file-type-xls'],
 folders:['folder','folder-open','folders','folder-root','folder-symlink'],like:['heart','hearts','star','bookmark','sparkles','crown','bolt','flame'],
 list:['list','checklist','list-numbers','list-letters','list-details','list-tree','filter','sort-ascending','sort-descending','reorder'],
 messages:['message-circle','message','messages','mail','mailbox','send','quote','at'],notes:['note','notes','notebook','pencil','bookmark','eraser','quote','typography'],
 settings:['settings'],users:['user','users','address-book','badge','login']
};
const remap={'map-pin':'pin',microphone:'mic','message-circle':'message','device-battery':'battery','file-text':'file','user-circle':'user',headphones:'headphones',folders:'folder'};
const data={groups:{},plainTotal:0,statusTotal:0};
for(const g of exp.groups){
 const names=choices[g.id];if(!names)continue;
 const by=new Map(g.plainBases.map(b=>[b[0],b]));
 const simplified=b=>wxSubject(b[0],marks[remap[b[0]]??b[0]]?.body??b[2]);
 const plain=[];
 for(const n of names){
  if(!by.has(n))continue;
  const b=by.get(n), label=easy[g.id]?.[n]??b[1], slug=n+'-plain';
  const record={slug,label,body:simplified(b),mark:native[g.id]?.includes(n)?null:role[g.id]};
  if(g.id==='search'&&n==='search'){
   record.exact=approved.find(x=>x.name==='search-outline-joined-plain').svg;
   record.exactOnly=true;
  }
  plain.push(record);
 }
 assert.ok(plain.length>=8,g.id+' too few basic topics');
 const statuses={};
 for(const [i,a] of collectCommon(g,guide[g.id])){
  const b=g.bases[i], slug=b[0]+'-'+a, label=(easy[g.id]?.[b[0]]??b[1])+' · '+exp.badges[a][0];
  statuses[slug]={slug,label,body:simplified(b),mark:'<path d="'+exp.badges[a][1]+'"/>'};
 }
 data.groups[g.id]={plain,statuses};
 data.plainTotal+=plain.length;data.statusTotal+=Object.keys(statuses).length;
}
assert.equal(Object.keys(data.groups).length,11);
fs.writeFileSync('scripts/readable-data.json',JSON.stringify(data)+'\n');
console.log('Refined:',data.plainTotal,'plain and',data.statusTotal,'statuses.');
