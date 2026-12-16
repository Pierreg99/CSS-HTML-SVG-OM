
import {polygonBoolean,signedArea,polygonArea,flattenClosed} from './polygon-boolean.mjs';
const eps=1e-8, cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const near=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])<eps;
const on=(a,b,p)=>Math.abs(cross(a,b,p))<=eps&&p.every((v,i)=>v>=Math.min(a[i],b[i])-eps&&v<=Math.max(a[i],b[i])+eps);
function intersects(a,b,c,d){const x=cross(a,b,c),y=cross(a,b,d),z=cross(c,d,a),w=cross(c,d,b);return (x*y<0&&z*w<0)||on(a,b,c)||on(a,b,d)||on(c,d,a)||on(c,d,b);}
export function triangulate(input){
 if(!Array.isArray(input)||input.length>129||input.some(p=>!Array.isArray(p)||p.length!==2||p.some((v,i)=>typeof v!=='number'||!Number.isFinite(v)||v<0||v>(i?200:320))))throw new RangeError('Polygon limit or invalid coordinates');
 const p=input.map(v=>[...v]);if(p.length>1&&near(p[0],p.at(-1)))p.pop();
 if(p.length<3||p.some((a,i)=>p.some((b,j)=>j>i&&near(a,b))))throw new RangeError('Invalid or repeated vertex');
 for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++){if(j===i+1||(i===0&&j===p.length-1))continue;if(intersects(p[i],p[(i+1)%p.length],p[j],p[(j+1)%p.length]))throw new RangeError('Self-intersecting polygon');}
 let changed=true;while(changed&&p.length>3){changed=false;for(let i=0;i<p.length;i++){if(on(p[(i+p.length-1)%p.length],p[(i+1)%p.length],p[i])){p.splice(i,1);changed=true;break;}}}
 if(Math.abs(signedArea(p))<eps)throw new RangeError('Degenerate polygon');if(signedArea(p)<0)p.reverse();
 const out=[];while(p.length>3){let ear=-1;for(let i=0;i<p.length;i++){const a=p[(i+p.length-1)%p.length],b=p[i],c=p[(i+1)%p.length];if(cross(a,b,c)<=eps)continue;if(p.some(v=>v!==a&&v!==b&&v!==c&&cross(a,b,v)>=-eps&&cross(b,c,v)>=-eps&&cross(c,a,v)>=-eps))continue;out.push([a,b,c]);ear=i;break;}if(ear<0)throw new RangeError('No valid ear');p.splice(ear,1);}out.push(p);return out;
}
const MAX_PIECES=512,MAX_OPS=20000;
export function simplePolygonBoolean(a,b,op='intersection'){
 if(!['intersection','union','difference','xor'].includes(op))throw new RangeError('Unknown operation');
 const A=triangulate(a),B=triangulate(b);let work=0;
 const clip=(x,y,mode)=>{if(++work>MAX_OPS)throw new RangeError('Clipping operation budget');return polygonBoolean(x,y,mode);};
 const checked=p=>{if(p.length>MAX_PIECES)throw new RangeError('Clipping piece limit');return p;};
 const subtract=(xs,ys)=>{let pieces=xs;for(const y of ys){const next=[];for(const x of pieces){next.push(...clip(x,y,'difference'));checked(next);}pieces=next;if(!pieces.length)break;}return pieces;};
 if(op==='difference')return subtract(A,B);
 if(op==='union')return checked([...A,...subtract(B,A)]);
 if(op==='xor')return checked([...subtract(A,B),...subtract(B,A)]);
 const out=[];for(const x of A)for(const y of B){out.push(...clip(x,y,'intersection'));checked(out);}return out;
}
export const simpleBezierBoolean=(a,b,op,tolerance=.5)=>simplePolygonBoolean(flattenClosed(a,tolerance),flattenClosed(b,tolerance),op);
export {polygonArea};
