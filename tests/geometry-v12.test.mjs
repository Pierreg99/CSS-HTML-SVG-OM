
import test from 'node:test';
import assert from 'node:assert/strict';
import {regionPieces,regionBoolean,polygonArea} from '../packages/cryo-svg-engine/region-boolean.mjs';
import {refinedIntersections} from '../packages/cryo-svg-engine/curve-refinement.mjs';
import {parseAdvancedPath} from '../packages/cryo-svg-engine/paint-import.mjs';
import {paintV3SVG,validatePaintV3} from '../packages/cryo-svg-engine/paint-v3.mjs';
import {validateStrokeStyle,parseDash} from '../packages/cryo-svg-engine/stroke-style.mjs';
import {createPaintSDKV3,restorePaintSDKV3} from '../packages/cryo-html-components/paint-sdk-v3.mjs';
import {defaultTokens} from '../packages/cryo-design-tokens/studio.mjs';
const ring=(x,y,n)=>[[x,y],[x+n,y],[x+n,y+n],[x,y+n]],a={outer:ring(10,10,100),holes:[ring(40,40,20)]},b={outer:ring(30,30,40),holes:[]};
const layer=s=>parseAdvancedPath(s).layers[0];
const sample=()=>({title:'Paint v3',gradients:[{id:'rad',kind:'radial',cx:.5,cy:.5,r:.5,transform:[1,0,0,.8,0,.1],spread:'reflect',stops:[{offset:0,color:'#48dcff'},{offset:1,color:'#d8b4fe'}]}],paths:[{layers:[layer('M20 20 H160 V140 H20 Z')],fill:'url(#rad)',stroke:'#edf7ff',width:4,rule:'evenodd',cap:'round',join:'round',strokeStyle:{dash:[6,3],dashOffset:2,miterLimit:5,vectorEffect:'non-scaling-stroke'}}]});
test('phase 033: polygon holes and Boolean area identities',()=>{assert.ok(Math.abs(polygonArea(regionPieces(a))-9600)<1e-5);for(const [op,area] of Object.entries({intersection:1200,union:10000,difference:8400,xor:8800}))assert.ok(Math.abs(polygonArea(regionBoolean(a,b,op))-area)<1e-5,op);assert.throws(()=>regionPieces({outer:a.outer,holes:[ring(100,100,30)]}));assert.throws(()=>regionPieces({...a,holes:[...a.holes,ring(45,45,20)]}));});
test('phase 032: cubic-line tangent and transverse roots',()=>{const c=layer('M20 100 Q70 20 120 100'),line=layer('M10 60 H140'),h=refinedIntersections(c,line);assert.equal(h.length,1);assert.equal(h[0].kind,'tangent');assert.ok(Math.abs(h[0].a-.5)<1e-7);assert.ok(h[0].residual<1e-7);const x=refinedIntersections(c,layer('M10 80 H140'));assert.equal(x.length,2);assert.ok(x.every(q=>q.kind==='crossing'&&q.residual<1e-7));});
test('phase 032: refined cubic-cubic crossing residual',()=>{const x=refinedIntersections(layer('M20 20 C40 20 80 120 120 120'),layer('M20 120 C40 120 80 20 120 20'));assert.equal(x.length,1);assert.ok(x[0].residual<1e-6);});
test('phase 037: radial gradient transform and spread preserved',()=>{const s=paintV3SVG(sample());assert.ok(s.includes('<radialGradient id="rad"'));assert.ok(s.includes('gradientTransform="matrix(1 0 0 0.8 0 0.1)"'));assert.ok(s.includes('spreadMethod="reflect"'));const d=sample();d.gradients[0].r=0;assert.throws(()=>validatePaintV3(d));});
test('phase 034: stroke dashes, offsets, miter and vector effect',()=>{const s=paintV3SVG(sample());assert.ok(s.includes('stroke-dasharray="6 3"'));assert.ok(s.includes('stroke-dashoffset="2"'));assert.ok(s.includes('vector-effect="non-scaling-stroke"'));assert.deepEqual(parseDash('4, 2 3'),[4,2,3]);assert.throws(()=>parseDash('url(x)'));assert.throws(()=>validateStrokeStyle({dash:[0,0]}));});
test('phase 050: SDK v3 migration, snapshot and fork',()=>{const sdk=createPaintSDKV3(defaultTokens(),sample()),snap=sdk.snapshot();assert.equal(sdk.version,3);assert.equal(restorePaintSDKV3(JSON.stringify(snap)).svg(),sdk.svg());const fork=sdk.fork();fork.updateTokens({...defaultTokens(),radius:20});assert.notEqual(fork.css(),sdk.css());assert.equal(new DataView(sdk.zip().buffer).getUint32(0,true),0x04034b50);const old=sample();old.gradients=[{id:'rad',x1:0,y1:0,x2:1,y2:0,stops:old.gradients[0].stops}];assert.equal(restorePaintSDKV3(JSON.stringify({version:2,tokens:defaultTokens(),document:old})).snapshot().document.gradients[0].kind,'linear');});
