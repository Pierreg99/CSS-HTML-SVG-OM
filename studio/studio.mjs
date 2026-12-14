import {tokens,themes,cssTokens,contrast,hex,clamp} from '../packages/cryo-design-tokens/index.mjs';
import {applyTheme} from '../packages/cryo-theme-engine/index.mjs';
import {element,card} from '../packages/cryo-html-components/index.mjs';
import {iconSVG,svgImageURL,badgeSVG,escapeXML,markdownCTA} from '../packages/cryo-svg-engine/index.mjs';
const $=id=>document.getElementById(id);
const e=(tag,attrs={},children=[])=>element(document,tag,attrs,children);
const modules=[{"id":"html","label":"HTML"},{"id":"css","label":"CSS"},{"id":"svg","label":"SVG"},{"id":"themes","label":"Theme"},{"id":"motion","label":"Motion"},{"id":"components","label":"Components"},{"id":"gradients","label":"Gradient"},{"id":"layout","label":"Layout"},{"id":"dashboard","label":"Dashboard"},{"id":"hud","label":"HUD"},{"id":"readme","label":"README"},{"id":"accessibility","label":"Accessibility"},{"id":"templates","label":"Templates"}];
const control=(key,label,type,value,options)=>({key,label,type,value,options});
const range=(key,label,value,min,max)=>control(key,label,'range',value,{min,max});
const choice=(key,label,value,options)=>control(key,label,'select',value,options);
const color=(key,label,value)=>control(key,label,'color',value);
const text=(key,label,value)=>control(key,label,'text',value);
const common=[color('accent','Accent','#48dcff'),range('radius','Corner radius',12,0,32)];
const defs={
 html:[text('title','Heading','Engineering card'),text('body','Description','Semantic and accessible')],
 css:[...common,range('gap','Grid gap',16,0,48)],
 svg:[choice('shape','Shape','diamond',['circle','diamond','wave']),color('accent','Stroke','#48dcff'),range('size','Size',100,16,256),text('label','Accessible label','Cryo icon')],
 themes:[choice('theme','Theme','cryo',Object.keys(themes)),range('radius','Corner radius',12,0,32)],
 motion:[choice('motion','Animation','pulse',['pulse','slide']),range('duration','Duration (seconds)',2,1,6)],
 components:[choice('kind','Component','card',['card','details','button','progress']),text('label','Label','System status')],
 gradients:[color('a','Start','#48dcff'),color('b','End','#7548b5'),range('angle','Angle',135,0,360)],
 layout:[range('columns','Columns',3,1,5),range('gap','Gap',12,0,40)],
 dashboard:[text('label','Dashboard title','Operations'),range('value','Metric',75,0,100)],
 hud:[text('label','Player','ASTRA'),range('value','Health',75,0,100)],
 readme:[text('label','Badge text','Launch Lab'),color('accent','Color','#255ab5'),choice('format','Export format','svg',['svg','markdown']),text('target','Repository target','README.md')],
 accessibility:[color('a','Foreground','#edf7ff'),color('b','Background','#071525')],
 templates:[choice('kind','Template','landing',['landing','portfolio','product']),text('label','Title','CryoPG Studio')]
};
let current='html', extension='html';
const fields=$('fields'),preview=$('preview'),source=$('source');
function img(url,alt){const node=document.createElement('img');node.src=url;node.alt=alt;return node;}
function show(nodes,code,ext){preview.replaceChildren(...nodes);source.value=code;extension=ext;$('status').textContent='';}
function values(){return Object.fromEntries([...fields.querySelectorAll('input,select')].map(n=>[n.name,n.value]));}
function metric(label,v){return e('article',{class:'tile'},[e('h3',{},[label]),e('p',{class:'metric'},[v+'%']),e('progress',{value:v,max:100,'aria-label':label},[])]);}
function render(){
 const v=values();applyTheme(document.documentElement,'cryo');
 const esc=escapeXML;
 switch(current){
 case 'html': {const html='<article class="tile"><h2>'+esc(v.title)+'</h2><p>'+esc(v.body)+'</p></article>';show([card(document,v.title,v.body)],html,'html');break;}
 case 'css':{const t=applyTheme(document.documentElement,'cryo',v.radius,v.accent);const grid=e('div',{class:'grid'},[card(document,'Grid','Responsive'),card(document,'Flex','Composable'),card(document,'Tokens','Reusable')]);grid.style.gap=clamp(v.gap,0,48)+'px';show([grid],cssTokens(t)+'\n.grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,14rem),1fr)); gap:'+v.gap+'px; }','css');break;}
 case 'svg':{const o={shape:v.shape,color:v.accent,size:v.size,label:v.label};show([img(svgImageURL(o),v.label)],iconSVG(o),'svg');break;}
 case 'themes':{const t=applyTheme(document.documentElement,v.theme,v.radius);show([card(document,'Theme preview',v.theme),e('button',{class:'action',type:'button'},['Primary action'])],cssTokens(t),'css');break;}
 case 'motion':{const orb=e('div',{class:'motion-orb '+v.motion,role:'img','aria-label':'Animated circle'},[]);orb.style.setProperty('--duration',v.duration+'s');show([orb], '@keyframes '+v.motion+' { 50% { transform:'+ (v.motion==='pulse'?'scale(1.08)':'translateX(24px)')+'; } }\n.demo { animation:'+v.motion+' '+v.duration+'s ease-in-out infinite; }\n@media (prefers-reduced-motion: reduce) { .demo { animation:none; } }','css');break;}
 case 'components':{let n,code;const label=esc(v.label);if(v.kind==='details'){n=e('details',{},[e('summary',{},[v.label]),e('p',{},['Expanded content'])]);code='<details><summary>'+label+'</summary><p>Expanded content</p></details>';}else if(v.kind==='button'){n=e('button',{class:'action',type:'button'},[v.label]);code='<button type="button">'+label+'</button>';}else if(v.kind==='progress'){n=metric(v.label,65);code='<progress value="65" max="100" aria-label="'+label+'"></progress>';}else{n=card(document,v.label,'Reusable card');code='<article><h2>'+label+'</h2><p>Reusable card</p></article>';}show([n],code,'html');break;}
 case 'gradients':{const gradient='linear-gradient('+clamp(v.angle,0,360)+'deg, '+hex(v.a)+', '+hex(v.b)+')';const n=e('div',{class:'swatch',role:'img','aria-label':'Gradient preview'},[]);n.style.background=gradient;show([n],'.gradient { background: '+gradient+'; }','css');break;}
 case 'layout':{const n=e('div',{class:'demo-layout'},Array.from({length:6},(_,i)=>e('div',{},['Panel '+(i+1)])));const cols=clamp(v.columns,1,5);const layout='repeat('+cols+', minmax(0,1fr))';n.style.gridTemplateColumns=layout;n.style.gap=v.gap+'px';show([n],'.layout { display:grid; grid-template-columns:'+layout+'; gap:'+v.gap+'px; }\n@media(max-width:480px){.layout{grid-template-columns:1fr}}','css');break;}
 case 'dashboard':{show([e('h3',{},[v.label]),e('div',{class:'grid'},[metric('Availability',v.value),metric('Capacity',100-Number(v.value)),metric('Demo metric',50)])],'<section><h2>'+esc(v.label)+'</h2><progress aria-label="Availability" value="'+v.value+'" max="100"></progress></section>','html');break;}
 case 'hud':{show([e('div',{class:'hud'},[e('h3',{},[v.label]),metric('Health',v.value)])],'<section class="hud"><h2>'+esc(v.label)+'</h2><progress aria-label="Health" value="'+v.value+'" max="100"></progress></section>','html');break;}
 case 'readme':{const svg=badgeSVG(v.label,v.accent);let output=svg,ext='svg';if(v.format==='markdown'){ext='md';try{output=markdownCTA(v.label,v.target,'cryo-readme.svg');}catch{output='Invalid repository-relative path. Use e.g. docs/README.md';}}show([img('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg),v.label)],output,ext);break;}
 case 'accessibility':{const ratio=contrast(v.a,v.b),n=e('p',{},['Sample text · '+ratio.toFixed(2)+':1 · '+(ratio>=4.5?'AA normal text contrast':'Below AA normal text contrast')]);n.style.color=v.a;n.style.background=v.b;n.style.padding='1rem';show([n],'/* Contrast '+ratio.toFixed(2)+':1; automated color check only */\n.sample { color:'+v.a+'; background:'+v.b+'; }','css');break;}
 case 'templates':{const descriptions={landing:'Discover the engineering platform',portfolio:'Explore selected projects',product:'Build accessible interfaces'};show([card(document,v.label,descriptions[v.kind]),e('button',{type:'button',class:'action'},['Explore'])],'<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(v.label)+'</title></head><body><main><h1>'+esc(v.label)+'</h1><p>'+descriptions[v.kind]+'</p></main></body></html>','html');break;}
 }
}
function selectModule(id){current=id;for(const b of $('modules').children)b.setAttribute('aria-pressed',String(b.dataset.module===id));$('module-title').textContent=modules.find(m=>m.id===id).label;fields.replaceChildren();for(const field of defs[id]){const label=document.createElement('label');label.textContent=field.label;const n=document.createElement(field.type==='select'?'select':'input');n.name=field.key;if(field.type==='select'){for(const option of field.options){const o=document.createElement('option');o.value=option;o.textContent=option;n.append(o);}}else{n.type=field.type;if(field.type==='range'){n.min=field.options.min;n.max=field.options.max;}if(field.type==='text')n.maxLength=80;}n.value=field.value;label.append(n);fields.append(label);}render();}
for(const m of modules){const b=e('button',{type:'button',class:'action','aria-pressed':'false'},[m.label]);b.dataset.module=m.id;b.addEventListener('click',()=>selectModule(m.id));$('modules').append(b);}
$('controls').addEventListener('input',render);$('controls').addEventListener('submit',ev=>ev.preventDefault());
$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(source.value);$('status').textContent='Copied.';}catch{$('status').textContent='Copy unavailable; select the source manually.';}});
$('download').addEventListener('click',()=>{const a=document.createElement('a');const url=URL.createObjectURL(new Blob([source.value],{type:'text/plain;charset=utf-8'}));a.href=url;a.download='cryo-'+current+'.'+extension;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('status').textContent='Source exported.';});
selectModule(current);

