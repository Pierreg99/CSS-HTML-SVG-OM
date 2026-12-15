import {validateLayer} from './path-scene.mjs';
const EPS=1e-8, cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]), near=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])<EPS;
export function signedArea(p){return p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-a[1]*b[0];},0)/2;}
function clean(p){const a=[];for(const x of p)if(!a.length||!near(a.at(-1),x))a.push(x);if(a.length>1&&near(a[0],a.at(-1)))a.pop();return a;}
function convex(p){
 if(!Array.isArray(p)||p.length>257||p.some(x=>!Array.isArray(x)||x.length!==2||x.some((v,i)=>typeof v!=='number'||!Number.isFinite(v)||v<0||v>(i?200:320))))throw new RangeError('Invalid polygon');
 let a=clean(p.map(x=>[...x]));if(a.length<3||Math.abs(signedArea(a))<EPS)throw new RangeError('Degenerate polygon');if(signedArea(a)<0)a.reverse();
 if(a.some((x,i)=>a.some((y,j)=>j>i&&near(x,y))))throw new RangeError('Repeated vertex');
 for(let i=0;i<a.length;i++){const b=a[(i+1)%a.length];if(a.some(c=>cross(a[i],b,c)<-EPS))throw new RangeError('Only convex polygons supported');}return a;
}
function half(p,a,b,keepInside){if(!p.length)return [];const out=[];let prev=p.at(-1),v=cross(a,b,prev);const inside=x=>keepInside?x>=-EPS:x<=EPS;
 for(const cur of p){const w=cross(a,b,cur);if(inside(v)!==inside(w)){const t=v/(v-w);out.push(prev.map((n,i)=>n+(cur[i]-n)*Math.max(0,Math.min(1,t))));}if(inside(w))out.push(cur);prev=cur;v=w;}const q=clean(out);return q.length>=3&&Math.abs(signedArea(q))>EPS?q:[];
}
function partition(a,b){let inside=a,outside=[];for(let i=0;i<b.length&&inside.length;i++){const x=b[i],y=b[(i+1)%b.length],cut=half(inside,x,y,false);if(cut.length)outside.push(cut);inside=half(inside,x,y,true);}return {inside,outside};}
export function polygonBoolean(first,second,op='intersection'){
 const a=convex(first),b=convex(second),ab=partition(a,b);
 if(op==='intersection')return ab.inside.length?[ab.inside]:[];
 if(op==='difference')return ab.outside;
 if(op==='union')return [a,...partition(b,a).outside];
 if(op==='xor')return [...ab.outside,...partition(b,a).outside];
 throw new RangeError('Unknown operation');
}
export const polygonArea=polygons=>polygons.reduce((s,p)=>s+Math.abs(signedArea(p)),0);
const mid=(a,b)=>a.map((v,i)=>(v+b[i])/2);
function distance(p,a,b){const d=b.map((v,i)=>v-a[i]),len=d[0]**2+d[1]**2,t=len?Math.max(0,Math.min(1,((p[0]-a[0])*d[0]+(p[1]-a[1])*d[1])/len)):0;return Math.hypot(p[0]-a[0]-t*d[0],p[1]-a[1]-t*d[1]);}
export function flattenClosed(layer,tolerance=.5){
 const l=validateLayer(layer);if(typeof tolerance!=='number'||!Number.isFinite(tolerance)||tolerance<.05||tolerance>5)throw new RangeError('Tolerance 0.05–5');if(!near(l.points[0],l.points.at(-1)))throw new RangeError('Closed path required');
 const out=[l.points[0]];
 function recurse(a,b,c,d,depth){if(out.length>=257)throw new RangeError('Flatten vertex limit');if(Math.max(distance(b,a,d),distance(c,a,d))<=tolerance){out.push(d);return;}if(depth>=12)throw new RangeError('Flatten depth limit');const ab=mid(a,b),bc=mid(b,c),cd=mid(c,d),e=mid(ab,bc),f=mid(bc,cd),g=mid(e,f);recurse(a,ab,e,g,depth+1);recurse(g,f,cd,d,depth+1);}
 for(let i=0;i<l.points.length-1;i+=3)recurse(...l.points.slice(i,i+4),0);return clean(out);
}
// Approximation only: both flattened inputs must be convex; output is polygon pieces.
export const bezierBoolean=(a,b,op,tolerance=.5)=>polygonBoolean(flattenClosed(a,tolerance),flattenClosed(b,tolerance),op);
export function polygonsSVG(polygons){if(!Array.isArray(polygons)||polygons.length>514)throw new RangeError('Result limit');return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" role="img"><title>Polygon Boolean result</title>'+polygons.map(p=>'<polygon points="'+convex(p).map(q=>q.join(',')).join(' ')+'" fill="#48dcff"/>').join('')+'</svg>';}
