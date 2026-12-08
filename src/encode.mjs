import * as D from './dsp.mjs';
import {exportEstimate,deviceBudget} from './resource.mjs';
// Shared layout calculation: no PCM allocation and no encoding needed for the UI summary.
export function outputLayout(a,rate='source',channel='source',format='wav'){
 let sr=rate==='source'?a.sampleRate:Number(rate);
 if(format==='mp3'&&![44100,48000].includes(sr))sr=44100;
 if(!Number.isInteger(sr)||sr<8000||sr>192000||!['wav','mp3'].includes(format)||!['source','mono','stereo'].includes(channel))throw Error('Invalid export layout');
 const channels=channel==='source'?a.channels.length:channel==='stereo'?2:1,frames=sr===a.sampleRate?D.size(a):Math.max(1,Math.round(D.size(a)/(a.sampleRate/sr)));
 return {rate:sr,channels,frames,seconds:frames/sr};
}
export function estimateAudioFile(a,{rate='source',channel='source',format='wav',depth=16,bitrate=192,keepTags=false}={}){
 const layout=outputLayout(a,rate,channel,format);
 if(format==='wav'){
  if(![16,24].includes(depth))throw Error('Invalid WAV depth');
  const payload=layout.frames*layout.channels*depth/8;
  return {...layout,bytes:44+payload+payload%2,exact:true,format,depth};
 }
 if(![128,192,256,320].includes(bitrate))throw Error('Invalid MP3 bitrate');
 return {...layout,bytes:Math.ceil(layout.seconds*bitrate*1000/8),exact:false,format,bitrate,keepTags};
}
export function outputPCM(a,rate='source',channel='source',format='wav',retained=0){const {rate:sr,channels}=outputLayout(a,rate,channel,format);exportEstimate(a,sr,channels,format,retained,deviceBudget(),channel);let b=channel==='source'?a:D.channel(a,channel);if(sr!==b.sampleRate)b=D.pcm(sr,D.resample(b,b.sampleRate/sr).channels);return b;}
export function encodeMP3(audio,bitrate,progress,signal){return new Promise((resolve,reject)=>{if(signal?.aborted)return reject(Error('Cancelled'));let w=new Worker(new URL('./mp3-worker.js',import.meta.url));const close=()=>{signal?.removeEventListener('abort',abort);w.terminate();},abort=()=>{close();reject(Error('Cancelled'));};signal?.addEventListener('abort',abort,{once:true});w.onmessage=e=>{if(e.data.progress!==undefined){progress?.(e.data.progress);return;}close();if(e.data.error)reject(Error(e.data.error));else resolve(e.data.bytes);};w.onerror=e=>{close();reject(Error(e.message||'MP3 encoding failed'));};try{w.postMessage({audio,bitrate});}catch(e){close();reject(e);}});}
