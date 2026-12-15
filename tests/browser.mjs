import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {chromium,firefox,webkit} from 'playwright';
const require=createRequire(import.meta.url);
const axe=await readFile(require.resolve('axe-core/axe.min.js'),'utf8');
const root='http://127.0.0.1:4173',dir='browser-evidence';
const server=spawn(process.execPath,['scripts/serve.mjs'],{stdio:'inherit'});
const evidence={sha:process.env.GITHUB_SHA??'local',node:process.version,browsers:{},screenshots:{}};
async function capture(page,name){
 await page.evaluate(()=>document.fonts.ready);
 const png=await page.screenshot({path:dir+'/'+name+'.png',animations:'disabled',caret:'hide',fullPage:true});
 evidence.screenshots[name]=createHash('sha256').update(png).digest('hex');
}
async function dragGrip(page,from,to){
 const source=page.locator('[data-drag-node="'+from+'"]'),target=page.locator('#tree [data-node="'+to+'"]');
 await source.scrollIntoViewIfNeeded();await target.scrollIntoViewIfNeeded();
 const a=await source.boundingBox(),b=await target.boundingBox();assert.ok(a&&b,'drag endpoints visible');
 await page.mouse.move(a.x+a.width/2,a.y+a.height/2);await page.mouse.down();
 try{await page.mouse.move(b.x+b.width/2,b.y+b.height/2,{steps:12});await page.mouse.move(b.x+b.width/2+1,b.y+b.height/2);await page.mouse.move(b.x+b.width/2,b.y+b.height/2);}finally{await page.mouse.up();}
}
async function audit(page){
 await page.evaluate(axe);
 return page.evaluate(async()=>{
  const r=await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});
  return {violations:r.violations.map(v=>({id:v.id,impact:v.impact,targets:v.nodes.map(n=>n.target)})),incomplete:r.incomplete.map(v=>v.id),passes:r.passes.length};
 });
}
try{
 await mkdir(dir,{recursive:true});
 let ready=false;
 for(let i=0;i<60;i++){try{ready=(await fetch(root+'/studio/')).ok;if(ready)break;}catch{}await new Promise(r=>setTimeout(r,250));}
 assert.ok(ready,'server ready');
 const failures=[];
 for(const [name,type] of Object.entries({chromium,firefox,webkit})){
  const item=evidence.browsers[name]={status:'running',audits:{},viewports:[],errors:[]};
  let browser;
  try{
   browser=await type.launch();item.version=browser.version();
   const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'reduce',acceptDownloads:true});
   page.on('pageerror',e=>item.errors.push(String(e)));
   await page.goto(root+'/studio/');
   await page.locator('#modules button').first().waitFor();
   await page.locator('a.skip').focus();await page.keyboard.press('Enter');assert.ok(page.url().endsWith('#main'));
   const buttons=page.locator('#modules button');assert.equal(await buttons.count(),13);
   for(let i=0;i<13;i++){await buttons.nth(i).click();assert.ok((await page.locator('#source').inputValue()).trim());assert.ok(await page.locator('#preview > *').count());}
   await page.getByRole('button',{name:'HTML',exact:true}).click();
   item.audits.studio=await audit(page);
   const svg=page.getByRole('button',{name:'SVG',exact:true});await svg.focus();await page.keyboard.press('Enter');assert.equal(await svg.getAttribute('aria-pressed'),'true');
   await page.locator('input[name=label]').fill('<script>test</script>');assert.ok((await page.locator('#source').inputValue()).includes('&lt;script&gt;'));
   const download=page.waitForEvent('download');await page.locator('#download').click();
   const file=await download;assert.equal(file.suggestedFilename(),'cryo-svg.svg');assert.equal(await file.failure(),null);
   await page.getByRole('button',{name:'Motion',exact:true}).click();assert.equal(await page.locator('.motion-orb').evaluate(e=>getComputedStyle(e).animationName),'none');
   await page.getByRole('button',{name:'Theme',exact:true}).click();await page.locator('select[name=theme]').selectOption('omega');
   assert.ok((await page.locator('#source').inputValue()).includes('#1c102c'));
   await page.locator('h1').click();
   for(const width of [1280,768,320]){
    await page.setViewportSize({width,height:900});
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1);
    item.viewports.push({width,overflow});assert.equal(overflow,false,'overflow at '+width);
    await capture(page,name+'-'+width);
   }
   await page.goto(root+'/studio/advanced.html');await page.locator('#morph').waitFor();
   await page.locator('#morph').evaluate(e=>{e.value='100';e.dispatchEvent(new Event('input',{bubbles:true}));});
   assert.match(await page.locator('#shape').getAttribute('points'),/^30.00,20.00/);
   await page.locator('#mask').uncheck();assert.equal(await page.locator('#shape').getAttribute('mask'),null);
   await page.getByRole('button',{name:'Measure 100 DOM updates'}).click();item.performance=await page.locator('#measurement').textContent();assert.match(item.performance,/100 synchronous/);
   item.audits.advanced=await audit(page);await capture(page,name+'-advanced');
   await page.goto(root+'/studio/composer.html');
   await page.getByRole('button',{name:'Add layer'}).click();
   assert.equal(await page.locator('#layers li').count(),1);
   await page.locator('#undo').click();assert.equal(await page.locator('#layers li').count(),0);
   await page.locator('#redo').click();assert.equal(await page.locator('#layers li').count(),1);
   await page.locator('#scene').fill('{"title":"bad","layers":[{"shape":"script"}]}');
   await page.locator('#import').click();assert.equal(await page.locator('#layers li').count(),1);
   assert.match(await page.locator('#status').textContent(),/Invalid shape/);
   const vectorDownload=page.waitForEvent('download');await page.locator('#svg').click();
   assert.equal((await vectorDownload).suggestedFilename(),'cryo-composition.svg');
   item.audits.composer=await audit(page);await capture(page,name+'-composer');
   await page.goto(root+'/studio/bezier.html');
   await page.locator('#p1-0').fill('100');assert.match(await page.locator('#source').inputValue(),/C 100 10/);
   await page.locator('#columns').fill('2');assert.match(await page.locator('#css-source').inputValue(),/\/ 2/);
   await page.locator('#layout-preview summary').focus();await page.keyboard.press('Enter');assert.equal(await page.locator('#layout-preview details').getAttribute('open'),'');
   const curveDownload=page.waitForEvent('download');await page.locator('#export').click();assert.equal((await curveDownload).suggestedFilename(),'cryo-bezier.svg');
   item.audits.bezier=await audit(page);await capture(page,name+'-bezier');
   for(const width of [320,768,1280]){await page.setViewportSize({width,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,'bezier overflow '+width);}
   await page.goto(root+'/studio/path-studio.html');
   await page.locator('#split').click();assert.equal((await page.locator('#source').inputValue()).match(/ C /g).length,3);
   await page.locator('#node').selectOption('3');await page.locator('#node-x').fill('140');await page.locator('#apply-node').click();assert.match(await page.locator('#source').inputValue(),/140 /);
   await page.locator('#duplicate').click();assert.equal(await page.locator('#layer option').count(),2);
   await page.locator('#visibility').click();assert.equal((await page.locator('#source').inputValue()).match(/<path /g).length,1);
   await page.locator('#lock').click();assert.ok(await page.locator('#apply-node').isDisabled());
   await page.locator('#undo').click();assert.equal(await page.locator('#lock').getAttribute('aria-pressed'),'false');
   item.audits.paths=await audit(page);await capture(page,name+'-paths');
   await page.goto(root+'/studio/token-studio.html');
   await page.locator('#token-radius').fill('24');assert.match(await page.locator('#css').inputValue(),/--radius: 24px/);
   await page.getByRole('button',{name:'Preview toggle'}).focus();await page.keyboard.press('Enter');assert.equal(await page.getByRole('button',{name:'Preview toggle'}).getAttribute('aria-pressed'),'true');
   await page.locator('#preset').selectOption('light');assert.match(await page.locator('#css').inputValue(),/#f1f5f9/);
   await page.locator('#preset').selectOption('cryo');
   item.audits.tokens=await audit(page);await capture(page,name+'-tokens');
   for(const surface of ['path-studio.html','token-studio.html']){await page.goto(root+'/studio/'+surface);await page.setViewportSize({width:320,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,surface+' overflow');await page.setViewportSize({width:1280,height:900});}
   await page.goto(root+'/studio/path-studio.html');
   await page.locator('#scale').fill('0.5');await page.locator('#transform').click();assert.match(await page.locator('#source').inputValue(),/M 90 100/);
   await page.locator('#reverse').click();assert.match(await page.locator('#source').inputValue(),/M 230 100/);
   await page.locator('#delete-segment').click();assert.equal((await page.locator('#source').inputValue()).match(/ C /g).length,1);
   await page.goto(root+'/studio/project.html');
   await page.locator('#title').fill('Astra website');await page.locator('#title').press('Tab');
   await page.locator('#kind').selectOption('vector');await page.locator('#add').click();assert.equal(await page.locator('#blocks li').count(),4);
   await page.frameLocator('#preview-frame').locator('h1').waitFor();
   assert.equal(await page.frameLocator('#preview-frame').locator('h1').textContent(),'Astra website');
   await page.locator('#up').click();assert.match(await page.locator('#blocks li').nth(2).textContent(),/vector/);
   await page.locator('#add-frame').click();assert.equal(await page.locator('#frame option').count(),3);
   await page.locator('#scrub').evaluate(e=>{e.value='50';e.dispatchEvent(new Event('input',{bubbles:true}));});
   assert.match(await page.locator('#sample-values').textContent(),/50%/);
   await page.locator('#save-name').fill('CI project');await page.locator('#save').click();
   await page.reload();await page.locator('#saved').selectOption('CI project');await page.locator('#load').click();assert.equal(await page.locator('#title').inputValue(),'Astra website');
   assert.equal(await page.locator('#blocks li').count(),4);
   const htmlDownload=page.waitForEvent('download');await page.locator('#export-html').click();assert.equal((await htmlDownload).suggestedFilename(),'cryo-website.html');
   await page.locator('#tokens').fill(JSON.stringify({background:'#071525',surface:'#142b40',accent:'#48dcff',text:'#edf7ff',radius:22,space:16,fontSize:16}));await page.locator('#import-tokens').click();assert.match(await page.locator('#project-json').inputValue(),/"radius": 22/);
   const projectJSON=await page.locator('#project-json').inputValue();await page.locator('#project-json').fill('{"version":99}');await page.locator('#import-project').click();assert.match(await page.locator('#status').textContent(),/Invalid project/);await page.locator('#project-json').fill(projectJSON);
   for(const width of [320,768,1280]){await page.setViewportSize({width,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,'project overflow '+width);}
   await page.locator('#kind').selectOption('details');await page.locator('#add').click();
   await page.locator('#block-span').fill('2');await page.locator('#block-span').press('Tab');
   assert.equal(await page.frameLocator('#preview-frame').locator('details').count(),1);
   await page.locator('#duplicate-block').click();assert.equal(await page.locator('#blocks li').count(),6);
   await page.locator('#undo-project').click();assert.equal(await page.locator('#blocks li').count(),5);
   await page.locator('#redo-project').click();assert.equal(await page.locator('#blocks li').count(),6);
   await page.locator('#easing').selectOption('ease-in');assert.match(await page.locator('#project-json').inputValue(),/"easing": "ease-in"/);
   await page.locator('#play-timeline').click();assert.match(await page.locator('#status').textContent(),/Reduced motion/);
   await page.locator('#save-name').fill('CI project');await page.locator('#save').click();
   await page.locator('#restore').click();assert.equal(await page.locator('#blocks li').count(),4);
   const pack=JSON.parse(await page.locator('#design-pack').inputValue());pack.tokens.radius=18;
   await page.locator('#design-pack').fill(JSON.stringify(pack));await page.locator('#import-pack').click();
   assert.match(await page.locator('#project-json').inputValue(),/"radius": 18/);
   const packDownload=page.waitForEvent('download');await page.locator('#export-pack').click();assert.equal((await packDownload).suggestedFilename(),'cryo-design-pack.json');
   await page.locator('#design-pack').fill('{"version":99}');await page.locator('#import-pack').click();assert.match(await page.locator('#status').textContent(),/Unsupported design pack/);
   await page.locator('#undo-project').click();
   item.audits.project=await audit(page);await capture(page,name+'-project');
   await page.goto(root+'/studio/path-studio.html');await page.locator('#mirror-x').click();
   assert.match(await page.locator('#source').inputValue(),/M 300 100/);
   await page.locator('#center-y').click();assert.match(await page.locator('#bounds').textContent(),/Control-point bounds/);
   await page.locator('#undo').click();
   await page.goto(root+'/examples/form.html');
   await page.locator('#name').fill('Astra');await page.locator('#email').fill('bad');assert.equal(await page.locator('#demo').evaluate(e=>e.checkValidity()),false);
   await page.getByLabel('Email (demo only)').fill('astra@example.test');await page.getByRole('button',{name:'Submit demo'}).click();assert.match(await page.locator('#result').textContent(),/Demo accepted: Astra/);console.log('PASS browser phases 015 016 '+name);
   await page.goto(root+'/studio/');await page.getByRole('button',{name:'Components',exact:true}).click();
   await page.locator('select[name=kind]').selectOption('progress');assert.equal(await page.locator('#preview progress').getAttribute('value'),'65');console.log('PASS browser phase 019 '+name);
   await page.getByRole('button',{name:'Gradient',exact:true}).click();assert.match(await page.locator('#preview .swatch').evaluate(e=>getComputedStyle(e).backgroundImage),/linear-gradient/);console.log('PASS browser phases 037 056 067 '+name);
   await page.getByRole('button',{name:'Dashboard',exact:true}).click();assert.equal(await page.locator('#preview progress').count(),3);
   await page.getByRole('button',{name:'HUD',exact:true}).click();assert.equal(await page.locator('#preview progress').getAttribute('aria-label'),'Health');console.log('PASS browser phases 072 073 '+name);
   await page.getByRole('button',{name:'Accessibility',exact:true}).click();assert.match(await page.locator('#preview').textContent(),/AA normal text contrast/);console.log('PASS browser phase 079 '+name);
   await page.goto(root+'/studio/advanced.html');await page.locator('#width').evaluate(e=>{e.value='500';e.dispatchEvent(new Event('input',{bubbles:true}));});
   assert.equal(await page.locator('.cluster').evaluate(e=>getComputedStyle(e).display),'flex');
   assert.equal(await page.locator('.adaptive').evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length),2);
   await page.locator('#width').evaluate(e=>{e.value='220';e.dispatchEvent(new Event('input',{bubbles:true}));});assert.equal(await page.locator('.adaptive').evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length),1);console.log('PASS browser phases 025 026 '+name);
   // Additional functional receipts for previously untagged phases.
   assert.equal(await page.locator('body').evaluate(e=>getComputedStyle(e).margin),'0px');assert.equal(await page.locator('.adaptive').evaluate(e=>getComputedStyle(e).boxSizing),'border-box');console.log('PASS browser phase 021 '+name);
   assert.equal(await page.locator('.adaptive').evaluate(e=>getComputedStyle(e).paddingInlineStart),'16px');console.log('PASS browser phase 027 '+name);
   await page.locator('#blur').evaluate(e=>{e.value='4';e.dispatchEvent(new Event('input',{bubbles:true}));});assert.equal(await page.locator('#blur-effect').getAttribute('stdDeviation'),'4');
   await page.locator('#mask').uncheck();assert.equal(await page.locator('#shape').getAttribute('mask'),null);await page.locator('#mask').check();assert.equal(await page.locator('#shape').getAttribute('mask'),'url(#radial)');console.log('PASS browser phase 038 '+name);
   await page.locator('#morph').evaluate(e=>{e.value='50';e.dispatchEvent(new Event('input',{bubbles:true}));});assert.match(await page.locator('#shape').getAttribute('points'),/^65.00,17.50/);console.log('PASS browser phase 059 '+name);
   await page.locator('#measure').click();assert.match(await page.locator('#measurement').textContent(),/^[0-9.]+ ms for 100 synchronous DOM/);console.log('PASS browser phase 060 '+name);
   await page.emulateMedia({reducedMotion:'no-preference'});
   assert.equal(await page.locator('.motion-transition').first().evaluate(e=>getComputedStyle(e).transitionDuration),'0.18s, 0.18s');console.log('PASS browser phase 055 '+name);
   await page.goto(root+'/studio/');assert.equal(await page.locator('#modules button').count(),13);
   await page.getByRole('button',{name:'HTML',exact:true}).click();assert.equal(await page.locator('#module-title').textContent(),'HTML');console.log('PASS browser phase 061 '+name);
   await page.locator('input[name=title]').fill('Functional HTML');assert.match(await page.locator('#source').inputValue(),/Functional HTML/);assert.match(await page.locator('#preview').textContent(),/Functional HTML/);console.log('PASS browser phase 062 '+name);
   await page.getByRole('button',{name:'CSS',exact:true}).click();await page.locator('input[name=gap]').evaluate(e=>{e.value='24';e.dispatchEvent(new Event('input',{bubbles:true}));});assert.equal(await page.locator('#preview .grid').evaluate(e=>getComputedStyle(e).gap),'24px');assert.match(await page.locator('#source').inputValue(),/gap:24px/);console.log('PASS browser phase 063 '+name);
   await page.getByRole('button',{name:'Motion',exact:true}).click();assert.equal(await page.locator('#preview .motion-orb').evaluate(e=>getComputedStyle(e).animationName),'cryo-pulse');console.log('PASS browser phase 051 '+name);
   await page.locator('select[name=motion]').selectOption('slide');assert.equal(await page.locator('#preview .motion-orb').evaluate(e=>getComputedStyle(e).animationName),'cryo-slide');console.log('PASS browser phase 052 '+name);
   const cssDownload=page.waitForEvent('download');await page.locator('#download').click();assert.equal((await cssDownload).suggestedFilename(),'cryo-motion.css');console.log('PASS browser phase 070 '+name);
   await page.emulateMedia({reducedMotion:'reduce'});
   await page.getByRole('button',{name:'Theme',exact:true}).click();
   await page.locator('select[name=theme]').selectOption('omega');
   assert.equal(await page.locator('html').evaluate(e=>getComputedStyle(e).getPropertyValue('--background').trim()),'#1c102c');
   console.log('PASS browser phases 023 065 '+name);
   await page.goto(root+'/studio/advanced.html');
   const neon=await page.locator('.neon').evaluate(e=>getComputedStyle(e).boxShadow);assert.notEqual(neon,'none');console.log('PASS browser phase 057 '+name);
   const glass=await page.locator('.glass').evaluate(e=>({supported:CSS.supports('backdrop-filter','blur(8px)'),filter:getComputedStyle(e).backdropFilter,background:getComputedStyle(e).backgroundColor}));assert.ok(glass.background&&glass.background!=='rgba(0, 0, 0, 0)');if(glass.supported)assert.equal(glass.filter,'blur(8px)');console.log('PASS browser phase 058 '+name);
   // Exercise actual CSS layer priority, not just stylesheet text.
   await page.goto(root+'/studio/');
   const layered=await page.evaluate(()=>{const probe=document.createElement('button');probe.type='button';probe.className='action';probe.textContent='Cascade probe';document.body.append(probe);const style=document.createElement('style');style.textContent='@layer base { .action { background-color: rgb(255, 0, 0); } }';document.head.append(style);try{return getComputedStyle(probe).backgroundColor;}finally{probe.remove();style.remove();}});
   assert.equal(layered,'rgb(20, 43, 64)');console.log('PASS browser phase 022 '+name);
   const iconInventory=await page.evaluate(async()=>{const names=['code','grid','layers','palette','shield','vector','wave'];return Promise.all(names.map(async name=>{const url='/assets/icons/'+name+'.svg',r=await fetch(url);if(!r.ok)throw Error('Missing icon '+name);const d=new DOMParser().parseFromString(await r.text(),'image/svg+xml');const i=new Image();i.src=url;await i.decode();return {name,root:d.documentElement.localName,title:d.querySelector('title')?.textContent,invalid:!!d.querySelector('parsererror'),width:i.naturalWidth,height:i.naturalHeight};}));});
   assert.equal(iconInventory.length,7);for(const icon of iconInventory){assert.equal(icon.root,'svg');assert.ok(icon.title?.trim());assert.equal(icon.invalid,false);assert.equal(icon.width,32);assert.equal(icon.height,32);}console.log('PASS browser phase 039 '+name);
   if(name==='chromium'){
    await page.context().grantPermissions(['clipboard-read','clipboard-write'],{origin:root});
    await page.getByRole('button',{name:'HTML',exact:true}).click();
    await page.locator('input[name=title]').fill('Clipboard verification');
    const expected=await page.locator('#source').inputValue();
    await page.locator('#copy').click();await page.waitForFunction(()=>document.getElementById('status').textContent==='Copied.');
    assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),expected);
    await page.context().clearPermissions();console.log('PASS browser phase 069 '+name);
   }
   await page.goto(root+'/studio/workspace.html');
   const headers=await page.request.get(root+'/studio/workspace.html');assert.equal(headers.status(),200);assert.match(headers.headers()['content-security-policy'],/object-src 'none'/);assert.equal(headers.headers()['x-content-type-options'],'nosniff');assert.equal((await page.request.post(root+'/studio/')).status(),405);assert.equal((await page.request.get(root+'/AGENTS.md')).status(),403);console.log('PASS browser phases 007 008 095 '+name);
   await page.locator('#save').waitFor();await page.waitForFunction(()=>!document.getElementById('save').disabled);
   await page.locator('#add-page').click();assert.equal(await page.locator('#page').inputValue(),'contact');
   await page.locator('#slug').fill('support');await page.locator('#page-title').fill('Support');await page.locator('#rename-page').click();assert.equal(await page.locator('#page').inputValue(),'support');
   page.once('dialog',d=>d.accept());await page.locator('#remove-page').click();assert.equal(await page.locator('#page').inputValue(),'index');assert.equal(await page.locator('#page option').count(),2);
   await page.locator('#slug').fill('copy');await page.locator('#page-title').fill('Copy');await page.locator('#duplicate-page').click();assert.equal(await page.locator('#page').inputValue(),'copy');assert.equal(await page.locator('#tree [data-node]').count(),3);page.once('dialog',d=>d.accept());await page.locator('#remove-page').click();
   await page.locator('#page').selectOption('index');await page.locator('#tree [data-node=card]').click();
   await page.locator('#store-component').click();await page.locator('#insert-component').click();
   await page.locator('#root-drop').click();assert.equal(JSON.parse(await page.locator('#json').inputValue()).pages[0].nodes.find(n=>n.id==='component-1').parent,null);
   await page.locator('#parent').selectOption('group');await page.locator('#move').click();
   assert.equal(JSON.parse(await page.locator('#json').inputValue()).pages[0].nodes.find(n=>n.id==='component-1').parent,'group');
   // Exercise actual HTML drag/drop, not only the accessible move controls.
   await dragGrip(page,'component-1','welcome');
   await page.waitForFunction(()=>JSON.parse(document.getElementById('json').value).pages[0].nodes.find(n=>n.id==='component-1').parent===null);
   await dragGrip(page,'component-1','group');
   await page.waitForFunction(()=>JSON.parse(document.getElementById('json').value).pages[0].nodes.find(n=>n.id==='component-1').parent==='group');
   assert.equal(await page.locator('#tree [data-node=component-1]').getAttribute('aria-pressed'),'true');console.log('PASS native workspace drag grip '+name);
   await page.locator('#track').click();await page.locator('#tree [data-node=welcome]').click();await page.locator('#delay').fill('600');await page.locator('#track').click();
   assert.equal(await page.locator('#track-lanes .lane').count(),2);
   await page.locator('#time').evaluate(e=>{e.value='600';e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));});
   assert.match(await page.locator('#samples').textContent(),/index\/component-1: 10.0px/);
   assert.match(await page.locator('#samples').textContent(),/index\/welcome: 0.0px/);
   await page.waitForFunction(()=>document.getElementById('preview').srcdoc.includes('animation:none!important;transform:translateX(10px)'));
   const originalVector=JSON.parse(await page.locator('#vector').inputValue());
   await page.locator('#separate-path').click();assert.equal(JSON.parse(await page.locator('#vector').inputValue()).layers.length,2);
   await page.locator('#join-path').click();assert.deepEqual(JSON.parse(await page.locator('#vector').inputValue()),originalVector);
   // Independent transactions must serialize even when initiated together.
   const race=await page.evaluate(async()=>{const {openWorkspaceDB,saveWorkspace,loadWorkspace}=await import('/packages/cryo-html-components/workspace-storage.mjs');const {defaultWorkspace}=await import('/packages/cryo-html-components/workspace.mjs');const db=await openWorkspaceDB();try{const w=defaultWorkspace();const revisions=await Promise.all([saveWorkspace(db,'CI race',{...w,title:'A'}),saveWorkspace(db,'CI race',{...w,title:'B'})]);const result=await loadWorkspace(db,'CI race');return {revisions,revision:result.revision,history:result.history.length};}finally{db.close();}});
   assert.deepEqual(race,{revisions:[1,2],revision:2,history:1});

   await page.locator('#name').fill('CI workspace');await page.locator('#save').click();await page.waitForFunction(()=>document.getElementById('status').textContent==='Saved revision 1.');
   await page.locator('#node-title').fill('Changed');await page.locator('#apply-node').click();await page.locator('#save').click();await page.waitForFunction(()=>document.getElementById('status').textContent==='Saved revision 2.');
   await page.reload();await page.waitForFunction(()=>!document.getElementById('load').disabled);
   await page.locator('#saved').selectOption('CI workspace');await page.locator('#load').click();await page.waitForFunction(()=>document.getElementById('status').textContent==='Loaded revision 2.');
   await page.locator('#revision').selectOption('1');await page.locator('#restore').click();await page.waitForFunction(()=>document.getElementById('status').textContent.includes('Revision restored'));
   assert.equal(JSON.parse(await page.locator('#json').inputValue()).pages[0].nodes.find(n=>n.id==='welcome').title,'Welcome');
   const archive=page.waitForEvent('download');await page.locator('#export').click();const zip=await archive;assert.equal(zip.suggestedFilename(),'cryo-website.zip');assert.equal(await zip.failure(),null);
   const archiveBytes=await readFile(await zip.path());const view=new DataView(archiveBytes.buffer,archiveBytes.byteOffset,archiveBytes.byteLength);let offset=0;const actual={};
   const {crc32}=await import('../packages/cryo-html-components/zip.mjs');
   while(view.getUint32(offset,true)===0x04034b50){const size=view.getUint32(offset+18,true),len=view.getUint16(offset+26,true),extra=view.getUint16(offset+28,true),entry=archiveBytes.subarray(offset+30,offset+30+len).toString('utf8'),start=offset+30+len+extra,data=archiveBytes.subarray(start,start+size);assert.equal(crc32(data),view.getUint32(offset+14,true));actual[entry]=data.toString('utf8');offset=start+size;}
   assert.deepEqual(Object.keys(actual).sort(),['about.html','artwork.svg','index.html','style.css','workspace.json']);
   assert.match(actual['index.html'],/href="about.html"/);assert.match(actual['about.html'],/href="index.html"/);assert.equal(JSON.parse(actual['workspace.json']).tracks.length,2);assert.match(actual['style.css'],/cryo-track-1/);
   assert.equal(view.getUint32(archiveBytes.length-22,true),0x06054b50);
   console.log('PASS browser workspace ZIP bytes, nested drag/drop, geometry and concurrent IndexedDB '+name);
   for(const width of [320,768,1280]){await page.setViewportSize({width,height:900});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,'workspace overflow '+width);}
   const colors=await page.locator('#add-page').evaluate(e=>{const s=getComputedStyle(e);return {background:s.backgroundColor,color:s.color};});assert.equal(colors.background,'rgb(20, 43, 64)');assert.equal(colors.color,'rgb(237, 247, 255)');
   await page.locator('#add-page').focus();await page.keyboard.press('Tab');await page.keyboard.press('Shift+Tab');assert.notEqual(await page.locator('#add-page').evaluate(e=>getComputedStyle(e).outlineStyle),'none');console.log('PASS browser phase 029 '+name);console.log('PASS browser phase 096 '+name);
   item.audits.workspace=await audit(page);await capture(page,name+'-workspace');
   await page.goto(root+'/studio/geometry-lab.html');
   await page.locator('#parse-path').click();assert.equal((await page.locator('#svg-output').inputValue()).match(/ C /g).length,2);
   await page.locator('#smooth').click();assert.match(await page.locator('#path-status').textContent(),/1 path layers/);
   await page.locator('#svg-input').fill('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><path d="M 10 10 L 20 20" fill="none" stroke="#48dcff"/></svg>');
   await page.locator('#import-svg').click();assert.match(await page.locator('#svg-output').inputValue(),/M 10 10 C/);
   const safe=await page.locator('#svg-output').inputValue();await page.locator('#svg-input').fill('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><script>bad</script></svg>');
   await page.locator('#import-svg').click();assert.equal(await page.locator('#svg-output').inputValue(),safe);assert.match(await page.locator('#path-status').textContent(),/Only path/);
   await page.locator('#operation').selectOption('intersection');await page.locator('#calculate').click();assert.match(await page.locator('#rect-status').textContent(),/Area: 5600/);
   const designDownload=page.waitForEvent('download');await page.locator('#export-zip').click();assert.equal((await designDownload).suggestedFilename(),'cryo-design-system.zip');
   item.audits.geometry=await audit(page);await capture(page,name+'-geometry');
   await page.goto(root+'/studio/geometry-advanced.html');
   await page.locator('#paint-import').click();assert.match(await page.locator('#paint-output').inputValue(),/fill="#48dcff"/);
   const paintBefore=await page.locator('#paint-output').inputValue();await page.locator('#paint-input').fill('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><path d="M 10 10 L 20 20" fill="url(evil)"/></svg>');await page.locator('#paint-import').click();assert.equal(await page.locator('#paint-output').inputValue(),paintBefore);
   await page.locator('#clip').click();assert.match(await page.locator('#clip-status').textContent(),/5600\.00/);
   const sdkDownload=page.waitForEvent('download');await page.locator('#sdk-zip').click();assert.equal((await sdkDownload).suggestedFilename(),'cryo-sdk.zip');
   item.audits.advancedGeometry=await audit(page);await capture(page,name+'-advanced-geometry');
   await page.goto(root+'/studio/geometry-v11.html');
   await page.locator('#paint-import').click();assert.match(await page.locator('#paint-output').inputValue(),/linearGradient/);assert.match(await page.locator('#paint-output').inputValue(),/matrix\(1.5 0 0 0.8 30 20\)/);
   await page.locator('#clip').click();assert.match(await page.locator('#clip-status').textContent(),/2000\.00/);
   await page.locator('#intersect').click();assert.ok(JSON.parse(await page.locator('#hits').inputValue()).length>0);
   const v11Before=await page.locator('#paint-output').inputValue();await page.locator('#paint-input').fill('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><path d="M10 10 L20 20" fill="url(https://evil.example/x)"/></svg>');await page.locator('#paint-import').click();assert.equal(await page.locator('#paint-output').inputValue(),v11Before);
   const paintedDownload=page.waitForEvent('download');await page.locator('#sdk-zip').click();assert.equal((await paintedDownload).suggestedFilename(),'cryo-painted-sdk.zip');
   item.audits.geometryV11=await audit(page);await capture(page,name+'-geometry-v11');
   await page.goto(root+'/studio/geometry-v12.html');
   await page.locator('#paint-import').click();assert.match(await page.locator('#paint-output').inputValue(),/radialGradient/);assert.match(await page.locator('#paint-output').inputValue(),/stroke-dasharray="6 3"/);
   await page.locator('#region-clip').click();assert.match(await page.locator('#region-status').textContent(),/1200\.00/);
   await page.locator('#contacts').click();assert.equal(JSON.parse(await page.locator('#hits').inputValue())[0].kind,'tangent');
   const v12Before=await page.locator('#paint-output').inputValue();await page.locator('#paint-input').fill('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><path d="M10 10 L20 20" fill="url(https://evil.example/x)"/></svg>');await page.locator('#paint-import').click();assert.equal(await page.locator('#paint-output').inputValue(),v12Before);
   const v12Download=page.waitForEvent('download');await page.locator('#sdk-zip').click();assert.equal((await v12Download).suggestedFilename(),'cryo-painted-sdk-v3.zip');
   item.audits.geometryV12=await audit(page);await capture(page,name+'-geometry-v12');
   await page.goto(root+'/studio/geometry-v13.html');
   await page.locator('#paint-import').click();assert.match(await page.locator('#paint-output').inputValue(),/clip-path="url\(#cut\)"/);assert.match(await page.locator('#paint-output').inputValue(),/mask="url\(#fade\)"/);
   await page.locator('#contacts').click();assert.ok(JSON.parse(await page.locator('#hits').inputValue()).contacts.some(x=>x.kind==='tangent'));
   await page.locator('#mesh').click();assert.match(await page.locator('#mesh-status').textContent(),/triangles/);
   await page.locator('#topology').click();assert.ok(JSON.parse(await page.locator('#rings').inputValue()).some(x=>x.kind==='hole'));
   const v13Before=await page.locator('#paint-output').inputValue();await page.locator('#paint-input').fill('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><path d="M10 10 L20 20" clip-path="url(https://evil.example/x)"/></svg>');await page.locator('#paint-import').click();assert.equal(await page.locator('#paint-output').inputValue(),v13Before);
   const v13Download=page.waitForEvent('download');await page.locator('#sdk-zip').click();assert.equal((await v13Download).suggestedFilename(),'cryo-painted-sdk-v4.zip');
   item.audits.geometryV13=await audit(page);await capture(page,name+'-geometry-v13');
   assert.deepEqual(item.errors,[]);
   for(const [surface,result] of Object.entries(item.audits))assert.deepEqual(result.violations.filter(v=>['serious','critical'].includes(v.impact)),[],name+' '+surface+' serious/critical findings');
   // Touch-capable emulation; physical devices require separate review.
   const mobile=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'});
   try{
    await mobile.goto(root+'/studio/workspace.html');
    await mobile.locator('#tree [data-node=card]').tap();await mobile.locator('#root-drop').tap();
    assert.equal(JSON.parse(await mobile.locator('#json').inputValue()).pages[0].nodes.find(n=>n.id==='card').parent,null);
    assert.equal(await mobile.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
    assert.ok(await mobile.locator('#root-drop').evaluate(e=>e.getBoundingClientRect().height>=44));
    console.log('PASS browser phase 080 '+name+' (touch emulation, not physical device)');
   }finally{await mobile.close();}
   item.status='passed';
  }catch(e){item.status='failed';item.failure=String(e);failures.push(name+': '+String(e));console.error(e);}
  finally{if(browser)await browser.close();}
 }
 let approved;
 try{approved=JSON.parse(await readFile('tests/visual-baseline/approved.json','utf8'));}catch(e){if(e.code!=='ENOENT')throw e;}
 evidence.visualBaseline=approved?'compared':'awaiting-review';
 if(approved){assert.ok(approved.sourceSha&&approved.reviewedBy);assert.deepEqual(evidence.screenshots,approved.screenshots,'approved visual baseline differs');}
 assert.deepEqual(failures,[]);console.log('PASS cross-browser phase 097: Chromium, Firefox, WebKit');
}finally{await writeFile(dir+'/report.json',JSON.stringify(evidence,null,2)+'\n');server.kill();}
