import {hex,contrast,themes} from './index.mjs';
const integer=(v,min,max)=>{if(!Number.isInteger(v)||v<min||v>max)throw new RangeError('Invalid token');return v;};
export function defaultTokens(name='cryo'){if(!Object.hasOwn(themes,name))throw new RangeError('Unknown theme');return {...themes[name],radius:12,space:16,fontSize:16};}
export function validateTokens(t){if(!t)throw new TypeError('Missing tokens');return {background:hex(t.background),surface:hex(t.surface),accent:hex(t.accent),text:hex(t.text),radius:integer(t.radius,0,32),space:integer(t.space,4,48),fontSize:integer(t.fontSize,12,24)};}
export function tokenCSS(t){const v=validateTokens(t);return ':root {\n'+Object.entries(v).map(([k,x])=>'  --'+k+': '+x+(typeof x==='number'?'px':'')+';').join('\n')+'\n}';}
export function tokenReport(t){const v=validateTokens(t);return {background:contrast(v.text,v.background),surface:contrast(v.text,v.surface),accent:contrast(v.accent,v.background)};}
export function parseTokens(s){if(typeof s!=='string'||s.length>4096)throw new RangeError('Token input limit');return validateTokens(JSON.parse(s));}
