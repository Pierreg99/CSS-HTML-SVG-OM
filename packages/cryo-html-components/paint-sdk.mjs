
import {validateTokens,tokenCSS,tokenReport} from '../cryo-design-tokens/studio.mjs';
import {validatePaintV2,paintV2SVG} from '../cryo-svg-engine/paint-v2.mjs';
import {zipFiles} from './zip.mjs';
export const PAINT_SDK_VERSION=2;
export function createPaintSDK(tokens,document){let t=validateTokens(tokens),d=validatePaintV2(document);
 const snapshot=()=>({version:PAINT_SDK_VERSION,tokens:validateTokens(t),document:validatePaintV2(d)});
 const files=()=>{const f={'tokens.json':JSON.stringify(t,null,2),'tokens.css':tokenCSS(t),'paint.json':JSON.stringify(d,null,2),'vector.svg':paintV2SVG(d),'index.html':'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>CryoPG painted design</title><link rel="stylesheet" href="tokens.css"></head><body><main><h1>Painted design</h1><img src="vector.svg" alt="Exported artwork" width="320"></main></body></html>','sdk.json':JSON.stringify(snapshot(),null,2)};f['manifest.json']=JSON.stringify({format:'cryo-painted-design',version:PAINT_SDK_VERSION,files:[...Object.keys(f),'manifest.json']},null,2);return f;};
 return Object.freeze({version:PAINT_SDK_VERSION,snapshot,files,zip:()=>zipFiles(files()),css:()=>tokenCSS(t),contrast:()=>tokenReport(t),updateTokens(next){t=validateTokens(next);},updateDocument(next){d=validatePaintV2(next);}});}
export function restorePaintSDK(raw){if(typeof raw!=='string'||raw.length>200000)throw new RangeError('SDK input limit');const s=JSON.parse(raw);if(s?.version!==PAINT_SDK_VERSION)throw new TypeError('Unsupported SDK version');return createPaintSDK(s.tokens,s.document);}
