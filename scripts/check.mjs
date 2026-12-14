import {readFile,readdir,access} from 'node:fs/promises';
import {resolve,dirname,extname} from 'node:path';
import {spawnSync} from 'node:child_process';
const root=resolve(import.meta.dirname,'..');let files=0,links=0;
async function walk(dir){for(const x of await readdir(dir,{withFileTypes:true})){if(['.git','node_modules'].includes(x.name))continue;const p=resolve(dir,x.name);if(x.isDirectory())await walk(p);else{files++;const ext=extname(p);if(ext==='.mjs'){const r=spawnSync(process.execPath,['--check',p],{stdio:'inherit'});if(r.status!==0)throw Error('Syntax '+p);}if(ext==='.md'){const s=await readFile(p,'utf8');for(const m of s.matchAll(/\]\(([^\s)]+)\)/g)){const link=m[1];if(/^(https?:|mailto:|#)/.test(link))continue;await access(resolve(dirname(p),link.split('#')[0]));links++;}}}}}
await walk(root);console.log('Checked '+files+' files and '+links+' local Markdown links');

