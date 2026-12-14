import {validateProject,parseProject,saveProject,loadProject} from './project.mjs';
import {validateTokens} from '../cryo-design-tokens/studio.mjs';
import {validateDocument} from '../cryo-svg-engine/path-scene.mjs';
const key=name=>{if(typeof name!=='string'||!name.trim()||name.trim().length>64)throw new TypeError('Invalid project name');return 'cryo-project-revision:'+name.trim();};
export function createHistory(initial,limit=32){
 if(!Number.isInteger(limit)||limit<1||limit>64)throw new RangeError('Invalid history limit');
 let current=validateProject(initial),past=[],future=[];
 return {get value(){return validateProject(current);},get canUndo(){return past.length>0;},get canRedo(){return future.length>0;},
  push(next){const checked=validateProject(next);if(JSON.stringify(checked)===JSON.stringify(current))return this.value;past.push(current);past=past.slice(-limit);current=checked;future=[];return this.value;},
  undo(){if(past.length){future.push(current);current=past.pop();}return this.value;},
  redo(){if(future.length){past.push(current);current=future.pop();}return this.value;}
 };
}
export function duplicateBlock(project,index){const p=validateProject(project);if(!Number.isInteger(index)||index<0||index>=p.blocks.length||p.blocks.length>=32)throw new RangeError('Cannot duplicate component');p.blocks.splice(index+1,0,{...p.blocks[index]});return validateProject(p);}
export function saveRevision(storage,name,project){
 const next=validateProject(project),k=key(name);let old;
 try{old=loadProject(storage,name);}catch(e){if(e.message!=='Project not found')throw e;}
 if(old)storage.setItem(k,JSON.stringify(old));
 saveProject(storage,name,next);
}
export function restoreRevision(storage,name){const raw=storage.getItem(key(name));if(raw===null)throw new Error('No previous saved revision');return parseProject(raw);}
export function designPack(project){const p=validateProject(project);return {format:'cryo-design-pack',version:1,tokens:p.tokens,vector:p.vector};}
export function parseDesignPack(raw){
 if(typeof raw!=='string'||raw.length>100000)throw new RangeError('Design pack too large');
 const p=JSON.parse(raw);if(!p||p.format!=='cryo-design-pack'||p.version!==1)throw new TypeError('Unsupported design pack');
 return {format:'cryo-design-pack',version:1,tokens:validateTokens(p.tokens),vector:validateDocument(p.vector)};
}
export function applyDesignPack(project,pack){const p=validateProject(project),d=parseDesignPack(JSON.stringify(pack));return validateProject({...p,tokens:d.tokens,vector:d.vector});}
