
import {validateLayer} from './path-scene.mjs';
const mid=(a,b)=>a.map((v,i)=>(v+b[i])/2),sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
function distance(p,a,b){const d=sub(b,a),q=sub(p,a),l=d[0]**2+d[1]**2,t=l?Math.max(0,Math.min(1,(q[0]*d[0]+q[1]*d[1])/l)):0;return Math.hypot(q[0]-t*d[0],q[1]-t*d[1]);}
function flatten(layer,tolerance){const p=validateLayer(layer).points,out=[];
 function split(a,b,c,d,lo,hi,segment,depth){if(out.length>=1024)throw new RangeError('Curve sample budget');if(Math.max(distance(b,a,d),distance(c,a,d))<=tolerance){out.push({a,b:d,lo,hi,segment});return;}if(depth>=14)throw new RangeError('Subdivision limit');const ab=mid(a,b),bc=mid(b,c),cd=mid(c,d),e=mid(ab,bc),f=mid(bc,cd),g=mid(e,f),t=(lo+hi)/2;split(a,ab,e,g,lo,t,segment,depth+1);split(g,f,cd,d,t,hi,segment,depth+1);}
 for(let i=0;i<p.length-1;i+=3)split(...p.slice(i,i+4),0,1,i/3,0);return out;
}
// Transverse intersections of adaptive chord approximations; not a certified root solver.
export function curveIntersections(a,b,tolerance=.25){
 if(typeof tolerance!=='number'||!Number.isFinite(tolerance)||tolerance<.05||tolerance>2)throw new RangeError('Tolerance 0.05–2');
 const A=flatten(a,tolerance),B=flatten(b,tolerance),hits=[];if(A.length*B.length>250000)throw new RangeError('Intersection pair budget');
 for(const x of A)for(const y of B){const d=sub(x.b,x.a),e=sub(y.b,y.a),den=cross(d,e);if(Math.abs(den)<1e-10)continue;const q=sub(y.a,x.a),t=cross(q,e)/den,u=cross(q,d)/den;if(t< -1e-9||t>1+1e-9||u< -1e-9||u>1+1e-9)continue;const point=x.a.map((v,i)=>v+Math.max(0,Math.min(1,t))*d[i]),ta=x.segment+x.lo+(x.hi-x.lo)*t,tb=y.segment+y.lo+(y.hi-y.lo)*u;
 if(!hits.some(h=>Math.abs(h.a-ta)<1e-6&&Math.abs(h.b-tb)<1e-6)){if(hits.length>=256)throw new RangeError('Intersection result limit');hits.push({point,a:ta,b:tb});}}
 return hits.sort((x,y)=>x.a-y.a||x.b-y.b);
}
