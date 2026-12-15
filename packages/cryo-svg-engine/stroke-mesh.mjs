
const EPS=1e-8,sub=(a,b)=>a.map((v,i)=>v-b[i]),add=(a,b)=>a.map((v,i)=>v+b[i]),mul=(a,n)=>a.map(v=>v*n),cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
export function strokeMesh(points,{width=4,cap='butt',join='bevel',roundSteps=16}={}){
 if(!Array.isArray(points)||points.length<2||points.length>129||points.some(p=>!Array.isArray(p)||p.length!==2||p.some((v,i)=>typeof v!=='number'||!Number.isFinite(v)||v<0||v>(i?200:320))))throw new RangeError('Invalid polyline');
 if(typeof width!=='number'||!Number.isFinite(width)||width<=0||width>40||!['butt','square','round'].includes(cap)||!['bevel','round'].includes(join)||!Number.isInteger(roundSteps)||roundSteps<8||roundSteps>32)throw new RangeError('Invalid stroke style');
 const h=width/2,triangles=[],segments=[];const emit=(a,b,c)=>{if(Math.abs(cross(sub(b,a),sub(c,a)))<EPS)return;if(cross(sub(b,a),sub(c,a))<0)[b,c]=[c,b];triangles.push([a,b,c]);};
 const disk=p=>{for(let i=0;i<roundSteps;i++){const a=2*Math.PI*i/roundSteps,b=2*Math.PI*(i+1)/roundSteps;emit(p,add(p,[h*Math.cos(a),h*Math.sin(a)]),add(p,[h*Math.cos(b),h*Math.sin(b)]));}};
 for(let i=1;i<points.length;i++){const a=points[i-1],b=points[i],v=sub(b,a),len=Math.hypot(...v);if(len<EPS)throw new RangeError('Repeated point');const d=mul(v,1/len),n=[-d[1]*h,d[0]*h];segments.push({a,b,d,n});}
 for(let i=0;i<segments.length;i++){const s=segments[i],a=cap==='square'&&i===0?add(s.a,mul(s.d,-h)):s.a,b=cap==='square'&&i===segments.length-1?add(s.b,mul(s.d,h)):s.b;const p=add(a,s.n),q=add(b,s.n),r=sub(b,s.n),t=sub(a,s.n);emit(p,q,r);emit(p,r,t);}
 for(let i=1;i<segments.length;i++){const a=segments[i-1],b=segments[i],p=a.b,turn=cross(a.d,b.d);if(join==='round'){disk(p);continue;}if(Math.abs(turn)<EPS)continue;const side=turn>0?-1:1;emit(p,add(p,mul(a.n,side)),add(p,mul(b.n,side)));}
 if(cap==='round'){disk(points[0]);disk(points.at(-1));}return triangles;
}
// Consistently wound triangles are one compound nonzero-fill path; overlap is coverage, not additive area.
export function strokeMeshSVG(points,options){const triangles=strokeMesh(points,options);return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" role="img"><title>Polyline stroke mesh</title><path fill="#48dcff" fill-rule="nonzero" d="'+triangles.map(t=>'M '+t.map(p=>p.join(' ')).join(' L ')+' Z').join(' ')+'"/></svg>';}
