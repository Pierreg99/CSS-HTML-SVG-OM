import {kinds,defaultWorkspace,validateWorkspace,parseWorkspace,addPage,renamePage,removePage,duplicatePage,addNode,moveNode,updateNode,removeNode,storeComponent,insertComponent,setTrack,sampleTracks,pageHTML,websiteFiles,removeTrack,designLibrary,importDesignLibrary,scrubHTML} from '../packages/cryo-html-components/workspace.mjs';
import {openWorkspaceDB,saveWorkspace,loadWorkspace,listWorkspaces,revisionWorkspace} from '../packages/cryo-html-components/workspace-storage.mjs';
import {zipFiles} from '../packages/cryo-html-components/zip.mjs';
import {defaultTimeline} from '../packages/cryo-motion/timeline.mjs';
import {parseTokens} from '../packages/cryo-design-tokens/studio.mjs';
import {parseDocument} from '../packages/cryo-svg-engine/path-scene.mjs';
import {closeLayer,joinLayers,curveBounds,separateLayer,reverseJoinLayers} from '../packages/cryo-svg-engine/geometry.mjs';
const $=id=>document.getElementById(id);
let w=defaultWorkspace(),page='index',selected='welcome',drag=null,db=null,record=null,serial=0;
const status=s=>$('status').textContent=s;
const current=()=>w.pages.find(p=>p.slug===page);
const active=()=>current().nodes.find(n=>n.id===selected);
function opts(el,items,value){el.replaceChildren(...items.map(([v,t])=>{const o=document.createElement('option');o.value=v;o.textContent=t;return o;}));if(items.some(x=>x[0]===value))el.value=value;}
function fresh(){let id;do{id='component-'+(++serial);}while(current().nodes.some(n=>n.id===id));return id;}
function tree(parent){const ul=document.createElement('ul');for(const n of current().nodes.filter(n=>n.parent===parent)){const li=document.createElement('li'),b=document.createElement('button'),handle=document.createElement('span');li.className='tree-item';b.type='button';b.dataset.node=n.id;handle.className='drag-handle';handle.dataset.dragNode=n.id;handle.draggable=true;handle.setAttribute('aria-hidden','true');handle.textContent='⠿';b.textContent=n.kind+' · '+n.title;b.setAttribute('aria-pressed',String(n.id===selected));b.addEventListener('click',()=>{selected=n.id;render();$('tree').querySelector('[data-node="'+n.id+'"]').focus();});li.append(handle,b);if(n.kind==='group')li.append(tree(n.id));ul.append(li);}return ul;}
function samples(){const t=Number($('time').value),all=sampleTracks(w,t);$('samples').value=t+'ms · '+all.map(x=>x.page+'/'+x.target+': '+x.x.toFixed(1)+'px, opacity '+x.opacity.toFixed(2)).join(' · ');$('track-lanes').replaceChildren(...w.tracks.map((track,i)=>{const d=document.createElement('div'),b=document.createElement('div');d.className='lane';d.textContent=track.page+'/'+track.target+' · '+track.delay+'ms + '+track.timeline.duration+'ms';b.className='lane-bar';b.style.width=Math.max(0,Math.min(100,(t-track.delay)/track.timeline.duration*100))+'%';d.append(b);return d;}));}
function render(){
 if(!w.pages.some(p=>p.slug===page))page='index';if(!active())selected=current().nodes[0]?.id??'';
 opts($('page'),w.pages.map(p=>[p.slug,p.title]),page);$('remove-page').disabled=page==='index';opts($('kind'),kinds.map(k=>[k,k]),$('kind').value||'card');
 $('tree').replaceChildren(tree(null));const n=active();$('node-title').value=n?.title??'';$('body').value=n?.body??'';
 opts($('parent'),[['','Root'],...current().nodes.filter(n=>n.kind==='group'&&n.id!==selected).map(n=>[n.id,n.title])],n?.parent??'');
 for(const id of ['apply-node','move','root-drop','earlier','later','remove','track'])$(id).disabled=!n;
 $('store-component').disabled=!n||n.kind==='group';opts($('library'),w.library.map(n=>[n.id,n.title]),$('library').value);$('insert-component').disabled=!w.library.length;
 const t=w.tracks.find(t=>t.page===page&&t.target===selected);$('remove-track').disabled=!t;$('timeline').value=JSON.stringify(t?.timeline??defaultTimeline(),null,2);$('delay').value=t?.delay??0;
 $('preview').srcdoc=pageHTML(w,page,true);$('tokens').value=JSON.stringify(w.tokens,null,2);$('vector').value=JSON.stringify(w.vector,null,2);$('json').value=JSON.stringify(w,null,2);$('library-json').value=JSON.stringify(designLibrary(w),null,2);$('bounds').value=w.vector.layers.length?JSON.stringify(curveBounds(w.vector.layers[0])):'No paths';samples();
}
function edit(fn){try{w=validateWorkspace(fn(w));render();status('Updated.');}catch(e){status(e.message);}}
const on=(id,fn)=>$(id).addEventListener('click',fn);
$('page').addEventListener('change',()=>{page=$('page').value;selected='';render();$('slug').value=current().slug;$('page-title').value=current().title;});
on('add-page',()=>edit(v=>{const next=addPage(v,$('slug').value,$('page-title').value);page=$('slug').value;selected='';return next;}));
on('duplicate-page',()=>edit(v=>{const next=duplicatePage(v,page,$('slug').value,$('page-title').value);page=$('slug').value;selected='';return next;}));
on('rename-page',()=>edit(v=>{const next=renamePage(v,page,$('slug').value,$('page-title').value);page=$('slug').value;return next;}));
on('remove-page',()=>{if(page==='index'||!confirm('Remove this page and its animation tracks?'))return;edit(v=>{const next=removePage(v,page);page='index';selected='';return next;});});
on('add-node',()=>edit(v=>{const id=fresh(),kind=$('kind').value;const next=addNode(v,page,{id,parent:active()?.kind==='group'?selected:active()?.parent??null,kind,title:'New '+kind,body:'Edit this content.'});selected=id;return next;}));
on('apply-node',()=>edit(v=>updateNode(v,page,selected,{title:$('node-title').value,body:$('body').value})));
on('remove',()=>edit(v=>removeNode(v,page,selected)));
on('move',()=>edit(v=>moveNode(v,page,selected,$('parent').value||null)));
on('root-drop',()=>edit(v=>moveNode(v,page,selected,null)));
function adjacent(delta){edit(v=>{const n=active(),siblings=current().nodes.filter(x=>x.parent===n.parent),i=siblings.findIndex(x=>x.id===selected),to=i+delta;if(to<0||to>=siblings.length)return v;return moveNode(v,page,selected,n.parent,delta<0?siblings[to].id:siblings[to+1]?.id??null);});}
on('earlier',()=>adjacent(-1));on('later',()=>adjacent(1));
const dropTarget=e=>e.target.closest('[data-node],[data-drag-node]');
const dropID=b=>b?.dataset.node??b?.dataset.dragNode;
$('tree').addEventListener('dragstart',e=>{const h=e.target.closest('[data-drag-node]');if(!h)return;drag=h.dataset.dragNode;e.dataTransfer.setData('text/plain',drag);e.dataTransfer.effectAllowed='move';});
$('tree').addEventListener('dragover',e=>{if(drag!==null&&dropTarget(e)){e.preventDefault();e.dataTransfer.dropEffect='move';}});
$('tree').addEventListener('drop',e=>{const target=dropID(dropTarget(e)),from=drag;if(!from||!target)return;e.preventDefault();drag=null;if(from===target)return;const n=current().nodes.find(n=>n.id===target);if(!n)return;edit(v=>{const next=moveNode(v,page,from,n.kind==='group'?n.id:n.parent,n.kind==='group'?null:n.id);selected=from;return next;});});
$('tree').addEventListener('dragend',()=>drag=null);
on('store-component',()=>edit(v=>storeComponent(v,page,selected,$('library-id').value)));
on('insert-component',()=>edit(v=>{const id=fresh(),next=insertComponent(v,page,$('library').value,id,active()?.kind==='group'?selected:active()?.parent??null);selected=id;return next;}));
on('track',()=>edit(v=>setTrack(v,page,selected,JSON.parse($('timeline').value),$('delay').valueAsNumber)));
on('remove-track',()=>edit(v=>removeTrack(v,page,selected)));
on('replay',()=>{$('preview').srcdoc=pageHTML(w,page,true);});
$('time').addEventListener('change',()=>{$('preview').srcdoc=scrubHTML(w,page,Number($('time').value));});
$('time').addEventListener('input',samples);
on('import-library',()=>edit(v=>importDesignLibrary(v,$('library-json').value)));
on('export-library',()=>download(JSON.stringify(designLibrary(w),null,2),'cryo-design-library.json','application/json'));
on('import-tokens',()=>edit(v=>({...v,tokens:parseTokens($('tokens').value)})));
on('import-vector',()=>edit(v=>({...v,vector:parseDocument($('vector').value)})));
on('separate-path',()=>edit(v=>({...v,vector:separateLayer(v.vector,0,$('split-anchor').valueAsNumber)})));
on('close-path',()=>edit(v=>{const d=validateWorkspace(v);if(!d.vector.layers[0])throw Error('No path');d.vector.layers[0]=closeLayer(d.vector.layers[0]);return d;}));
on('join-path',()=>edit(v=>({...v,vector:joinLayers(v.vector,0,1)})));
on('reverse-join-path',()=>edit(v=>({...v,vector:reverseJoinLayers(v.vector,0,1)})));
on('import',()=>edit(()=>parseWorkspace($('json').value)));
function download(data,name,type){const u=URL.createObjectURL(new Blob([data],{type})),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);}
on('export',()=>{try{download(zipFiles(websiteFiles(w)),'cryo-website.zip','application/zip');status('Website exported.');}catch(e){status(e.message);}});
on('export-json',()=>download(JSON.stringify(w,null,2),'cryo-workspace.json','application/json'));
async function refresh(name){const names=await listWorkspaces(db);opts($('saved'),names.map(n=>[n,n]),name);record=await loadWorkspace(db,$('saved').value||'placeholder');opts($('revision'),(record?.history??[]).map(r=>[String(r.revision),'Revision '+r.revision]),'');$('load').disabled=!record;$('restore').disabled=!record?.history.length;}
async function task(fn){try{if(!db)throw Error('IndexedDB unavailable');await fn();}catch(e){status(e.message);}}
on('save',()=>task(async()=>{const name=$('name').value.trim(),rev=await saveWorkspace(db,name,w);await refresh(name);status('Saved revision '+rev+'.');}));
$('saved').addEventListener('change',()=>task(()=>refresh($('saved').value)));
on('load',()=>task(async()=>{record=await loadWorkspace(db,$('saved').value);if(!record)throw Error('Workspace not found');w=validateWorkspace(record.workspace);page='index';selected='';$('name').value=record.name;render();status('Loaded revision '+record.revision+'.');}));
on('restore',()=>task(async()=>{w=revisionWorkspace(record,Number($('revision').value));page='index';selected='';render();status('Revision restored into editor; save to persist.');}));
render();$('save').disabled=true;$('load').disabled=true;$('restore').disabled=true;
try{db=await openWorkspaceDB();await refresh('');$('save').disabled=false;status('Local database ready.');}catch(e){status(e.message);}
