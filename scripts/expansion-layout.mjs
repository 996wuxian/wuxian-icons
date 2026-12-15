import {wxSubject} from './redrawn-subjects.mjs';
import {wxRoundSVG} from './round-svg.mjs';
export const opening='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">';
export function expansionBody(g,base,badge){
  const body=wxSubject(base[0],base[2]);
  const subject=g.head
    ?'<g transform="translate(0.7 3) scale(0.59)" stroke-width="2.2">'+g.head+'</g><g transform="translate(14.2 0.8) scale(0.34)" stroke-width="3">'+body+'</g>'
    :'<g transform="translate(1 0.85) scale(0.70)" stroke-width="2.03">'+body+'</g>';
  return subject+'<g transform="translate(14.8 14.35) scale(0.365)" stroke-width="3.2"><path d="'+badge[1]+'"/></g>';
}
const wxRawsvgFor=(g,base,badge)=>opening+expansionBody(g,base,badge)+'</svg>';

export function svgFor(g,base,badge){return wxRoundSVG(wxRawsvgFor(g,base,badge),g.id+" / "+base[0]);}
