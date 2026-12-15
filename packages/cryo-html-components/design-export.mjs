import {validateTokens,tokenCSS} from '../cryo-design-tokens/studio.mjs';
import {validateDocument,documentSVG} from '../cryo-svg-engine/path-scene.mjs';
import {zipFiles} from './zip.mjs';
export function designSystemFiles(tokens,vector){const t=validateTokens(tokens),v=validateDocument(vector);
 const css=tokenCSS(t)+'\nbody{background:var(--background);color:var(--text);font:var(--fontSize)/1.5 system-ui,sans-serif;padding:var(--space)}.card{background:var(--surface);border:1px solid var(--accent);border-radius:var(--radius);padding:var(--space)}button{color:var(--text);background:var(--surface);border:1px solid var(--accent);border-radius:var(--radius);padding:.5rem}';
 return {'tokens.json':JSON.stringify(t,null,2),'vector.json':JSON.stringify(v,null,2),'tokens.css':css,'vector.svg':documentSVG(v),'index.html':'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>CryoPG design system</title><link rel="stylesheet" href="tokens.css"></head><body><main><h1>Design system</h1><article class="card"><h2>Component sample</h2><img src="vector.svg" alt="Exported vector" width="160"><details><summary>Details</summary><p>Native disclosure.</p></details><button type="button">Example button</button></article></main></body></html>','manifest.json':JSON.stringify({format:'cryo-design-system',version:1,files:['tokens.json','vector.json','tokens.css','vector.svg','index.html','manifest.json']},null,2)};
}
export const designSystemZIP=(t,v)=>zipFiles(designSystemFiles(t,v));
