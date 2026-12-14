import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
import {resolve,relative} from 'node:path';
const root=resolve(import.meta.dirname,'..');
const roadmap=await readFile(resolve(root,'.cryo/missions/100-phases.md'),'utf8');
const rows=[...roadmap.matchAll(/^\| (\d{3}) \| (.*?) \| (\w+) \| `([^`]+)` \|/gm)];
assert.equal(rows.length,100);
const markerChecks={
  "2": [
    "AGENTS.md",
    "feature branch"
  ],
  "3": [
    "package.json",
    ">=22"
  ],
  "4": [
    "scripts/build.mjs",
    "packages"
  ],
  "6": [
    "AGENTS.md",
    "npm test"
  ],
  "7": [
    "scripts/serve.mjs",
    "127.0.0.1"
  ],
  "9": [
    "scripts/check.mjs",
    "access"
  ],
  "10": [
    "studio/index.html",
    "studio.mjs"
  ],
  "15": [
    "examples/form.html",
    "type=\"email\""
  ],
  "16": [
    "examples/form.html",
    "for=\"email\""
  ],
  "19": [
    "studio/studio.mjs",
    "progress"
  ],
  "22": [
    "packages/cryo-css-core/index.css",
    "@layer"
  ],
  "25": [
    "packages/cryo-css-core/index.css",
    "display:flex"
  ],
  "31": [
    "packages/cryo-svg-engine/path-scene.mjs",
    "viewBox"
  ],
  "35": [
    "packages/cryo-svg-engine/path-scene.mjs",
    "<title>"
  ],
  "38": [
    "studio/advanced.html",
    "feGaussianBlur"
  ],
  "60": [
    "studio/advanced.mjs",
    "performance.now"
  ],
  "65": [
    "studio/token-studio.mjs",
    "tokenCSS"
  ],
  "74": [
    "packages/cryo-svg-engine/index.mjs",
    "badgeSVG"
  ],
  "75": [
    "packages/cryo-svg-engine/index.mjs",
    "markdownCTA"
  ],
  "79": [
    "tests/browser.mjs",
    "axe.run"
  ],
  "80": [
    "tests/browser.mjs",
    "320"
  ],
  "90": [
    "docs/review-checklist.md",
    "DE"
  ],
  "91": [
    ".github/workflows/ci.yml",
    "npm test"
  ],
  "95": [
    ".github/workflows/ci.yml",
    "curl -fsS"
  ],
  "96": [
    "tests/browser.mjs",
    "keyboard.press"
  ],
  "97": [
    "tests/browser.mjs",
    "chromium,firefox,webkit"
  ],
  "98": [
    "tests/visual-baseline/README.md",
    "approved.json"
  ],
  "99": [
    ".github/workflows/pages.yml",
    "workflow_dispatch"
  ]
};
function safe(p){const r=resolve(root,p);assert.ok(!relative(root,r).startsWith('..'));return r;}
for(const [i,row] of rows.entries()){
 const [,id,goal,,target]=row;assert.equal(Number(id),i+1);
 test('source phase '+id+' — '+goal,async()=>{assert.ok((await stat(safe(target))).isFile());const text=await readFile(safe(target),'utf8');assert.ok(text.trim().length>0);const marker=markerChecks[Number(id)];if(marker){const [path,needle]=marker;const source=await readFile(safe(path),'utf8');assert.ok(source.includes(needle),'Missing structural marker: '+path+' '+needle);}});
}
