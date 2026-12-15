
import {importPaintV4,paintV4SVG} from '../packages/cryo-svg-engine/paint-v4.mjs';
import {createPaintSDKV4} from '../packages/cryo-html-components/paint-sdk-v4.mjs';
import {defaultTokens} from '../packages/cryo-design-tokens/studio.mjs';
import {parseAdvancedPath} from '../packages/cryo-svg-engine/paint-import.mjs';
import {curveContacts} from '../packages/cryo-svg-engine/curve-contacts.mjs';
import {strokeMesh,strokeMeshSVG} from '../packages/cryo-svg-engine/stroke-mesh.mjs';
import {regionTopology} from '../packages/cryo-svg-engine/region-topology.mjs';
const $=id=>document.getElementById(id);let state;
const image=(id,s)=>{$(id).src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);};
const action=(id,status,fn)=>$(id).addEventListener('click',()=>{try{fn();}catch(e){$(status).textContent=e.message;}});
function paint(){const d=importPaintV4($('paint-input').value),svg=paintV4SVG(d);state=d;$('paint-output').value=svg;image('paint-preview',svg);$('paint-status').textContent=d.clips.length+' clips; '+d.masks.length+' masks.';}
function contacts(){const a=['curve-a','curve-b'].map(id=>{const d=parseAdvancedPath($(id).value);if(d.layers.length!==1)throw new Error('One subpath required');return d.layers[0];});const h=curveContacts(...a);$('hits').value=JSON.stringify(h,null,2);$('contact-status').textContent=h.contacts.length+' contacts; '+h.overlaps.length+' overlap intervals.';}
function mesh(){const raw=$('polyline').value;if(raw.length>10000)throw new RangeError('Polyline input limit');const p=JSON.parse(raw),options={width:$('width').valueAsNumber,cap:$('cap').value,join:$('join').value};image('mesh-preview',strokeMeshSVG(p,options));$('mesh-status').textContent=strokeMesh(p,options).length+' triangles.';}
function topology(){const a={outer:[[10,10],[110,10],[110,110],[10,110]],holes:[]},b={outer:[[40,40],[60,40],[60,60],[40,60]],holes:[]},t=regionTopology(a,b,'difference');$('rings').value=JSON.stringify(t.rings,null,2);$('topology-status').textContent=t.rings.length+' rings; area '+t.area.toFixed(2)+'.';}
action('paint-import','paint-status',paint);action('contacts','contact-status',contacts);action('mesh','mesh-status',mesh);action('topology','topology-status',topology);
action('sdk-zip','sdk-status',()=>{const u=URL.createObjectURL(new Blob([createPaintSDKV4(defaultTokens(),state).zip()],{type:'application/zip'})),a=document.createElement('a');a.href=u;a.download='cryo-painted-sdk-v4.zip';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);$('sdk-status').textContent='SDK v4 bundle generated.';});
$('paint-input').value='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><defs><clipPath id="cut"><path d="M20 20 H240 V160 H20 Z"/></clipPath><mask id="fade" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" x="0" y="0" width="320" height="200" mask-type="alpha"><path d="M10 10 H300 V180 H10 Z" fill="#ffffff" opacity="0.7"/></mask></defs><path d="M10 10 H300 V180 H10 Z" fill="#48dcff" clip-path="url(#cut)" mask="url(#fade)"/></svg>';paint();contacts();mesh();topology();
