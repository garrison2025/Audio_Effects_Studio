import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const out='qa-v3-pilot';await mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true});const records=[];
try{
for(const [variant,origin] of [['before','http://127.0.0.1:4173'],['candidate','http://127.0.0.1:4174']]){
 for(const width of [1440,390])for(const theme of ['dark','light']){
  const context=await browser.newContext({viewport:{width,height:900},acceptDownloads:true,reducedMotion:'reduce',serviceWorkers:'block'});const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  try{for(const route of ['/','/audio-equalizer/','/audio-trimmer/']){
   await page.goto(origin+route);await page.locator('#demo').waitFor();
   if(theme==='light'){const light=await page.evaluate(()=>!!document.querySelector('.theme-light'));if(!light)await page.locator('#theme').click()}else{const light=await page.evaluate(()=>!!document.querySelector('.theme-light'));if(light)await page.locator('#theme').click()}
   await page.locator('#demo').click();await page.waitForFunction(()=>document.querySelector('#status').textContent.startsWith('Ready ·'),{},{timeout:60000});
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'overflow '+variant+' '+route+' '+width);
   const key=variant+'-'+(route==='/'?'home':route.replaceAll('/',''))+'-'+width+'-'+theme;
   await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:out+'/'+key+'.png',animations:'disabled'});
   const positions=await page.evaluate(()=>Object.fromEntries(['#drop','#wave','#play','#params','#export'].map(s=>{const e=document.querySelector(s);if(!e)return [s,null];const r=e.getBoundingClientRect();return [s,{y:Math.round(r.top+scrollY),width:Math.round(r.width),height:Math.round(r.height)}]})));
   records.push({variant,route,width,theme,positions});
   if(route==='/'){
    await page.locator('#params input[type=range]').first().fill('0.80');await page.waitForFunction(()=>!document.querySelector('#export').disabled);
    await page.locator('#play').click();await page.waitForFunction(()=>document.querySelector('.workspace').classList.contains('is-playing'));await page.locator('#stop').click();
    const download=page.waitForEvent('download');await page.locator('#export').click();const bytes=await readFile(await(await download).path());assert.equal(bytes.toString('ascii',0,4),'RIFF');
   }
  }assert.deepEqual(errors,[])}finally{await context.close()}
 }
}
}finally{await browser.close();await writeFile(out+'/geometry.json',JSON.stringify(records,null,2))}
