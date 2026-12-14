import {readFile,access} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
const root=resolve(import.meta.dirname,'..');
const roadmap=await readFile(resolve(root,'.cryo/missions/100-phases.md'),'utf8');
const rows=[...roadmap.matchAll(/^\| (\d{3}) \| (.*?) \| (\w+) \| `([^`]+)` \|/gm)];
if(rows.length!==100||rows.some((r,i)=>Number(r[1])!==i+1))throw Error('Expected exactly phases 001–100 in order');
for(const [,id,,status,target] of rows){const p=resolve(root,target);if(!p.startsWith(root+'/'))throw Error('Target escapes repository');await access(p);console.log(id,status,'TARGET_EXISTS',target);}
console.log('100 source targets checked; not functional acceptance.');
