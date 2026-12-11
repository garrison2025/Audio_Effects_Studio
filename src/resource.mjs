import {convolutionWorkingBytes} from './convolution.mjs';
// Conservative application-owned memory estimates, not physical free RAM.
// Browser internals are not fully observable. Refuse before large allocations.
const MiB=1024*1024;
export const budgets={mobile:128*MiB,desktop:384*MiB};
export function deviceBudget(){return typeof matchMedia==='function'&&(matchMedia('(pointer: coarse)').matches||matchMedia('(max-width: 767px)').matches)?budgets.mobile:budgets.desktop;}
export const pcmBytes=(frames,channels)=>Math.ceil(frames)*channels*4;
export function requireBudget(parts,limit=deviceBudget()){const subtotal=Object.values(parts).reduce((n,v)=>n+v,0),estimate=Math.ceil(subtotal*1.25);if(!Number.isFinite(estimate)||estimate>limit)throw Error('Estimated working memory '+Math.ceil(estimate/MiB)+' MiB exceeds '+Math.round(limit/MiB)+' MiB preview budget. Trim audio, reduce the output rate or process files individually.');return estimate;}
export function renderEstimate(source,a,node,retained=0,limit=deviceBudget()){const n=a.channels[0].length,ch=a.channels.length,sr=a.sampleRate,input=pcmBytes(n,ch),original=source===a?0:pcmBytes(source.channels[0].length,source.channels.length),p=node.params||{};let frames=n,channels=ch,scratch=0;switch(node.type){
 case 'tempoPitch':frames=Math.ceil(n/p.rate);const kernel=257*(p.quality==='detailed'?96:48)*4;if(p.mode==='linked'){scratch=input+kernel;}else{const ratio=p.mode==='independent'?2**((p.independentSemitones||0)/12):1,intermediate=Math.abs(ratio-1)<1e-12?0:pcmBytes(Math.ceil(n/ratio),ch),window=Math.ceil(sr*.046),working=window*4+window*8+Math.ceil(window/2)*ch*8;scratch=input+intermediate+working+pcmBytes(frames,ch)+kernel; }break;
 case 'reverb':{if(p.wet===0)return requireBudget({source:original,input,retained,overhead:8*MiB},limit);let ir=Math.max(1,Math.ceil(sr*(p.decaySeconds+p.preDelayMs/1000)));frames=n+(p.tail===false?0:ir);scratch=input+pcmBytes(frames,ch)+convolutionWorkingBytes(ir)+pcmBytes(ir,ch);break;}
 case 'eq':scratch=input*2;break;
 case 'vocalTune':scratch=input*4;break;
 case 'channel':channels=p.mode==='stereo'?2:1;break;
 case 'pan':case 'autoPan':case 'spatial':channels=2;break;
 case 'trim':{let start=Math.max(0,Math.min(n,Math.round(p.start))),end=Math.max(start,Math.min(n,Math.round(p.end)));frames=p.remove?n-(end-start):end-start;break;}
 default:break;
 }let output=pcmBytes(frames,channels);if(output>180e6)throw Error('Estimated PCM exceeds preview output limit.');return requireBudget({source:original,input,output,scratch,retained,overhead:8*MiB},limit);}
