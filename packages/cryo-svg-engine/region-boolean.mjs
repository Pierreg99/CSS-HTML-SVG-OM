
import {triangulate,polygonArea} from './concave-boolean.mjs';
import {polygonBoolean,signedArea} from './polygon-boolean.mjs';
const EPS=1e-7;
function subtract(pieces,cutters,budget){for(const b of cutters){const next=[];for(const a of pieces){if(++budget.n>30000)throw new RangeError('Region operation limit');next.push(...polygonBoolean(a,b,'difference'));if(next.length>512)throw new RangeError('Region piece limit');}pieces=next;if(!pieces.length)break;}return pieces;}
function intersect(a,b,budget){const out=[];for(const x of a)for(const y of b){if(++budget.n>30000)throw new RangeError('Region operation limit');out.push(...polygonBoolean(x,y,'intersection'));if(out.length>512)throw new RangeError('Region piece limit');}return out;}
export function regionPieces(region,budget={n:0}){
 if(!region||!Array.isArray(region.holes)||region.holes.length>8)throw new TypeError('Expected outer ring and up to 8 holes');
 let pieces=triangulate(region.outer);
 for(const ring of region.holes){const hole=triangulate(ring),area=polygonArea(hole),inside=polygonArea(intersect(pieces,hole,budget));if(Math.abs(inside-area)>EPS*Math.max(1,area))throw new RangeError('Hole outside region or overlapping another hole');pieces=subtract(pieces,hole,budget);}
 return pieces;
}
export function regionBoolean(a,b,op='intersection'){
 const budget={n:0},A=regionPieces(a,budget),B=regionPieces(b,budget);let out;
 if(op==='intersection')out=intersect(A,B,budget);
 else if(op==='difference')out=subtract(A,B,budget);
 else if(op==='union')out=[...A,...subtract(B,A,budget)];
 else if(op==='xor')out=[...subtract(A,B,budget),...subtract(B,A,budget)];
 else throw new RangeError('Unknown operation');
 if(out.length>512)throw new RangeError('Region piece limit');return out;
}
export {polygonArea};
