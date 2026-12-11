// Stateful bounded-block rendering of fixed-length stages. The input and
// final PCM remain resident; this is not a file-stream decoder. Exact global
// sample indices preserve oscillator phase, sample-hold phase and reflections.
// Limiter deque/envelope persist across chunks. No per-chunk normalization.
import {assertPCM,size,pcm,gain,clamp} from './dsp.mjs';
const BLOCK=32768;
export const blockTypes=new Set(['gain','normalize','channel','pan','autoPan','spatial','distortion','bitcrush','limiter']);
const check=s=>{if(s?.aborted)throw Error('Cancelled');};
// Give input and rendering tasks a chance to run after a bounded CPU slice,
// not after every PCM block. Each render owns its clock; no shared state.
// A timer task avoids boosted continuation priority starving a pending cancel.
// Keep identical scheduling semantics across browsers and Node.
const yieldTask=()=>new Promise(r=>setTimeout(r,0));
export function createBlockYield({now=()=>performance.now(),task=yieldTask,sliceMs=8}={}){
 let start=now();
 return async()=>{if(now()-start<sliceMs)return;await task();start=now();};
}
export async function renderBlocks(a,node,signal,{blockSize=BLOCK,yieldBlock=createBlockYield()}={}){
 assertPCM(a);if(!blockTypes.has(node.type))throw Error('Unsupported block DSP stage');if(!Number.isInteger(blockSize)||blockSize<1||blockSize>BLOCK)throw Error('Invalid DSP block size');check(signal);
 let n=size(a),sr=a.sampleRate,p=node.params||{},type=node.type,l=a.channels[0],r=a.channels[1]||l,mono=a.channels.length===1,channels=type==='channel'?(p.mode==='stereo'?2:1):['pan','autoPan','spatial'].includes(type)?2:a.channels.length;
 let g=type==='gain'?gain(clamp(p.db,-24,18)):1,ceiling=type==='limiter'?gain(p.ceilingDb):0;
 if(type==='normalize'||type==='limiter'){let peak=0;for(let start=0;start<n;start+=blockSize){check(signal);let end=Math.min(n,start+blockSize);for(const c of a.channels)for(let i=start;i<end;i++){let x=c[i];if(!Number.isFinite(x))throw Error('Invalid audio sample');peak=Math.max(peak,Math.abs(x));}await yieldBlock();}check(signal);if(type==='limiter'&&peak<=ceiling||type==='normalize'&&peak===0)return a;if(type==='normalize')g=gain(p.db)/peak;}
 const out=Array.from({length:channels},()=>new Float32Array(n));
 const d=Math.max(1,Math.round(sr*(p.earlyReflectionMs??18)/1000)),width=p.width??1.2,wet=p.wet??1,reflection=p.earlyReflectionWet??.1,drive=gain(type==='distortion'?p.driveDb:0),den=Math.tanh(drive),quant=2**((p.bits??16)-1),step=Math.max(1,Math.round(sr/(p.targetRateHz||sr))),phase=(p.phaseDegrees||0)*Math.PI/180;
 const look=type==='limiter'?Math.max(0,Math.round(sr*clamp(p.lookaheadMs??5,0,100)/1000)):0,cap=look+2,indices=new Int32Array(cap),values=new Float32Array(cap),release=1-Math.exp(-1/(sr*Math.max(1,p.releaseMs??100)/1000)),attack=look?1-Math.exp(-4/look):1;let head=0,tail=0,next=0,envelope=1;
 const at=i=>Math.max(Math.abs(l[i]),Math.abs(r[i]));
 for(let start=0;start<n;start+=blockSize){check(signal);let end=Math.min(n,start+blockSize);
 for(let i=start;i<end;i++){const x=l[i],y=r[i];if(!Number.isFinite(x)||!Number.isFinite(y))throw Error('Invalid audio sample');
 switch(type){
 case 'gain':case 'normalize':for(let c=0;c<channels;c++)out[c][i]=a.channels[c][i]*g;break;
 case 'channel':if(p.mode==='stereo'){out[0][i]=x;out[1][i]=y;}else out[0][i]=p.mode==='left'?x:p.mode==='right'?y:(x+y)*.5;break;
 case 'pan':case 'autoPan':{let pos=clamp(type==='autoPan'?Math.sin(i/sr/p.periodSeconds*2*Math.PI+phase)*p.depth:p.position,-1,1),t=(pos+1)*Math.PI/4;if(mono){out[0][i]=x*Math.cos(t);out[1][i]=x*Math.sin(t);}else if(pos>=0){out[0][i]=x*Math.cos(pos*Math.PI/2);out[1][i]=y+x*Math.sin(pos*Math.PI/2);}else{out[0][i]=x+y*Math.sin(-pos*Math.PI/2);out[1][i]=y*Math.cos(-pos*Math.PI/2);}break;}
 case 'spatial':{let m=(x+y)/2,s=(x-y)/2*width,el=i>=d?r[i-d]*reflection:0,er=i>=d?l[i-d]*reflection:0;out[0][i]=m+s+el;out[1][i]=m-s+er;break;}
 case 'distortion':case 'bitcrush':for(let c=0;c<channels;c++){let z=a.channels[c][i],v=type==='bitcrush'?Math.round(a.channels[c][Math.floor(i/step)*step]*quant)/quant:Math.tanh(z*drive)/den;out[c][i]=z*(1-wet)+v*wet;}break;
 case 'limiter':{while(head<tail&&indices[head%cap]<i)head++;while(next<=Math.min(n-1,i+look)){let pk=at(next);while(tail>head&&values[(tail-1)%cap]<=pk)tail--;indices[tail%cap]=next;values[tail%cap]=pk;tail++;next++;}let target=Math.min(1,ceiling/Math.max(1e-12,values[head%cap])),current=Math.min(1,ceiling/Math.max(1e-12,at(i)));envelope+=(target-envelope)*(target<envelope?attack:release);envelope=Math.min(envelope,current);for(let c=0;c<channels;c++)out[c][i]=a.channels[c][i]*envelope;break;}
 }
 }await yieldBlock();}
 check(signal);return pcm(sr,out);
}
