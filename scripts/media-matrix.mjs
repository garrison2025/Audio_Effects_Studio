import {pathToFileURL} from 'node:url';
import {spawn,execFileSync} from 'node:child_process';
import {mkdir,readFile,writeFile,rm} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {pcm,wav} from '../src/dsp.mjs';
import {visualizers} from '../src/presets.mjs';
const {chromium}=await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE).href);
const base='http://127.0.0.1:4174',server=spawn(process.execPath,['scripts/serve.mjs'],{stdio:'ignore',env:{...process.env,PORT:'4174'}});
const out='qa-media',sr=48000,duration=1.4,rate=8000,signal=Float32Array.from({length:Math.round(sr*duration)},(_,i)=>{const t=i/sr;return t>=.35&&t<1.05?.65*Math.sin(2*Math.PI*440*t):0;});
const fixture=Buffer.from(wav(pcm(sr,[signal]),16)),hash=b=>createHash('sha256').update(b).digest('hex'),report={fixture:{description:'Original 440 Hz tone, silence before 350ms and after 1050ms',seconds:duration,sha256:hash(fixture)},results:[]};
const cmd=(bin,args)=>execFileSync(bin,args,{maxBuffer:64*1024*1024,timeout:30000});
function analyze(path,w,h,style){
 const p=JSON.parse(cmd('ffprobe',['-v','error','-show_streams','-show_packets','-show_format','-of','json',path]).toString()),video=p.streams.find(x=>x.codec_type==='video'),audio=p.streams.find(x=>x.codec_type==='audio');if(!video||!audio)throw Error('Missing audio/video stream');
 const packets=i=>p.packets.filter(x=>x.stream_index===i&&Number.isFinite(+x.pts_time)),v=packets(video.index),a=packets(audio.index),start=x=>Math.min(...x.map(y=>+y.pts_time)),end=x=>Math.max(...x.map(y=>+y.pts_time+(+y.duration_time||0)));
 const vs=start(v),as=start(a),ve=end(v),ae=end(a),fps=(v.length-1)/(Math.max(...v.map(x=>+x.pts_time))-vs);
 const samples=cmd('ffmpeg',['-v','error','-i',path,'-map','0:a:0','-ac','1','-ar',String(rate),'-f','f32le','pipe:1']);let peak=0,onset=null;
 for(let i=0;i+640<=samples.length;i+=640){let sum=0;for(let j=0;j<160;j++){let s=samples.readFloatLE(i+j*4);peak=Math.max(peak,Math.abs(s));sum+=s*s;}if(onset===null&&Math.sqrt(sum/160)>.09)onset=as+i/4/rate;}
 const frames=cmd('ffmpeg',['-v','error','-i',path,'-map','0:v:0','-vf','scale=96:54','-fps_mode','passthrough','-pix_fmt','rgb24','-f','rawvideo','pipe:1']),frameBytes=96*54*3,decodedFrames=frames.length/frameBytes;
 let visualOnset=null,contentSyncMs=null;
 if(style===0){const times=JSON.parse(cmd('ffprobe',['-v','error','-select_streams','v:0','-show_frames','-show_entries','frame=best_effort_timestamp_time','-of','json',path]).toString()).frames;
 // Direct content-onset measurement is specific to Spectrum Bars. Other templates
 // are checked for stream timing only; this is not equivalent to content sync.
 for(let k=0;k<decodedFrames;k++){let green=0;for(let y=22;y<35;y++)for(let x=30;x<53;x++){const i=k*frameBytes+(y*96+x)*3;if(frames[i+1]>105&&frames[i+1]>frames[i]*1.3&&frames[i+1]>frames[i+2]*1.03)green++;}if(green>=5){visualOnset=Number(times[k]?.best_effort_timestamp_time);break;}}
 if(onset!==null&&Number.isFinite(visualOnset))contentSyncMs=Math.abs(visualOnset-onset)*1000;}
 const failures=[];if(video.width!==w||video.height!==h)failures.push('wrong geometry');if(!['vp8','vp9','h264','av1'].includes(video.codec_name))failures.push('unexpected video codec');if(decodedFrames<12||fps<20||fps>35)failures.push('frame-rate outside 20–35 fps lab band');if(!Number.isFinite(vs)||!Number.isFinite(as)||Math.abs(vs-as)>.1)failures.push('stream start offset >100ms');if(Math.abs(ve-ae)>.1)failures.push('stream end offset >100ms');if(Math.abs(ae-as-duration)>.15)failures.push('audio duration deviation >150ms');if(peak<.1||onset===null)failures.push('silent or invalid decoded audio');if(style===0&&(contentSyncMs===null||contentSyncMs>100))failures.push('Spectrum Bars content onset unverified or >100ms');
 return {width:video.width,height:video.height,container:p.format.format_name,videoCodec:video.codec_name,audioCodec:audio.codec_name,decodedFrames,fps:Number(fps.toFixed(2)),startDeltaMs:Math.round(Math.abs(vs-as)*1000),endDeltaMs:Math.round(Math.abs(ve-ae)*1000),audioDurationMs:Math.round((ae-as)*1000),audioPeak:peak,visualOnset,audioOnset:onset,contentSyncMs,failures};
}
let browser;await mkdir(out,{recursive:true});
try{for(let i=0;i<40;i++){try{if((await fetch(base)).ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}
 browser=await chromium.launch({headless:true,channel:'chrome',args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});report.browser=browser.version();
 const context=await browser.newContext({acceptDownloads:true,viewport:{width:1440,height:900}}),page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(base+'/music-visualizer/');await page.locator('#file').setInputFiles({name:'sync-fixture.wav',mimeType:'audio/wav',buffer:fixture});await page.waitForFunction(()=>document.querySelector('#status').textContent.startsWith('Ready ·'));
 for(let style=0;style<visualizers.length;style++){for(const [aspect,w,h] of [['16:9',1920,1080],['1:1',1080,1080],['9:16',1080,1920]]){let entry={style,template:visualizers[style],aspect,expected:[w,h],status:'FAIL'};try{await page.getByLabel('Visual template',{exact:true}).selectOption(String(style));await page.getByLabel('Canvas ratio',{exact:true}).selectOption(aspect);let event=page.waitForEvent('download',{timeout:30000});await page.getByRole('button',{name:'Record video',exact:true}).click();let d=await event,path=out+'/'+style+'-'+aspect.replace(':','x')+'-'+d.suggestedFilename().split('.').at(-1);await d.saveAs(path);let data=await readFile(path);Object.assign(entry,{bytes:data.length,sha256:hash(data)},analyze(path,w,h,style));entry.status=entry.failures.length?'FAIL':'PASS';if(entry.status==='PASS'&&style!==0)await rm(path);}catch(e){entry.error=String(e.message)+'; UI '+await page.locator('#status').textContent();try{let cancel=page.getByRole('button',{name:'Cancel video',exact:true});if(await cancel.isVisible())await cancel.click();}catch{}}report.results.push(entry);console.log('MEDIA',entry.template,aspect,entry.status,entry.failures||entry.error||'',JSON.stringify({fps:entry.fps,start:entry.startDeltaMs,end:entry.endDeltaMs,content:entry.contentSyncMs}));await writeFile(out+'/report.json',JSON.stringify(report,null,2));}}
 report.pageErrors=errors;
 let downloads=0;page.on('download',()=>downloads++);await page.getByRole('button',{name:'Record video',exact:true}).click();await page.getByRole('button',{name:'Cancel video',exact:true}).click();await page.waitForFunction(()=>document.querySelector('#status').textContent.includes('Video cancelled'));await page.waitForTimeout(400);report.cancel={downloadCount:downloads,playEnabled:await page.locator('#play').isEnabled()};
}finally{await browser?.close();server.kill();await writeFile(out+'/report.json',JSON.stringify(report,null,2));}
const passed=report.results.filter(x=>x.status==='PASS').length;console.log('MEDIA MATRIX',passed+'/'+report.results.length,'actual downloads passed independent checks; content-onset probe only for Spectrum Bars.');if(passed!==48||report.pageErrors?.length||report.cancel?.downloadCount!==0||!report.cancel?.playEnabled)process.exitCode=1;
