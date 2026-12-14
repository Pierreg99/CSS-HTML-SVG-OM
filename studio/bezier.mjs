import {defaultCurve,validateCurve,pathData,curveSVG,pointAt} from '../packages/cryo-svg-engine/bezier.mjs';
import {gridCSS,gridStyle} from '../packages/cryo-css-core/layout.mjs';
import {disclosure,metricCard} from '../packages/cryo-html-components/widgets.mjs';
const $=id=>document.getElementById(id),ns='http://www.w3.org/2000/svg';
let state=defaultCurve(),drag=null;
const inputs=state.points.map((p,i)=>p.map((_,axis)=>{
 const label=document.createElement('label'),input=document.createElement('input');label.textContent='P'+i+' '+['X','Y'][axis];input.type='number';input.min='0';input.max=String(axis?200:320);input.step='any';input.required=true;input.id='p'+i+'-'+axis;label.append(input);$('points').append(label);return input;
}));
const handles=state.points.map((_,i)=>{const c=document.createElementNS(ns,'circle');c.setAttribute('r','7');c.dataset.point=String(i);$('handles').append(c);return c;});
function render(){
 state.points.forEach((p,i)=>{p.forEach((v,a)=>{inputs[i][a].value=String(v);});handles[i].setAttribute('cx',p[0]);handles[i].setAttribute('cy',p[1]);});
 $('color').value=state.color;$('width').value=String(state.width);
 $('curve').setAttribute('d',pathData(state));$('curve').setAttribute('stroke',state.color);$('curve').setAttribute('stroke-width',state.width);
 const [a,b,c,d]=state.points;$('guides').setAttribute('d','M '+a.join(' ')+' L '+b.join(' ')+' M '+c.join(' ')+' L '+d.join(' '));
 $('source').value=curveSVG(state);
 const middle=pointAt(state,.5);$('curve-status').textContent='Midpoint: '+middle.map(v=>v.toFixed(1)).join(', ');
}
$('curve-form').addEventListener('submit',e=>e.preventDefault());
$('curve-form').addEventListener('input',()=>{try{if(!$('curve-form').checkValidity())return;state=validateCurve({points:inputs.map(pair=>pair.map(n=>n.valueAsNumber)),color:$('color').value,width:$('width').valueAsNumber,title:state.title});render();}catch(e){$('curve-status').textContent=e.message;}});
$('canvas').addEventListener('pointerdown',e=>{if(e.target.dataset.point===undefined)return;drag={i:Number(e.target.dataset.point),id:e.pointerId};$('canvas').setPointerCapture(e.pointerId);e.preventDefault();});
$('canvas').addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const svg=$('canvas'),m=svg.getScreenCTM();if(!m)return;const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());const next=validateCurve(state);next.points[drag.i]=[Math.round(Math.max(0,Math.min(320,pt.x))),Math.round(Math.max(0,Math.min(200,pt.y)))];state=validateCurve(next);render();});
for(const event of ['pointerup','pointercancel','lostpointercapture'])$('canvas').addEventListener(event,e=>{if(drag?.id===e.pointerId)drag=null;});
$('reset').addEventListener('click',()=>{state=defaultCurve();render();});
$('export').addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([curveSVG(state)],{type:'image/svg+xml'}));const a=document.createElement('a');a.href=url;a.download='cryo-bezier.svg';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
$('layout-preview').append(metricCard(document,'Capacity',75),disclosure(document,'Component details','Native keyboard interaction'),metricCard(document,'Progress',42));
function renderLayout(){try{if(!$('layout-form').checkValidity())return;const o={columns:$('columns').valueAsNumber,gap:$('gap').valueAsNumber,minWidth:$('min-width').valueAsNumber};Object.assign($('layout-preview').style,gridStyle(o));$('css-source').value=gridCSS(o);$('layout-status').textContent='Layout updated.';}catch(e){$('layout-status').textContent=e.message;}}
$('layout-form').addEventListener('submit',e=>e.preventDefault());$('layout-form').addEventListener('input',renderLayout);
render();renderLayout();
