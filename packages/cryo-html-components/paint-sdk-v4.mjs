
import {validateTokens,tokenCSS,tokenReport} from '../cryo-design-tokens/studio.mjs';
import {validatePaintV4,paintV4SVG} from '../cryo-svg-engine/paint-v4.mjs';
import {createPaintSDKV3} from './paint-sdk-v3.mjs';
import {zipFiles} from './zip.mjs';
export const PAINT_SDK_V4_VERSION=4;
export function createPaintSDKV4(tokens,document){let t=validateTokens(tokens),d=validatePaintV4(document);
 const snapshot=()=>({version:4,tokens:validateTokens(t),document:validatePaintV4(d)});
 const files=()=>{const f=createPaintSDKV3(t,d).files();f['paint.json']=JSON.stringify(d,null,2);f['vector.svg']=paintV4SVG(d);f['sdk.json']=JSON.stringify(snapshot(),null,2);f['manifest.json']=JSON.stringify({format:'cryo-painted-design',version:4,files:Object.keys(f)},null,2);return f;};
 return Object.freeze({version:4,snapshot,files,zip:()=>zipFiles(files()),css:()=>tokenCSS(t),svg:()=>paintV4SVG(d),contrast:()=>tokenReport(t),fork:()=>createPaintSDKV4(t,d),updateTokens(next){t=validateTokens(next);},updateDocument(next){d=validatePaintV4(next);}});}
export function restorePaintSDKV4(raw){if(typeof raw!=='string'||raw.length>300000)throw new RangeError('SDK input limit');const s=JSON.parse(raw);if(![2,3,4].includes(s?.version))throw new TypeError('Unsupported SDK version');return createPaintSDKV4(s.tokens,s.document);}
