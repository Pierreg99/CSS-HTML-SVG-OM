
import {validateTokens,tokenCSS,tokenReport} from '../cryo-design-tokens/studio.mjs';
import {validatePaintV3,paintV3SVG} from '../cryo-svg-engine/paint-v3.mjs';
import {zipFiles} from './zip.mjs';
export const PAINT_SDK_V3_VERSION=3;
export function createPaintSDKV3(tokens,document){let t=validateTokens(tokens),d=validatePaintV3(document);
 const snapshot=()=>({version:PAINT_SDK_V3_VERSION,tokens:validateTokens(t),document:validatePaintV3(d)});
 const files=()=>{const f={'tokens.json':JSON.stringify(t,null,2),'tokens.css':tokenCSS(t),'paint.json':JSON.stringify(d,null,2),'vector.svg':paintV3SVG(d),'index.html':'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>CryoPG painted design</title><link rel="stylesheet" href="tokens.css"></head><body><main><h1>Painted design</h1><img src="vector.svg" alt="Exported artwork" width="320"></main></body></html>','sdk.json':JSON.stringify(snapshot(),null,2)};f['manifest.json']=JSON.stringify({format:'cryo-painted-design',version:PAINT_SDK_V3_VERSION,files:[...Object.keys(f),'manifest.json']},null,2);return f;};
 return Object.freeze({version:PAINT_SDK_V3_VERSION,snapshot,files,zip:()=>zipFiles(files()),css:()=>tokenCSS(t),svg:()=>paintV3SVG(d),fork:()=>createPaintSDKV3(t,d),contrast:()=>tokenReport(t),updateTokens(next){t=validateTokens(next);},updateDocument(next){d=validatePaintV3(next);}});}
export function restorePaintSDKV3(raw){if(typeof raw!=='string'||raw.length>200000)throw new RangeError('SDK input limit');const s=JSON.parse(raw);if(![2,PAINT_SDK_V3_VERSION].includes(s?.version))throw new TypeError('Unsupported SDK version');return createPaintSDKV3(s.tokens,s.document);}
