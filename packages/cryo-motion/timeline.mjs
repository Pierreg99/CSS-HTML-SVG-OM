const number=(n,min,max)=>{if(typeof n!=='number'||!Number.isFinite(n)||n<min||n>max)throw new RangeError('Invalid timeline number');return n;};
export const defaultTimeline=()=>({duration:1200,frames:[{at:0,x:0,opacity:1,scale:1},{at:100,x:20,opacity:.8,scale:1.04}]});
export function validateTimeline(t){
 if(!t||!Array.isArray(t.frames)||t.frames.length<2||t.frames.length>12)throw new TypeError('Expected 2–12 keyframes');
 const frames=t.frames.map(f=>({at:number(f.at,0,100),x:number(f.x,-40,40),opacity:number(f.opacity,0,1),scale:number(f.scale,.5,1.2)}));
 if(frames[0].at!==0||frames.at(-1).at!==100||frames.some((f,i)=>i&&f.at<=frames[i-1].at))throw new RangeError('Keyframes must increase from 0 to 100');
 return {duration:number(t.duration,100,10000),frames};
}
export function sampleTimeline(t,at){const v=validateTimeline(t),p=number(at,0,100);const i=v.frames.findIndex(f=>f.at>=p);if(i===0)return {...v.frames[0]};const a=v.frames[i-1],b=v.frames[i],r=(p-a.at)/(b.at-a.at);return {at:p,x:a.x+(b.x-a.x)*r,opacity:a.opacity+(b.opacity-a.opacity)*r,scale:a.scale+(b.scale-a.scale)*r};}
export function timelineCSS(t){const v=validateTimeline(t);return '@keyframes cryo-project-motion {\n'+v.frames.map(f=>f.at+'% { transform: translateX('+f.x+'px) scale('+f.scale+'); opacity: '+f.opacity+'; }').join('\n')+'\n}\n@media (prefers-reduced-motion: no-preference) { .animated { animation: cryo-project-motion '+v.duration+'ms linear both; } }\n';}
