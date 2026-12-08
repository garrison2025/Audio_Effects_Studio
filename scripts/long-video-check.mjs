// Desktop-only boundary benchmark; actual UI import, export and independent decode.
import {spawn,execFileSync,spawnSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {mkdir,writeFile,readFile,copyFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const pw=await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE).href),base='http://127.0.0.1:4187',dir='qa-long-video',duration=180,server=spawn(process.execPath,['scripts/serve.mjs'],{stdio:'ignore',env:{...process.env,PORT:'4187'}});
const report={status:'FAIL',commit:process.env.GITHUB_SHA,scope:'Synthetic original stereo 180-second song-like fixture; desktop Chrome, 720p, offline WebCodecs, not physical mobile or visual quality review.'};
let browser;await mkdir(dir,{recursive:true});
try{
 for(let i=0;i<60;i++){try{if((await fetch(base)).ok)break;}catch{}await new Promise(r=>setTimeout(r,200));}
 browser=await pw.chromium.launch({channel:'chrome',headless:true,args:['--no-sandbox']});report.browser=browser.version();
 const context=await browser.newContext({acceptDownloads:true,viewport:{width:1440,height:900}}),page=await context.newPage(),outside=[],errors=[];
 page.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('blob:')&&!r.url().startsWith('data:'))outside.push(r.url());});page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/music-visualizer/');
 // Real file input and workbench download, retaining the same independent signal.
 const fixture=dir+'/original-180s.wav',sr=44100,n=duration*sr,buf=Buffer.alloc(44+n*4);
 buf.write('RIFF',0);buf.writeUInt32LE(buf.length-8,4);buf.write('WAVEfmt ',8);buf.writeUInt32LE(16,16);buf.writeUInt16LE(1,20);buf.writeUInt16LE(2,22);buf.writeUInt32LE(sr,24);buf.writeUInt32LE(sr*4,28);buf.writeUInt16LE(4,32);buf.writeUInt16LE(16,34);buf.write('data',36);buf.writeUInt32LE(n*4,40);
 for(let i=0;i<n;i++){const t=i/sr,b=t%.5,p=b<.07?.16*Math.sin(2*Math.PI*130*b)*Math.exp(-b*52):0,f=[220,261.63,293.66,196][Math.floor(t/4)%4];buf.writeInt16LE(Math.round((.10*Math.sin(2*Math.PI*f*t)+.04*Math.sin(2*Math.PI*f*2*t)+p)*32767),44+i*4);buf.writeInt16LE(Math.round((.10*Math.sin(2*Math.PI*f*1.5*t)+p)*32767),46+i*4);}
 assert.ok(buf.length<=32*1024*1024,'Real fixture must fit existing file import limit');report.sourceFixture={sampleRate:sr,bytes:buf.length,channels:2};await writeFile(fixture,buf);
 await page.locator('#file').setInputFiles(fixture);await page.waitForFunction(()=>document.querySelector('#status').textContent.startsWith('Ready ·'),{},{timeout:60000});await (await import('node:fs/promises')).rm(fixture,{force:true});
 await page.getByLabel('Canvas ratio',{exact:true}).selectOption('16:9');await page.getByLabel('Export resolution',{exact:true}).selectOption('720');assert.match(await page.locator('.spectral-readout').textContent(),/Extended offline WebM/);
 const checks=await page.evaluate(async duration=>{const D=await import('/assets/dsp.mjs'),E=await import('/assets/video-encode.mjs'),R=await import('/assets/resource.mjs');const a=D.pcm(48000,[new Float32Array(duration*48000),new Float32Array(duration*48000)]),opt={quality:720,aspect:'16:9'},baseConfig=await E.offlineVideoSupport(1280,720,2);if(!baseConfig)throw Error('Offline encoder unavailable');let mobileRejected=false,hdRejected=false,oversizeRejected=false;try{E.longVideoConfig(a,opt,baseConfig,0,R.budgets.mobile);}catch{mobileRejected=true;}try{E.longVideoConfig(a,{...opt,quality:1080},baseConfig);}catch{hdRejected=true;}try{E.longVideoConfig(D.pcm(48000,[new Float32Array(181*48000)]),opt,baseConfig);}catch{oversizeRejected=true;}const config=E.longVideoConfig(a,opt,baseConfig);return {estimatedWorkingBytes:R.videoEstimate(a,1280,720,config.video.bitrate),bitrate:config.video.bitrate,mobileRejected,hdRejected,oversizeRejected,sourceSeconds:duration};},duration);
 const event=page.waitForEvent('download',{timeout:20*60*1000}),started=Date.now();await page.getByRole('button',{name:'Record video',exact:true}).click();
 const d=await event,path=dir+'/full-song.webm';await copyFile(await d.path(),path);
 const stats={...checks,bytes:(await readFile(path)).length};Object.assign(report,stats,{wallSeconds:(Date.now()-started)/1000,actualWorkbenchFileImportAndDownload:true});
 assert.ok(stats.mobileRejected&&stats.hdRejected&&stats.oversizeRejected);
 assert.ok(stats.bytes>100000&&stats.bytes<=48*1024*1024);
 const json=(args)=>{const p=spawnSync('/usr/bin/ffprobe',['-v','error',...args,'-of','json',path],{encoding:'utf8',maxBuffer:32*1024*1024,timeout:180000});assert.equal(p.status,0,p.stderr||String(p.error));assert.equal(p.stderr.trim(),'','FFprobe emitted decode/packet errors: '+p.stderr);return JSON.parse(p.stdout);};
 const decoded=spawnSync('/usr/bin/ffmpeg',['-nostdin','-v','error','-xerror','-i',path,'-map','0:v:0','-map','0:a:0','-f','null','-'],{encoding:'utf8',maxBuffer:4*1024*1024,timeout:180000});
 assert.equal(decoded.status,0,decoded.stderr||String(decoded.error));assert.equal(decoded.stderr.trim(),'','Independent full decode reported errors');report.fullDecode='PASS';
 report.ffmpeg=execFileSync('/usr/bin/ffmpeg',['-version'],{encoding:'utf8'}).split('\n')[0];
 // Decode the complete audio track with the reference libopus decoder, not
 // just the FFmpeg native decoder or container timestamp inspection.
 const raw=dir+'/decoded-check.pcm',reference=spawnSync('/usr/bin/ffmpeg',['-nostdin','-v','error','-xerror','-c:a','libopus','-i',path,'-map','0:a:0','-c:a','pcm_s16le','-f','s16le','-y',raw],{encoding:'utf8',maxBuffer:4*1024*1024,timeout:180000});
 assert.equal(reference.status,0,reference.stderr||String(reference.error));assert.equal(reference.stderr.trim(),'','Reference libopus decode emitted errors');
 const samples=await readFile(raw);await (await import('node:fs/promises')).rm(raw,{force:true});const sampleFrames=samples.length/4;assert.ok(Math.abs(sampleFrames/48000-duration)<=.1,'Decoded PCM duration '+sampleFrames/48000);
 let energy=0,peak=0,count=0;for(let i=0;i+1<samples.length;i+=8){const x=samples.readInt16LE(i)/32768;energy+=x*x;peak=Math.max(peak,Math.abs(x));count++;}
 const rms=Math.sqrt(energy/count);assert.ok(rms>.04&&rms<.3&&peak>.08&&peak<.8,'Unexpected decoded audio level');report.referenceOpus={status:'PASS',sampleFrames,seconds:sampleFrames/48000,rms,peak};

 const m=json(['-show_streams','-show_format','-count_frames']),v=m.streams.find(s=>s.codec_type==='video'),a=m.streams.find(s=>s.codec_type==='audio');
 assert.ok(v&&a);assert.equal(v.width,1280);assert.equal(v.height,720);assert.equal(v.avg_frame_rate,'30/1');assert.equal(Number(v.nb_read_frames),duration*30);assert.equal(a.codec_name,'opus');assert.equal(Number(a.sample_rate),48000);assert.equal(a.channels,2);assert.ok(Math.abs(Number(m.format.duration)-duration)<.1);
 const packets=json(['-show_packets','-show_entries','packet=stream_index,pts_time,duration_time']).packets;
 const range=idx=>{const p=packets.filter(x=>x.stream_index===idx&&Number.isFinite(Number(x.pts_time)));return {start:Math.min(...p.map(x=>Number(x.pts_time))),end:Math.max(...p.map(x=>Number(x.pts_time)+(Number(x.duration_time)||0))),packets:p.length};};
 const vr=range(v.index),ar=range(a.index);assert.ok(Math.abs(vr.start-ar.start)<=.1);assert.ok(Math.abs(vr.end-ar.end)<=.1);
 assert.ok(Math.abs(vr.end-duration)<=.1);assert.ok(Math.abs(ar.end-duration)<=.1);
 assert.ok(ar.packets>=duration*50-2&&ar.packets<=duration*50+3,'Unexpected Opus packet count '+ar.packets);
 const audioPackets=packets.filter(p=>p.stream_index===a.index&&Number.isFinite(Number(p.pts_time)));
 for(let i=1;i<audioPackets.length;i++){const delta=Number(audioPackets[i].pts_time)-Number(audioPackets[i-1].pts_time);assert.ok(delta>=.018&&delta<=.022,'Unexpected Opus cadence '+delta);}

 assert.deepEqual(outside,[]);assert.deepEqual(errors,[]);
 const file=await readFile(path);assert.equal(file.length,stats.bytes);
 Object.assign(report,{status:'PASS',video:{codec:v.codec_name,frames:Number(v.nb_read_frames),fps:v.avg_frame_rate,width:v.width,height:v.height,...vr},audio:{codec:a.codec_name,rate:Number(a.sample_rate),channels:a.channels,...ar},duration:Number(m.format.duration),startSkewMs:Math.abs(vr.start-ar.start)*1000,endSkewMs:Math.abs(vr.end-ar.end)*1000,sha256:createHash('sha256').update(file).digest('hex'),limitations:['Packet timestamp alignment, not independent perceptual/content sync','No real mobile, no 1080p, no MediaRecorder fallback, no blanket full-song guarantee']});
 await context.close();
}catch(e){report.error=String(e.stack||e);process.exitCode=1;}finally{await browser?.close();server.kill();await writeFile(dir+'/report.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));}
