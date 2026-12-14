import {defaultProject,validateProject,projectHTML} from './project.mjs';
export function validateSite(s){
 if(!s||s.version!==1||!Array.isArray(s.pages)||s.pages.length<1||s.pages.length>20)throw Error('Invalid site');
 const seen=new Set();const pages=s.pages.map(p=>{if(typeof p.slug!=='string'||!/^[a-z][a-z0-9-]{0,39}$/.test(p.slug)||seen.has(p.slug))throw Error('Invalid or duplicate slug');seen.add(p.slug);return {slug:p.slug,project:validateProject(p.project)};});
 if(!seen.has(s.home))throw Error('Invalid home');return {version:1,home:s.home,pages};
}
export function defaultSite(){return {version:1,home:'home',pages:[{slug:'home',project:defaultProject()}]};}
export function exportSite(site){const s=validateSite(site);const filename=p=>p.slug===s.home?'index.html':p.slug+'.html';const nav='<nav aria-label="Site navigation">'+s.pages.map(p=>'<a href="'+filename(p)+'">'+p.slug+'</a>').join(' · ')+'</nav>';return Object.fromEntries(s.pages.map(p=>[filename(p),projectHTML(p.project).replace('<body>','<body>'+nav)]));}
