import {validateTokens,tokenCSS,tokenReport} from '../cryo-design-tokens/studio.mjs';
import {validateDocument} from '../cryo-svg-engine/path-scene.mjs';
import {designSystemFiles,designSystemZIP} from './design-export.mjs';
export const SDK_VERSION=1;
export function createDesignSDK(tokens,vector){let t=validateTokens(tokens),v=validateDocument(vector);
 return Object.freeze({version:SDK_VERSION,snapshot:()=>({version:SDK_VERSION,tokens:validateTokens(t),vector:validateDocument(v)}),updateTokens(next){t=validateTokens(next);return tokenReport(t);},updateVector(next){v=validateDocument(next);},css:()=>tokenCSS(t),contrast:()=>tokenReport(t),files:()=>designSystemFiles(t,v),zip:()=>designSystemZIP(t,v)});}
export function restoreDesignSDK(raw){if(typeof raw!=='string'||raw.length>100000)throw new RangeError('SDK snapshot limit');const s=JSON.parse(raw);if(!s||s.version!==SDK_VERSION)throw new TypeError('Unsupported SDK version');return createDesignSDK(s.tokens,s.vector);}
