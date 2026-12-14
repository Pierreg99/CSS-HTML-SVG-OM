import {tokens} from '../cryo-design-tokens/index.mjs';
export function applyTheme(element,name,radius=12,accent) {
 const t=tokens(name,radius,accent);
 for(const [key,value] of Object.entries(t)) element.style.setProperty('--'+key,value);
 return t;
}
export function readTheme(storage) {
 try {const value=storage.getItem('cryo-theme');tokens(value);return value;} catch {return 'cryo';}
}
export function saveTheme(storage,name) {tokens(name);try {storage.setItem('cryo-theme',name);}catch{/* storage unavailable */}}

