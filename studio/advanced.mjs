import {clamp} from '../packages/cryo-design-tokens/index.mjs';
const $=id=>document.getElementById(id);
const diamond=[[100,15],[185,75],[100,135],[15,75]],square=[[30,20],[170,20],[170,130],[30,130]];
function render(){
 const width=clamp($('width').value,220,800);$('container').style.width=width+'px';$('width-value').value=width+' px';
 const t=clamp($('morph').value,0,100)/100;
 const points=diamond.map(([x,y],i)=>[x+(square[i][0]-x)*t,y+(square[i][1]-y)*t].map(v=>v.toFixed(2)).join(',')).join(' ');
 $('shape').setAttribute('points',points);$('blur-effect').setAttribute('stdDeviation',String(clamp($('blur').value,0,6)));
 if($('mask').checked)$('shape').setAttribute('mask','url(#radial)');else $('shape').removeAttribute('mask');
 const copy=$('vector').cloneNode(true);copy.setAttribute('xmlns','http://www.w3.org/2000/svg');$('svg-output').value=new XMLSerializer().serializeToString(copy);
}
for(const id of ['width','morph','blur','mask'])$(id).addEventListener('input',render);
$('measure').addEventListener('click',()=>{const old=$('morph').value,start=performance.now();for(let i=0;i<100;i++){$('morph').value=String(i);render();}const elapsed=performance.now()-start;$('morph').value=old;render();$('measurement').textContent=elapsed.toFixed(2)+' ms for 100 synchronous DOM/serialization updates; no paint or GPU measurement.';});
render();

