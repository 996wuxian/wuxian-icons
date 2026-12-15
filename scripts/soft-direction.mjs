import {wxRoundVariantSVG} from './round-svg.mjs';
// Geometry for small directional controls: keep the aperture and round the
// centerline itself, rather than relying on the join at an acute corner.
// All coordinates are in the same 24-grid as the established SVG exports.
const sdFormat=n=>String(+n.toFixed(3)||0);
const sdPoint=p=>p.map(sdFormat).join(' ');
const sdBetween=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
function sdPath(points,fillet,closed=false){
 const corners=points.map((v,i)=>{
  if(!closed&&(i===0||i===points.length-1))return [v,v];
  const trim=(p)=>sdBetween(v,p,Math.min(.43,fillet/Math.hypot(p[0]-v[0],p[1]-v[1])));
  return [trim(points[(i+points.length-1)%points.length]),trim(points[(i+1)%points.length])];
 });
 let d='M'+sdPoint(corners[0][1]);
 for(let i=1;i<points.length+(closed?1:0);i++){
  const k=i%points.length,[a,b]=corners[k];
  d+='L'+sdPoint(a);
  if(a!==b)d+='Q'+sdPoint(points[k])+' '+sdPoint(b);
 }
 return d+(closed?'Z':'');
}
const sdTag=d=>'<path d="'+d+'"/>';
const sdRotate=(p,d)=>{
 const [x,y]=p;
 return d==='right'?[24-y,x]:d==='down'?[24-x,24-y]:d==='left'?[y,24-x]:p;
};
const sdOriented=(p,d)=>p.map(v=>sdRotate(v,d));
const sdSolidPlay=(cx,cy,depth,span,r)=>sdPath([[cx-depth*.48,cy-span/2],[cx+depth*.52,cy],[cx-depth*.48,cy+span/2]],r,true);
const sdDefs=Object.create(null);
for(const d of ['up','right','down','left']){
 const caret=(offset=0,double=false)=>sdOriented((double?[[6.3,12],[12,4.6],[17.7,12]]:[[4.35,16.55],[12,6.3],[19.65,16.55]]).map(([x,y])=>[x,y+offset]),d);
 sdDefs['caret-'+d]=sdTag(sdPath(caret(),2.28,true));
 const chevron=(coords,r)=>sdTag(sdPath(sdOriented(coords,d),r));
 sdDefs['chevron-'+d]=chevron([[5.25,15.45],[12,8.0],[18.75,15.45]],2.0);
 sdDefs['chevron-compact-'+d]=chevron([[4.25,13.7],[12,10.05],[19.75,13.7]],1.93);
 sdDefs['chevrons-'+d]=chevron([[6.15,10.85],[12,4.95],[17.85,10.85]],1.74)+chevron([[6.15,18.35],[12,12.45],[17.85,18.35]],1.74);
 const tip=sdOriented([[7.2,10.65],[12,5.05],[16.8,10.65]],d);
 const stalk=sdOriented([[12,19.3],[12,5.95]],d);
 sdDefs['arrow-narrow-'+d]=sdTag(sdPath(tip,1.48))+sdTag(sdPath(stalk,0));
 const broad=(bottom)=>[[8.4,bottom],[8.4,12.05],[4.95,12.05],[12,3.2],[19.05,12.05],[15.6,12.05],[15.6,bottom]];
 sdDefs['arrow-big-'+d]=sdTag(sdPath(sdOriented(broad(20.5),d),1.92,true));
 sdDefs['arrow-big-'+d+'-line']=sdTag(sdPath(sdOriented(broad(17.65),d),1.82,true))+sdTag(sdPath(sdOriented([[8.7,21],[15.3,21]],d),0));
}
const sdTrianglePair=[[5.75,9.7],[12,2.8],[18.25,9.7]];
sdDefs['caret-up-down']=sdTag(sdPath(sdTrianglePair,1.58,true))+sdTag(sdPath(sdOriented(sdTrianglePair,'down'),1.58,true));
sdDefs['caret-left-right']=sdTag(sdPath(sdOriented(sdTrianglePair,'left'),1.58,true))+sdTag(sdPath(sdOriented(sdTrianglePair,'right'),1.58,true));
sdDefs.selector=sdTag(sdPath([[6.55,9.45],[12,4.35],[17.45,9.45]],1.8))+sdTag(sdPath([[6.55,14.55],[12,19.65],[17.45,14.55]],1.8));
const sdDiagonal=[[7.4,17.1],[7.4,7.4],[17.1,7.4]];
for(const [d,rot] of [['up-left','up'],['up-right','right'],['down-right','down'],['down-left','left']]){
 sdDefs['chevron-'+d]=sdTag(sdPath(sdOriented(sdDiagonal,rot),2.75));
 const sdDouble=[[[5.15,14.5],[5.15,5.15],[14.5,5.15]],[[9.85,19.2],[9.85,9.85],[19.2,9.85]]];
 sdDefs['chevrons-'+d]=sdDouble.map(p=>sdTag(sdPath(sdOriented(p,rot),2.65))).join('');
}
for(const [key,mirror] of [['right',false],['left',true]]){
 const flip=p=>mirror?sdOriented(p,'down'):p;
 sdDefs['chevron-'+key+'-pipe']=sdTag(sdPath(flip([[5.3,5.35],[12.7,12],[5.3,18.65]]),2.05))+sdTag(sdPath(flip([[18.25,5.2],[18.25,18.8]]),0));
}
sdDefs['player-play']=sdTag('M6.15 7.15C6.15 5.26 7.75 4.37 9.4 5.31L18.1 10.2C19.96 11.25 19.96 12.75 18.1 13.8L9.4 18.69C7.75 19.63 6.15 18.74 6.15 16.85Z');
sdDefs['player-pause']='<rect x="5.3" y="4.65" width="4.35" height="14.7" rx="2.1"/><rect x="14.35" y="4.65" width="4.35" height="14.7" rx="2.1"/>';
for(const [next,prev,center,depth] of [['player-track-next','player-track-prev',7.45,8.5],['player-skip-forward','player-skip-back',9.75,13.3]]){
 const build=flip=>{
  const half=(cx,cy,w,h,r)=>{
   const p=[[cx-w*.48,cy-h/2],[cx+w*.52,cy],[cx-w*.48,cy+h/2]];
   return sdTag(sdPath(flip?sdOriented(p,'down'):p,r,true));
  };
  return half(center,12,depth,next.includes('track')?13.95:16.1,1.85)+(next.includes('track')?half(17.1,12,depth,13.95,1.85):sdTag(flip?'M4.6 5.15v13.7':'M19.4 5.15v13.7'));
 };
 sdDefs[next]=build(false);sdDefs[prev]=build(true);
}
sdDefs['player-eject']=sdTag(sdPath([[4.5,13.25],[12,4.1],[19.5,13.25]],2.08,true))+'<rect x="4.5" y="16.8" width="15" height="3.05" rx="1.45"/>';
const sdBigTri=[[12,2.8],[21.15,19.45],[2.85,19.45]];
sdDefs.triangle=sdTag(sdPath(sdBigTri,3.05,true));
sdDefs['triangle-inverted']=sdTag(sdPath(sdOriented(sdBigTri,'down'),3.05,true));
sdDefs['alert-triangle']=sdTag(sdPath(sdBigTri,3.05,true))+'<path d="M12 8.9v3.85m0 3.1h.01" stroke-width="2.25"/>';
sdDefs['triangle-square-circle']=sdTag(sdPath([[12,2.8],[16.8,10.45],[7.2,10.45]],1.7,true))+'<circle cx="17.45" cy="16.95" r="3.25"/><rect x="3.4" y="13.7" width="6.5" height="6.5" rx="1.75"/>';
const sdNavigation='M10.47 5.25c.65-1.4 2.41-1.4 3.06 0l6.05 13.1c.58 1.26-.2 2.13-1.45 1.7l-5.04-1.75a3.42 3.42 0 0 0-2.18 0l-5.04 1.75c-1.25.43-2.03-.44-1.45-1.7Z';
sdDefs.navigation=sdTag(sdNavigation);
sdDefs['navigation-top']='<path d="M12 2.75v2.55"/><g transform="translate(2.64 5.1) scale(.78)">'+sdTag(sdNavigation)+'</g>';
const sdMiniNav=sdTag(sdPath([[12,12],[16.85,21],[12,19.35],[7.15,21]],1.38,true));
const sdLetters={north:'M9.9 8.4V3.6l4.2 4.8V3.6',east:'M14.3 3.6H9.7v4.8h4.6M9.7 6h3.5',south:'M14.15 3.6h-3.14a1.16 1.16 0 0 0 0 2.32h1.98a1.24 1.24 0 0 1 0 2.48H9.85',west:'M8.9 3.6l.98 4.8L12 5.43l2.12 2.97.98-4.8'};
for(const [k,d] of Object.entries(sdLetters))sdDefs['navigation-'+k]=sdTag(d)+sdMiniNav;
sdDefs.pennant='<path d="M7.25 20.75h6m-3 0V3.2"/><path d="M10.25 4.6c3.06-1.13 5.21.7 8.65 1.57.92.23.96 1.35.18 1.72-3.15 1.5-5.86 3.61-8.83 3.3"/>';
sdDefs.diamond=sdTag(sdPath([[6.65,4.65],[17.35,4.65],[21.45,10],[12,20.65],[2.55,10]],1.93,true))+'<path d="m7.6 9.15-.5.71 2.35 2.72"/>';
export const wxSoftDirection=Object.freeze(sdDefs);

