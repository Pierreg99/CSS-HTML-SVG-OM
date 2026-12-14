import {defaultTokens,validateTokens,tokenCSS} from '../cryo-design-tokens/studio.mjs';
import {defaultDocument,validateDocument,documentSVG} from '../cryo-svg-engine/path-scene.mjs';
import {defaultTimeline,validateTimeline,timelineCSS} from '../cryo-motion/timeline.mjs';
import {escapeXML} from '../cryo-svg-engine/index.mjs';
export const kinds=Object.freeze(['hero','text','card','list','vector']);
const label=(s,max=120)=>{if(typeof s!=='string'||s.length>max||/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(s))throw new TypeError('Invalid text');return s;};
const integer=(n,min,max)=>{if(!Number.isInteger(n)||n<min||n>max)throw new RangeError('Invalid index or layout');return n;};
export function defaultBlock(kind='card'){if(!kinds.includes(kind))throw new TypeError('Unknown component');return {kind,title:kind==='hero'?'CryoPG website':kind==='vector'?'Vector artwork':'New '+kind,body:'Edit this content.',animated:false};}
export function defaultProject(template='landing'){
 const presets={landing:['hero','card','text'],portfolio:['hero','vector','list'],product:['hero','card','list','vector']};
 if(!Object.hasOwn(presets,template))throw new RangeError('Unknown template');
 return {version:1,title:'CryoPG '+template,columns:2,tokens:defaultTokens(),vector:defaultDocument(),timeline:defaultTimeline(),blocks:presets[template].map(defaultBlock)};
}
export function validateProject(p){
 if(!p||p.version!==1||!Array.isArray(p.blocks)||p.blocks.length>32)throw new TypeError('Invalid project version or block count');
 return {version:1,title:label(p.title),columns:integer(p.columns,1,4),tokens:validateTokens(p.tokens),vector:validateDocument(p.vector),timeline:validateTimeline(p.timeline),blocks:p.blocks.map(b=>{if(!b||!kinds.includes(b.kind)||typeof b.animated!=='boolean')throw new TypeError('Invalid block');return {kind:b.kind,title:label(b.title),body:label(b.body,1600),animated:b.animated};})};
}
export function parseProject(s){if(typeof s!=='string'||s.length>200000)throw new RangeError('Project input limit');return validateProject(JSON.parse(s));}
export function moveBlock(p,from,to){const v=validateProject(p);integer(from,0,v.blocks.length-1);integer(to,0,v.blocks.length-1);v.blocks.splice(to,0,v.blocks.splice(from,1)[0]);return v;}
export function saveProject(storage,name,p){const key=label(name,64).trim();if(!key)throw new TypeError('Project name required');const data=JSON.stringify(validateProject(p));if(data.length>200000)throw new RangeError('Project too large');storage.setItem('cryo-project:'+key,data);}
export function loadProject(storage,name){const data=storage.getItem('cryo-project:'+label(name,64).trim());if(data===null)throw new Error('Project not found');return parseProject(data);}
export function projectNames(storage){const names=[];for(let i=0;i<storage.length;i++){const k=storage.key(i);if(k?.startsWith('cryo-project:'))names.push(k.slice(13));}return names.sort();}
export function projectCSS(p){const v=validateProject(p);return tokenCSS(v.tokens)+'\n*{box-sizing:border-box}body{margin:0;background:var(--background);color:var(--text);font:var(--fontSize)/1.6 system-ui,sans-serif}.site{padding:var(--space);max-width:1100px;margin:auto;display:grid;grid-template-columns:repeat('+v.columns+',minmax(0,1fr));gap:var(--space);overflow:hidden}.block{min-width:0;padding:var(--space);background:var(--surface);border:1px solid var(--accent);border-radius:var(--radius);overflow-wrap:anywhere}.hero{grid-column:1/-1}svg{display:block;width:100%;height:auto}h1,h2{line-height:1.25}@media(max-width:600px){.site{grid-template-columns:1fr}}\n'+timelineCSS(v.timeline);}
export function projectHTML(p){
 const v=validateProject(p),e=escapeXML;
 const blocks=v.blocks.map(b=>{const cls='block '+b.kind+(b.animated?' animated':'');const head='<h2>'+e(b.title)+'</h2>';const body=b.kind==='list'?'<ul>'+b.body.split('\n').map(s=>'<li>'+e(s)+'</li>').join('')+'</ul>':b.kind==='vector'?documentSVG(v.vector):'<p>'+e(b.body)+'</p>';return '<section class="'+cls+'">'+head+body+'</section>';}).join('\n');
 return '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+e(v.title)+'</title><style>'+projectCSS(v)+'</style></head><body><main class="site"><header class="hero"><h1>'+e(v.title)+'</h1></header>'+blocks+'</main></body></html>';
}
