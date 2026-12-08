// Actual installed Safari via Apple's W3C WebDriver, not Playwright WebKit.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
import {routes,supports} from '../src/routes.mjs';
const root='qa-native-safari',base='http://127.0.0.1:4183',driver='http://127.0.0.1:4444';
const report={commit:process.env.GITHUB_SHA||null,platform:process.platform,arch:process.arch,status:'BLOCKED',checks:[],limitations:['Hosted macOS, not physical hardware or iOS','No real microphone or subjective listening claim','No native download/share or PWA install claim']};
await mkdir(root,{recursive:true});
let sid,server,wd;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const api=async(method,path,body)=>{const r=await fetch(driver+path,{method,headers:{'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(90000)});const result=await r.json();if(!r.ok||result.value?.error)throw Error(JSON.stringify(result.value));return result.value;};
const session=(method,path,body)=>api(method,'/session/'+sid+path,body);
const exec=(script,args=[])=>session('POST','/execute/sync',{script,args});
const asyncExec=(script,args=[])=>session('POST','/execute/async',{script,args});
const wait=async(fn,description)=>{for(let i=0;i<80;i++){const v=await fn();if(v)return v;await sleep(250);}throw Error('Timeout: '+description);};
const record=(name,details)=>report.checks.push({name,status:'PASS',details});
try{
  assert.equal(process.platform,'darwin');
  server=spawn(process.execPath,['scripts/serve.mjs'],{stdio:'ignore',env:{...process.env,PORT:'4183'}});
  wd=spawn('/usr/bin/safaridriver',['-p','4444'],{stdio:'inherit'});
  await wait(async()=>{try{return (await fetch(base)).ok&&(await api('GET','/status')).ready;}catch{return false;}},'SafariDriver and app server');
  const s=await api('POST','/session',{capabilities:{alwaysMatch:{browserName:'safari'}}});sid=s.sessionId;report.capabilities=s.capabilities;
  assert.equal(String(s.capabilities.browserName).toLowerCase(),'safari');
  report.status='FAIL';
  await session('POST','/timeouts',{script:60000,pageLoad:60000,implicit:0});
  for(const r of [...routes,...supports]){await session('POST','/url',{url:base+r.url});const v=await exec('return {headings:document.querySelectorAll("h1").length,robots:document.querySelector("meta[name=robots]")?.content,choose:!!document.querySelector("#choose")};');assert.equal(v.headings,1,r.url);assert.equal(v.robots,'noindex,nofollow');if(r.slug)assert.ok(v.choose,r.url);record('route '+r.url,v);}
  await session('POST','/url',{url:base+'/'});
  const demo=await session('POST','/element',{using:'css selector',value:'#demo'});const id=demo['element-6066-11e4-a52e-4f735466cecf'];
  await session('POST','/element/'+id+'/click',{});
  await wait(async()=>await exec('return document.querySelector("#status").textContent.startsWith("Ready ·")'),'demo processing');
  record('real UI demo import and processing',await exec('return document.querySelector("#status").textContent'));
  const result=await asyncExec(`const done=arguments[arguments.length-1];(async()=>{const D=await import('/assets/dsp.mjs'),E=await import('/assets/engine.mjs'),a=D.demo(44100,2),c=new AudioContext();try{const out=await E.render(a,[{type:'tempoPitch',enabled:true,params:{rate:0.8,mode:'preservePitch',independentSemitones:0}},{type:'eq',enabled:true,params:{bands:[{type:'peaking',frequencyHz:1000,Q:1,gainDb:2}]}},{type:'reverb',enabled:true,params:{wet:0.2,decaySeconds:0.5,preDelayMs:20,dampingHz:6000,irKind:'room',seed:1}}],new AbortController().signal);const rows=[];for(const bits of [16,24]){const b=await c.decodeAudioData(D.wav(out,bits));rows.push({bits,seconds:b.duration,channels:b.numberOfChannels,rate:b.sampleRate});}return {rows,sourceFrames:D.size(a),outputFrames:D.size(out),peak:D.peak(out),ua:navigator.userAgent};}finally{await c.close();}})().then(done,e=>done({error:String(e.stack||e)}));`);
  assert.ok(!result.error,result.error);assert.equal(result.rows.length,2);assert.ok(result.rows.every(r=>r.channels===2&&r.seconds>=2.49));assert.ok(Number.isFinite(result.peak));record('native Safari DSP + WAV16/24 decode',result);
  const screenshot=await session('GET','/screenshot');await writeFile(root+'/safari.png',Buffer.from(screenshot,'base64'));
  report.status='PASS';
}catch(e){report.error=String(e.stack||e);process.exitCode=1;}finally{if(sid)try{await session('DELETE','');}catch{}wd?.kill();server?.kill();await writeFile(root+'/report.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));}
