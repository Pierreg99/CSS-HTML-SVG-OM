
import {importPaintV3,paintV3SVG} from '../packages/cryo-svg-engine/paint-v3.mjs';
import {regionBoolean,polygonArea} from '../packages/cryo-svg-engine/region-boolean.mjs';
import {polygonsSVG} from '../packages/cryo-svg-engine/polygon-boolean.mjs';
import {parseAdvancedPath} from '../packages/cryo-svg-engine/paint-import.mjs';
import {refinedIntersections} from '../packages/cryo-svg-engine/curve-refinement.mjs';
import {createPaintSDKV3} from '../packages/cryo-html-components/paint-sdk-v3.mjs';
import {defaultTokens} from '../packages/cryo-design-tokens/studio.mjs';
const $=id=>document.getElementById(id);let state;
const image=(id,s)=>{$(id).src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);};
const action=(id,status,fn)=>$(id).addEventListener('click',()=>{try{fn();}catch(e){$(status).textContent=e.message;}});
function paint(){const d=importPaintV3($('paint-input').value),svg=paintV3SVG(d);state=d;$('paint-output').value=svg;image('paint-preview',svg);$('paint-status').textContent=d.paths.length+' painted paths; '+d.gradients.length+' gradients.';}
function region(){const inputs=['region-a','region-b'].map(id=>{const s=$(id).value;if(s.length>20000)throw new RangeError('JSON limit');return JSON.parse(s);});const pieces=regionBoolean(...inputs,$('op').value);image('region-preview',polygonsSVG(pieces));$('region-status').textContent='Area: '+polygonArea(pieces).toFixed(2)+'; '+pieces.length+' pieces.';}
function contacts(){const layers=['curve-a','curve-b'].map(id=>{const d=parseAdvancedPath($(id).value);if(d.layers.length!==1)throw new Error('One subpath required');return d.layers[0];});const hits=refinedIntersections(...layers);$('hits').value=JSON.stringify(hits,null,2);$('contact-status').textContent=hits.length+' contacts.';}
action('paint-import','paint-status',paint);action('region-clip','region-status',region);action('contacts','contact-status',contacts);
action('sdk-zip','sdk-status',()=>{const url=URL.createObjectURL(new Blob([createPaintSDKV3(defaultTokens(),state).zip()],{type:'application/zip'})),a=document.createElement('a');a.href=url;a.download='cryo-painted-sdk-v3.zip';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('sdk-status').textContent='SDK v3 bundle generated.';});
$('paint-input').value='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><defs><radialGradient id="demo" gradientTransform="translate(0 0.1) scale(1 0.8)"><stop offset="0" stop-color="#48dcff"/><stop offset="1" stop-color="#d8b4fe"/></radialGradient></defs><path d="M20 20 H280 V180 H20 Z" fill="url(#demo)" stroke="#edf7ff" stroke-width="4" stroke-dasharray="6 3" vector-effect="non-scaling-stroke"/></svg>';paint();region();contacts();
