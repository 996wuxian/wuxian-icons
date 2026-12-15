import {wxRoundSVG} from './round-svg.mjs';
function wxRawsvgMotion(item){
 return '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" '+(item.style==='solid'&&item.paint!=='mixed'?'fill="currentColor" stroke="none"':'fill="none" stroke="currentColor"')+' stroke-width="'+(item.width??1.8)+'" stroke-linecap="round" stroke-linejoin="round" class="wxm-motion"><style>'+item.css+'@media(prefers-reduced-motion:reduce){.wxm-motion *{animation:none!important}}</style>'+item.body+'</svg>';
}

export function svgMotion(item){return item.origin==='static+semantic-motion'?wxRawsvgMotion(item):wxRoundSVG(wxRawsvgMotion(item),item.id);}
