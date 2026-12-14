import {hex} from '../cryo-design-tokens/index.mjs';
import {escapeXML} from './index.mjs';
import {splitCurve} from './bezier.mjs';
const int=(n,min,max)=>{if(!Number.isInteger(n)||n<min||n>max)throw new RangeError('Invalid index');return n;};
const coord=(n,max)=>{if(typeof n!=='number'||!Number.isFinite(n)||n<0||n>max)throw new RangeError('Invalid coordinate');return n;};
const point=p=>{if(!Array.isArray(p)||p.length!==2)throw new TypeError('Invalid point');return [coord(p[0],320),coord(p[1],200)];};
const label=s=>{if(typeof s!=='string'||s.length>80||!s.trim()||/[\u0000-\u001f]/.test(s))throw new TypeError('Invalid name');return s;};
export function defaultLayer(name='Path 1'){return {name,visible:true,locked:false,color:'#48dcff',width:4,points:[[20,100],[80,10],[120,190],[160,100],[200,10],[240,190],[300,100]]};}
export function validateLayer(l){
 if(!l||!Array.isArray(l.points)||l.points.length<4||l.points.length>49||(l.points.length-1)%3||typeof l.visible!=='boolean'||typeof l.locked!=='boolean')throw new TypeError('Invalid path layer');
 if(typeof l.width!=='number'||!Number.isFinite(l.width)||l.width<1||l.width>20)throw new RangeError('Invalid stroke width');
 return {name:label(l.name),visible:l.visible,locked:l.locked,color:hex(l.color),width:l.width,points:l.points.map(point)};
}
export function validateDocument(doc){if(!doc||!Array.isArray(doc.layers)||doc.layers.length>16)throw new TypeError('Invalid document');return {title:label(doc.title),layers:doc.layers.map(validateLayer)};}
export const defaultDocument=()=>({title:'CryoPG Path Studio',layers:[defaultLayer()]});
export function multiPath(l){const p=validateLayer(l).points;let d='M '+p[0].join(' ');for(let i=1;i<p.length;i+=3)d+=' C '+p.slice(i,i+3).map(v=>v.join(' ')).join(' ');return d;}
export function setNode(layer,index,p){const l=validateLayer(layer);if(l.locked)throw new Error('Layer is locked');l.points[int(index,0,l.points.length-1)]=point(p);return l;}
export function splitSegment(layer,index,t=.5){
 const l=validateLayer(layer);if(l.locked)throw new Error('Layer is locked');if(l.points.length>=49)throw new RangeError('Segment limit');
 const start=int(index,0,(l.points.length-1)/3-1)*3;
 const [a,b]=splitCurve({points:l.points.slice(start,start+4),title:l.name,color:l.color,width:l.width},t);
 l.points.splice(start,4,...a.points,...b.points.slice(1));return validateLayer(l);
}
export function appendSegment(layer,controls){const l=validateLayer(layer);if(l.locked)throw new Error('Layer is locked');if(!Array.isArray(controls)||controls.length!==3)throw new TypeError('Expected three nodes');l.points.push(...controls.map(point));return validateLayer(l);}
export function moveLayer(doc,index,delta){const d=validateDocument(doc);int(index,0,d.layers.length-1);if(delta!==1&&delta!==-1)throw new RangeError('Invalid direction');const to=int(index+delta,0,d.layers.length-1);[d.layers[index],d.layers[to]]=[d.layers[to],d.layers[index]];return d;}
export function documentSVG(doc){const d=validateDocument(doc);return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" role="img"><title>'+escapeXML(d.title)+'</title>'+d.layers.filter(l=>l.visible).map(l=>'<g><title>'+escapeXML(l.name)+'</title><path d="'+multiPath(l)+'" fill="none" stroke="'+l.color+'" stroke-width="'+l.width+'" stroke-linecap="round"/></g>').join('')+'</svg>';}
export function parseDocument(text){if(typeof text!=='string'||text.length>65536)throw new RangeError('Document limit');return validateDocument(JSON.parse(text));}

export function transformLayer(layer,{dx=0,dy=0,scale=1,angle=0,snap=0}={}){
 const l=validateLayer(layer);if(l.locked)throw new Error('Layer is locked');
 if([dx,dy,scale,angle,snap].some(n=>typeof n!=='number'||!Number.isFinite(n))||Math.abs(dx)>320||Math.abs(dy)>200||scale<.1||scale>4||Math.abs(angle)>360||snap<0||snap>50)throw new RangeError('Invalid transform');
 const xs=l.points.map(p=>p[0]),ys=l.points.map(p=>p[1]),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2,rad=angle*Math.PI/180;
 l.points=l.points.map(([x,y])=>{const a=(x-cx)*scale,b=(y-cy)*scale;const q=[cx+a*Math.cos(rad)-b*Math.sin(rad)+dx,cy+a*Math.sin(rad)+b*Math.cos(rad)+dy];return q.map(n=>Math.round((snap?Math.round(n/snap)*snap:n)*1000)/1000);});
 return validateLayer(l);
}
export function reverseLayer(layer){const l=validateLayer(layer);if(l.locked)throw new Error('Layer is locked');l.points.reverse();return l;}
export function deleteSegment(layer,index){const l=validateLayer(layer);if(l.locked)throw new Error('Layer is locked');const count=(l.points.length-1)/3;int(index,0,count-1);if(count===1)throw new RangeError('At least one segment required');if(index===0)l.points.splice(0,3);else l.points.splice(index*3+1,3);return validateLayer(l);}

export function layerBounds(layer){const l=validateLayer(layer),xs=l.points.map(p=>p[0]),ys=l.points.map(p=>p[1]);return {left:Math.min(...xs),right:Math.max(...xs),top:Math.min(...ys),bottom:Math.max(...ys)};}
export function mirrorLayer(layer,axis){const l=validateLayer(layer);if(l.locked)throw new Error('Layer is locked');const b=layerBounds(l);if(!['x','y'].includes(axis))throw new RangeError('Invalid mirror axis');l.points=l.points.map(([x,y])=>axis==='x'?[b.left+b.right-x,y]:[x,b.top+b.bottom-y]);return validateLayer(l);}
export function alignLayer(layer,axis){const b=layerBounds(layer);if(axis==='x')return transformLayer(layer,{dx:160-(b.left+b.right)/2});if(axis==='y')return transformLayer(layer,{dy:100-(b.top+b.bottom)/2});throw new RangeError('Invalid alignment axis');}
