import {hex} from '../cryo-design-tokens/index.mjs';
import {escapeXML} from './index.mjs';
import {multiPath,validateDocument} from './path-scene.mjs';
import {identity,multiply,parseTransform,transformPoint} from './arc-transform.mjs';
import {parseAdvancedPath} from './paint-import.mjs';
import {validateStrokeStyle,strokeAttributes,parseDash} from './stroke-style.mjs';
const ns='http://www.w3.org/2000/svg',id=v=>{if(typeof v!=='string'||!/^[A-Za-z][A-Za-z0-9_-]{0,39}$/.test(v))throw new TypeError('Invalid gradient ID');return v;};
const num=(v,min,max)=>{if(typeof v!=='number'||!Number.isFinite(v)||v<min||v>max)throw new RangeError('Invalid paint number');return v;};
const matrix=m=>{if(!Array.isArray(m)||m.length!==6)throw new TypeError('Invalid matrix');return m.map(v=>num(v,-1e6,1e6));};
const paint=(v,ids)=>{if(v==='none')return v;const ref=typeof v==='string'&&/^url\(#([A-Za-z][A-Za-z0-9_-]{0,39})\)$/.exec(v);if(ref){if(!ids.has(ref[1]))throw new TypeError('Unknown gradient');return v;}return hex(v);};
export function validatePaintV3(doc){
 if(!doc||typeof doc.title!=='string'||!doc.title.trim()||doc.title.length>80||/[\u0000-\u001f]/.test(doc.title)||!Array.isArray(doc.gradients)||doc.gradients.length>16||!Array.isArray(doc.paths)||!doc.paths.length||doc.paths.length>16)throw new TypeError('Invalid painted document');
 const ids=new Set(),gradients=doc.gradients.map(g=>{const key=id(g.id);if(ids.has(key))throw new TypeError('Duplicate gradient');ids.add(key);if(!Array.isArray(g.stops)||g.stops.length<2||g.stops.length>16)throw new RangeError('Gradient stop limit');
 const stops=g.stops.map(s=>({offset:num(s.offset,0,1),color:hex(s.color),opacity:num(s.opacity??1,0,1)}));if(stops.some((s,i)=>i&&s.offset<stops[i-1].offset))throw new RangeError('Unsorted stops');
 const kind=g.kind??'linear',transform=matrix(g.transform??identity()),spread=g.spread??'pad';if(!['linear','radial'].includes(kind)||!['pad','reflect','repeat'].includes(spread))throw new TypeError('Invalid gradient kind or spread');
 const geometry=kind==='radial'?{cx:num(g.cx??.5,0,1),cy:num(g.cy??.5,0,1),r:num(g.r??.5,.000001,1),fx:num(g.fx??g.cx??.5,0,1),fy:num(g.fy??g.cy??.5,0,1)}:{x1:num(g.x1??0,0,1),y1:num(g.y1??0,0,1),x2:num(g.x2??1,0,1),y2:num(g.y2??0,0,1)};return {id:key,kind,transform,spread,...geometry,stops};});
 let count=0;const paths=doc.paths.map(p=>{const d=validateDocument({title:'Paint',layers:p.layers});count+=d.layers.length;if(!d.layers.length||count>16)throw new RangeError('Path limit');
 const transform=matrix(p.transform??identity());for(const l of d.layers)for(const pt of l.points)transformPoint(transform,pt);
 const fill=paint(p.fill,ids),stroke=paint(p.stroke,ids);if(fill==='none'&&stroke==='none')throw new TypeError('Invisible path');if(!['nonzero','evenodd'].includes(p.rule)||!['butt','round','square'].includes(p.cap)||!['miter','round','bevel'].includes(p.join))throw new TypeError('Invalid paint style');
 return {layers:d.layers,transform,fill,stroke,width:num(p.width,1,20),rule:p.rule,cap:p.cap,join:p.join,fillOpacity:num(p.fillOpacity??1,0,1),strokeOpacity:num(p.strokeOpacity??1,0,1),opacity:num(p.opacity??1,0,1),strokeStyle:validateStrokeStyle(p.strokeStyle)};});return {title:doc.title,gradients,paths};
}
export function paintV3SVG(doc){const d=validatePaintV3(doc);const defs=d.gradients.map(g=>{const tag=g.kind==='radial'?'radialGradient':'linearGradient',keys=g.kind==='radial'?['cx','cy','r','fx','fy']:['x1','y1','x2','y2'];return '<'+tag+' id="'+g.id+'" gradientUnits="objectBoundingBox" gradientTransform="matrix('+g.transform.join(' ')+')" spreadMethod="'+g.spread+'" '+keys.map(k=>k+'="'+g[k]+'"').join(' ')+'>'+g.stops.map(s=>'<stop offset="'+s.offset+'" stop-color="'+s.color+'" stop-opacity="'+s.opacity+'"/>').join('')+'</'+tag+'>';}).join('');
 return '<svg xmlns="'+ns+'" viewBox="0 0 320 200" role="img"><title>'+escapeXML(d.title)+'</title><defs>'+defs+'</defs>'+d.paths.map(p=>'<path d="'+p.layers.map(multiPath).join(' ')+'" transform="matrix('+p.transform.join(' ')+')" fill="'+p.fill+'" stroke="'+p.stroke+'" stroke-width="'+p.width+'" fill-rule="'+p.rule+'" stroke-linecap="'+p.cap+'" stroke-linejoin="'+p.join+'" fill-opacity="'+p.fillOpacity+'" stroke-opacity="'+p.strokeOpacity+'" opacity="'+p.opacity+'"'+strokeAttributes(p.strokeStyle)+'/>').join('')+'</svg>';}
export function importPaintV3(text,Parser=globalThis.DOMParser){
 if(typeof text!=='string'||text.length>65536||/[&]|<\s*[!?]/.test(text))throw new SyntaxError('Unsupported XML declaration or entity');if(typeof Parser!=='function')throw new Error('XML parser unavailable');
 const doc=new Parser().parseFromString(text,'image/svg+xml'),root=doc.documentElement;if(doc.querySelector('parsererror')||root.localName!=='svg'||root.namespaceURI!==ns)throw new SyntaxError('Invalid SVG document');
 const allowed=(n,keys)=>{for(const a of n.attributes)if(!keys.includes(a.name))throw new SyntaxError('Unsupported attribute: '+a.name);};
 let visited=0;const kids=n=>{const out=[];for(const c of n.childNodes){if(++visited>512)throw new RangeError('XML node limit');if(c.nodeType===3&&!c.textContent.trim())continue;if(c.nodeType!==1||c.namespaceURI!==ns)throw new SyntaxError('Unsupported XML node');out.push(c);}return out;};
 const leaf=n=>{if(kids(n).length)throw new SyntaxError('Expected leaf');};
 const attr=(n,k,d)=>n.getAttribute(k)??d;
 const numeric=(n,k,d)=>{const s=attr(n,k,String(d));if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(s))throw new SyntaxError('Invalid numeric attribute');return Number(s);};
 const fraction=(n,k,d)=>{const s=attr(n,k,String(d));return s.endsWith('%')?num(Number(s.slice(0,-1))/100,0,1):numeric(n,k,d);};
 allowed(root,['xmlns','viewBox','width','height','role']);if(attr(root,'viewBox','').trim().split(/\s+/).join(' ')!=='0 0 320 200')throw new RangeError('Expected viewBox 0 0 320 200');
 const result={title:'Imported SVG',gradients:[],paths:[]};
 function walk(n,m,depth){if(depth>4)throw new RangeError('Group depth limit');for(const c of kids(n)){
 if(c.localName==='title'){allowed(c,[]);if(c.children.length)throw new SyntaxError('Invalid title');if(depth===0)result.title=c.textContent;continue;}
 if(c.localName==='defs'&&depth===0){allowed(c,[]);for(const g of kids(c)){if(!['linearGradient','radialGradient'].includes(g.localName))throw new SyntaxError('Unsupported gradient');const radial=g.localName==='radialGradient';allowed(g,['id','gradientUnits','gradientTransform','spreadMethod',...(radial?['cx','cy','r','fx','fy']:['x1','y1','x2','y2'])]);if(attr(g,'gradientUnits','objectBoundingBox')!=='objectBoundingBox')throw new SyntaxError('Unsupported gradient units');
 const stops=kids(g).map(s=>{if(s.localName!=='stop')throw new SyntaxError('Expected stop');allowed(s,['offset','stop-color','stop-opacity']);leaf(s);return {offset:fraction(s,'offset',0),color:attr(s,'stop-color','#000000'),opacity:numeric(s,'stop-opacity',1)};});result.gradients.push({id:attr(g,'id',''),kind:radial?'radial':'linear',transform:parseTransform(attr(g,'gradientTransform','')),spread:attr(g,'spreadMethod','pad'),...(radial?{cx:fraction(g,'cx',.5),cy:fraction(g,'cy',.5),r:fraction(g,'r',.5),fx:fraction(g,'fx',fraction(g,'cx',.5)),fy:fraction(g,'fy',fraction(g,'cy',.5))}:{x1:fraction(g,'x1',0),y1:fraction(g,'y1',0),x2:fraction(g,'x2',1),y2:fraction(g,'y2',0)}),stops});}continue;}
 if(c.localName==='g'){allowed(c,['transform']);walk(c,multiply(m,parseTransform(attr(c,'transform',''))),depth+1);continue;}
 if(c.localName!=='path')throw new SyntaxError('Only paths supported');allowed(c,['d','transform','fill','stroke','stroke-width','fill-rule','stroke-linecap','stroke-linejoin','fill-opacity','stroke-opacity','opacity','stroke-dasharray','stroke-dashoffset','stroke-miterlimit','vector-effect']);leaf(c);
 const d=parseAdvancedPath(attr(c,'d',''));result.paths.push({layers:d.layers,transform:multiply(m,parseTransform(attr(c,'transform',''))),fill:attr(c,'fill','#000000'),stroke:attr(c,'stroke','none'),width:numeric(c,'stroke-width',1),rule:attr(c,'fill-rule','nonzero'),cap:attr(c,'stroke-linecap','butt'),join:attr(c,'stroke-linejoin','miter'),fillOpacity:numeric(c,'fill-opacity',1),strokeOpacity:numeric(c,'stroke-opacity',1),opacity:numeric(c,'opacity',1),strokeStyle:{dash:parseDash(c.getAttribute('stroke-dasharray')),dashOffset:numeric(c,'stroke-dashoffset',0),miterLimit:numeric(c,'stroke-miterlimit',4),vectorEffect:attr(c,'vector-effect','none')}});
 }}walk(root,identity(),0);return validatePaintV3(result);
}
