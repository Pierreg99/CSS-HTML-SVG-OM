import {validatePaintV3,paintV3SVG,importPaintV3} from './paint-v3.mjs';
import {validateDocument,multiPath} from './path-scene.mjs';
import {parseAdvancedPath} from './paint-import.mjs';
import {identity,parseTransform,transformPoint} from './arc-transform.mjs';
import {hex} from '../cryo-design-tokens/index.mjs';
const ns='http://www.w3.org/2000/svg',id=s=>{if(typeof s!=='string'||!/^[A-Za-z][A-Za-z0-9_-]{0,39}$/.test(s))throw new TypeError('Invalid definition ID');return s;};
const matrix=m=>{if(!Array.isArray(m)||m.length!==6||m.some(v=>typeof v!=='number'||!Number.isFinite(v)||Math.abs(v)>1e6))throw new RangeError('Invalid transform');return [...m];};
const opacity=n=>{if(typeof n!=='number'||!Number.isFinite(n)||n<0||n>1)throw new RangeError('Invalid opacity');return n;};
export function validatePaintV4(doc){
 const base=validatePaintV3(doc),ids=new Set(base.gradients.map(g=>g.id));let count=0;
 const definitions=(raw,kind)=>{if(!Array.isArray(raw)||raw.length>8)throw new RangeError('Definition limit');return raw.map(d=>{const key=id(d.id);if(ids.has(key))throw new Error('Duplicate definition ID');ids.add(key);if(!Array.isArray(d.shapes)||!d.shapes.length||d.shapes.length>8)throw new RangeError('Shape limit');const shapes=d.shapes.map(s=>{const layers=validateDocument({title:'Definition',layers:s.layers}).layers;count+=layers.length;if(!layers.length||count>32)throw new RangeError('Definition layer limit');const transform=matrix(s.transform??identity());for(const l of layers)for(const p of l.points)transformPoint(transform,p);const rule=s.rule??'nonzero';if(!['nonzero','evenodd'].includes(rule))throw new TypeError('Invalid rule');return {layers,transform,rule,...(kind==='mask'?{fill:hex(s.fill??'#ffffff'),opacity:opacity(s.opacity??1)}:{})};});const mode=d.mode??'luminance';if(kind==='mask'&&!['alpha','luminance'].includes(mode))throw new TypeError('Invalid mask mode');return {id:key,shapes,...(kind==='mask'?{mode}:{})};});};
 const clips=definitions(doc.clips??[],'clip'),masks=definitions(doc.masks??[],'mask');
 const ref=(s,defs)=>{if(s==null)return null;if(!defs.some(d=>d.id===s))throw new TypeError('Unknown definition reference');return s;};
 return {...base,clips,masks,paths:base.paths.map((p,i)=>({...p,clip:ref(doc.paths[i].clip,clips),mask:ref(doc.paths[i].mask,masks)}))};
}
function shapeSVG(s,mask){return '<path d="'+s.layers.map(multiPath).join(' ')+'" transform="matrix('+s.transform.join(' ')+')" '+(mask?'fill="'+s.fill+'" opacity="'+s.opacity+'" fill-rule="'+s.rule+'"':'clip-rule="'+s.rule+'"')+'/>';}
export function paintV4SVG(doc){const d=validatePaintV4(doc);let i=0;const base=paintV3SVG(d).replace(/<path [^>]+\/>/g,s=>{const p=d.paths[i++];return s.slice(0,-2)+(p.clip?' clip-path="url(#'+p.clip+')"':'')+(p.mask?' mask="url(#'+p.mask+')"':'')+'/>';});
 const defs=d.clips.map(c=>'<clipPath id="'+c.id+'" clipPathUnits="userSpaceOnUse">'+c.shapes.map(s=>shapeSVG(s,false)).join('')+'</clipPath>').join('')+d.masks.map(m=>'<mask id="'+m.id+'" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" x="0" y="0" width="320" height="200" mask-type="'+m.mode+'">'+m.shapes.map(s=>shapeSVG(s,true)).join('')+'</mask>').join('');return base.replace('</defs>',defs+'</defs>');}
export function importPaintV4(text,Parser=globalThis.DOMParser,Serializer=globalThis.XMLSerializer){
 if(typeof text!=='string'||text.length>65536||/[&]|<\s*[!?]/.test(text))throw new SyntaxError('Unsupported XML declaration or entity');if(typeof Parser!=='function'||typeof Serializer!=='function')throw new Error('XML parser unavailable');
 const doc=new Parser().parseFromString(text,'image/svg+xml'),root=doc.documentElement;if(doc.querySelector('parsererror')||root.localName!=='svg'||root.namespaceURI!==ns)throw new SyntaxError('Invalid SVG document');
 const allowed=(n,keys)=>{for(const a of n.attributes)if(!keys.includes(a.name))throw new SyntaxError('Unsupported attribute: '+a.name);};
 const children=n=>[...n.childNodes].filter(c=>!(c.nodeType===3&&!c.textContent.trim())).map(c=>{if(c.nodeType!==1||c.namespaceURI!==ns)throw new SyntaxError('Unsupported XML node');return c;});
 const get=(n,k,d)=>n.getAttribute(k)??d,clips=[],masks=[];
 for(const defs of children(root).filter(n=>n.localName==='defs'))for(const d of children(defs)){
 if(!['clipPath','mask'].includes(d.localName))continue;const mask=d.localName==='mask';
 allowed(d,mask?['id','maskUnits','maskContentUnits','x','y','width','height','mask-type']:['id','clipPathUnits']);
 if(mask){for(const [k,v] of Object.entries({maskUnits:'userSpaceOnUse',maskContentUnits:'userSpaceOnUse',x:'0',y:'0',width:'320',height:'200'}))if(get(d,k,'')!==v)throw new SyntaxError('Expected fixed user-space mask bounds');}else if(get(d,'clipPathUnits','userSpaceOnUse')!=='userSpaceOnUse')throw new SyntaxError('Unsupported clip units');
 const shapes=children(d).map(s=>{if(s.localName!=='path'||children(s).length)throw new SyntaxError('Only definition paths supported');allowed(s,mask?['d','transform','fill','opacity','fill-rule']:['d','transform','clip-rule']);return {layers:parseAdvancedPath(get(s,'d','')).layers,transform:parseTransform(get(s,'transform','')),rule:get(s,mask?'fill-rule':'clip-rule','nonzero'),...(mask?{fill:get(s,'fill','#000000'),opacity:Number(get(s,'opacity','1'))}:{})};});
 (mask?masks:clips).push({id:get(d,'id',''),shapes,...(mask?{mode:get(d,'mask-type','luminance')}:{})});d.remove();
 }
 const references=[];const ref=(p,k)=>{const s=p.getAttribute(k);p.removeAttribute(k);if(s===null||s==='none')return null;const m=/^url\(#([A-Za-z][A-Za-z0-9_-]{0,39})\)$/.exec(s);if(!m)throw new SyntaxError('Only local definition references');return m[1];};
 for(const p of root.querySelectorAll('path'))references.push({clip:ref(p,'clip-path'),mask:ref(p,'mask')});
 const base=importPaintV3(new Serializer().serializeToString(root),Parser);return validatePaintV4({...base,clips,masks,paths:base.paths.map((p,i)=>({...p,...references[i]}))});
}