export function decodeEstimate(fileSize,duration,sampleRate,channels=2,limit=deviceBudget(),retained=0){if(!Number.isFinite(duration)||duration<=0)throw Error('Cannot establish a safe audio duration before decoding.');const pcm=pcmBytes(duration*sampleRate,channels);if(pcm>96e6)throw Error('Estimated decoded PCM exceeds preview 96 MB limit. Trim a copy first.');return requireBudget({compressed:fileSize,decoded:pcm,copy:pcm,retained,overhead:8*MiB},limit);}
export function exportEstimate(a,rate,channels,format,retained=0,limit=deviceBudget(),channelMode='source'){let n=a.channels[0].length,source=pcmBytes(n,a.channels.length),out=pcmBytes(Math.ceil(n*rate/a.sampleRate),channels),mix=channelMode!=='source',resampling=rate!==a.sampleRate,converted=resampling?out:mix?pcmBytes(n,channels):0,intermediate=mix&&resampling?pcmBytes(n,channels):0,encoded=format==='mp3'?Math.ceil(n/a.sampleRate*40000)+16384:Math.ceil(out*.75)+44;return requireBudget({source,converted,intermediate,encoder:format==='mp3'?16*MiB+out:0,encoded:encoded*2,retained,overhead:8*MiB},limit);}
export function parseWaveHeader(bytes,fileSize){if(bytes.length<12||String.fromCharCode(...bytes.subarray(0,4))!=='RIFF'||String.fromCharCode(...bytes.subarray(8,12))!=='WAVE')return null;const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);let end=v.getUint32(4,true)+8;if(end>fileSize||end<12)throw Error('Invalid WAV RIFF size');let fmt=null,data=null,dataOffset=null;for(let pos=12;pos+8<=bytes.length;){const id=String.fromCharCode(...bytes.subarray(pos,pos+4)),n=v.getUint32(pos+4,true),body=pos+8;if(body+n>end)throw Error('Invalid WAV chunk length');if(id==='fmt '){if(n<16||body+16>bytes.length)throw Error('Invalid WAV format chunk');fmt={format:v.getUint16(body,true),channels:v.getUint16(body+2,true),sampleRate:v.getUint32(body+4,true),byteRate:v.getUint32(body+8,true),blockAlign:v.getUint16(body+12,true),bits:v.getUint16(body+14,true)};}else if(id==='data'){data=n;dataOffset=body;break;}if(n>bytes.length-body)break;pos=body+n+(n&1);}
if(!fmt||data===null)throw Error('WAV header could not be safely established within 64 KiB');if(![1,2].includes(fmt.channels)||fmt.sampleRate<8000||fmt.sampleRate>192000||![1,3,65534].includes(fmt.format)||![8,16,24,32,64].includes(fmt.bits)||!fmt.blockAlign||fmt.blockAlign!==fmt.channels*fmt.bits/8||fmt.byteRate!==fmt.sampleRate*fmt.blockAlign||data%fmt.blockAlign!==0)throw Error('Unsupported WAV channel or sample layout');return {...fmt,dataOffset,dataBytes:data,duration:data/fmt.byteRate};}

// Count distinct backing buffers and Blob references, including snapshots held
// by a queue or pending download. This is a lower bound on owned resources.
export function ownedBytes(...values){let seen=new Set(),total=0;function visit(v){if(!v||typeof v!=='object'||seen.has(v))return;seen.add(v);if(ArrayBuffer.isView(v)){visit(v.buffer);return;}if(v instanceof ArrayBuffer){total+=v.byteLength;return;}if(typeof Blob!=='undefined'&&v instanceof Blob){total+=v.size;return;}if(Array.isArray(v)){v.forEach(visit);return;}if(v.channels&&Array.isArray(v.channels)){v.channels.forEach(visit);return;} }values.forEach(visit);return total;}
export function videoEstimate(source,width,height,bitrate,retained=0,backgroundBytes=0,limit=deviceBudget()){const seconds=source.channels[0].length/source.sampleRate,input=ownedBytes(source),converted=source.sampleRate===48000?0:pcmBytes(seconds*48000,source.channels.length),pixels=width*height*4,output=Math.min(48*MiB,Math.ceil(seconds*(bitrate+128000)/8*1.35)+65536);return requireBudget({input,converted,canvas:pixels*2,frameQueue:pixels*4,encoderScratch:pixels*3,encoded:output*2,background:backgroundBytes,retained,overhead:8*MiB},limit);}

// Project transfer can temporarily coexist with the editor's current buffers.
// Catalog/file size is an estimate, not a measurement of physical free RAM.
export function projectTransferEstimate(bytes,operation,retained=0,limit=deviceBudget()){
 if(!Number.isFinite(bytes)||bytes<0||!['restore','backup','import'].includes(operation))throw Error('Invalid project transfer estimate');
 return requireBudget({retained,project:bytes,transfer:operation==='restore'?0:bytes,overhead:8*MiB},limit);
}
