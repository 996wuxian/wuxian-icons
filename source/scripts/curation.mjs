export const fallback=['check','remove','add','warn','download','upload','search','edit','lock','sync','cancel','history','view','alert','pin','offline'];
export function collectCommon(group,guide){
 const bases=group.bases.slice(0,40);
 const chosen=guide?.subjects??bases.slice(0,7).map(x=>x[0]);
 const actions=(guide?.actions??fallback.filter(x=>group.actions.includes(x)).slice(0,4));
 const exceptions=guide?.exceptions??{};
 const tidy=[];
 const seen=new Set();
 const add=(n,a)=>{
  if(!group.actions.includes(a))return;
  const i=bases.findIndex(x=>x[0]===n);
  if(i<0)return;
  const key=i+':'+a;
  if(!seen.has(key)){seen.add(key);tidy.push([i,a]);}
 };
 if(Array.isArray(guide?.pairs)){
  for(const [n,a] of guide.pairs)add(n,a);
 }else{
  for(const n of chosen)for(const a of (exceptions[n]??actions))add(n,a);
  for(const [n,list] of Object.entries(exceptions))if(!chosen.includes(n))for(const a of list)add(n,a);
 }
 if(!tidy.length)for(const b of bases.slice(0,5))for(const a of fallback.filter(x=>group.actions.includes(x)).slice(0,3))add(b[0],a);
 return tidy;
}