// Embedded marks preserve their frame, contrast, and status semantics.
const sdRibbon='M3.2 10.3a1.5 1.5 0 0 1 1.5-1.5h6.12V5.35c0-1.46 1.48-2.11 2.58-1.16l6.93 6.05c1.18 1.04 1.18 2.48 0 3.52l-6.93 6.05c-1.1.95-2.58.3-2.58-1.16V15.2H4.7a1.5 1.5 0 0 1-1.5-1.5Z';
const sdBearing=sdPath([[3.35,10],[21,3.15],[14.1,20.85],[11.25,12.95]],2.1,true);
export function wxSoftDirectionVariant(slug,svg){
 if(/^ribbon-arrow-(right|left|up|down)(-solid)?$/.test(slug))return svg.replace(/<path d="[^"]+"\/>/,sdTag(sdRibbon));
 if(/^waypoint-bearing(-solid)?$/.test(slug))return svg.replace(/<path d="[^"]+"\/>/,sdTag(sdBearing));
 if(slug==='rows-play')return svg.replace('M15 11l7 4.5-7 4.5Z',sdSolidPlay(17.8,15.5,6.8,9.1,1.22));
 if(slug==='clip-play')return svg.replace('m10 9 5 3-5 3Z',sdSolidPlay(11.83,12,6.8,8.1,1.26));
 if(slug==='slate-play')return svg.replace('m10 12 5 3-5 3Z',sdSolidPlay(11.95,14.95,7.2,7.6,1.38));
 if(slug==='dialog-play'||slug==='dialog-play-solid')return svg.replace(/M10\.872 8\.329[^"Z]+Z|M10 7\.8l6\.1 3\.7-6\.1 3\.7Z/,sdSolidPlay(12.35,11.5,7.5,8.8,1.52));
 return wxRoundVariantSVG(svg,slug);
}
