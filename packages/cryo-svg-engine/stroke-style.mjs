
const num=(v,min,max)=>{if(typeof v!=='number'||!Number.isFinite(v)||v<min||v>max)throw new RangeError('Invalid stroke number');return v;};
export function validateStrokeStyle(s={}){
 const dash=s.dash??[];if(!Array.isArray(dash)||dash.length>16)throw new RangeError('Dash limit');const d=dash.map(v=>num(v,0,320));if(d.length&&d.every(v=>v===0))throw new RangeError('Zero dash pattern');
 const vectorEffect=s.vectorEffect??'none';if(!['none','non-scaling-stroke'].includes(vectorEffect))throw new TypeError('Invalid vector effect');
 return {dash:d,dashOffset:num(s.dashOffset??0,-320,320),miterLimit:num(s.miterLimit??4,1,100),vectorEffect};
}
export function strokeAttributes(s){const v=validateStrokeStyle(s);return ' stroke-dasharray="'+(v.dash.length?v.dash.join(' '):'none')+'" stroke-dashoffset="'+v.dashOffset+'" stroke-miterlimit="'+v.miterLimit+'" vector-effect="'+v.vectorEffect+'"';}
export function parseDash(s){if(s==='none'||s===null)return [];if(typeof s!=='string'||!/^\s*\d+(?:\.\d+)?(?:(?:\s*,\s*|\s+)\d+(?:\.\d+)?)*\s*$/.test(s))throw new SyntaxError('Invalid dash array');return s.trim().split(/\s*,\s*|\s+/).map(Number);}
