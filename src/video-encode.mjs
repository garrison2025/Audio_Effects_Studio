import {size,pcm,resample} from './dsp.mjs';
import {visual,visualSize} from './visual.mjs';
import {muxWebM} from './webm.mjs';
import {videoEstimate,deviceBudget,budgets} from './resource.mjs';
const FPS=30,MAX=48*1024*1024,abort=signal=>{if(signal?.aborted)throw Error('Video cancelled');};
// Race native encoder waits against cancellation and a bounded stall timeout.
// Closing the encoder in the caller's finally releases native resources.
export async function waitForEncoder(operation,signal,timeoutMs=30000){
 abort(signal);
 let timer,onAbort;
 try{
  return await Promise.race([Promise.resolve().then(()=>{abort(signal);return operation();}),new Promise((_,reject)=>{
   onAbort=()=>reject(Error('Video cancelled'));
   signal?.addEventListener('abort',onAbort,{once:true});
   timer=setTimeout(()=>reject(Error('Video encoder stalled. Try 720p or a shorter clip.')),timeoutMs);
  })]);
 }finally{clearTimeout(timer);signal?.removeEventListener('abort',onAbort);}
}
export async function offlineVideoSupport(width,height,channels=1){
 if(typeof VideoEncoder==='undefined'||typeof AudioEncoder==='undefined'||typeof VideoFrame==='undefined'||typeof AudioData==='undefined')return null;
 try{let audio={codec:'opus',sampleRate:48000,numberOfChannels:channels,bitrate:128000};if(!(await AudioEncoder.isConfigSupported(audio)).supported)return null;for(const codec of ['vp8','vp09.00.40.08']){let video={codec,width,height,bitrate:Math.min(5000000,width*height*2.4),framerate:FPS,latencyMode:'quality',hardwareAcceleration:'no-preference'};if((await VideoEncoder.isConfigSupported(video)).supported)return {video,audio,codec:codec==='vp8'?'vp8':'vp9'};}}catch{}return null;
}
// Experimental long-song path. Not called by the public workbench until independent
// encoded-output evidence passes. Never uses the real-time recording fallback.
export function longVideoConfig(source,opt,config,retained=0,limit=deviceBudget()){
 const duration=size(source)/source.sampleRate;
 if(duration<=60||duration>180||opt.quality!==720||opt.aspect!=='16:9'||limit<budgets.desktop)throw Error('Long-video feasibility supports 60–180 seconds, 720p and desktop resource budget only.');
 const [w,h]=visualSize(opt.aspect,opt.quality);
 if(!config||config.video.width!==w||config.video.height!==h||config.audio.numberOfChannels!==source.channels.length||config.audio.sampleRate!==48000||config.audio.codec!=='opus')throw Error('Compatible offline video/audio encoder required.');
 // Reserve headroom for Opus, rate-control overshoot and container overhead.
 const bitrate=Math.floor(Math.min(config.video.bitrate,(MAX-65536)*8/(duration*1.35)-128000)/1000)*1000;
 if(bitrate<900000)throw Error('Length exceeds safe long-video bitrate budget.');
 videoEstimate(source,w,h,bitrate,retained,opt.backgroundImage?opt.backgroundImage.width*opt.backgroundImage.height*4:0,limit);
 return {...config,video:{...config.video,bitrate},longVideo:true};
}
export async function encodeOfflineVideo(canvas,source,opt,config,signal,onProgress=()=>{}){
 abort(signal);const duration=size(source)/source.sampleRate;const long=config.longVideo===true;if(long)config=longVideoConfig(source,opt,config);else if(duration<=0||duration>60)throw Error('Video length must be between 0 and 60 seconds');
 const [w,h]=visualSize(opt.aspect,opt.quality);videoEstimate(source,w,h,config.video.bitrate,0,opt.backgroundImage?opt.backgroundImage.width*opt.backgroundImage.height*4:0);let a,channels,frames=Math.ceil(duration*FPS),video=[],audio=[],opusHead,used=0,failure=null,v,au;
 function packet(chunk,list,metadata){if(failure||signal?.aborted)return;if(chunk.byteLength===0){failure=Error('Encoder returned an empty packet');return;}used+=chunk.byteLength;if(used>MAX){failure=Error('Video exceeds 48 MiB. Trim audio or choose 720p.');return;}const data=new Uint8Array(chunk.byteLength);chunk.copyTo(data);list.push({timestamp:chunk.timestamp,duration:chunk.duration,key:chunk.type==='key',data});if(metadata?.decoderConfig?.description&&list===audio)opusHead=new Uint8Array(metadata.decoderConfig.description);}
 const check=()=>{abort(signal);if(failure)throw failure;};
 try{check();canvas.width=w;canvas.height=h;a=source.sampleRate===48000?source:pcm(48000,resample(source,source.sampleRate/48000).channels);channels=a.channels.length;check();v=new VideoEncoder({output:(c,m)=>packet(c,video,m),error:e=>{failure=e;}});au=new AudioEncoder({output:(c,m)=>packet(c,audio,m),error:e=>{failure=e;}});v.configure(config.video);au.configure(config.audio);
 // Exact source time, never a wall-clock recording or requestAnimationFrame.
 for(let i=0;i<frames;i++){check();let t=i/FPS;visual(canvas,source,t,opt.style,opt);let ts=Math.round(t*1e6),end=Math.round(Math.min(duration,(i+1)/FPS)*1e6),f=new VideoFrame(canvas,{timestamp:ts,duration:Math.max(1,end-ts)});try{v.encode(f,{keyFrame:i%FPS===0});}finally{f.close();}if(i%4===3||v.encodeQueueSize>=4){await waitForEncoder(()=>v.flush(),signal);check();onProgress((i+1)/frames*.8);await new Promise(r=>setTimeout(r,0));}}
 await waitForEncoder(()=>v.flush(),signal);check();
 // Audio chunks are timestamped from the exact PCM frame number. 20ms packets
 // allow a bounded encoder queue and consistent priming/padding behavior.
 for(let i=0;i<size(a);i+=960){check();let n=Math.min(960,size(a)-i),data=new Float32Array(n*channels);for(let ch=0;ch<channels;ch++)data.set(a.channels[ch].subarray(i,i+n),ch*n);let sample=new AudioData({format:'f32-planar',sampleRate:48000,numberOfFrames:n,numberOfChannels:channels,timestamp:Math.round(i/48000*1e6),data});try{au.encode(sample);}finally{sample.close();}if(au.encodeQueueSize>16){const deadline=performance.now()+30000;while(au.encodeQueueSize>8){check();if(performance.now()>deadline)throw Error('Audio encoder stalled. Try a shorter clip.');await new Promise(r=>setTimeout(r,4));}check();onProgress(.8+.19*Math.min(1,(i+n)/size(a)));await new Promise(r=>setTimeout(r,0));}}
 await waitForEncoder(()=>au.flush(),signal);check();onProgress(.99);if(!opusHead)throw Error('Encoder did not provide Opus configuration');let result=muxWebM({video,audio,width:w,height:h,durationMs:duration*1000,fps:FPS,channels,opusHead,codec:config.codec,maxDurationMs:long?180000:60000});onProgress(1);return result;
 }finally{try{if(v?.state!=='closed')v?.close();}catch{}try{if(au?.state!=='closed')au?.close();}catch{}canvas.width=1;canvas.height=1;video.length=audio.length=0;}
}
