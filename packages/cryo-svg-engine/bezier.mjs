import {hex} from '../cryo-design-tokens/index.mjs';
import {escapeXML} from './index.mjs';
export const defaultCurve=()=>({points:[[20,100],[80,10],[240,190],[300,100]],color:'#48dcff',width:4,title:'Cubic Bézier'});
const finite=(v,min,max)=>{if(typeof v!=='number'||!Number.isFinite(v)||v<min||v>max)throw new RangeError('Invalid coordinate or width');return v;};
export function validateCurve(c){
 if(!c||!Array.isArray(c.points)||c.points.length!==4||typeof c.title!=='string'||c.title.length>80||/[\u0000-\u001f]/.test(c.title))throw new TypeError('Invalid curve');
 return {points:c.points.map(p=>{if(!Array.isArray(p)||p.length!==2)throw new TypeError('Invalid point');return [finite(p[0],0,320),finite(p[1],0,200)];}),color:hex(c.color),width:finite(c.width,1,20),title:c.title};
}
export function pathData(c){const [a,b,d,e]=validateCurve(c).points;return 'M '+a.join(' ')+' C '+[b,d,e].map(p=>p.join(' ')).join(' ');}
export function pointAt(c,t){const p=validateCurve(c).points;finite(t,0,1);const u=1-t,w=[u**3,3*u*u*t,3*u*t*t,t**3];return [0,1].map(axis=>p.reduce((sum,v,i)=>sum+w[i]*v[axis],0));}
export function splitCurve(c,t=.5){
 const v=validateCurve(c);finite(t,0,1);
 const lerp=(a,b)=>a.map((n,i)=>n+(b[i]-n)*t);
 const [a,b,d,e]=v.points,ab=lerp(a,b),bd=lerp(b,d),de=lerp(d,e),l=lerp(ab,bd),m=lerp(bd,de),mid=lerp(l,m);
 return [{...v,points:[a,ab,l,mid]},{...v,points:[mid,m,de,e]}];
}
export function curveSVG(c){const v=validateCurve(c);return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" role="img"><title>'+escapeXML(v.title)+'</title><path d="'+pathData(v)+'" fill="none" stroke="'+v.color+'" stroke-width="'+v.width+'" stroke-linecap="round"/></svg>';}
