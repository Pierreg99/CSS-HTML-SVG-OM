import {defaultProject,validateProject,parseProject,defaultBlock,moveBlock,saveProject,loadProject,projectNames,projectHTML,projectCSS} from '../packages/cryo-html-components/project.mjs';
import {parseTokens} from '../packages/cryo-design-tokens/studio.mjs';
import {parseDocument,documentSVG} from '../packages/cryo-svg-engine/path-scene.mjs';
import {createHistory,duplicateBlock,saveRevision,restoreRevision,designPack,parseDesignPack,applyDesignPack} from '../packages/cryo-html-components/project-tools.mjs';
import {sampleTimeline} from '../packages/cryo-motion/timeline.mjs';
const $=id=>document.getElementById(id);
let p=defaultProject(),selected=0,frame=0,drag=null,history=createHistory(p),raf=0;
const status=s=>$('status').textContent=s;
function options(el,labels,value){el.replaceChildren(...labels.map(([v,t])=>{const o=document.createElement('option');o.value=v;o.textContent=t;return o;}));if(labels.length)el.value=String(value);}
function library(){try{const names=projectNames(localStorage);options($('saved'),names.map(n=>[n,n]),names[0]??'');$('load').disabled=!names.length;$('restore').disabled=!names.length;}catch(e){status('Storage unavailable: '+e.message);$('load').disabled=true;$('restore').disabled=true;}}
function paint(){ $('preview-frame').srcdoc=projectHTML(p);$('project-json').value=JSON.stringify(p,null,2);$('tokens').value=JSON.stringify(p.tokens,null,2);$('vector').value=JSON.stringify(p.vector,null,2);$('design-pack').value=JSON.stringify(designPack(p),null,2); }
function sample(){const s=sampleTimeline(p.timeline,Number($('scrub').value));$('sample').style.transform='translateX('+s.x+'px) scale('+s.scale+')';$('sample').style.opacity=s.opacity;$('sample-values').value=s.at+'% · x '+s.x.toFixed(1)+'px · opacity '+s.opacity.toFixed(2)+' · scale '+s.scale.toFixed(2);}
function render(){
 selected=Math.max(0,Math.min(selected,p.blocks.length-1));frame=Math.min(frame,p.timeline.frames.length-1);
 $('title').value=p.title;$('columns').value=p.columns;$('duration').value=p.timeline.duration;$('easing').value=p.timeline.easing;
 $('blocks').replaceChildren(...p.blocks.map((b,i)=>{const li=document.createElement('li'),button=document.createElement('button');li.draggable=true;li.dataset.index=i;button.type='button';button.className='action';button.textContent=b.kind+' — '+b.title;button.setAttribute('aria-pressed',String(i===selected));button.addEventListener('click',()=>{selected=i;render();$('blocks').children[i].firstChild.focus();});li.append(button);return li;}));
 const b=p.blocks[selected];$('block-title').value=b?.title??'';$('block-span').value=b?.span??1;$('block-body').value=b?.body??'';$('animate').checked=b?.animated??false;
 for(const id of ['block-title','block-body','animate','remove','block-span','duplicate-block'])$(id).disabled=!b;
 $('up').disabled=!b||selected===0;$('down').disabled=!b||selected===p.blocks.length-1;$('add').disabled=p.blocks.length>=32;$('duplicate-block').disabled=!b||p.blocks.length>=32;$('undo-project').disabled=!history.canUndo;$('redo-project').disabled=!history.canRedo;
 options($('frame'),p.timeline.frames.map((f,i)=>[i,f.at+'%']),frame);
 const k=p.timeline.frames[frame];for(const id of ['at','x','opacity','scale'])$(id).value=k[id];
 $('at').disabled=frame===0||frame===p.timeline.frames.length-1;$('remove-frame').disabled=$('at').disabled;$('add-frame').disabled=p.timeline.frames.length>=12;
 paint();sample();
}
function update(fn){try{const v=validateProject(p);fn(v);p=history.push(v);render();status('Updated.');}catch(e){status(e.message);}}
function act(fn){try{fn();status('Done.');}catch(e){status(e.message);}}
function on(id,fn){$(id).addEventListener('click',fn);}
$('title').addEventListener('change',()=>update(v=>v.title=$('title').value));
$('columns').addEventListener('change',()=>update(v=>v.columns=$('columns').valueAsNumber));
for(const [id,key] of [['block-title','title'],['block-body','body'],['animate','animated']])$(id).addEventListener('change',()=>update(v=>v.blocks[selected][key]=key==='animated'?$(id).checked:$(id).value));
$('block-span').addEventListener('change',()=>update(v=>v.blocks[selected].span=$('block-span').valueAsNumber));
$('easing').addEventListener('change',()=>update(v=>v.timeline.easing=$('easing').value));
on('duplicate-block',()=>act(()=>{p=history.push(duplicateBlock(p,selected));selected++;render();}));
on('undo-project',()=>act(()=>{p=history.undo();render();}));on('redo-project',()=>act(()=>{p=history.redo();render();}));
on('restore',()=>act(()=>{p=history.push(restoreRevision(localStorage,$('saved').value));selected=0;frame=0;render();}));
on('import-pack',()=>act(()=>{p=history.push(applyDesignPack(p,parseDesignPack($('design-pack').value)));render();}));
on('export-pack',()=>download(JSON.stringify(designPack(p),null,2),'cryo-design-pack.json','application/json'));
on('add',()=>update(v=>{v.blocks.push(defaultBlock($('kind').value));selected=v.blocks.length-1;}));
on('remove',()=>update(v=>v.blocks.splice(selected,1)));
function reorder(from,to){try{p=history.push(moveBlock(p,from,to));selected=to;render();$('blocks').children[to].firstChild.focus();status('Component moved.');}catch(e){status(e.message);}}
on('up',()=>reorder(selected,selected-1));on('down',()=>reorder(selected,selected+1));
$('blocks').addEventListener('dragstart',e=>{const li=e.target.closest('li');if(!li)return;drag=Number(li.dataset.index);e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',String(drag));});
$('blocks').addEventListener('dragover',e=>{if(drag!==null)e.preventDefault();});
$('blocks').addEventListener('drop',e=>{e.preventDefault();const li=e.target.closest('li');if(li&&drag!==null)reorder(drag,Number(li.dataset.index));drag=null;});
$('blocks').addEventListener('dragend',()=>drag=null);
on('new-project',()=>act(()=>{if(!confirm('Replace the current workspace? Save first if needed.'))return;p=history.push(defaultProject($('template').value));selected=0;frame=0;render();}));
on('save',()=>act(()=>{saveRevision(localStorage,$('save-name').value,p);library();$('saved').value=$('save-name').value.trim();}));
on('load',()=>act(()=>{p=history.push(loadProject(localStorage,$('saved').value));selected=0;frame=0;render();}));
$('duration').addEventListener('change',()=>update(v=>v.timeline.duration=$('duration').valueAsNumber));
$('frame').addEventListener('change',()=>{frame=Number($('frame').value);render();});
on('apply-frame',()=>update(v=>{v.timeline.frames[frame]=Object.fromEntries(['at','x','opacity','scale'].map(id=>[id,$(id).valueAsNumber]));}));
on('add-frame',()=>update(v=>{const a=v.timeline.frames;let i=0;for(let j=1;j<a.length-1;j++)if(a[j+1].at-a[j].at>a[i+1].at-a[i].at)i=j;const at=(a[i].at+a[i+1].at)/2;a.splice(i+1,0,sampleTimeline(v.timeline,at));frame=i+1;}));
on('remove-frame',()=>update(v=>{if(frame>0&&frame<v.timeline.frames.length-1)v.timeline.frames.splice(frame,1);}));
const motion=matchMedia('(prefers-reduced-motion: reduce)');
function pause(){if(raf)cancelAnimationFrame(raf);raf=0;}
on('pause-timeline',pause);
on('play-timeline',()=>{pause();if(motion.matches){status('Reduced motion is enabled. Use the scrub control.');return;}const start=performance.now(),from=Number($('scrub').value)>=100?0:Number($('scrub').value);function tick(now){const pos=Math.min(100,from+(now-start)/p.timeline.duration*100);$('scrub').value=String(pos);sample();raf=pos<100?requestAnimationFrame(tick):0;}raf=requestAnimationFrame(tick);});
motion.addEventListener('change',pause);
$('scrub').addEventListener('input',()=>{pause();sample();});on('replay',paint);
on('import-tokens',()=>update(v=>v.tokens=parseTokens($('tokens').value)));
on('import-vector',()=>update(v=>v.vector=parseDocument($('vector').value)));
on('import-project',()=>act(()=>{p=history.push(parseProject($('project-json').value));selected=0;frame=0;render();}));
function download(text,name,type){const url=URL.createObjectURL(new Blob([text],{type})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
on('export-html',()=>download(projectHTML(p),'cryo-website.html','text/html'));on('export-css',()=>download(projectCSS(p),'cryo-website.css','text/css'));on('export-project',()=>download(JSON.stringify(p,null,2),'cryo-project.json','application/json'));on('export-tokens',()=>download(JSON.stringify(p.tokens,null,2),'cryo-tokens.json','application/json'));on('export-vector',()=>download(documentSVG(p.vector),'cryo-vector.svg','image/svg+xml'));
render();library();
