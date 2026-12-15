const limit=n=>{if(typeof n!=='number'||!Number.isFinite(n)||Math.abs(n)>1e6)throw new RangeError('Geometry limit');return n;};
export const identity=()=>[1,0,0,1,0,0];
export function multiply(a,b){return [a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]].map(limit);}
export function transformPoint(m,p){return [limit(m[0]*p[0]+m[2]*p[1]+m[4]),limit(m[1]*p[0]+m[3]*p[1]+m[5])];}
export function parseTransform(source=''){
 if(typeof source!=='string'||source.length>1024)throw new RangeError('Transform limit');
 let s=source.trim(),m=identity(),count=0;
 while(s){const hit=/^(matrix|translate|scale|rotate|skewX|skewY)\s*\(([^()]*)\)/.exec(s);if(!hit||++count>16)throw new SyntaxError('Unsupported transform');
 const raw=hit[2].trim();if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?(?:(?:\s*,\s*|\s+)[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)*$/.test(raw))throw new SyntaxError('Invalid transform arguments');
 const n=raw.split(/\s*,\s*|\s+/).map(v=>limit(Number(v))),[x,y=x,z]=n;let t;
 if(hit[1]==='matrix'&&n.length===6)t=n;
 else if(hit[1]==='translate'&&[1,2].includes(n.length))t=[1,0,0,1,x,n[1]??0];
 else if(hit[1]==='scale'&&[1,2].includes(n.length))t=[x,0,0,y,0,0];
 else if(hit[1]==='rotate'&&[1,3].includes(n.length)){const a=x*Math.PI/180,c=Math.cos(a),q=Math.sin(a);t=[c,q,-q,c,0,0];if(n.length===3)t=multiply(multiply([1,0,0,1,y,z],t),[1,0,0,1,-y,-z]);}
 else if(['skewX','skewY'].includes(hit[1])&&n.length===1){const q=limit(Math.tan(x*Math.PI/180));t=hit[1]==='skewX'?[1,0,q,1,0,0]:[1,q,0,1,0,0];}
 else throw new SyntaxError('Invalid transform arity');
 m=multiply(m,t);s=s.slice(hit[0].length).trim();if(s.startsWith(',')){s=s.slice(1).trim();if(!s)throw new SyntaxError('Trailing comma');}
 }return m;
}
// Ellipse endpoint-to-center conversion, at most 90 degrees per approximating cubic.
export function arcCubics(start,rx,ry,rotation,large,sweep,end){
 [...start,...end,rx,ry,rotation].forEach(limit);if(![0,1].includes(large)||![0,1].includes(sweep)||rx<0||ry<0)throw new RangeError('Invalid arc flags or radii');
 if(start[0]===end[0]&&start[1]===end[1])return [];
 if(rx===0||ry===0)return [[start.map((n,i)=>n+(end[i]-n)/3),start.map((n,i)=>n+2*(end[i]-n)/3),[...end]]];
 const phi=rotation*Math.PI/180,c=Math.cos(phi),s=Math.sin(phi),dx=(start[0]-end[0])/2,dy=(start[1]-end[1])/2,x=c*dx+s*dy,y=-s*dx+c*dy;
 const lambda=(x/rx)**2+(y/ry)**2;if(!Number.isFinite(lambda))throw new RangeError('Arc numeric limit');if(lambda>1){rx*=Math.sqrt(lambda);ry*=Math.sqrt(lambda);}
 const denom=(rx*y)**2+(ry*x)**2;if(!Number.isFinite(denom)||denom===0)throw new RangeError('Arc numeric limit');
 const k=(large===sweep?-1:1)*Math.sqrt(Math.max(0,((rx*ry)**2-denom)/denom)),cxp=k*rx*y/ry,cyp=-k*ry*x/rx,cx=c*cxp-s*cyp+(start[0]+end[0])/2,cy=s*cxp+c*cyp+(start[1]+end[1])/2;
 const u=[(x-cxp)/rx,(y-cyp)/ry],v=[(-x-cxp)/rx,(-y-cyp)/ry];let theta=Math.atan2(u[1],u[0]),delta=Math.atan2(u[0]*v[1]-u[1]*v[0],u[0]*v[0]+u[1]*v[1]);if(!sweep&&delta>0)delta-=2*Math.PI;if(sweep&&delta<0)delta+=2*Math.PI;
 const count=Math.max(1,Math.ceil(Math.abs(delta)/(Math.PI/2)-1e-12)),step=delta/count,out=[];
 const at=t=>[cx+c*rx*Math.cos(t)-s*ry*Math.sin(t),cy+s*rx*Math.cos(t)+c*ry*Math.sin(t)], tangent=t=>[-c*rx*Math.sin(t)-s*ry*Math.cos(t),-s*rx*Math.sin(t)+c*ry*Math.cos(t)];
 for(let i=0;i<count;i++){const a=theta+i*step,b=a+step,h=4/3*Math.tan(step/4),p=at(a),q=at(b),d=tangent(a),e=tangent(b);out.push([p.map((n,j)=>limit(n+h*d[j])),q.map((n,j)=>limit(n-h*e[j])),i===count-1?[...end]:q.map(limit)]);}
 return out;
}
