
import {validateLayer} from './path-scene.mjs';
import {curveIntersections} from './curve-intersections.mjs';
const sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>a[0]*b[1]-a[1]*b[0],dot=(a,b)=>a[0]*b[0]+a[1]*b[1],norm=a=>Math.hypot(...a),clamp=t=>Math.max(0,Math.min(1,t));
function at(p,t){const u=1-t;return [0,1].map(i=>u*u*u*p[0][i]+3*u*u*t*p[1][i]+3*u*t*t*p[2][i]+t*t*t*p[3][i]);}
function derivative(p,t){const u=1-t;return [0,1].map(i=>3*(u*u*(p[1][i]-p[0][i])+2*u*t*(p[2][i]-p[1][i])+t*t*(p[3][i]-p[2][i])));}
function segments(l){const p=validateLayer(l).points;return Array.from({length:(p.length-1)/3},(_,i)=>p.slice(i*3,i*3+4));}
function roots(c,epsilon=1e-10){while(c.length>1&&Math.abs(c.at(-1))<epsilon)c.pop();if(c.length===1)return [];const f=t=>c.reduceRight((s,v)=>s*t+v,0);if(c.length===2){const t=-c[0]/c[1];return t>=0&&t<=1?[t]:[];}const cuts=[0,...roots(c.slice(1).map((v,i)=>v*(i+1)),epsilon).filter(t=>t>0&&t<1),1],out=[];const add=t=>{if(!out.some(x=>Math.abs(x-t)<1e-7))out.push(t);};for(const t of cuts)if(Math.abs(f(t))<=epsilon)add(t);for(let i=1;i<cuts.length;i++){let a=cuts[i-1],b=cuts[i],fa=f(a);if(fa*f(b)>=0)continue;for(let j=0;j<52;j++){const m=(a+b)/2,fm=f(m);if(fa*fm<=0)b=m;else{a=m;fa=fm;}}add((a+b)/2);}return out.sort((a,b)=>a-b);}
function polynomial(v){return [v[0],3*(v[1]-v[0]),3*(v[2]-2*v[1]+v[0]),v[3]-3*v[2]+3*v[1]-v[0]];}
function isLine(p){const d=sub(p[3],p[0]),len=norm(d);return len>1e-9&&p.every(q=>Math.abs(cross(d,sub(q,p[0])))<1e-9*len)&&p.every(q=>{const t=dot(sub(q,p[0]),d)/(len*len);return t>=0&&t<=1;});}
function lineHits(curve,line){const d=sub(line[3],line[0]),len=dot(d,d),c=polynomial(curve.map(q=>cross(d,sub(q,line[0]))/Math.sqrt(len)));if(c.every(v=>Math.abs(v)<1e-10))return [];const hits=[];for(const t of roots(c)){const point=at(curve,t),q=dot(sub(point,line[0]),d)/len;if(q< -1e-9||q>1+1e-9)continue;for(const u of roots(polynomial(line.map(p=>dot(sub(p,line[0]),d)/len-q)))){const v=derivative(curve,t),w=derivative(line,u);hits.push({t,u,point,kind:Math.abs(cross(v,w))<=1e-6*Math.max(1,norm(v)*norm(w))?'tangent':'crossing',residual:norm(sub(point,at(line,u)))});}}return hits;}
export function refinedIntersections(a,b,tolerance=.1){
 const A=segments(a),B=segments(b),out=[];const add=(i,j,h)=>{const x={a:i+h.t,b:j+h.u,point:h.point,kind:h.kind,residual:h.residual};if(!out.some(q=>Math.abs(q.a-x.a)<1e-6&&Math.abs(q.b-x.b)<1e-6))out.push(x);};
 for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++){if(isLine(B[j]))for(const h of lineHits(A[i],B[j]))add(i,j,h);else if(isLine(A[i]))for(const h of lineHits(B[j],A[i]))add(i,j,{...h,t:h.u,u:h.t});}
 for(const h of curveIntersections(a,b,tolerance)){const i=Math.min(A.length-1,Math.floor(h.a)),j=Math.min(B.length-1,Math.floor(h.b));if(isLine(A[i])||isLine(B[j]))continue;let t=h.a-i,u=h.b-j;
 for(let k=0;k<20;k++){const p=at(A[i],t),q=at(B[j],u),d=derivative(A[i],t),e=derivative(B[j],u),v=sub(q,p),den=cross(d,e);if(Math.abs(den)<1e-12)break;const nt=clamp(t+cross(v,e)/den),nu=clamp(u+cross(v,d)/den);if(Math.abs(nt-t)+Math.abs(nu-u)<1e-12){t=nt;u=nu;break;}t=nt;u=nu;}
 const p=at(A[i],t),q=at(B[j],u),residual=norm(sub(p,q));if(residual<1e-6)add(i,j,{t,u,point:p.map((v,k)=>(v+q[k])/2),kind:'crossing',residual});}
 return out.sort((x,y)=>x.a-y.a||x.b-y.b);
}
