import test from 'node:test';
import assert from 'node:assert/strict';
import {tokens,hex,clamp,contrast,cssTokens,themes} from '../packages/cryo-design-tokens/index.mjs';
import {iconSVG,badgeSVG,escapeXML,svgImageURL} from '../packages/cryo-svg-engine/index.mjs';
import {applyTheme,readTheme,saveTheme} from '../packages/cryo-theme-engine/index.mjs';
import {element} from '../packages/cryo-html-components/index.mjs';
test('all themes supply readable default body text',()=>{for(const t of Object.values(themes))assert.ok(contrast(t.text,t.background)>=4.5);});
test('token radius bounds and strict colors',()=>{assert.equal(tokens('cryo',99).radius,'32px');assert.equal(hex('#ABCDEF'),'#abcdef');assert.throws(()=>hex('red'));assert.throws(()=>tokens('__proto__'));assert.throws(()=>clamp(NaN,0,1));});
test('token serialization',()=>assert.match(cssTokens(tokens()),/--accent: #48dcff;/));
test('contrast known endpoints',()=>{assert.equal(contrast('#ffffff','#000000'),21);assert.equal(contrast('#000000','#000000'),1);});
test('SVG escapes markup and rejects unknown shapes and colors',()=>{const s=iconSVG({label:'<script>&',shape:'diamond'});assert.match(s,/&lt;script&gt;&amp;/);assert.doesNotMatch(s,/<script>/);assert.throws(()=>iconSVG({shape:'constructor'}));assert.throws(()=>iconSVG({color:'url(evil)'}));assert.match(svgImageURL({}),/^data:image\/svg\+xml/);assert.match(badgeSVG('<bad>','#ffffff'),/&lt;bad&gt;/);assert.equal(escapeXML('"'), '&quot;');});
test('theme adapter writes CSS variables and safely handles unavailable storage',()=>{const values={};applyTheme({style:{setProperty:(k,v)=>values[k]=v}},'omega');assert.equal(values['--accent'],themes.omega.accent);assert.equal(readTheme({getItem:()=>null}),'cryo');assert.doesNotThrow(()=>saveTheme({setItem(){throw Error('disabled')}},'cryo'));});
test('HTML factory rejects unsafe tags, event handlers and URL schemes',()=>{const fake={createElement:()=>({setAttribute(){},append(){}})};assert.throws(()=>element(fake,'script'));assert.throws(()=>element(fake,'button',{onclick:'bad'}));assert.throws(()=>element(fake,'a',{href:'javascript:alert(1)'}));});


test('badge chooses contrasting text and CTA rejects unsafe targets',async()=>{
 const {badgeSVG,markdownCTA}=await import('../packages/cryo-svg-engine/index.mjs');
 assert.match(badgeSVG('Light','#ffffff'),/fill="#000000" font-family/);
 assert.match(badgeSVG('Dark','#000000'),/fill="#ffffff" font-family/);
 assert.equal(markdownCTA('Launch','docs/README.md'),'[![Launch](badge.svg)](docs/README.md)');
 for(const target of ['../secret','javascript:alert(1)','https://example.com','a/../../b'])assert.throws(()=>markdownCTA('x',target));
});
