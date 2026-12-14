import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdir} from 'node:fs/promises';
import {chromium,firefox,webkit} from 'playwright';
const root='http://127.0.0.1:4173';
const server=spawn(process.execPath,['scripts/serve.mjs'],{stdio:'inherit'});
try{
 let ready=false;
 for(let i=0;i<40;i++){try{ready=(await fetch(root+'/studio/')).ok;if(ready)break;}catch{}await new Promise(r=>setTimeout(r,250));}
 assert.ok(ready,'server ready');
 await mkdir('browser-evidence',{recursive:true});
 for(const [name,type] of Object.entries({chromium,firefox,webkit})){
  const browser=await type.launch({headless:true});
  try{
   const page=await browser.newPage({viewport:{width:1280,height:900},reducedMotion:'reduce'});
   const errors=[];page.on('pageerror',e=>errors.push(String(e)));
   await page.goto(root+'/studio/');
   await page.locator('#modules button').first().waitFor();
   await page.keyboard.press('Tab');assert.equal(await page.locator(':focus').getAttribute('href'),'#main');
   const buttons=page.locator('#modules button');assert.equal(await buttons.count(),13);
   for(let i=0;i<13;i++){await buttons.nth(i).click();assert.ok((await page.locator('#source').inputValue()).trim().length>0,'module source');assert.ok(await page.locator('#preview').locator(':scope > *').count()>0,'preview');}
   const svg=page.getByRole('button',{name:'SVG',exact:true});await svg.focus();await page.keyboard.press('Enter');assert.equal(await svg.getAttribute('aria-pressed'),'true');
   await page.locator('input[name=label]').fill('<script>test</script>');assert.ok((await page.locator('#source').inputValue()).includes('&lt;script&gt;'));
   await page.getByRole('button',{name:'Motion',exact:true}).click();
   assert.equal(await page.locator('.motion-orb').evaluate(e=>getComputedStyle(e).animationName),'none');
   await page.getByRole('button',{name:'Theme',exact:true}).click();
   await page.locator('select[name=theme]').selectOption('omega');
   assert.ok((await page.locator('#source').inputValue()).includes('#1c102c'));
   const screenshot=await page.screenshot({path:'browser-evidence/'+name+'-desktop.png',animations:'disabled'});
   const repeated=await page.screenshot({animations:'disabled'});assert.ok(screenshot.equals(repeated),'deterministic repeat screenshot');
   await page.setViewportSize({width:320,height:800});
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),'mobile no horizontal overflow');
   await page.screenshot({path:'browser-evidence/'+name+'-mobile.png',animations:'disabled',fullPage:true});
   await page.goto(root+'/studio/advanced.html');await page.locator('#morph').waitFor();
   await page.locator('#morph').fill('100');assert.match(await page.locator('#shape').getAttribute('points'),/^30.00,20.00/);
   await page.locator('#mask').uncheck();assert.equal(await page.locator('#shape').getAttribute('mask'),null);
   await page.getByRole('button',{name:'Measure 100 DOM updates'}).click();assert.match(await page.locator('#measurement').textContent(),/100 synchronous/);
   assert.deepEqual(errors,[]);await page.close();console.log(name+' browser checks passed');
  }finally{await browser.close();}
 }
}finally{server.kill();}

