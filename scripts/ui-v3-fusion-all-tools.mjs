import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {routes} from '../src/routes.mjs';
const base='http://127.0.0.1:4174',out='qa-v3-all-tools';await mkdir(out,{recursive:true});const results=[],failures=[];
const fixture=(channels)=>{const rate=48000,frames=rate*2,bytes=Buffer.alloc(44+frames*channels*2);bytes.write('RIFF',0);bytes.writeUInt32LE(bytes.length-8,4);bytes.write('WAVEfmt ',8);bytes.writeUInt32LE(16,16);bytes.writeUInt16LE(1,20);bytes.writeUInt16LE(channels,22);bytes.writeUInt32LE(rate,24);bytes.writeUInt32LE(rate*channels*2,28);bytes.writeUInt16LE(channels*2,32);bytes.writeUInt16LE(16,34);bytes.write('data',36);bytes.writeUInt32LE(frames*channels*2,40);for(let i=0;i<frames;i++)for(let c=0;c<channels;c++){const envelope=Math.min(1,i/120,(frames-i)/120);bytes.writeInt16LE(Math.round(5000*envelope*Math.sin(2*Math.PI*(c?660:440)*i/rate)),44+(i*channels+c)*2);}return bytes;};
const mono=fixture(1),stereo=fixture(2);
assert.equal(routes.length,23);
const browser=await chromium.launch();
try{for(const width of [1440,390])for(const route of routes){
 const slug=route.slug,key=slug+'-'+width,errors=[],external=[];
 const context=await browser.newContext({viewport:{width,height:900},acceptDownloads:true,reducedMotion:'reduce',serviceWorkers:'block'});
 await context.route('**/*',r=>{const u=r.request().url();if(!u.startsWith(base+'/')&&!u.startsWith('blob:')&&!u.startsWith('data:')){external.push(u);return r.abort()}return r.continue()});
 const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
 try{
  const res=await page.goto(base+route.url);assert.equal(res.status(),200);await page.waitForFunction(()=>document.documentElement.dataset.design==='fusion');assert.equal(await page.locator('h1').textContent(),route.h1);assert.match(await page.locator('meta[name=robots]').getAttribute('content'),/^index,follow/);
  assert.equal(await page.locator('.tool-rail').evaluate(e=>e.open),false);
  assert.ok(await page.locator('#choose').isVisible());
  let button,output;
  if(slug==='audio-metadata-editor'){
    await page.locator('#load-example').click();await page.getByLabel('Title',{exact:true}).fill('QA original fixture');button=page.getByRole('button',{name:'Save tagged MP3',exact:true});output='mp3';
  }else{
    await page.locator('#file').setInputFiles({name:'fusion-fixture.wav',mimeType:'audio/wav',buffer:slug==='vocal-tuner'?mono:stereo});await page.waitForFunction(()=>document.querySelector('#status').textContent.startsWith('Ready ·'),{},{timeout:30000});
    if(['waveform-image','spectrogram','music-visualizer'].includes(slug)){button=page.getByRole('button',{name:slug==='music-visualizer'?'Download image':'Download PNG',exact:true});output='png'}
    else if(['bpm-key-finder','vocal-tuner'].includes(slug)){button=page.getByRole('button',{name:slug==='vocal-tuner'?'Export pitch CSV':'Export CSV',exact:true});output='csv'}
    else{button=page.locator('#export');output='wav'}
  }
  await button.waitFor({state:'visible',timeout:10000});const event=page.waitForEvent('download',{timeout:30000});await button.click({timeout:10000});const dl=await event,bytes=await readFile(await dl.path());const result={key,slug,width,output,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')};
  if(output==='wav'){assert.equal(bytes.toString('ascii',0,4),'RIFF');assert.equal(bytes.readUInt32LE(4)+8,bytes.length);assert.equal(bytes.toString('ascii',8,12),'WAVE');assert.equal(bytes.readUInt16LE(34),16);assert.ok([1,2].includes(bytes.readUInt16LE(22)));assert.ok(bytes.readUInt32LE(24)>=8000);assert.ok(bytes.subarray(44).some(v=>v!==0))}
  else if(output==='png'){assert.equal(bytes.toString('hex',0,8),'89504e470d0a1a0a');assert.ok(bytes.readUInt32BE(16)>0&&bytes.readUInt32BE(20)>0)}
  else if(output==='csv'){const csv=bytes.toString();assert.match(csv,slug==='vocal-tuner'?/^time_seconds,original_hz,/:/^file,version,BPM,/);assert.ok(csv.trim().split(/\r?\n/).length>1)}
  else{const decoded=await page.evaluate(async b=>{const {readTags}=await import('/assets/id3.mjs'),bytes=Uint8Array.from(b),ctx=new AudioContext();try{const a=await ctx.decodeAudioData(bytes.buffer.slice(0));return {title:readTags(bytes).title,seconds:a.duration}}finally{await ctx.close()}},Array.from(bytes));assert.equal(decoded.title,'QA original fixture');assert.ok(decoded.seconds>0)}
  await dl.delete();
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Quick horizontal overflow');
  await page.evaluate(()=>scrollTo(0,0));
  if(['waveform-image','spectrogram','music-visualizer','bpm-key-finder','vocal-tuner','audio-metadata-editor'].includes(slug)){
   const geometry=await page.evaluate(()=>{const a=document.getElementById('analysis').getBoundingClientRect(),w=document.querySelector('.timeline').getBoundingClientRect();return {analysisY:a.top+scrollY,analysisHeight:a.height,waveY:w.top+scrollY}});
   result.taskGeometry=geometry;
   assert.ok(await page.locator('#analysis').isVisible(),'Task result hidden');
   assert.ok(geometry.analysisY<geometry.waveY,'Task result must precede source waveform');
   assert.ok(geometry.analysisY<500,'Task result starts below intended viewport area: '+JSON.stringify(geometry));
  }
  if(slug==='bpm-key-finder'){assert.equal(await page.locator('.fusion-metric').count(),2);assert.ok(await page.getByRole('region',{name:'Estimated tempo',exact:true}).isVisible());assert.ok(await page.getByRole('region',{name:'Estimated key',exact:true}).isVisible());assert.ok((await page.locator('#analysis .result').textContent()).includes('not accuracy probabilities'));}
  await page.screenshot({path:out+'/'+key+'-quick.png',animations:'disabled'});
  if(['slowed-reverb','bpm-key-finder','waveform-image'].includes(slug)){
   const guide=page.locator('.tool-guide');assert.equal(await guide.locator(':scope>section').count(),5);
   const faq=guide.locator('.guide-faq details').first();await faq.locator('summary').click();assert.ok(await faq.locator('p').isVisible());await faq.locator('summary').click();assert.equal(await faq.evaluate(e=>e.open),false);
   assert.ok(await guide.locator('#load-example').isVisible());await guide.screenshot({path:out+'/'+key+'-guide.png',animations:'disabled'});await page.evaluate(()=>scrollTo(0,0));
  }
  await page.locator('#studio').click();assert.equal(await page.locator('.fusion-more').evaluate(e=>e.open),true);assert.ok(await page.locator('#advanced').isVisible());
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'Studio horizontal overflow');
  await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:out+'/'+key+'-studio.png',animations:'disabled'});
  await page.locator('#quick').click();assert.equal(await page.locator('.fusion-more').evaluate(e=>e.open),false);
  assert.ok(await button.isVisible(),'Task output hidden after mode change');
  assert.deepEqual(errors,[]);assert.deepEqual(external,[]);results.push(result);
 }catch(e){failures.push({key,error:String(e),errors,external});await page.screenshot({path:out+'/'+key+'-failure.png',fullPage:true}).catch(()=>{})}
 finally{await context.close()}
}}finally{await browser.close();await writeFile(out+'/results.json',JSON.stringify({scope:'Fusion public-build rehearsal, 23 real tool outputs x desktop/mobile, dark default, synthetic local fixture; not listening or complete interaction certification',results,failures},null,2))}
assert.equal(results.length,46,JSON.stringify(failures,null,2));assert.deepEqual(failures,[]);
