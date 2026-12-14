import {createHistory,parseScene,serializeScene} from '../packages/cryo-svg-engine/composer.mjs';
const $=id=>document.getElementById(id);
const history=createHistory();
function render(){
 const scene=history.get();
 $('vector').src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(serializeScene(scene));
 $('scene').value=JSON.stringify(scene,null,2);
 $('layers').replaceChildren();
 scene.layers.forEach((layer,i)=>{
 const li=document.createElement('li');li.textContent=(i+1)+'. '+layer.shape+' '+layer.color;
 const button=document.createElement('button');button.type='button';button.textContent='Remove';button.setAttribute('aria-label','Remove layer '+(i+1));
 button.addEventListener('click',()=>{const next=history.get();next.layers.splice(i,1);history.commit(next);render();$('layer-form').querySelector('button').focus();});
 li.append(button);$('layers').append(li);
 });
 $('undo').disabled=!history.canUndo();$('redo').disabled=!history.canRedo();
}
function perform(action){try{action();render();$('status').textContent='Scene updated.';}catch(e){$('status').textContent=e.message;}}
$('layer-form').addEventListener('submit',e=>{e.preventDefault();perform(()=>{const f=new FormData(e.currentTarget),next=history.get();next.layers.push({shape:f.get('shape'),x:Number(f.get('x')),y:Number(f.get('y')),size:Number(f.get('size')),color:f.get('color')});history.commit(next);});});
$('undo').addEventListener('click',()=>perform(()=>history.undo()));
$('redo').addEventListener('click',()=>perform(()=>history.redo()));
$('import').addEventListener('click',()=>perform(()=>history.commit(parseScene($('scene').value))));
function download(text,name,type){const url=URL.createObjectURL(new Blob([text],{type})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
$('svg').addEventListener('click',()=>download(serializeScene(history.get()),'cryo-composition.svg','image/svg+xml'));
$('json').addEventListener('click',()=>download(JSON.stringify(history.get(),null,2),'cryo-composition.json','application/json'));
render();
