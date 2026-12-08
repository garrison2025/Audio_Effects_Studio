// V1.3 §13.3: reproducible incumbent-side task baseline, NOT an external comparison.
import {pathToFileURL} from 'node:url';
import {spawn} from 'node:child_process';
import {mkdir,writeFile,readFile,copyFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {pcm,wav} from '../src/dsp.mjs';
const {chromium}=await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE).href),base='http://127.0.0.1:4186',root='qa-ai-baseline',server=spawn(process.execPath,['scripts/serve.mjs'],{stdio:'ignore',env:{...process.env,PORT:'4186'}});
const sha=b=>createHash('sha256').update(b).digest('hex'),sr=44100,n=sr*6;
const channels=[0,1].map(ch=>Float32Array.from({length:n},(_,i)=>{const t=i/sr,b=t%.5,env=Math.min(1,t/.02,(6-t)/.02);return env*(.16*Math.sin(2*Math.PI*440*t)+.025*Math.sin(2*Math.PI*(ch?660:880)*t)+(b<.065?.07*Math.sin(2*Math.PI*120*b)*Math.exp(-b*50):0));}));
const fixture=Buffer.from(wav(pcm(sr,channels),16)),file=root+'/original-6s.wav',report={status:'FAIL',externalComparison:'PENDING',source:{sampleRate:sr,channels:2,seconds:6,sha256:sha(fixture),kind:'Original procedural stereo 440 Hz dominant tone + harmonics and rhythmic transients, not real music'},tasks:[],limitations:['Automated controlled local Chrome timings, not human time-on-task or public network latency','No external AI or competitor tested','Dominant-frequency/duration checks are objective proxies, not subjective sound quality']};
let browser;
await mkdir(root,{recursive:true});await writeFile(file,fixture);
try{
 let ready=false;for(let i=0;i<60;i++){try{if((await fetch(base)).ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,200));}assert.ok(ready);
 browser=await chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});report.browser=browser.version();
 const ctx=await browser.newContext({acceptDownloads:true,serviceWorkers:'block'}),page=await ctx.newPage(),outside=[],errors=[];
 page.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('blob:')&&!r.url().startsWith('data:'))outside.push(r.url());});page.on('pageerror',e=>errors.push(e.message));
 await ctx.route('**/*',r=>r.request().url().startsWith(base)||r.request().url().startsWith('blob:')?r.continue():r.abort());
 const waitReady=()=>page.waitForFunction(()=>document.querySelector('#status').textContent.startsWith('Ready ·')&&!document.querySelector('#export')?.disabled||document.querySelector('#status').textContent.startsWith('Ready ·')&&document.querySelector('#analysis')&&!document.querySelector('#analysis').hidden,{},{timeout:30000});
 const setRange=async(name,value)=>{const x=page.getByRole('slider',{name,exact:true});await x.fill(String(value));await waitReady();assert.equal(Number(await x.inputValue()),value);};
 const measure=async bytes=>page.evaluate(async b64=>{const D=await import('/assets/dsp.mjs'),ctx=new AudioContext({sampleRate:44100});try{const b=await ctx.decodeAudioData(Uint8Array.from(atob(b64),c=>c.charCodeAt(0)).buffer),a=D.pcm(b.sampleRate,Array.from({length:b.numberOfChannels},(_,i)=>b.getChannelData(i).slice())),m=D.spectrum(a,Math.floor(b.sampleRate*.9),8192);let idx=1;for(let i=2;i<m.length;i++)if(m[i]>m[idx])idx=i;return {seconds:b.duration,rate:b.sampleRate,channels:b.numberOfChannels,dominantHz:idx*b.sampleRate/8192,peak:D.peak(a)};}finally{await ctx.close();}},bytes.toString('base64'));
 const tasks=[{id:'slowed-reverb',url:'/',settings:{rate:.8,wet:.25,defaultRoomDecaySeconds:2.4,defaultLimiter:true},expectedHz:352,minSeconds:7.45,maxSeconds:11},{id:'preserve-pitch',url:'/tempo-changer/',settings:{rate:.75,pitchMode:'preservePitch',defaultLimiter:true},expectedHz:440,minSeconds:7.95,maxSeconds:8.05},{id:'waveform',url:'/waveform-image/',settings:{size:'square',width:1080,height:1080,design:'poster'}}];
 for(const task of tasks){
  await page.goto(base+task.url);const start=performance.now();let actions=0;await page.locator('#file').setInputFiles(file);actions++;await waitReady();
  if(task.id==='slowed-reverb'){await setRange('Speed',.8);actions++;await setRange('Wet mix',.25);actions++;}
  if(task.id==='preserve-pitch'){await page.getByLabel('Pitch mode',{exact:true}).selectOption('preservePitch');actions++;await waitReady();await setRange('Speed',.75);actions++;}
  if(task.id==='waveform'){await page.getByLabel('Size preset',{exact:true}).selectOption('square');actions++;await page.getByLabel('Waveform design',{exact:true}).selectOption('poster');actions++;}
  const readyMs=performance.now()-start;let pending=page.waitForEvent('download',{timeout:30000});
  if(task.id==='waveform')await page.getByRole('button',{name:'Download PNG',exact:true}).click();else{assert.equal(await page.locator('#format').inputValue(),'wav');await page.locator('#export').click();}actions++;
  const dl=await pending,out=root+'/'+task.id+(task.id==='waveform'?'.png':'.wav');await copyFile(await dl.path(),out);const elapsedMs=performance.now()-start,bytes=await readFile(out);let measured;
  if(task.id==='waveform'){assert.equal(bytes.subarray(1,4).toString(),'PNG');measured={width:bytes.readUInt32BE(16),height:bytes.readUInt32BE(20)};assert.deepEqual(measured,{width:1080,height:1080});}
  else{measured=await measure(bytes);assert.equal(measured.channels,2);assert.ok(measured.peak>0&&measured.peak<=1);assert.ok(Math.abs(measured.dominantHz-task.expectedHz)<=12,JSON.stringify(measured));assert.ok(measured.seconds>=task.minSeconds&&measured.seconds<=task.maxSeconds,JSON.stringify(measured));}
  report.tasks.push({...task,actions,readyMs:Math.round(readyMs),elapsedMs:Math.round(elapsedMs),outputBytes:bytes.length,outputSHA256:sha(bytes),measured,status:'PASS'});console.log('AI BASELINE TASK',JSON.stringify(report.tasks.at(-1)));
 }
 assert.deepEqual(outside,[]);assert.deepEqual(errors,[]);report.externalRequests=outside;report.pageErrors=errors;report.status='PASS';await ctx.close();
}catch(e){report.error=String(e.stack||e);process.exitCode=1;}finally{await browser?.close();server.kill();await writeFile(root+'/report.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));}
