import {wxRoundSVG} from './round-svg.mjs';
const clearStart='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">';
function wxRawsvgReadable(entry){
 if(entry.exact)return entry.exact.trim();
 if(!entry.mark)return clearStart+entry.body+'</svg>';
 return clearStart+'<g transform="translate(.25 1.3) scale(.65)" stroke-width="2.34">'+entry.body+'</g><g transform="translate(14.45 14) scale(.375)" stroke-width="3.35">'+entry.mark+'</g></svg>';
}

export function svgReadable(entry){return entry.exact?wxRawsvgReadable(entry):wxRoundSVG(wxRawsvgReadable(entry),entry.slug);}
