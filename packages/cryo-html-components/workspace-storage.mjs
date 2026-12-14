import {validateWorkspace} from './workspace.mjs';
const nameOf=s=>{if(typeof s!=='string'||!s.trim()||s.trim().length>64)throw new TypeError('Invalid workspace name');return s.trim();};
export function openWorkspaceDB(factory=globalThis.indexedDB){
 return new Promise((resolve,reject)=>{if(!factory){reject(new Error('IndexedDB unavailable'));return;}const r=factory.open('cryo-workspace-v8',1);r.onupgradeneeded=()=>r.result.createObjectStore('workspaces',{keyPath:'name'});r.onsuccess=()=>{r.result.onversionchange=()=>r.result.close();resolve(r.result);};r.onerror=()=>reject(r.error);r.onblocked=()=>reject(new Error('Database upgrade blocked'));});
}
function transaction(db,mode,fn){return new Promise((resolve,reject)=>{const tx=db.transaction('workspaces',mode);let value;const store=tx.objectStore('workspaces');tx.oncomplete=()=>resolve(value);tx.onabort=()=>reject(tx.error??new Error('Transaction aborted'));tx.onerror=()=>{};try{fn(store,x=>value=x,tx);}catch(e){try{tx.abort();}catch{}reject(e);}});}
export function nextRevision(previous,name,workspace,now=Date.now()){
 const v=validateWorkspace(workspace),key=nameOf(name);
 if(!Number.isFinite(now))throw new TypeError('Invalid revision time');
 const rev=(previous?.revision??0)+1;
 const history=[...(previous?.history??[]),...(previous?[{revision:previous.revision,time:previous.time,workspace:validateWorkspace(previous.workspace)}]:[])].slice(-10);
 return {name:key,revision:rev,time:now,workspace:v,history};
}
export function saveWorkspace(db,name,w){const key=nameOf(name),v=validateWorkspace(w);return transaction(db,'readwrite',(s,done,tx)=>{const r=s.get(key);r.onsuccess=()=>{try{const next=nextRevision(r.result,key,v);s.put(next);done(next.revision);}catch{tx.abort();}};});}
export function loadWorkspace(db,name){return transaction(db,'readonly',(s,done)=>{const r=s.get(nameOf(name));r.onsuccess=()=>done(r.result??null);});}
export function listWorkspaces(db){return transaction(db,'readonly',(s,done)=>{const r=s.getAllKeys();r.onsuccess=()=>done(r.result.sort());});}
export function revisionWorkspace(record,revision){const item=record?.history?.find(x=>x.revision===revision);if(!item)throw new Error('Revision not found');return validateWorkspace(item.workspace);}
