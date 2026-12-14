import {validateSite} from './site.mjs';
export async function openSiteStore(factory=globalThis.indexedDB){
 const db=await new Promise((resolve,reject)=>{const r=factory.open('cryo-site-v8',1);r.onupgradeneeded=()=>r.result.createObjectStore('sites');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
 function run(mode,fn){return new Promise((resolve,reject)=>{const tx=db.transaction('sites',mode),store=tx.objectStore('sites');let value;tx.oncomplete=()=>resolve(value);tx.onabort=()=>reject(tx.error??Error('Transaction aborted'));tx.onerror=()=>reject(tx.error);fn(store,v=>value=v);});}
 const key=n=>{if(typeof n!=='string'||!n.trim()||n.length>64)throw Error('Invalid name');return n.trim();};
 return {save(name,site){const k=key(name),v=validateSite(site);return run('readwrite',(s)=>{const r=s.get(k);r.onsuccess=()=>{const history=[...(r.result?.history??[]),v].slice(-10);s.put({history},k);};});},load(name){return run('readonly',(s,done)=>{const r=s.get(key(name));r.onsuccess=()=>done((r.result?.history??[]).map(validateSite));});},close(){db.close();}};
}
