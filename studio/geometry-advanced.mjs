import {importPaintSVG,paintSVG,parseAdvancedPath} from '../packages/cryo-svg-engine/paint-import.mjs';
import {bezierBoolean,polygonArea,polygonsSVG} from '../packages/cryo-svg-engine/polygon-boolean.mjs';
import {defaultTokens} from '../packages/cryo-design-tokens/studio.mjs';
import {createDesignSDK} from '../packages/cryo-html-components/design-sdk.mjs';
const $=id=>document.getElementById(id);let state;
const image=(id,s)=>{$(id).src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);};
const action=(id,status,fn)=>$(id).addEventListener('click',()=>{try{fn();}catch(e){$(status).textContent=e.message;}});
function download(bytes,name,type){const u=URL.createObjectURL(new Blob([bytes],{type})),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);}
function importSVG(){const next=importPaintSVG($('paint-input').value),svg=paintSVG(next);state=next;$('paint-output').value=svg;image('paint-preview',svg);$('paint-status').textContent=next.paths.length+' normalized paths.';}
function clip(){const a=parseAdvancedPath($('curve-a').value),b=parseAdvancedPath($('curve-b').value);if(a.layers.length!==1||b.layers.length!==1)throw Error('One closed subpath per input required');const result=bezierBoolean(a.layers[0],b.layers[0],$('boolean-op').value,$('tolerance').valueAsNumber);image('clip-preview',polygonsSVG(result));$('clip-status').textContent='Approximate area: '+polygonArea(result).toFixed(2)+'; '+result.length+' polygon pieces.';}
action('paint-import','paint-status',importSVG);action('paint-download','paint-status',()=>download(paintSVG(state),'paint-normalized.svg','image/svg+xml'));
action('clip','clip-status',clip);action('sdk-zip','sdk-status',()=>{const sdk=createDesignSDK(defaultTokens(),{title:state.title,layers:state.paths.flatMap(p=>p.layers)});download(sdk.zip(),'cryo-sdk.zip','application/zip');$('sdk-status').textContent='Stroke bundle generated.';});
$('paint-input').value='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><g transform="translate(20 10)"><path d="M 40 100 A 50 50 0 0 1 140 100 Z" fill="#48dcff" stroke="#edf7ff" stroke-width="2"/></g></svg>';importSVG();clip();
