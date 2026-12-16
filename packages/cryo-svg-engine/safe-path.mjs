import {defaultLayer,validateLayer,validateDocument} from './path-scene.mjs';
import {arcCubics,transformPoint} from './arc-transform.mjs';
const number=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/;
function tokenize(s,arcs=false){
 if(typeof s!=='string'||s.length>16384)throw new RangeError('Path input limit');
 const a=[];let i=0;
 while(i<s.length){const tail=s.slice(i),ws=/^\s+/.exec(tail);if(ws){i+=ws[0].length;continue;}
  if(tail[0]===','){if(typeof a.at(-1)!=='number'||!/^\s*[+.\-\d]/.test(tail.slice(1)))throw new SyntaxError('Invalid comma');i++;continue;}
  if((arcs?/^[MLHVCSQTAZmlhvcsqtaz]/:/^[MLHVCSQTZmlhvcsqtz]/).test(tail)){a.push(tail[0]);i++;continue;}
  const n=number.exec(tail);if(!n)throw new SyntaxError('Unsupported path syntax');const v=Number(n[0]);if(!Number.isFinite(v))throw new RangeError('Non-finite coordinate');a.push(v);i+=n[0].length;
  if(a.length>1024)throw new RangeError('Path token limit');
 }
 return a;
}
const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const reflect=(p,c)=>p.map((v,i)=>2*v-c[i]);
export function parsePathData(source,style={},options={}){
 const tokens=tokenize(source,options.arcs===true);let i=0,cmd=null,at=[0,0],start=null,points=[],layers=[],previous='',lastC=null,lastQ=null;
 const take=()=>{const v=tokens[i++];if(typeof v!=='number')throw new SyntaxError('Missing coordinate');return v;};
 const pair=rel=>{const x=take(),y=take();return rel?[at[0]+x,at[1]+y]:[x,y];};
 const flush=()=>{if(points.length){if(points.length<4)throw new SyntaxError('Empty subpath');layers.push(validateLayer({...defaultLayer('Path '+(layers.length+1)),...style,points:options.matrix?points.map(p=>transformPoint(options.matrix,p).map((v,i)=>Math.abs(v)<1e-9?0:Math.abs(v-(i?200:320))<1e-9?(i?200:320):v)):points}));if(layers.length>16)throw new RangeError('Layer limit');}points=[];};
 const cubic=(c1,c2,end)=>{if(!start)throw new SyntaxError('Path must start with M');points.push(c1,c2,end);if(points.length>49)throw new RangeError('Segment limit');at=end;};
 const line=end=>cubic(lerp(at,end,1/3),lerp(at,end,2/3),end);
 while(i<tokens.length){if(typeof tokens[i]==='string')cmd=tokens[i++];else if(!cmd)throw new SyntaxError('Expected command');
  const op=cmd.toUpperCase(),rel=cmd!==op;
  if(!start&&op!=='M')throw new SyntaxError('Path must start with M');
  if(op==='Z'){if(at[0]!==start[0]||at[1]!==start[1])line([...start]);at=[...start];cmd=null;previous='Z';continue;}
  if(op==='M'){const end=pair(rel);flush();at=end;start=end;points=[end];cmd=rel?'l':'L';}
  else if(op==='L')line(pair(rel));
  else if(op==='H'){const x=take();line([rel?at[0]+x:x,at[1]]);}
  else if(op==='V'){const y=take();line([at[0],rel?at[1]+y:y]);}
  else if(op==='C'){const a=pair(rel),b=pair(rel),end=pair(rel);cubic(a,b,end);lastC=b;}
  else if(op==='S'){const a=['C','S'].includes(previous)?reflect(at,lastC):at,b=pair(rel),end=pair(rel);cubic(a,b,end);lastC=b;}
  else if(op==='A'){const rx=take(),ry=take(),rotation=take(),large=take(),sweep=take(),end=pair(rel);for(const [a,b,e] of arcCubics(at,rx,ry,rotation,large,sweep,end))cubic(a,b,e);}
  else if(op==='Q'||op==='T'){const q=op==='Q'?pair(rel):(['Q','T'].includes(previous)?reflect(at,lastQ):at);const end=pair(rel);cubic(lerp(at,q,2/3),lerp(end,q,2/3),end);lastQ=q;}
  previous=op;
 }
 flush();if(!layers.length)throw new SyntaxError('No drawable path');return validateDocument({title:'Imported paths',layers});
}
export function smoothAnchor(layer,index,mode='aligned'){
 const l=validateLayer(layer);if(l.locked)throw new Error('Layer is locked');
 if(!Number.isInteger(index)||index%3||index<3||index>=l.points.length-1||!['aligned','symmetric'].includes(mode))throw new RangeError('Choose an interior anchor and mode');
 const p=l.points[index],a=l.points[index-1],b=l.points[index+1],v=[p[0]-a[0],p[1]-a[1]],length=Math.hypot(...v);
 if(length===0)throw new RangeError('Incoming handle has zero length');
 const distance=mode==='symmetric'?length:Math.hypot(b[0]-p[0],b[1]-p[1]);
 l.points[index+1]=p.map((n,k)=>n+v[k]/length*distance);return validateLayer(l);
}
const ns='http://www.w3.org/2000/svg';
function attrs(node,allowed){for(const a of node.attributes)if(!allowed.includes(a.name))throw new SyntaxError('Unsupported attribute: '+a.name);}
export function importSafeSVG(text,Parser=globalThis.DOMParser){
 if(typeof text!=='string'||text.length>65536||/[&]|<\s*[!?]/.test(text))throw new SyntaxError('Unsupported XML declaration or entity');
 if(typeof Parser!=='function')throw new Error('XML parser unavailable');
 const doc=new Parser().parseFromString(text,'image/svg+xml'),root=doc.documentElement;
 if(doc.querySelector('parsererror')||root.localName!=='svg'||root.namespaceURI!==ns)throw new SyntaxError('Invalid SVG document');
 attrs(root,['xmlns','viewBox','width','height','role']);
 if(root.getAttribute('viewBox')?.trim().split(/\s+/).join(' ')!=='0 0 320 200')throw new RangeError('Expected viewBox 0 0 320 200');
 const layers=[];let title='Imported SVG';
 function walk(parent,depth=0){
  if(depth>4)throw new RangeError('Group depth limit');
  for(const node of parent.childNodes){
   if(node.nodeType===3&&node.textContent.trim()==='')continue;
   if(node.nodeType!==1||node.namespaceURI!==ns)throw new SyntaxError('Unsupported XML node');
   if(node.localName==='title'){attrs(node,[]);if(node.children.length)throw new SyntaxError('Invalid title');if(depth===0)title=node.textContent;continue;}
   if(node.localName==='g'){attrs(node,[]);walk(node,depth+1);continue;}
   if(node.localName!=='path'||node.children.length||node.textContent.trim())throw new SyntaxError('Only path elements supported');
   attrs(node,['d','fill','stroke','stroke-width','stroke-linecap']);
   if(node.getAttribute('fill')!=='none'||!node.hasAttribute('stroke'))throw new SyntaxError('Expected stroke-only path');
   const d=parsePathData(node.getAttribute('d'),{color:node.getAttribute('stroke'),width:Number(node.getAttribute('stroke-width')??4)});
   for(const l of d.layers){layers.push({...l,name:'Path '+(layers.length+1)});if(layers.length>16)throw new RangeError('Layer limit');}
  }
 }
 walk(root);if(!layers.length)throw new SyntaxError('No paths');return validateDocument({title,layers});
}
