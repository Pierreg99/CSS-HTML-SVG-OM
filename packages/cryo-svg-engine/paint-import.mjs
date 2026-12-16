import {hex} from '../cryo-design-tokens/index.mjs';
import {escapeXML} from './index.mjs';
import {validateDocument,multiPath} from './path-scene.mjs';
import {parsePathData} from './safe-path.mjs';
import {identity,multiply,parseTransform} from './arc-transform.mjs';
const ns='http://www.w3.org/2000/svg',paint=v=>v==='none'?'none':hex(v);
export const parseAdvancedPath=(d,matrix=identity())=>parsePathData(d,{}, {arcs:true,matrix});
export function validatePaintDocument(doc){
 if(!doc||typeof doc.title!=='string'||!doc.title.trim()||doc.title.length>80||/[\u0000-\u001f]/.test(doc.title)||!Array.isArray(doc.paths)||!doc.paths.length||doc.paths.length>16)throw new TypeError('Invalid paint document');
 let count=0;const paths=doc.paths.map(p=>{const fill=paint(p.fill),stroke=paint(p.stroke);if(fill==='none'&&stroke==='none')throw new TypeError('Invisible path');if(typeof p.width!=='number'||!Number.isFinite(p.width)||p.width<1||p.width>20||!['nonzero','evenodd'].includes(p.rule))throw new TypeError('Invalid paint style');const d=validateDocument({title:'Paint',layers:p.layers});count+=d.layers.length;if(!d.layers.length||count>16)throw new RangeError('Path limit');return {fill,stroke,width:p.width,rule:p.rule,layers:d.layers};});return {title:doc.title,paths};
}
export function paintSVG(doc){const d=validatePaintDocument(doc);return '<svg xmlns="'+ns+'" viewBox="0 0 320 200" role="img"><title>'+escapeXML(d.title)+'</title>'+d.paths.map(p=>'<path d="'+p.layers.map(multiPath).join(' ')+'" fill="'+p.fill+'" fill-rule="'+p.rule+'" stroke="'+p.stroke+'" stroke-width="'+p.width+'" stroke-linecap="round"/>').join('')+'</svg>';}
export function importPaintSVG(text,Parser=globalThis.DOMParser){
 if(typeof text!=='string'||text.length>65536||/[&]|<\s*[!?]/.test(text))throw new SyntaxError('Unsupported XML declaration or entity');
 if(typeof Parser!=='function')throw new Error('XML parser unavailable');
 const doc=new Parser().parseFromString(text,'image/svg+xml'),root=doc.documentElement;
 if(doc.querySelector('parsererror')||root.localName!=='svg'||root.namespaceURI!==ns)throw new SyntaxError('Invalid SVG document');
 const allowed=(node,keys)=>{for(const a of node.attributes)if(!keys.includes(a.name))throw new SyntaxError('Unsupported attribute: '+a.name);};
 allowed(root,['xmlns','viewBox','width','height','role']);
 if(root.getAttribute('viewBox')?.trim().split(/\s+/).join(' ')!=='0 0 320 200')throw new RangeError('Expected viewBox 0 0 320 200');
 let title='Imported SVG',paths=[],visited=0;
 function walk(parent,m,depth){if(depth>4)throw new RangeError('Group depth limit');for(const n of parent.childNodes){
  if(++visited>256)throw new RangeError('XML node limit');
  if(n.nodeType===3&&!n.textContent.trim())continue;if(n.nodeType!==1||n.namespaceURI!==ns)throw new SyntaxError('Unsupported XML node');
  if(n.localName==='title'){allowed(n,[]);if(n.children.length)throw new SyntaxError('Invalid title');if(depth===0)title=n.textContent;continue;}
  if(n.localName==='g'){allowed(n,['transform']);walk(n,multiply(m,parseTransform(n.getAttribute('transform')??'')),depth+1);continue;}
  if(n.localName!=='path'||n.children.length||n.textContent.trim())throw new SyntaxError('Only path elements supported');
  allowed(n,['d','fill','stroke','stroke-width','fill-rule','transform','stroke-linecap']);
  const fill=paint(n.getAttribute('fill')??'#000000'),stroke=paint(n.getAttribute('stroke')??'none'),width=Number(n.getAttribute('stroke-width')??1),rule=n.getAttribute('fill-rule')??'nonzero';
  const matrix=multiply(m,parseTransform(n.getAttribute('transform')??''));
  const d=parseAdvancedPath(n.getAttribute('d'),matrix);
  paths.push({fill,stroke,width,rule,layers:d.layers});if(paths.length>16)throw new RangeError('Path limit');
 }}
 walk(root,identity(),0);return validatePaintDocument({title,paths});
}
