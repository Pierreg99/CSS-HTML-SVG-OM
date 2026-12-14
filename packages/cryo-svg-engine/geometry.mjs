import {validateLayer,validateDocument} from './path-scene.mjs';
const editable=l=>{const v=validateLayer(l);if(v.locked)throw new Error('Layer is locked');return v;};
const same=(a,b)=>a[0]===b[0]&&a[1]===b[1];
export function joinLayers(doc,first,second){
 const d=validateDocument(doc);
 if(!Number.isInteger(first)||!Number.isInteger(second)||first===second||!d.layers[first]||!d.layers[second])throw new RangeError('Choose two different paths');
 const a=editable(d.layers[first]),b=editable(d.layers[second]);
 if(a.color!==b.color||a.width!==b.width||a.visible!==b.visible)throw new Error('Path styles must match');
 if(!same(a.points.at(-1),b.points[0]))throw new Error('Path endpoints must match exactly');
 a.points.push(...b.points.slice(1));d.layers[first]=validateLayer(a);d.layers.splice(second,1);return validateDocument(d);
}
export function closeLayer(layer){
 const l=editable(layer),a=l.points.at(-1),b=l.points[0];
 if(same(a,b))return l;
 l.points.push(a.map((x,i)=>x+(b[i]-x)/3),a.map((x,i)=>x+2*(b[i]-x)/3),[...b]);return validateLayer(l);
}
function cubic(p,t){const u=1-t;return u**3*p[0]+3*u*u*t*p[1]+3*u*t*t*p[2]+t**3*p[3];}
function extrema(p){const a=-p[0]+3*p[1]-3*p[2]+p[3],b=2*(p[0]-2*p[1]+p[2]),c=p[1]-p[0];if(Math.abs(a)<1e-10)return Math.abs(b)<1e-10?[]:[-c/b];const disc=b*b-4*a*c;return disc<0?[]:[(-b+Math.sqrt(disc))/(2*a),(-b-Math.sqrt(disc))/(2*a)];}
export function curveBounds(layer){
 const l=validateLayer(layer),values=[[],[]];
 for(let i=0;i<l.points.length-1;i+=3)for(let k=0;k<2;k++){const p=l.points.slice(i,i+4).map(q=>q[k]);for(const t of [0,1,...extrema(p).filter(t=>t>0&&t<1)])values[k].push(cubic(p,t));}
 return {left:Math.min(...values[0]),right:Math.max(...values[0]),top:Math.min(...values[1]),bottom:Math.max(...values[1])};
}

export function separateLayer(doc,index,anchor){
 const d=validateDocument(doc);
 if(!Number.isInteger(index)||!d.layers[index])throw new RangeError('Choose an existing layer');
 const l=editable(d.layers[index]),segments=(l.points.length-1)/3;
 if(!Number.isInteger(anchor)||anchor<1||anchor>=segments)throw new RangeError('Choose an interior anchor');
 const a={...l,points:l.points.slice(0,anchor*3+1)},b={...l,name:l.name.slice(0,73)+' part 2',points:l.points.slice(anchor*3)};
 d.layers.splice(index,1,a,b);return validateDocument(d);
}

export function reverseJoinLayers(doc,first,second){const d=validateDocument(doc);if(!Number.isInteger(second)||!d.layers[second]||first===second)throw new RangeError('Choose two different paths');const l=editable(d.layers[second]);l.points.reverse();d.layers[second]=l;return joinLayers(d,first,second);}
