
import {regionBoolean,polygonArea} from './region-boolean.mjs';
import {signedArea} from './polygon-boolean.mjs';
const EPS=1e-7,key=p=>p.map(v=>Math.round(v/EPS)).join(','),cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
export function boundaryRings(pieces){
 if(!Array.isArray(pieces)||pieces.length>512)throw new RangeError('Piece limit');
 const points=new Map(),edges=new Map();let total=0,work=0;
 for(const p of pieces){if(!Array.isArray(p)||p.length<3||p.length>257)throw new RangeError('Invalid piece');for(const q of p){if(!Array.isArray(q)||q.length!==2||q.some(v=>!Number.isFinite(v)))throw new RangeError('Invalid point');points.set(key(q),q);if(++total>4096)throw new RangeError('Topology vertex budget');}}
 function edge(a,b){const ka=key(a),kb=key(b);if(ka===kb)return;const ab=ka+'>'+kb,ba=kb+'>'+ka;if(edges.has(ba))edges.delete(ba);else{if(edges.has(ab))throw new Error('Overlapping or inconsistent pieces');edges.set(ab,[ka,kb]);}}
 for(const raw of pieces){const p=signedArea(raw)<0?[...raw].reverse():raw;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],d=b.map((v,k)=>v-a[k]),len=d[0]**2+d[1]**2;if(len<EPS*EPS)continue;const cuts=[[0,a],[1,b]];for(const q of points.values()){if(++work>2000000)throw new RangeError('Topology split budget');const t=((q[0]-a[0])*d[0]+(q[1]-a[1])*d[1])/len;if(t>EPS&&t<1-EPS&&Math.abs(cross(a,b,q))<=EPS*Math.sqrt(len))cuts.push([t,q]);}cuts.sort((x,y)=>x[0]-y[0]);for(let k=1;k<cuts.length;k++)edge(cuts[k-1][1],cuts[k][1]);}}
 const next=new Map(),incoming=new Set();for(const [a,b] of edges.values()){if(next.has(a)||incoming.has(b))throw new Error('Non-manifold boundary');next.set(a,b);incoming.add(b);}const rings=[];while(next.size){const start=next.keys().next().value,ring=[];let k=start;do{if(!next.has(k))throw new Error('Open boundary');ring.push(points.get(k));const n=next.get(k);next.delete(k);k=n;}while(k!==start);if(ring.length<3)throw new Error('Degenerate boundary');rings.push({kind:signedArea(ring)>0?'outer':'hole',points:ring,area:Math.abs(signedArea(ring))});}return rings;
}
export function regionTopology(a,b,op){const pieces=regionBoolean(a,b,op);return {pieces,rings:boundaryRings(pieces),area:polygonArea(pieces)};}
