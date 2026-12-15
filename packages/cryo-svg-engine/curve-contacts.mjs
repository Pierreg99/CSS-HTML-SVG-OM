
import {validateLayer} from './path-scene.mjs';
import {refinedIntersections} from './curve-refinement.mjs';
const sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a[0]*b[0]+a[1]*b[1],cross=(a,b)=>a[0]*b[1]-a[1]*b[0],norm=a=>Math.hypot(...a),mid=(a,b)=>a.map((v,i)=>(v+b[i])/2),clamp=t=>Math.max(0,Math.min(1,t));
const evalAt=(p,t)=>[0,1].map(i=>((1-t)**3)*p[0][i]+3*(1-t)**2*t*p[1][i]+3*(1-t)*t*t*p[2][i]+t**3*p[3][i]);
const derivative=(p,t)=>[0,1].map(i=>3*((1-t)**2*(p[1][i]-p[0][i])+2*(1-t)*t*(p[2][i]-p[1][i])+t*t*(p[3][i]-p[2][i])));
function halves(p){const a=mid(p[0],p[1]),b=mid(p[1],p[2]),c=mid(p[2],p[3]),d=mid(a,b),e=mid(b,c),g=mid(d,e);return [[p[0],a,d,g],[g,e,c,p[3]]];}
function bounds(p){return [0,1].map(i=>[Math.min(...p.map(q=>q[i])),Math.max(...p.map(q=>q[i]))]);}
function overlaps(a,b){const x=bounds(a),y=bounds(b);return x.every(([lo,hi],i)=>lo<=y[i][1]+1e-10&&y[i][0]<=hi+1e-10);}
function segments(l){const p=validateLayer(l).points;return Array.from({length:(p.length-1)/3},(_,i)=>p.slice(i*3,i*3+4));}
const equal=(a,b)=>a.every((p,i)=>norm(sub(p,b[i]))<=1e-9);
function lineInfo(p){const d=sub(p[3],p[0]),n=dot(d,d);if(n<1e-12||p.some(q=>Math.abs(cross(d,sub(q,p[0])))>1e-8*Math.sqrt(n)))return null;const t=p.map(q=>dot(sub(q,p[0]),d)/n);if(t.some((v,i)=>i&&v<t[i-1]-1e-10))return null;return {d,n};}
function lineOverlap(a,b){const x=lineInfo(a),y=lineInfo(b);if(!x||!y||b.some(q=>Math.abs(cross(x.d,sub(q,a[0])))>1e-8*Math.sqrt(x.n)))return null;const project=q=>dot(sub(q,a[0]),x.d)/x.n,lo=Math.max(0,Math.min(project(b[0]),project(b[3]))),hi=Math.min(1,Math.max(project(b[0]),project(b[3])));if(hi-lo<1e-8)return null;
 const parameter=(p,target)=>{const increasing=project(p[3])>=project(p[0]);let l=0,h=1;for(let i=0;i<50;i++){const m=(l+h)/2;if((project(evalAt(p,m))<target)===increasing)l=m;else h=m;}return (l+h)/2;};return {a:[parameter(a,lo),parameter(a,hi)],b:[parameter(b,lo),parameter(b,hi)]};}
export function curveContacts(first,second,{tolerance=.1}={}){
 const A=segments(first),B=segments(second),contacts=[],intervals=[],skip=new Set();let visits=0;
 const add=h=>{if(contacts.length>=256)throw new RangeError('Contact limit');const old=contacts.find(q=>Math.abs(q.a-h.a)<2e-5&&Math.abs(q.b-h.b)<2e-5);if(old){if(h.residual<old.residual)Object.assign(old,h);return;}contacts.push(h);};
 for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++){const a=A[i],b=B[j];let overlap=null;if(equal(a,b))overlap={a:[0,1],b:[0,1]};else if(equal(a,[...b].reverse()))overlap={a:[0,1],b:[1,0]};else overlap=lineOverlap(a,b);if(overlap){intervals.push({a:overlap.a.map(t=>i+t),b:overlap.b.map(t=>j+t)});skip.add(i+':'+j);}}
 for(const h of refinedIntersections(first,second,tolerance)){const i=Math.min(A.length-1,Math.floor(h.a)),j=Math.min(B.length-1,Math.floor(h.b));if(!skip.has(i+':'+j))add(h);}
 for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++){if(skip.has(i+':'+j)||lineInfo(A[i])||lineInfo(B[j]))continue;const a=A[i],b=B[j],stack=[{a,b,t0:0,t1:1,u0:0,u1:1}];
 while(stack.length){if(++visits>60000)throw new RangeError('Contact subdivision budget');const n=stack.pop();if(!overlaps(n.a,n.b))continue;
 const dt=n.t1-n.t0,du=n.u1-n.u0;
 if(Math.max(dt,du)<=1/65536){let t=(n.t0+n.t1)/2,u=(n.u0+n.u1)/2;
  for(let k=0;k<32;k++){const p=evalAt(a,t),q=evalAt(b,u),v=sub(q,p),d=derivative(a,t),e=derivative(b,u),det=cross(d,e);if(Math.abs(det)<1e-12)break;const nt=clamp(t+cross(v,e)/det),nu=clamp(u+cross(v,d)/det);if(Math.abs(nt-t)+Math.abs(nu-u)<1e-13){t=nt;u=nu;break;}t=nt;u=nu;}
  const p=evalAt(a,t),q=evalAt(b,u),residual=norm(sub(p,q)),d=derivative(a,t),e=derivative(b,u);if(residual<=1e-8)add({a:i+t,b:j+u,point:mid(p,q),kind:Math.abs(cross(d,e))<=1e-5*Math.max(1,norm(d)*norm(e))?'tangent':'crossing',residual});continue;}
 if(dt>=du){const [l,h]=halves(n.a),t=(n.t0+n.t1)/2;stack.push({...n,a:l,t1:t},{...n,a:h,t0:t});}else{const [l,h]=halves(n.b),u=(n.u0+n.u1)/2;stack.push({...n,b:l,u1:u},{...n,b:h,u0:u});}
 }}
 return {contacts:contacts.sort((a,b)=>a.a-b.a||a.b-b.b),overlaps:intervals};
}
