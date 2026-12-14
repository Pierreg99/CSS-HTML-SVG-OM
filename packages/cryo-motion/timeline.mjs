const number=(n,min,max)=>{if(typeof n!=='number'||!Number.isFinite(n)||n<min||n>max)throw new RangeError('Invalid timeline number');return n;};
export const defaultTimeline=()=>({duration:1200,easing:'linear',frames:[{at:0,x:0,opacity:1,scale:1},{at:100,x:20,opacity:.8,scale:1.04}]});
export function validateTimeline(t){
 if(!t||!Array.isArray(t.frames)||t.frames.length<2||t.frames.length>12)throw new TypeError('Expected 2–12 keyframes');
 const frames=t.frames.map(f=>({at:number(f.at,0,100),x:number(f.x,-40,40),opacity:number(f.opacity,0,1),scale:number(f.scale,.5,1.2)}));
 if(frames[0].at!==0||frames.at(-1).at!==100||frames.some((f,i)=>i&&f.at<=frames[i-1].at))throw new RangeError('Keyframes must increase from 0 to 100');
 const easing=t.easing??'linear';if(!['linear','ease-in','ease-out','ease-in-out'].includes(easing))throw new RangeError('Invalid easing');return {duration:number(t.duration,100,10000),easing,frames};
}
export function sampleTimeline(t,at){const v=validateTimeline(t),p=number(at,0,100);const i=v.frames.findIndex(f=>f.at>=p);if(i===0)return {...v.frames[0]};const a=v.frames[i-1],b=v.frames[i],r=ease((p-a.at)/(b.at-a.at),v.easing);return {at:p,x:a.x+(b.x-a.x)*r,opacity:a.opacity+(b.opacity-a.opacity)*r,scale:a.scale+(b.scale-a.scale)*r};}
export function timelineCSS(t){const v=validateTimeline(t);return '@keyframes cryo-project-motion {\n'+v.frames.map(f=>f.at+'% { transform: translateX('+f.x+'px) scale('+f.scale+'); opacity: '+f.opacity+'; }').join('\n')+'\n}\n@media (prefers-reduced-motion: no-preference) { .animated { animation: cryo-project-motion '+v.duration+'ms '+v.easing+' both; } }\n';}

const curves={'ease-in':[.42,0,1,1],'ease-out':[0,0,.58,1],'ease-in-out':[.42,0,.58,1]};
function ease(t,name){if(name==='linear'||t===0||t===1)return t;const [x1,y1,x2,y2]=curves[name];const bez=(u,a,b)=>3*(1-u)**2*u*a+3*(1-u)*u*u*b+u**3;let lo=0,hi=1;for(let i=0;i<24;i++){const m=(lo+hi)/2;if(bez(m,x1,x2)<t)lo=m;else hi=m;}return bez((lo+hi)/2,y1,y2);}
