export const themes = Object.freeze({
 cryo: Object.freeze({background:'#071525',surface:'#142b40',accent:'#48dcff',text:'#edf7ff'}),
 omega: Object.freeze({background:'#1c102c',surface:'#35234b',accent:'#d8b4fe',text:'#f7efff'}),
 matrix: Object.freeze({background:'#071c11',surface:'#153a25',accent:'#86efac',text:'#effff3'}),
 inferno: Object.freeze({background:'#231009',surface:'#48231a',accent:'#ffab87',text:'#fff2ec'}),
 light: Object.freeze({background:'#f1f5f9',surface:'#dbe7f3',accent:'#174aa6',text:'#172438'})
});
export function hex(value) {
 if(typeof value !== 'string' || !/^#[0-9a-f]{6}$/i.test(value)) throw new TypeError('Expected six-digit hex color');
 return value.toLowerCase();
}
export function clamp(value,min,max) {
 const n=Number(value); if(!Number.isFinite(n)) throw new TypeError('Expected finite number');
 return Math.min(max,Math.max(min,n));
}
export function tokens(name='cryo',radius=12,accent) {
 if(!Object.hasOwn(themes,name)) throw new RangeError('Unknown theme');
 return {...themes[name],accent:accent===undefined?themes[name].accent:hex(accent),radius:clamp(radius,0,32)+'px'};
}
export function cssTokens(t) {
 return ':root {\n'+Object.entries(t).map(([k,v])=>'  --'+k+': '+v+';').join('\n')+'\n}';
}
function luminance(c) {
 const channels=hex(c).slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4);
 return .2126*channels[0]+.7152*channels[1]+.0722*channels[2];
}
export function contrast(a,b) {const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}

