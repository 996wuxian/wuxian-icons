import {wxRoundSVG} from './round-svg.mjs';
export const familyModes=[['base','基础'],['frame','方框'],['round','圆底'],['focus','聚焦框']];
export const familyStyles=['line','solid'];
const box='<rect x="2.4" y="2.4" width="19.2" height="19.2" rx="4.4"/>';
const round='<circle cx="12" cy="12" r="9.55"/>';
const focus='<path d="M7 3H3v4m14-4h4v4M3 17v4h4m10 0h4v-4"/>';
function definition(id,body){return '<defs><mask id="'+id+'" x="0" y="0" width="24" height="24" maskUnits="userSpaceOnUse" mask-type="luminance"><rect width="24" height="24" fill="#fff" stroke="none"/>'+body+'</mask></defs>';}
function shape(f,style){return style==='line'?'<g fill="none" stroke="currentColor">'+f.outline+'</g>':'<g fill="currentColor" stroke="none">'+f.solid+'</g>';}
export function familyVariants(f,style,part){
 const styles=style&&style!=='all'?[style]:familyStyles;
 return styles.flatMap(s=>{
  const available=(part==='motion'?[familyModes[0],...f.states.slice(0,7)]:[...familyModes,...f.states]);
  return available.map(([state,label])=>({group:f.id,style:s,state,label,motion:part==='motion'}));
 });
}
export function familyId(entry){return 'family-'+entry.group+'-'+entry.style+'-'+entry.state;}
function wxRawsvgFamily(f,entry,markMap){
 const {state,style,motion}=entry, id=familyId(entry)+(motion?'-motion':'');
 const key='wxm-'+id, fill=style==='solid';
 let body='',css='';
 const subject=shape(f,style);
 if(state==='base'){
  body='<g class="'+key+'-subject">'+subject+'</g>';
  if(motion)css='.'+key+'-subject{transform-origin:12px 12px;animation:'+key+'-pulse 2.75s ease-in-out infinite}@keyframes '+key+'-pulse{0%,60%,100%{transform:scale(.97)}24%{transform:scale(.86)}}';
 }else if(state==='frame'||state==='round'||state==='focus'){
  const carrier=state==='frame'?box:state==='round'?round:focus;
  if(fill&&state!=='focus'){
   body=definition(id+'-m','<g transform="translate(6.4 6.4) scale(.467)" color="#000" fill="#000" stroke="none">'+f.solid+'</g>')+
    '<g fill="currentColor" stroke="none" mask="url(#'+id+'-m)">'+carrier+'</g>';
  }else{
   body='<g fill="none" stroke="currentColor" stroke-width="'+(state==='focus'?'1.3':'1.6')+'">'+carrier+'</g>'+
   '<g transform="translate(6 6) scale(.5)" stroke-width="2.25">'+subject+'</g>';
  }
 }else{
  const d=markMap[state];
  const [cx,cy,r]=f.slot;
  const s=(r*1.73/24).toFixed(4), tx=(cx-12*s).toFixed(3),ty=(cy-12*s).toFixed(3);
  const markPath='<g class="'+key+'-mark"><path d="'+d+'" transform="translate('+tx+' '+ty+') scale('+s+')" fill="none" stroke="'+(fill?'#000':'currentColor')+'" stroke-width="'+(fill?'4.1':'3.85')+'" stroke-linecap="round" stroke-linejoin="round"/></g>';
  if(fill){
   body=definition(id+'-m',markPath)+'<g mask="url(#'+id+'-m)">'+subject+'</g>';
  }else{
   body=definition(id+'-m','<circle cx="'+cx+'" cy="'+cy+'" r="'+(r+.24)+'" fill="#000" stroke="none"/>')+
    '<g mask="url(#'+id+'-m)">'+subject+'</g>'+markPath;
  }
  if(motion){
   const seed=state==='check'||state==='upload'||state==='download'||state==='edit'||state==='minus'||state==='record';
   const spin=['loop','clock','sun','orbit','scan'].includes(state);
   if(seed){
    css='.'+key+'-mark path{stroke-dasharray:50;animation:'+key+'-draw 2.65s ease-in-out infinite}@keyframes '+key+'-draw{0%,82%,100%{stroke-dashoffset:0}10%{stroke-dashoffset:50}54%{stroke-dashoffset:0}}';
   }else if(spin){
    css='.'+key+'-mark{transform-origin:'+cx+'px '+cy+'px;animation:'+key+'-turn 3.2s ease-in-out infinite}@keyframes '+key+'-turn{0%,17%{transform:rotate(0deg)}72%,100%{transform:rotate('+(['loop','clock','sun'].includes(state)?'360':'90')+'deg)}}';
   }else{
    const delta=state==='up'?-1.05:state==='down'?1.05:-.5;
    css='.'+key+'-mark{transform-origin:'+cx+'px '+cy+'px;animation:'+key+'-pop 2.7s ease-in-out infinite}@keyframes '+key+'-pop{0%,58%,100%{transform:translateY(0) scale(1)}19%{transform:translateY('+delta+'px) scale(1.08)}35%{transform:translateY(.25px) scale(.88)}}';
   }
  }
 }
 if(motion&&css)body='<style>'+css+'@media(prefers-reduced-motion:reduce){.wxm-motion *{animation:none!important}}</style>'+body;
 return '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" '+(motion?'class="wxm-motion" ':'')+'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>';
}

export function svgFamily(f,entry,markMap){return wxRoundSVG(wxRawsvgFamily(f,entry,markMap),f.id);}
