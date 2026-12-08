import {robotsMeta} from './index-policy.mjs';
import {eqParityProbe,verifyEQParity} from './eq-parity-probe.mjs';
// Actual installed Safari via Apple's W3C WebDriver, not Playwright WebKit.
import assert from 'node:assert/strict';
import {spawn,execFileSync} from 'node:child_process';
import {mkdir,writeFile,readFile,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {pcm,wav} from '../src/dsp.mjs';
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
  for(const r of [...routes,...supports]){await session('POST','/url',{url:base+r.url});const v=await exec('return {headings:document.querySelectorAll("h1").length,robots:document.querySelector("meta[name=robots]")?.content,choose:!!document.querySelector("#choose")};');assert.equal(v.headings,1,r.url);assert.equal(v.robots,robotsMeta);if(r.slug)assert.ok(v.choose,r.url);record('route '+r.url,v);}
  await session('POST','/url',{url:base+'/'});
  const demo=await session('POST','/element',{using:'css selector',value:'#demo'});const id=demo['element-6066-11e4-a52e-4f735466cecf'];
  await session('POST','/element/'+id+'/click',{});
  await wait(async()=>await exec('return document.querySelector("#status").textContent.startsWith("Ready ·")'),'demo processing');
  record('real UI demo import and processing',await exec('return document.querySelector("#status").textContent'));
  const result=await asyncExec(`const done=arguments[arguments.length-1];(async()=>{const D=await import('/assets/dsp.mjs'),E=await import('/assets/engine.mjs'),a=D.demo(44100,2),c=new AudioContext();try{const out=await E.render(a,[{type:'tempoPitch',enabled:true,params:{rate:0.8,mode:'preservePitch',independentSemitones:0}},{type:'eq',enabled:true,params:{bands:[{type:'peaking',frequencyHz:1000,Q:1,gainDb:2}]}},{type:'reverb',enabled:true,params:{wet:0.2,decaySeconds:0.5,preDelayMs:20,dampingHz:6000,irKind:'room',seed:1}}],new AbortController().signal);const rows=[];for(const bits of [16,24]){const b=await c.decodeAudioData(D.wav(out,bits));rows.push({bits,seconds:b.duration,channels:b.numberOfChannels,rate:b.sampleRate});}return {rows,sourceFrames:D.size(a),outputFrames:D.size(out),peak:D.peak(out),ua:navigator.userAgent};}finally{await c.close();}})().then(done,e=>done({error:String(e.stack||e)}));`);
  assert.ok(!result.error,result.error);assert.equal(result.rows.length,2);assert.ok(result.rows.every(r=>r.channels===2&&r.seconds>=2.49));assert.ok(Number.isFinite(result.peak));record('native Safari DSP + WAV16/24 decode',result);
  const parity=await asyncExec("const done=arguments[arguments.length-1];("+eqParityProbe.toString()+")().then(done,e=>done({error:String(e.stack||e)}));");assert.ok(!parity.error,parity.error);record('Native scheduled EQ automation / exact render parity',verifyEQParity(parity));
  // Real WebDriver clicks: this verifies actual native UI and audible-path
  // analyser, not physical speakers, hardware input or subjective quality.
  await session('POST','/url',{url:base+'/audio-equalizer/'});
  const click=async selector=>{const item=await session('POST','/element',{using:'css selector',value:selector});await session('POST','/element/'+item['element-6066-11e4-a52e-4f735466cecf']+'/click',{});};
  await click('#studio');await click('#demo');
  await wait(()=>exec('return document.querySelector("#status").textContent.startsWith("Ready ·")'),'native EQ demo render');
  assert.ok(await exec('return !!document.querySelector(".eq-spectrum")'));
  await exec('const p=AnalyserNode.prototype,read=p.getFloatFrequencyData;window.__nativeFFT={reads:0,nonSilent:0,maxDb:null,finiteBins:0};p.getFloatFrequencyData=function(bins){const result=read.call(this,bins);if(this.fftSize===4096){let max=-Infinity,n=0;for(const value of bins)if(Number.isFinite(value)){n++;max=Math.max(max,value);}const a=window.__nativeFFT;a.reads++;a.finiteBins=Math.max(a.finiteBins,n);if(max>-65){a.nonSilent++;a.maxDb=Math.max(a.maxDb??-Infinity,max);}}return result;};return true;');
  await click('#play');
  await wait(()=>exec('return document.querySelector(".eq-spectrum")?.nextElementSibling?.textContent.includes("Live monitor signal")'),'native playback FFT');
  await wait(()=>exec('return window.__nativeFFT.nonSilent>=3 && window.__nativeFFT.finiteBins>20'),'non-silent native analyser data');
  const fftProof=await exec('return window.__nativeFFT');assert.ok(fftProof.reads>=3&&fftProof.maxDb>-65);
  await writeFile(root+'/safari-eq-live.png',Buffer.from(await session('GET','/screenshot'),'base64'));
  await click('#stop');
  await wait(()=>exec('return document.querySelector(".eq-spectrum")?.nextElementSibling?.textContent.includes("static snapshot")'),'native EQ stop');
  record('Native Safari EQ workbench playback, actual monitor FFT and stop',{mode:'default protected render',actualAnalyser:fftProof,liveParametricEQ:'not established on this native UI path'});
  await writeFile(root+'/safari-eq.png',Buffer.from(await session('GET','/screenshot'),'base64'));
  // Use real independent codec fixtures and the shipped decoder/worker on native Safari.
  // File objects are injected by WebDriver, not a physical file picker or download.
  const scratch=await mkdtemp(join(tmpdir(),'aes-safari-codecs-'));
  const hash=b=>createHash('sha256').update(b).digest('hex');
  const probe=p=>JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-show_format','-of','json',p],{encoding:'utf8',timeout:15000}));
  try{
    const sr=44100,source=join(scratch,'source.wav');
    await writeFile(source,Buffer.from(wav(pcm(sr,[Float32Array.from({length:sr*2},(_,i)=>.15*Math.sin(2*Math.PI*440*i/sr))]),16)));
    const formats=[['wav','audio/wav',[]],['mp3','audio/mpeg',['-c:a','libmp3lame','-b:a','192k']],['flac','audio/flac',['-c:a','flac']],['m4a','audio/mp4',['-c:a','aac','-b:a','128k']],['ogg','audio/ogg',['-c:a','libvorbis','-q:a','4']]];
    report.inputCodecs=[];
    for(const [ext,mime,opts] of formats){
      const path=ext==='wav'?source:ext==='ogg'?'qa-fixture/input.ogg':join(scratch,'input.'+ext);
      if(!['wav','ogg'].includes(ext))execFileSync('ffmpeg',['-nostdin','-v','error','-y','-i',source,...opts,path],{timeout:15000});
      const input=await readFile(path),meta=probe(path);
      assert.equal(meta.streams[0].codec_name,({wav:'pcm_s16le',mp3:'mp3',flac:'flac',m4a:'aac',ogg:'vorbis'})[ext]);
      assert.equal(meta.streams[0].channels,1);
      const actual=await asyncExec(`const [b64,mime,ext,done]=arguments;(async()=>{const E=await import('/assets/engine.mjs'),D=await import('/assets/dsp.mjs');const f=new File([Uint8Array.from(atob(b64),c=>c.charCodeAt(0))],'fixture.'+ext,{type:mime});let a;try{a=await E.decode(f);}catch(e){return {decodeError:String(e.message||e)};}const out=await E.render(a,[{type:'gain',enabled:true,params:{db:3}}],new AbortController().signal);const n=8192,mag=D.spectrum(out,Math.floor((D.size(out)-n)/2),n),k=mag.indexOf(Math.max(...mag)),energy=mag.reduce((s,v)=>s+v*v,0),band=mag.slice(Math.max(0,k-3),k+4).reduce((s,v)=>s+v*v,0);const bytes=new Uint8Array(D.wav(out,16));let raw='';for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192));return {seconds:D.size(out)/out.sampleRate,rate:out.sampleRate,channels:out.channels.length,frequency:k*out.sampleRate/n,energyFraction:band/energy,peak:D.peak(out),wav:btoa(raw)};})().then(done,e=>done({error:String(e.stack||e)}));`,[input.toString('base64'),mime,ext]);
      const row={format:ext,inputCodec:meta.streams[0].codec_name,inputSHA256:hash(input),inputBytes:input.length};report.inputCodecs.push(row);
      assert.ok(!actual.error,actual.error);
      if(actual.decodeError){Object.assign(row,{status:'DECODE_UNAVAILABLE',reason:actual.decodeError});assert.ok(!['wav','mp3'].includes(ext),'Core format failed '+ext+': '+actual.decodeError);continue;}
      const {wav:encoded,...metrics}=actual,bytes=Buffer.from(encoded,'base64'),output=join(scratch,'decoded-'+ext+'.wav');
      await writeFile(output,bytes);const verified=probe(output).streams[0];
      Object.assign(row,metrics,{status:'PASS',outputSHA256:hash(bytes),verifiedCodec:verified.codec_name});
      assert.equal(verified.codec_name,'pcm_s16le');assert.equal(verified.channels,1);assert.ok(Math.abs(actual.seconds-2)<.12);assert.ok(Math.abs(actual.frequency-440)<10);assert.ok(actual.energyFraction>.85);assert.ok(actual.peak>.08&&actual.peak<.4);
    }
    report.mp3Exports=[];
    for(const bitrate of [128,192,256,320]){
      const actual=await asyncExec(`const [rate,done]=arguments;(async()=>{const D=await import('/assets/dsp.mjs'),E=await import('/assets/encode.mjs'),a=D.demo(44100,2),bytes=await E.encodeMP3(a,rate,undefined,new AbortController().signal),c=new AudioContext();try{const b=await c.decodeAudioData(bytes.slice().buffer);let raw='';for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192));return {encoded:btoa(raw),seconds:b.duration,channels:b.numberOfChannels};}finally{await c.close();}})().then(done,e=>done({error:String(e.stack||e)}));`,[bitrate]);
      assert.ok(!actual.error,actual.error);
      const bytes=Buffer.from(actual.encoded,'base64'),output=join(scratch,'export-'+bitrate+'.mp3');
      await writeFile(output,bytes);const m=probe(output),stream=m.streams[0];
      report.mp3Exports.push({bitrate,actualBitrate:Number(stream.bit_rate),seconds:actual.seconds,channels:actual.channels,sha256:hash(bytes),bytes:bytes.length,codec:stream.codec_name});
      assert.equal(stream.codec_name,'mp3');assert.equal(Number(stream.bit_rate),bitrate*1000);assert.equal(actual.channels,2);assert.ok(Math.abs(actual.seconds-2)<.15);
    }
    record('native Safari real codec matrix and four MP3 worker bitrates',{inputs:report.inputCodecs.map(r=>({format:r.format,status:r.status})),exports:report.mp3Exports.map(r=>r.bitrate)});
  }finally{await rm(scratch,{recursive:true,force:true});}
  const screenshot=await session('GET','/screenshot');await writeFile(root+'/safari.png',Buffer.from(screenshot,'base64'));
  report.status='PASS';
}catch(e){report.error=String(e.stack||e);process.exitCode=1;}finally{if(sid)try{await session('DELETE','');}catch{}wd?.kill();server?.kill();await writeFile(root+'/report.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));}
