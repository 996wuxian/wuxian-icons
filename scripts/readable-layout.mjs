import {wxRoundSVG} from './round-svg.mjs';
const clearStart='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">';
function wxRawsvgReadable(entry){
 if(entry.exact)return entry.exact.trim();
 return clearStart+entry.body+'</svg>';
}

export function svgReadable(entry){return entry.exact?wxRawsvgReadable(entry):wxRoundSVG(wxRawsvgReadable(entry),entry.slug);}
