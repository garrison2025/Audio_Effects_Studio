import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const base='http://127.0.0.1:4174',out='qa-v3-navigation';await mkdir(out,{recursive:true});
const browser=await chromium.launch(),results=[],failures=[];
try{for(const width of [1440,390]){const ctx=await browser.newContext({viewport:{width,height:900},acceptDownloads:true,reducedMotion:'reduce',serviceWorkers:'block'}),page=await ctx.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());try{
 await page.goto(base+'/?design=fusion');await page.waitForFunction(()=>document.documentElement.dataset.fusionTask==='audio');
 // Empty-source navigation must keep the selected preview.
 await page.locator('.tool-rail summary').click();await page.locator('.rail-link[href="/audio-equalizer/"]').click();await page.waitForURL(u=>u.pathname==='/audio-equalizer/'&&u.searchParams.get('design')==='fusion');await page.waitForFunction(()=>document.documentElement.dataset.fusionTask==='audio');
 await page.locator('#demo').click();await page.waitForFunction(()=>document.querySelector('#status').textContent.startsWith('Ready ·'),{},{timeout:60000});
 // Use the original same-document handoff; keep the actual loaded audio.
 await page.evaluate(()=>window.__fusionQaToken='same-document');
 const go=async(path,kind)=>{await page.locator('.tool-rail summary').click();await page.locator('.rail-link[href="'+path+'"]').click();await page.waitForURL(u=>u.pathname===path&&u.searchParams.get('design')==='fusion');await page.waitForFunction(k=>document.documentElement.dataset.fusionTask===k,kind);await page.waitForFunction(()=>document.querySelector('#status').textContent.startsWith('Ready ·'),{},{timeout:60000});
 assert.equal(await page.evaluate(()=>window.__fusionQaToken),'same-document');assert.equal(await page.locator('#play').isDisabled(),false);assert.equal(await page.locator('.tool-rail').evaluate(e=>e.open),false);
 const order=await page.evaluate(()=>[...document.querySelector('.fusion-deck').children].map(e=>e.id||e.className));
 if(kind==='audio'){assert.equal(await page.locator('.fusion-deck>#analysis').count(),0);assert.equal(await page.locator('#sound-settings h2').textContent(),'Sound settings')}
 else{assert.equal(await page.locator('.fusion-deck>#analysis').count(),1);assert.ok(await page.locator('#analysis').isVisible());assert.ok(await page.evaluate(()=>document.querySelector('#analysis').getBoundingClientRect().top<document.querySelector('.timeline').getBoundingClientRect().top));}
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:out+'/'+width+'-'+(path==='/'?'home':path.replaceAll('/',''))+'.png',animations:'disabled'});results.push({width,path,kind,order});
 };
 await go('/bpm-key-finder/','result');await page.getByRole('button',{name:'Export CSV',exact:true}).waitFor({state:'visible'});
 await go('/waveform-image/','visual');const event=page.waitForEvent('download');await page.getByRole('button',{name:'Download PNG',exact:true}).click();const dl=await event,bytes=await readFile(await dl.path());assert.equal(bytes.toString('hex',0,8),'89504e470d0a1a0a');await dl.delete();
 await go('/','audio');assert.equal(await page.locator('html').getAttribute('data-fusion-home'),'');await page.locator('#play').click();await page.waitForFunction(()=>document.querySelector('.workspace').classList.contains('is-playing'));await page.locator('#stop').click();assert.deepEqual(errors,[]);
 }catch(e){failures.push({width,error:String(e),errors});await page.screenshot({path:out+'/'+width+'-failure.png',fullPage:true}).catch(()=>{})}finally{await ctx.close()}}}finally{await browser.close();await writeFile(out+'/results.json',JSON.stringify({results,failures},null,2))}
assert.equal(results.length,6,JSON.stringify(failures,null,2));assert.deepEqual(failures,[]);
