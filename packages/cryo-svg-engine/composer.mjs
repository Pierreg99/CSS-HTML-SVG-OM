import {hex} from '../cryo-design-tokens/index.mjs';
import {escapeXML} from './index.mjs';
const number=(n,min,max)=>{if(typeof n!=='number'||!Number.isFinite(n)||n<min||n>max)throw new RangeError('Invalid geometry');return n;};
export const emptyScene=()=>({title:'CryoPG vector',layers:[]});
export function validateScene(scene){
 if(!scene||typeof scene.title!=='string'||scene.title.length>80||/[\u0000-\u001f]/.test(scene.title)||!Array.isArray(scene.layers)||scene.layers.length>64)throw new TypeError('Invalid scene');
 return {title:scene.title,layers:scene.layers.map(l=>{
 if(!l||!['circle','rectangle','diamond'].includes(l.shape))throw new TypeError('Invalid shape');
 return {shape:l.shape,x:number(l.x,0,320),y:number(l.y,0,200),size:number(l.size,4,160),color:hex(l.color)};
 })};
}
export function serializeScene(scene){
 const s=validateScene(scene);
 const layers=s.layers.map(({shape,x,y,size,color})=>{
 const d=size/2;
 if(shape==='circle')return '<circle cx="'+x+'" cy="'+y+'" r="'+d+'" fill="'+color+'"/>';
 if(shape==='rectangle')return '<rect x="'+(x-d)+'" y="'+(y-d)+'" width="'+size+'" height="'+size+'" rx="4" fill="'+color+'"/>';
 return '<polygon points="'+x+','+(y-d)+' '+(x+d)+','+y+' '+x+','+(y+d)+' '+(x-d)+','+y+'" fill="'+color+'"/>';
 });
 return '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200" role="img"><title>'+escapeXML(s.title)+'</title>'+layers.join('')+'</svg>';
}
export function parseScene(text){if(typeof text!=='string'||text.length>32768)throw new RangeError('Scene exceeds limit');return validateScene(JSON.parse(text));}
export function createHistory(initial=emptyScene()){
 let past=[],future=[],state=validateScene(initial);
 const snapshot=()=>validateScene(state);
 return {get:snapshot,commit(next){const checked=validateScene(next);past.push(state);past=past.slice(-64);state=checked;future=[];return snapshot();},undo(){if(past.length){future.push(state);state=past.pop();}return snapshot();},redo(){if(future.length){past.push(state);state=future.pop();}return snapshot();},canUndo:()=>past.length>0,canRedo:()=>future.length>0};
}
