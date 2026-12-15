import {parsePathData,importSafeSVG,smoothAnchor} from '../packages/cryo-svg-engine/safe-path.mjs';
import {defaultDocument,validateDocument,documentSVG} from '../packages/cryo-svg-engine/path-scene.mjs';
import {rectangleBoolean,rectangleArea,rectangleSVG} from '../packages/cryo-svg-engine/rect-boolean.mjs';
import {defaultTokens} from '../packages/cryo-design-tokens/studio.mjs';
import {designSystemZIP} from '../packages/cryo-html-components/design-export.mjs';
import {definitionList,labeledMeter} from '../packages/cryo-html-components/extra-widgets.mjs';
const $=id=>document.getElementById(id);let state=defaultDocument();
const image=(id,s)=>{$(id).src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);};
function paint(){const s=documentSVG(state);image('path-preview',s);$('svg-output').value=s;$('path-status').textContent=state.layers.length+' path layers.';}
function act(id,status,fn){$(id).addEventListener('click',()=>{try{fn();}catch(e){$(status).textContent=e.message;}});}
act('parse-path','path-status',()=>{state=parsePathData($('path-input').value);paint();});
act('import-svg','path-status',()=>{state=importSafeSVG($('svg-input').value);paint();});
act('smooth','path-status',()=>{const d=validateDocument(state);d.layers[0]=smoothAnchor(d.layers[0],$('anchor').valueAsNumber,$('mode').value);state=d;paint();});
function readRect(id){const s=$(id).value.split(',');if(s.length!==4||s.some(v=>!v.trim()))throw Error('Expected four numbers');const [x,y,width,height]=s.map(Number);return {x,y,width,height};}
function calc(){const a=readRect('rect-a'),b=readRect('rect-b'),op=$('operation').value;const cells=rectangleBoolean(a,b,op);image('rect-preview',rectangleSVG(a,b,op));$('rect-status').textContent='Area: '+rectangleArea(cells)+' square units; '+cells.length+' non-overlapping cells.';}
act('calculate','rect-status',calc);
function download(bytes,name,type){const url=URL.createObjectURL(new Blob([bytes],{type})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
act('download-svg','path-status',()=>download(documentSVG(state),'normalized.svg','image/svg+xml'));
act('export-zip','export-status',()=>{download(designSystemZIP(defaultTokens($('theme').value),state),'cryo-design-system.zip','application/zip');$('export-status').textContent='Bundle generated.';});
$('components').append(definitionList(document,[['Files','CSS, SVG, JSON and HTML'],['Runtime','No external dependencies']]),labeledMeter(document,'Example capacity',75));paint();$('svg-input').value=documentSVG(state);calc();
