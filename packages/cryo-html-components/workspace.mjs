import {defaultTokens,validateTokens,tokenCSS} from '../cryo-design-tokens/studio.mjs';
import {defaultDocument,validateDocument,documentSVG} from '../cryo-svg-engine/path-scene.mjs';
import {defaultTimeline,validateTimeline,timelineCSS,sampleTimeline} from '../cryo-motion/timeline.mjs';
import {escapeXML} from '../cryo-svg-engine/index.mjs';
export const kinds=Object.freeze(['group','hero','text','card','list','vector','details','quote']);
const id=s=>{if(typeof s!=='string'||! /^(?!__)[a-z][a-z0-9-]{0,39}$/.test(s)||['constructor','prototype'].includes(s))throw new TypeError('Invalid identifier');return s;};
const txt=(s,max=120)=>{if(typeof s!=='string'||s.length>max||/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(s))throw new TypeError('Invalid text');return s;};
const bounded=(n,min,max)=>{if(typeof n!=='number'||!Number.isFinite(n)||n<min||n>max)throw new RangeError('Number out of range');return n;};
const node=n=>{if(!n||!kinds.includes(n.kind))throw new TypeError('Unknown component');return {id:id(n.id),parent:n.parent===null?null:id(n.parent),kind:n.kind,title:txt(n.title),body:txt(n.body,1600)};};
function validatePage(p){
 if(!p||!Array.isArray(p.nodes)||p.nodes.length>64)throw new TypeError('Invalid page nodes');
 const nodes=p.nodes.map(node),map=new Map(nodes.map(n=>[n.id,n]));if(map.size!==nodes.length)throw new Error('Duplicate component ID');
 for(const n of nodes){let parent=n.parent,seen=new Set([n.id]),depth=0;while(parent!==null){if(seen.has(parent)||++depth>4)throw new Error('Component cycle or depth limit');seen.add(parent);const x=map.get(parent);if(!x||x.kind!=='group')throw new Error('Parent must be a group');parent=x.parent;}}
 return {slug:id(p.slug),title:txt(p.title),nodes};
}
export function validateWorkspace(w){
 if(!w||w.version!==8||!Array.isArray(w.pages)||w.pages.length<1||w.pages.length>12||!Array.isArray(w.tracks)||w.tracks.length>32||!Array.isArray(w.library)||w.library.length>24)throw new TypeError('Invalid workspace');
 const pages=w.pages.map(validatePage),pageMap=new Map(pages.map(p=>[p.slug,p]));
 if(pageMap.size!==pages.length||!pageMap.has('index')||pages.some(p=>p.slug==='style'))throw new Error('Unique pages and index page required');
 const seen=new Set(),tracks=w.tracks.map(t=>{const page=id(t.page),target=id(t.target),key=page+'/'+target;if(seen.has(key)||!pageMap.get(page)?.nodes.some(n=>n.id===target))throw new Error('Invalid or duplicate track target');seen.add(key);return {page,target,delay:bounded(t.delay,0,5000),timeline:validateTimeline(t.timeline)};});
 const library=w.library.map(b=>{const n=node({...b,parent:null});return n;});if(new Set(library.map(n=>n.id)).size!==library.length)throw new Error('Duplicate library ID');
 const result={version:8,title:txt(w.title),tokens:validateTokens(w.tokens),vector:validateDocument(w.vector),pages,tracks,library};if(JSON.stringify(result).length>600000)throw new RangeError('Workspace size limit');return result;
}
export function defaultWorkspace(){return validateWorkspace({version:8,title:'CryoPG Workspace',tokens:defaultTokens(),vector:defaultDocument(),pages:[{slug:'index',title:'Home',nodes:[{id:'welcome',parent:null,kind:'hero',title:'Welcome',body:'Build your website.'},{id:'group',parent:null,kind:'group',title:'Features',body:''},{id:'card',parent:'group',kind:'card',title:'First card',body:'Edit me.'}]},{slug:'about',title:'About',nodes:[{id:'story',parent:null,kind:'text',title:'Our story',body:'Your project.'}]}],tracks:[],library:[]});}
export function parseWorkspace(s){if(typeof s!=='string'||s.length>600000)throw new RangeError('Workspace input limit');return validateWorkspace(JSON.parse(s));}
function pageOf(w,slug){const p=w.pages.find(p=>p.slug===slug);if(!p)throw new Error('Page not found');return p;}
export function addPage(w,slug,title){const v=validateWorkspace(w);v.pages.push({slug:id(slug),title:txt(title),nodes:[]});return validateWorkspace(v);}
export function addNode(w,slug,n){const v=validateWorkspace(w);pageOf(v,slug).nodes.push(node(n));return validateWorkspace(v);}
export function moveNode(w,slug,target,parent,before=null){
 const v=validateWorkspace(w),p=pageOf(v,slug),i=p.nodes.findIndex(n=>n.id===target);if(i<0)throw new Error('Component not found');
 const [n]=p.nodes.splice(i,1);n.parent=parent;
 if(before===null)p.nodes.push(n);else{const j=p.nodes.findIndex(x=>x.id===before&&x.parent===parent);if(j<0)throw new Error('Invalid drop destination');p.nodes.splice(j,0,n);}return validateWorkspace(v);
}
export function updateNode(w,slug,target,patch){const v=validateWorkspace(w),p=pageOf(v,slug),n=p.nodes.find(n=>n.id===target);if(!n)throw new Error('Component not found');for(const k of ['title','body'])if(Object.hasOwn(patch,k))n[k]=patch[k];return validateWorkspace(v);}
export function removeNode(w,slug,target){const v=validateWorkspace(w),p=pageOf(v,slug);if(!p.nodes.some(n=>n.id===target))throw new Error('Component not found');const ids=new Set([target]);for(let i=0;i<5;i++)for(const n of p.nodes)if(ids.has(n.parent))ids.add(n.id);p.nodes=p.nodes.filter(n=>!ids.has(n.id));v.tracks=v.tracks.filter(t=>t.page!==slug||!ids.has(t.target));return validateWorkspace(v);}
export function storeComponent(w,slug,target,name){const v=validateWorkspace(w),n=pageOf(v,slug).nodes.find(n=>n.id===target);if(!n||n.kind==='group')throw new Error('Choose a leaf component');v.library.push({...n,id:id(name),parent:null});return validateWorkspace(v);}
export function insertComponent(w,slug,name,target,parent=null){const v=validateWorkspace(w),n=v.library.find(x=>x.id===name);if(!n)throw new Error('Library component not found');return addNode(v,slug,{...n,id:target,parent});}
export function setTrack(w,slug,target,timeline=defaultTimeline(),delay=0){const v=validateWorkspace(w);v.tracks=v.tracks.filter(t=>t.page!==slug||t.target!==target);v.tracks.push({page:slug,target,timeline,delay});return validateWorkspace(v);}
export function sampleTracks(w,ms){const v=validateWorkspace(w);bounded(ms,0,15000);return v.tracks.map(t=>({page:t.page,target:t.target,...sampleTimeline(t.timeline,Math.max(0,Math.min(100,(ms-t.delay)/t.timeline.duration*100)))}));}
export function workspaceCSS(w){
 const v=validateWorkspace(w);
 return tokenCSS(v.tokens)+'\n*{box-sizing:border-box}body{margin:0;background:var(--background);color:var(--text);font:var(--fontSize)/1.6 system-ui,sans-serif}.site{max-width:1100px;margin:auto;padding:var(--space);overflow:hidden}.nav{display:flex;flex-wrap:wrap;gap:1rem}a{color:inherit;text-decoration:underline}a:focus-visible,summary:focus-visible{outline:2px solid currentColor;outline-offset:3px}.block{min-width:0;margin-block:var(--space);padding:var(--space);border:1px solid var(--accent);border-radius:var(--radius);background:var(--surface);overflow-wrap:anywhere}.group{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr));gap:var(--space)}.group>h2{grid-column:1/-1}.group>.block{margin:0}svg{display:block;width:100%;height:auto}'+v.tracks.map((t,i)=>timelineCSS(t.timeline).replaceAll('cryo-project-motion','cryo-track-'+i).replace('.animated','[data-page="'+t.page+'"] [data-node="'+t.target+'"]').replace(' both;',' both; animation-delay: '+t.delay+'ms;')).join('\n');
}
export function pageHTML(w,slug,inline=false){
 const v=validateWorkspace(w),p=pageOf(v,slug),e=escapeXML;
 function render(parent,depth){return p.nodes.filter(n=>n.parent===parent).map(n=>{const heading='h'+Math.min(6,depth+2),body=n.kind==='group'?render(n.id,depth+1):n.kind==='vector'?documentSVG(v.vector):n.kind==='list'?'<ul>'+n.body.split('\n').map(s=>'<li>'+e(s)+'</li>').join('')+'</ul>':n.kind==='details'?'<details><summary>Read more</summary><p>'+e(n.body)+'</p></details>':n.kind==='quote'?'<blockquote>'+e(n.body)+'</blockquote>':'<p>'+e(n.body)+'</p>';return '<section class="block '+n.kind+'" data-node="'+n.id+'"><'+heading+'>'+e(n.title)+'</'+heading+'>'+body+'</section>';}).join('');}
 const nav=v.pages.map(q=>'<a href="'+q.slug+'.html"'+(q.slug===slug?' aria-current="page"':'')+'>'+e(q.title)+'</a>').join(' ');
 return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+e(p.title)+' · '+e(v.title)+'</title>'+(inline?'<style>'+workspaceCSS(v)+'</style>':'<link rel="stylesheet" href="style.css">')+'</head><body data-page="'+p.slug+'"><main class="site"><header><h1>'+e(p.title)+'</h1><nav class="nav" aria-label="Website pages">'+nav+'</nav></header>'+render(null,0)+'</main></body></html>';
}
export function websiteFiles(w){const v=validateWorkspace(w);return Object.fromEntries([...v.pages.map(p=>[p.slug+'.html',pageHTML(v,p.slug)]),['style.css',workspaceCSS(v)],['workspace.json',JSON.stringify(v,null,2)],['artwork.svg',documentSVG(v.vector)]]);}

