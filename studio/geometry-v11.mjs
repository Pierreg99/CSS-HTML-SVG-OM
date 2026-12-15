import {importPaintV2,paintV2SVG} from '../packages/cryo-svg-engine/paint-v2.mjs';
import {parseAdvancedPath} from '../packages/cryo-svg-engine/paint-import.mjs';
import {simpleBezierBoolean,polygonArea} from '../packages/cryo-svg-engine/concave-boolean.mjs';
import {polygonsSVG} from '../packages/cryo-svg-engine/polygon-boolean.mjs';
import {curveIntersections} from '../packages/cryo-svg-engine/curve-intersections.mjs';
import {defaultTokens} from '../packages/cryo-design-tokens/studio.mjs';
import {createPaintSDK} from '../packages/cryo-html-components/paint-sdk.mjs';
const $=id=>document.getElementById(id);let state;
const image=(id,s)=>{$(id).src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);};
const action=(id,status,fn)=>$(id).addEventListener('click',()=>{try{fn();}catch(e){$(status).textContent=e.message;}});
function paint(){const d=importPaintV2($('paint-input').value),svg=paintV2SVG(d);state=d;$('paint-output').value=svg;image('paint-preview',svg);$('paint-status').textContent=d.paths.length+' painted paths; '+d.gradients.length+' gradients.';}
function inputs(){return ['curve-a','curve-b'].map(id=>{const d=parseAdvancedPath($(id).value);if(d.layers.length!==1)throw Error('One subpath required');return d.layers[0];});}
function clip(){const result=simpleBezierBoolean(...inputs(),$('op').value,$('tol').valueAsNumber);image('clip-preview',polygonsSVG(result));$('clip-status').textContent='Approximate area: '+polygonArea(result).toFixed(2)+'; '+result.length+' pieces.';}
action('paint-import','paint-status',paint);action('clip','clip-status',clip);action('intersect','clip-status',()=>{const hits=curveIntersections(...inputs(),$('tol').valueAsNumber);$('hits').value=JSON.stringify(hits,null,2);$('clip-status').textContent=hits.length+' approximate transverse intersections.';});
action('sdk-zip','sdk-status',()=>{const sdk=createPaintSDK(defaultTokens(),state),url=URL.createObjectURL(new Blob([sdk.zip()],{type:'application/zip'})),a=document.createElement('a');a.href=url;a.download='cryo-painted-sdk.zip';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('sdk-status').textContent='Painted bundle generated.';});
$('paint-input').value='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><defs><linearGradient id="demo"><stop offset="0" stop-color="#48dcff"/><stop offset="1" stop-color="#d8b4fe"/></linearGradient></defs><g transform="translate(30 20) scale(1.5 0.8)"><path d="M 20 30 H 160 V 140 H 20 Z" fill="url(#demo)" stroke="#edf7ff" stroke-width="4" stroke-linejoin="round"/></g></svg>';paint();clip();
