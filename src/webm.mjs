// Minimal, bounded WebM writer for VP8/VP9 + Opus, original implementation.
// All timestamps are milliseconds in a 1ms timecode scale. No external library.
const enc=new TextEncoder(),MAX=48*1024*1024;
const bytes=(...xs)=>Uint8Array.from(xs);
function join(parts){let n=parts.reduce((s,p)=>s+p.byteLength,0);if(n>MAX)throw Error('WebM exceeds 48 MiB');let b=new Uint8Array(n),i=0;for(const p of parts){b.set(p,i);i+=p.byteLength;}return b;}
function uint(n){if(!Number.isSafeInteger(n)||n<0)throw Error('Invalid EBML integer');let a=[];do{a.unshift(n%256);n=Math.floor(n/256);}while(n);return bytes(...a);}
function vint(n){for(let k=1;k<=7;k++)if(n<2**(7*k)-1){let a=new Uint8Array(k);for(let i=k-1;i>=0;i--){a[i]=n%256;n=Math.floor(n/256);}a[0]|=1<<(8-k);return a;}throw Error('EBML size exceeds budget');}
const id=s=>bytes(...s.match(/../g).map(x=>parseInt(x,16))),el=(s,b)=>join([id(s),vint(b.length),b]),master=(s,...a)=>el(s,join(a)),u=(s,n)=>el(s,uint(n)),t=(s,v)=>el(s,enc.encode(v)),float=(s,n)=>{let a=new Uint8Array(8);new DataView(a.buffer).setFloat64(0,n);return el(s,a);};
export function muxWebM({video,audio,width,height,durationMs,fps=30,channels=1,opusHead,codec='vp8',maxDurationMs=60000}){
 if(!video.length||!audio.length||!['vp8','vp9'].includes(codec)||!Number.isFinite(durationMs)||durationMs<=0||![60000,180000].includes(maxDurationMs)||durationMs>maxDurationMs||![1,2].includes(channels))throw Error('Invalid WebM tracks');
 if(!(opusHead instanceof Uint8Array)||opusHead.length<19||new TextDecoder().decode(opusHead.subarray(0,8))!=='OpusHead'||opusHead[9]!==channels)throw Error('Missing valid Opus configuration');
 const delay=new DataView(opusHead.buffer,opusHead.byteOffset,opusHead.byteLength).getUint16(10,true)/48000*1e9;
 const head=master('1A45DFA3',u('4286',1),u('42F7',1),u('42F2',4),u('42F3',8),t('4282','webm'),u('4287',4),u('4285',2));
 const info=master('1549A966',u('2AD7B1',1000000),t('4D80','Audio Effects Studio'),t('5741','Audio Effects Studio'),float('4489',durationMs));
 const tracks=master('1654AE6B',master('AE',u('D7',1),u('73C5',1),u('83',1),u('9C',0),t('86',codec==='vp8'?'V_VP8':'V_VP9'),u('23E383',Math.round(1e9/fps)),master('E0',u('B0',width),u('BA',height))),master('AE',u('D7',2),u('73C5',2),u('83',2),u('9C',0),t('86','A_OPUS'),el('63A2',opusHead),u('56AA',Math.round(delay)),u('56BB',80000000),master('E1',float('B5',48000),u('9F',channels))));
 // WebCodecs timestamps are presentation timestamps, including negative Opus
 // priming. Matroska subtracts CodecDelay when decoding. Shift the audio
 // container timestamp by the delay, preserving the intended PCM time origin.
 const offset=delay/1e6,events=[...video.map(p=>({...p,track:1,time:Math.round(p.timestamp/1000)})),...audio.map(p=>({...p,track:2,time:Math.max(0,Math.round(p.timestamp/1000+offset))}))].sort((a,b)=>a.time-b.time||a.track-b.track);
 let clusters=[],blocks=[],start=0,bodySize=0,blockSize=0;
 const header=(name,n)=>join([id(name),vint(n)]);
 const finish=()=>{if(blocks.length){let tc=u('E7',start),h=header('1F43B675',tc.length+blockSize);bodySize+=h.length+tc.length+blockSize;if(bodySize>MAX)throw Error('Encoded WebM exceeds 48 MiB');clusters.push(h,tc,...blocks);blocks=[];blockSize=0;}};
 for(const p of events){if(!Number.isSafeInteger(p.time)||p.time<0||p.time>maxDurationMs+2000||!(p.data instanceof Uint8Array)||!p.data.length)throw Error('Invalid encoded packet');if(!blocks.length)start=p.time;if(p.time-start>=1000){finish();start=p.time;}let rel=p.time-start,b=bytes(0x80|p.track,(rel>>8)&255,rel&255,p.track===2||p.key?0x80:0);let h=header('A3',b.length+p.data.length);blocks.push(h,b,p.data);blockSize+=h.length+b.length+p.data.length;}finish();
 // A finite segment and explicit duration permit local playback and seeking.
 let segment=header('18538067',info.length+tracks.length+bodySize),total=head.length+segment.length+info.length+tracks.length+bodySize;if(total>MAX)throw Error('Encoded WebM exceeds 48 MiB');return new Blob([head,segment,info,tracks,...clusters],{type:'video/webm'});
}
