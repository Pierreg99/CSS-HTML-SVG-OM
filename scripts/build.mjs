import {mkdir,cp,writeFile,rm,readFile,readdir,access} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
const root=resolve(import.meta.dirname,'..'),out=resolve(root,'site');
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
for(const folder of ['studio','packages','assets','examples','docs','masterclass'])await cp(resolve(root,folder),resolve(out,folder),{recursive:true});
for(const name of ['README.md','AGENTS.md','SECURITY.md'])await cp(resolve(root,name),resolve(out,name));
await writeFile(resolve(out,'index.html'),'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>CryoPG Studio</title><main><h1>CryoPG Web Engineering</h1><p><a href="./studio/">Launch Studio</a></p><p><a href="./studio/advanced.html">Advanced lab</a></p><p><a href="./examples/form.html">Form lab</a></p></main></html>');
async function verify(dir){
 for(const e of await readdir(dir,{withFileTypes:true})){
  const p=resolve(dir,e.name);if(e.isDirectory()){await verify(p);continue;}
  if(!p.endsWith('.html'))continue;
  const html=await readFile(p,'utf8');
  for(const [,link] of html.matchAll(/(?:href|src)="([^"]+)"/g)){if(/^(?:https?:|#|data:|mailto:)/.test(link))continue;await access(resolve(dirname(p),link.split('#')[0]));}
 }
}
await verify(out);console.log('Static site built and HTML asset paths checked');