export function removeTrack(w,slug,target){const v=validateWorkspace(w);v.tracks=v.tracks.filter(t=>t.page!==slug||t.target!==target);return validateWorkspace(v);}
export function designLibrary(w){const v=validateWorkspace(w);return {format:'cryo-design-library',version:1,tokens:v.tokens,vector:v.vector,library:v.library};}
export function importDesignLibrary(w,raw){if(typeof raw!=='string'||raw.length>200000)throw new RangeError('Library size limit');const p=JSON.parse(raw);if(!p||p.format!=='cryo-design-library'||p.version!==1)throw new TypeError('Invalid design library');return validateWorkspace({...w,tokens:p.tokens,vector:p.vector,library:p.library});}
export function scrubHTML(w,slug,ms){const v=validateWorkspace(w),s=sampleTracks(v,ms).filter(t=>t.page===slug);const css=s.map(t=>'[data-node="'+t.target+'"]{animation:none!important;transform:translateX('+t.x+'px) scale('+t.scale+');opacity:'+t.opacity+'}').join('\n');return pageHTML(v,slug,true).replace('</head>','<style>'+css+'</style></head>');}

export function renamePage(w,slug,nextSlug,title){const v=validateWorkspace(w),p=pageOf(v,slug);if(slug==='index'&&nextSlug!=='index')throw new Error('Home slug is reserved');p.slug=id(nextSlug);p.title=txt(title);for(const t of v.tracks)if(t.page===slug)t.page=p.slug;return validateWorkspace(v);}
export function removePage(w,slug){const v=validateWorkspace(w);pageOf(v,slug);if(slug==='index')throw new Error('Home page cannot be removed');v.pages=v.pages.filter(p=>p.slug!==slug);v.tracks=v.tracks.filter(t=>t.page!==slug);return validateWorkspace(v);}

export function duplicatePage(w,slug,nextSlug,title){const v=validateWorkspace(w),p=pageOf(v,slug),copy=id(nextSlug);v.pages.push({slug:copy,title:txt(title),nodes:p.nodes.map(n=>({...n}))});v.tracks.push(...v.tracks.filter(t=>t.page===slug).map(t=>({...t,page:copy})));return validateWorkspace(v);}
