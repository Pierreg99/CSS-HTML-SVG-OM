import {element} from './index.mjs';
const text=s=>{if(typeof s!=='string')throw new TypeError('Expected text');return s;};
export function statusMessage(doc,message){return element(doc,'p',{role:'status',class:'tile'},[text(message)]);}
export function toggleButton(doc,label,initial=false,onChange=()=>{}){if(typeof initial!=='boolean'||typeof onChange!=='function')throw new TypeError('Invalid toggle');const b=element(doc,'button',{type:'button',class:'action','aria-pressed':String(initial)},[text(label)]);let active=initial;b.addEventListener('click',()=>{active=!active;b.setAttribute('aria-pressed',String(active));onChange(active);});return b;}
export function labeledList(doc,items){if(!Array.isArray(items)||items.length>64)throw new RangeError('Invalid list');return element(doc,'ul',{},items.map(s=>element(doc,'li',{},[text(s)])));}
