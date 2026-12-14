import {defaultDocument,defaultLayer,validateDocument,multiPath,setNode,splitSegment,appendSegment,moveLayer,documentSVG,parseDocument,transformLayer,reverseLayer,deleteSegment,layerBounds,mirrorLayer,alignLayer} from '../packages/cryo-svg-engine/path-scene.mjs';
const $=id=>document.getElementById(id),ns='http://www.w3.org/2000/svg';
let doc=defaultDocument(),active=0,node=0,past=[],future=[],drag=null;
const selected=()=>doc.layers[active];
function commit(next){const checked=validateDocument(next);past.push(doc);past=past.slice(-64);future=[];doc=checked;}
function change(fn){const next=validateDocument(doc);fn(next);commit(next);}
function optionList(el,labels,index){el.replaceChildren(...labels.map((text,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=text;return o;}));if(labels.length)el.value=String(Math.min(index,labels.length-1));}
function paint(){
 $('paths').replaceChildren();$('nodes').replaceChildren();
 for(const l of doc.layers){if(!l.visible)continue;const p=document.createElementNS(ns,'path');p.setAttribute('d',multiPath(l));p.setAttribute('fill','none');p.setAttribute('stroke',l.color);p.setAttribute('stroke-width',l.width);p.setAttribute('stroke-linecap','round');$('paths').append(p);}
 const l=selected();if(l?.visible)l.points.forEach((p,i)=>{const c=document.createElementNS(ns,'circle');c.setAttribute('cx',p[0]);c.setAttribute('cy',p[1]);c.setAttribute('r',i%3===0?6:4);c.dataset.node=String(i);if(i===node)c.classList.add('selected');$('nodes').append(c);});
 $('source').value=documentSVG(doc);$('json').value=JSON.stringify(doc,null,2);
}
function render(){
 active=Math.max(0,Math.min(active,doc.layers.length-1));const l=selected();node=l?Math.min(node,l.points.length-1):0;
 optionList($('layer'),doc.layers.map(x=>x.name),active);optionList($('node'),l?l.points.map((_,i)=>'P'+i+(i%3===0?' anchor':' control')):[],node);optionList($('segment'),l?Array.from({length:(l.points.length-1)/3},(_,i)=>'Segment '+(i+1)):[],0);
 $('name').value=l?.name??'';$('stroke').value=l?.color??'#48dcff';$('stroke-width').value=l?.width??4;
 $('node-x').value=l?.points[node][0]??'';$('node-y').value=l?.points[node][1]??'';
 $('visibility').setAttribute('aria-pressed',String(l?.visible??false));$('lock').setAttribute('aria-pressed',String(l?.locked??false));
 for(const id of ['name','stroke','stroke-width','node','node-x','node-y','apply-node','split','append','segment'])$(id).disabled=!l||l.locked;
 for(const id of ['duplicate','remove','visibility','lock'])$(id).disabled=!l;
 $('remove').disabled=!l||l.locked;$('up').disabled=!l||active===0;$('down').disabled=!l||active===doc.layers.length-1;$('add-layer').disabled=doc.layers.length>=16;$('duplicate').disabled=!l||doc.layers.length>=16;
 $('split').disabled=!l||l.locked||l.points.length>=49;$('append').disabled=$('split').disabled;$('transform').disabled=!l||l.locked;$('reverse').disabled=!l||l.locked;$('delete-segment').disabled=!l||l.locked||l.points.length<=4;$('undo').disabled=!past.length;$('redo').disabled=!future.length;
 for(const id of ['mirror-x','mirror-y','center-x','center-y'])$(id).disabled=!l||l.locked;const b=l?layerBounds(l):null;$('bounds').value=b?'Control-point bounds: '+(b.right-b.left).toFixed(1)+' × '+(b.bottom-b.top).toFixed(1):'No layer';
 paint();$('status').textContent=doc.layers.length+' layers; '+(l?(l.points.length-1)/3:0)+' selected segments.';
}
function act(fn){try{fn();render();}catch(e){$('status').textContent=e.message;}}
const on=(id,fn)=>$(id).addEventListener('click',()=>act(fn));
$('layer').addEventListener('change',()=>{active=Number($('layer').value);node=0;render();});
$('node').addEventListener('change',()=>{node=Number($('node').value);const p=selected().points[node];$('node-x').value=p[0];$('node-y').value=p[1];paint();});
on('add-layer',()=>{change(d=>d.layers.push(defaultLayer('Path '+(d.layers.length+1))));active=doc.layers.length-1;node=0;});
on('duplicate',()=>{change(d=>d.layers.splice(active+1,0,{...d.layers[active],name:d.layers[active].name.slice(0,75)+' copy'}));active++;});
on('remove',()=>{if(selected().locked)throw Error('Layer is locked');change(d=>d.layers.splice(active,1));});
on('up',()=>{commit(moveLayer(doc,active,-1));active--;});on('down',()=>{commit(moveLayer(doc,active,1));active++;});
on('visibility',()=>change(d=>{d.layers[active].visible=!d.layers[active].visible;}));on('lock',()=>change(d=>{d.layers[active].locked=!d.layers[active].locked;}));
for(const [id,key] of [['name','name'],['stroke','color'],['stroke-width','width']])$(id).addEventListener('change',()=>act(()=>change(d=>{if(d.layers[active].locked)throw Error('Layer is locked');d.layers[active][key]=key==='width'?$(id).valueAsNumber:$(id).value;})));
on('apply-node',()=>change(d=>{d.layers[active]=setNode(d.layers[active],node,[$('node-x').valueAsNumber,$('node-y').valueAsNumber]);}));
on('split',()=>change(d=>{d.layers[active]=splitSegment(d.layers[active],Number($('segment').value));}));
on('append',()=>change(d=>{const l=d.layers[active],p=l.points.at(-1),x=p[0],y=p[1],dir=x>160?-1:1,dy=y>100?-1:1;d.layers[active]=appendSegment(l,[[x+dir*10,y+dy*15],[x+dir*20,y+dy*25],[x+dir*40,y]]);}));
on('transform',()=>change(d=>{d.layers[active]=transformLayer(d.layers[active],Object.fromEntries(['dx','dy','scale','angle','snap'].map(id=>[id,$(id).valueAsNumber])));}));
for(const axis of ['x','y']){on('mirror-'+axis,()=>change(d=>{d.layers[active]=mirrorLayer(d.layers[active],axis);}));on('center-'+axis,()=>change(d=>{d.layers[active]=alignLayer(d.layers[active],axis);}));}
on('reverse',()=>change(d=>{d.layers[active]=reverseLayer(d.layers[active]);}));
on('delete-segment',()=>change(d=>{d.layers[active]=deleteSegment(d.layers[active],Number($('segment').value));}));
on('undo',()=>{if(past.length){future.push(doc);doc=past.pop();}});on('redo',()=>{if(future.length){past.push(doc);doc=future.pop();}});
$('canvas').addEventListener('pointerdown',e=>{if(e.target.dataset.node===undefined||!selected()||selected().locked)return;node=Number(e.target.dataset.node);drag={id:e.pointerId,original:doc};$('canvas').setPointerCapture(e.pointerId);e.preventDefault();});
$('canvas').addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;const m=$('canvas').getScreenCTM();if(!m)return;const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());const d=validateDocument(doc);d.layers[active]=setNode(d.layers[active],node,[Math.round(Math.max(0,Math.min(320,p.x))),Math.round(Math.max(0,Math.min(200,p.y)))]);doc=d;paint();$('node-x').value=d.layers[active].points[node][0];$('node-y').value=d.layers[active].points[node][1];});
function finish(e){if(!drag||e.pointerId!==drag.id)return;const original=drag.original;drag=null;if(e.type==='pointercancel'){doc=original;}else if(doc!==original){past.push(original);past=past.slice(-64);future=[];}render();}
for(const event of ['pointerup','pointercancel','lostpointercapture'])$('canvas').addEventListener(event,finish);
on('import',()=>{commit(parseDocument($('json').value));active=0;node=0;});
function download(text,name,type){const u=URL.createObjectURL(new Blob([text],{type})),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);}
on('export-svg',()=>download(documentSVG(doc),'cryo-path.svg','image/svg+xml'));on('export-json',()=>download(JSON.stringify(doc,null,2),'cryo-path.json','application/json'));render();
