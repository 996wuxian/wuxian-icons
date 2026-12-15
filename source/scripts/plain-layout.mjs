import {wxSubject} from './redrawn-subjects.mjs';
import {wxRoundSVG} from './round-svg.mjs';
const cases={
 search:['<circle cx="10.4" cy="10.4" r="7.3"/><path d="m16 16 4.8 4.8"/>',6.4,6.4,.335],
 files:['<path d="M6 3h8l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm8 0v5h4"/>',7.15,10.1,.36],
 folders:['<path d="M4 5h5l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 1-2Z"/>',7.45,9.4,.38],
 like:['<path d="M12 20 5 13c-5-5 1.5-11 7-5 5.5-6 12 0 7 5z"/>',9.1,10,.25],
 notes:['<path d="m4 5 15 0a1 1 0 0 1 1 1v11l-4 4H5a1 1 0 0 1-1-1V5Zm12 16v-4h4M7 3v4m5-4v4m5-4v4"/>',7.16,9.4,.37],
 list:['<path d="M6 6h4M6 12h4M6 18h4M3 6h.01M3 12h.01M3 18h.01"/>',12.25,7.2,.40],
 notifications:['<path d="M6 10a6 6 0 0 1 12 0v3l2 4H4l2-4Zm4 10q2 2 4 0"/>',8.6,6.9,.29],
 messages:['<path d="M21 11a8 8 0 0 1-8 8H4l1.5-3.3A8 8 0 1 1 21 11Z"/>',8.1,6.75,.37],
 settings:['<path d="m10 3-.8 2.4-2.2 1.2-2.5-.4-2 3.4 1.7 2v2.5l-1.7 2 2 3.4 2.5-.4 2.2 1.2.8 2.4h4l.8-2.4 2.2-1.2 2.5.4 2-3.4-1.7-2v-2.5l1.7-2-2-3.4-2.5.4-2.2-1.2L14 3Z"/>',8.0,8.5,.34],
 users:['<path d="M10 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3.5 12H2v-1.5a4.5 4.5 0 0 1 4.5-4.5h2A4.5 4.5 0 0 1 13 17.5V19"/>',13,6.1,.34],
 call:['<path d="M4 4c-.7 1-.9 2.7 0 5 1.2 3.3 4.8 6.8 8.2 8a4.7 4.7 0 0 0 4.6-.6l1-1.3-4.3-2.4-1.2 1.4c-2.2-.9-3.9-2.7-4.8-4.9l1.1-1.4L6.8 3.8Z"/>',12.4,3.25,.37]
};
export function plainBody(group,item){
 const body=group.id==='ui'&&item[0]==='bell'
  ? '<path d="M12 3.65c3.1 0 5.2 2.33 5.2 5.57v1.08c0 1.79.64 3.1 1.65 4.48.83 1.14.25 2.48-1.17 2.48H6.32c-1.42 0-2-1.34-1.17-2.48C6.16 13.4 6.8 12.09 6.8 10.3V9.22c0-3.24 2.1-5.57 5.2-5.57Z"/><path d="M10.6 19.88q1.4 1.55 2.8 0"/>'
  : wxSubject(item[0],item[2]);
 if(item[4]||!cases[group.id])return '<g transform="translate(0.84 0.84) scale(0.93)" stroke-width="2.04">'+body+'</g>';
 const [frame,x,y,s]=cases[group.id];
 return frame+'<g transform="translate('+x+' '+y+') scale('+s+')" stroke-width="'+(1.25/s).toFixed(2)+'">'+body+'</g>';
}
function wxRawsvgPlain(group,item){
 return '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+plainBody(group,item)+'</svg>';
}

export function svgPlain(group,item){return wxRoundSVG(wxRawsvgPlain(group,item),group.id+" / "+item[0]);}
