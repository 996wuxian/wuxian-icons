import {wxApplyTailProfiles} from './round-tails.mjs';
// Geometric post-pass for 24-unit icons, used by the compiler and the offline gallery.
// A fillet trims only the two neighboring straight edges. Existing curves and arc flags
// are decoded and written back unchanged; tiny and deliberate directional details stay.
const wxArgc={M:2,L:2,H:1,V:1,C:6,S:4,Q:4,T:2,A:7,Z:0};
const wxNumber=/[-+]?(?:(?:\d+\.?\d*)|(?:\.\d+))(?:e[-+]?\d+)?/iy;
const wxSkip=/[\s,]*/y;
const wxAttr=(tag,key)=>tag.match(new RegExp('(?:^|\\s)'+key+'\\s*=\\s*("([^"]*)"|\'([^\']*)\')','i'))?.slice(2).find(x=>x!==undefined);
const wxFmt=n=>String(+n.toFixed(10)||0);
const wxNew=n=>String(+n.toFixed(3)||0);
const wxPt=(p,f=wxFmt)=>p.map(f).join(' ');
const wxDist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const wxSame=(a,b)=>wxDist(a,b)<1e-7;
const wxParseCache=new Map();
function wxParse(d){
 let i=0,cmd='',p=[0,0],start=p,out=[],sub=null;
 const ws=()=>{wxSkip.lastIndex=i;wxSkip.exec(d);i=wxSkip.lastIndex;};
 while(i<d.length){
  ws();if(i>=d.length)break;
  if(/[a-z]/i.test(d[i]))cmd=d[i++];
  const upper=cmd.toUpperCase(),n=wxArgc[upper];
  if(n===undefined||(!sub&&upper!=='M'))return null;
  const a=[];
  for(let k=0;k<n;k++){
   ws();if(upper==='A'&&(k===3||k===4)){if(!/[01]/.test(d[i]??''))return null;a.push(+d[i++]);continue;}
   wxNumber.lastIndex=i;const t=wxNumber.exec(d);if(!t)return null;a.push(+t[0]);i=wxNumber.lastIndex;
  }
  const relative=cmd!==upper;
  if(relative){
   if(upper==='H')a[0]+=p[0];
   else if(upper==='V')a[0]+=p[1];
   else for(let k=upper==='A'?5:0;k+1<n;k+=2){a[k]+=p[0];a[k+1]+=p[1];}
  }
  if(upper==='M'){
   start=p=a;out.push(sub={start:p,segs:[],closed:false});cmd=relative?'l':'L';
  }else if(upper==='Z'){
   sub.closed=true;sub=null;p=start;cmd='';
  }else{
   const v=upper==='H'?[a[0],p[1]]:upper==='V'?[p[0],a[0]]:a;
   const kind=upper==='H'||upper==='V'?'L':upper;
   const end=v.slice(-2);if(!v.every(Number.isFinite))return null;
   sub.segs.push({kind,v,end});p=end;
  }
 }
 return out.length?out:null;
}
function wxFillet(before,p,after,cap,minEdge=1.22,ratio=.23,minDeg=23,maxDeg=153){
 const l=wxDist(before,p),r=wxDist(p,after);
 if(Math.min(l,r)<minEdge)return null;
 const u=[(before[0]-p[0])/l,(before[1]-p[1])/l],v=[(after[0]-p[0])/r,(after[1]-p[1])/r];
 const dot=Math.min(1,Math.max(-1,u[0]*v[0]+u[1]*v[1]));
 const theta=Math.acos(dot)*180/Math.PI;
 if(theta<minDeg||theta>maxDeg)return null;
 const trim=Math.min(cap,Math.min(l,r)*ratio);
 if(trim<.24)return null;
 return {p,a:[p[0]+u[0]*trim,p[1]+u[1]*trim],b:[p[0]+v[0]*trim,p[1]+v[1]*trim]};
}
function wxSoftTail(nodes,p,i){
 const prev=nodes[(i-1+nodes.length)%nodes.length],next=nodes[(i+1)%nodes.length];
 const xs=nodes.map(q=>q[0]),ys=nodes.map(q=>q[1]);
 const w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys),hi=Math.max(...ys);
 if(w<9.5||h<8||p[1]<hi-.5||p[1]-Math.max(prev[1],next[1])<.72)return null;
 const a=wxDist(prev,p),b=wxDist(p,next);
 if(Math.min(a,b)<1.28)return null;
 const u=prev.map((x,k)=>(x-p[k])/a),v=next.map((x,k)=>(x-p[k])/b);
 const dot=Math.max(-1,Math.min(1,u[0]*v[0]+u[1]*v[1]));
 if(dot<.075||dot>.969)return null;
 const cut=Math.min(1.72,.43*a,.43*b);
 const lead=p.map((x,k)=>x+u[k]*cut),end=p.map((x,k)=>x+v[k]*cut);
 const round=p.map((x,k)=>x+(u[k]+v[k])*cut*.16);
 return {p:round,a:lead,b:end};
}
function wxRoundPath(d,cap,tailOnly=false,opts=null){
 const ck=(tailOnly?'tail':opts?'soft':'general')+cap+':'+d;
 if(wxParseCache.has(ck))return wxParseCache.get(ck);
 const sub=wxParse(d);
 if(!sub)return d;
 let changed=false;
 const out=sub.map(({start,segs:original,closed})=>{
  const segs=original.slice();
  if(closed&&segs.at(-1)?.kind==='L'&&wxSame(segs.at(-1).end,start))segs.pop();
  const nodes=[start,...segs.map(s=>s.end)];
  const corners=nodes.map((p,i)=>{
   if(!segs.length||(!closed&&(i===0||i===nodes.length-1)))return null;
   if((i&&segs[i-1].kind!=='L')||(i<segs.length&&segs[i].kind!=='L'))return null;
   return tailOnly?(closed?wxSoftTail(nodes,p,i):null):opts?wxFillet(nodes[(i-1+nodes.length)%nodes.length],p,nodes[(i+1)%nodes.length],cap,opts.minEdge,opts.ratio,opts.minDeg,opts.maxDeg):wxFillet(nodes[(i-1+nodes.length)%nodes.length],p,nodes[(i+1)%nodes.length],cap);
  });
  changed ||= corners.some(Boolean);
  let s='M'+(corners[0]?wxPt(corners[0].b,wxNew):wxPt(start));
  for(let i=0;i<segs.length;i++){
   const f=corners[i+1],{kind,v}=segs[i];
   s+=f?'L'+wxPt(f.a,wxNew)+'Q'+wxPt(f.p)+' '+wxPt(f.b,wxNew):kind+wxPt(v);
  }
  if(closed){const f=corners[0];if(f)s+='L'+wxPt(f.a,wxNew)+'Q'+wxPt(f.p)+' '+wxPt(f.b,wxNew);s+='Z';}
  return s;
 }).join('');
 const value=changed?out:d;
 if(wxParseCache.size>12000)wxParseCache.clear();
 wxParseCache.set(ck,value);
 return value;
}
export function wxProtectedName(name=''){
 // Coding/brand shapes are recognized by straight segments and precise corners.
 return /(?:^|[\/\s-])(?:brand|barcode|qrcode|qr-code|pixel|binary|captcha|circuit|logo)(?:$|[\/\s-])/i.test(name);
}
export function wxRoundSVG(svg,name=''){
 if(wxProtectedName(name)||/\battributeName\s*=\s*["'](?:d|points|rx|ry)["']|\b(?:stroke-dasharray|stroke-dashoffset|pathLength)\b/i.test(svg))return svg;
 const tailContext=/(?:^|[\/\s-])(?:message[s]?|chat|bubble|dialog|speech|comment)(?:$|[\/\s-])/i.test(name)&&!/(?:^|[\s-])(?:send|forward|trend|reply|arrow)(?:$|[\s-])/i.test(name);
 if(tailContext)svg=wxApplyTailProfiles(svg);
 return svg.replace(/<(defs|clipPath|mask|style|symbol)\b[^>]*>[\s\S]*?<\/\1\s*>|<(path|polygon|polyline|rect)\b[^>]*>/gi,(tag,definition,type)=>{
  if(definition||/\bshape-rendering\s*=\s*["'](?:crispEdges|optimizeSpeed)["']/i.test(tag))return tag;
  type=type.toLowerCase();
  if(type==='rect'){
   if(wxAttr(tag,'rx')!==undefined||wxAttr(tag,'ry')!==undefined)return tag;
   const w=+wxAttr(tag,'width'),h=+wxAttr(tag,'height');
   if(!Number.isFinite(w)||!Number.isFinite(h)||Math.min(w,h)<2.4)return tag;
   return tag.replace(/(\/?>)$/, ' rx="'+wxNew(Math.min(1.05,Math.min(w,h)*.19))+'"$1');
  }
  const cap=1.02;
  if(type==='path'){
   const d=wxAttr(tag,'d');if(!d)return tag;
   const next=tailContext?wxRoundPath(wxRoundPath(d,cap,true),cap):wxRoundPath(d,cap);
   return next===d?tag:tag.replace(/(\sd\s*=\s*)(["'])(.*?)\2/is,(_,pre,q)=>pre+q+next+q);
  }
  // Do not change element types when an animation or selector might depend on them.
  if(/<style\b|<animate\b|<set\b|\s(?:id|class)=/i.test(svg))return tag;
  const points=wxAttr(tag,'points');
  if(!points||!/^[0-9eE+.,\s-]+$/.test(points))return tag;
  const d='M'+points+(type==='polygon'?'Z':'');
  const next=wxRoundPath(d,cap);
  if(next===d)return tag;
  return tag.replace(/^<\w+/,'<path').replace(/\bpoints\s*=\s*(["']).*?\1/is,'d="'+next+'"');
 });
}
const wxSoftOpts={minEdge:.95,ratio:.36,minDeg:18,maxDeg:160};
export function wxRoundVariantSVG(svg,name=''){
 if(wxProtectedName(name)||/\battributeName\s*=\s*["'](?:d|points|rx|ry)["']|\b(?:stroke-dasharray|stroke-dashoffset|pathLength)\b/i.test(svg))return svg;
 const tailContext=/(?:^|[\/\s-])(?:message[s]?|chat|bubble|dialog|speech|comment)(?:$|[\/\s-])/i.test(name)&&!/(?:^|[\s-])(?:send|forward|trend|reply|arrow)(?:$|[\s-])/i.test(name);
 if(tailContext)svg=wxApplyTailProfiles(svg);
 return svg.replace(/<(defs|clipPath|mask|style|symbol)\b[^>]*>[\s\S]*?<\/\1\s*>|<(path|polygon|polyline|rect)\b[^>]*>/gi,(tag,definition,type)=>{
  if(definition||/\bshape-rendering\s*=\s*["'](?:crispEdges|optimizeSpeed)["']/i.test(tag))return tag;
  type=type.toLowerCase();
  if(type==='rect'){
   const w=+wxAttr(tag,'width'),h=+wxAttr(tag,'height');
   if(!Number.isFinite(w)||!Number.isFinite(h)||Math.min(w,h)<2.2)return tag;
   const side=Math.min(w,h);
   const rawRx=wxAttr(tag,'rx'),rawRy=wxAttr(tag,'ry');
   if(rawRx===undefined&&rawRy===undefined){
    return tag.replace(/(\/?>)$/,' rx="'+wxNew(Math.min(3.2,side*.28))+'"$1');
   }
   const cur=Number(rawRx);
   if(rawRy===undefined&&Number.isFinite(cur)&&cur>0){
    const target=side>=9?Math.min(3.6,side*.25):side>=5?Math.min(2.2,side*.28):cur;
    if(target>cur+.15)return tag.replace(/\brx\s*=\s*(["'])[^"']*\1/i,'rx="'+wxNew(target)+'"');
   }
   return tag;
  }
  const cap=1.95;
  if(type==='path'){
   const d=wxAttr(tag,'d');if(!d)return tag;
   const next=tailContext?wxRoundPath(wxRoundPath(d,cap,true),cap,false,wxSoftOpts):wxRoundPath(d,cap,false,wxSoftOpts);
   return next===d?tag:tag.replace(/(\sd\s*=\s*)(["'])(.*?)\2/is,(_,pre,q)=>pre+q+next+q);
  }
  if(/<style\b|<animate\b|<set\b|\s(?:id|class)=/i.test(svg))return tag;
  const points=wxAttr(tag,'points');
  if(!points||!/^[0-9eE+.,\s-]+$/.test(points))return tag;
  const d='M'+points+(type==='polygon'?'Z':'');
  const next=wxRoundPath(d,cap,false,wxSoftOpts);
  if(next===d)return tag;
  return tag.replace(/^<\w+/,'<path').replace(/\bpoints\s*=\s*(["']).*?\1/is,'d="'+next+'"');
 });
}
