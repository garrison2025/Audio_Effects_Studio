// Original uniform-partition frequency-domain convolution.
// Same deterministic IR and Web Audio normalization as the previous
// ConvolverNode path. Full source/result PCM remain resident, but the
// convolution history and overlap are bounded by the IR, not track length.
import {assertPCM,pcm,size,impulse} from './dsp.mjs';
export function partitionSize(irFrames){return irFrames<=48000?4096:irFrames<=192000?8192:16384;}
export function convolutionWorkingBytes(irFrames,block=partitionSize(irFrames)){const n=2*block,p=Math.ceil(irFrames/block);return p*n*4*4+n*(8*2+4+8)+block*8+irFrames*4;}
class FFT{
 constructor(n){this.n=n;this.rev=new Uint32Array(n);this.cos=new Float64Array(n/2);this.sin=new Float64Array(n/2);for(let i=1;i<n;i++)this.rev[i]=(this.rev[i>>1]>>1)|((i&1)?n>>1:0);for(let k=0;k<n/2;k++){this.cos[k]=Math.cos(2*Math.PI*k/n);this.sin[k]=Math.sin(-2*Math.PI*k/n);}}
 run(re,im,inverse=false){const n=this.n;for(let i=0;i<n;i++){let j=this.rev[i];if(j>i){let a=re[i],b=im[i];re[i]=re[j];im[i]=im[j];re[j]=a;im[j]=b;}}for(let m=2;m<=n;m*=2){let half=m/2,step=n/m;for(let k=0;k<half;k++){let wr=this.cos[k*step],wi=this.sin[k*step]*(inverse?-1:1);for(let i=k;i<n;i+=m){let j=i+half,tr=re[j]*wr-im[j]*wi,ti=re[j]*wi+im[j]*wr;re[j]=re[i]-tr;im[j]=im[i]-ti;re[i]+=tr;im[i]+=ti;}}}if(inverse)for(let i=0;i<n;i++){re[i]/=n;im[i]/=n;}}
}
export function convolvePartitions(input,ir,frames,{block=partitionSize(ir.length),signal}={}){
 if(!input.length||!ir.length||!Number.isInteger(frames)||frames<1||frames>input.length+ir.length||block<8||block>16384||(block&(block-1)))throw Error('Invalid partitioned convolution layout');
 const n=block*2,count=Math.ceil(ir.length/block),fft=new FFT(n),re=new Float64Array(n),im=new Float64Array(n),out=new Float32Array(frames),overlap=new Float64Array(block);
 const H=[],X=[],check=()=>{if(signal?.aborted)throw Error('Cancelled');};
 for(let p=0;p<count;p++){check();re.fill(0);im.fill(0);re.set(ir.subarray(p*block,(p+1)*block));fft.run(re,im);H.push([Float32Array.from(re),Float32Array.from(im)]);X.push([new Float32Array(n),new Float32Array(n)]);}
 for(let j=0,base=0;base<frames;j++,base+=block){check();let slot=X[j%count];re.fill(0);im.fill(0);if(base<input.length){re.set(input.subarray(base,base+block));fft.run(re,im);slot[0].set(re);slot[1].set(im);}else{slot[0].fill(0);slot[1].fill(0);}re.fill(0);im.fill(0);
 for(let p=0;p<Math.min(count,j+1);p++){let [hr,hi]=H[p],[xr,xi]=X[(j-p)%count];for(let k=0;k<n;k++){re[k]+=hr[k]*xr[k]-hi[k]*xi[k];im[k]+=hr[k]*xi[k]+hi[k]*xr[k];}}
 fft.run(re,im,true);for(let k=0;k<block&&base+k<frames;k++)out[base+k]=re[k]+overlap[k];overlap.set(re.subarray(block));
 }return out;
}
// W3C Web Audio ConvolverNode normalization calibration, equivalent for
// one- or two-channel (not four-channel true-stereo) impulse responses.
// https://www.w3.org/TR/webaudio/#ConvolverNode
export function impulseScale(irs,sr){let power=0;for(const ir of irs)for(const x of ir)power+=x*x;return .00125*(44100/sr)/Math.max(.000125,Math.sqrt(power/(irs.length*irs[0].length)));}
export function partitionedReverb(a,p,signal){assertPCM(a);if(!p.wet)return a;let sr=a.sampleRate,n=size(a),irs=a.channels.map((_,i)=>impulse(sr,p.decaySeconds,p.preDelayMs,(p.seed||1)+i*17,p.dampingHz||6000)),frames=n+(p.tail===false?0:irs[0].length);if(frames*a.channels.length*4>180e6)throw Error('Reverb exceeds memory budget');let scale=impulseScale(irs,sr),channels=a.channels.map((c,i)=>{let wet=convolvePartitions(c,irs[i],frames,{signal});for(let j=0;j<frames;j++)wet[j]=wet[j]*scale*p.wet+(c[j]||0)*(1-p.wet);if(p.tail===false){let fade=Math.min(frames,Math.max(1,Math.round(sr*.005)));for(let j=0;j<fade;j++)wet[frames-1-j]*=j/fade;}return wet;});return pcm(sr,channels);}
