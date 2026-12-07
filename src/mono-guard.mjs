// Conservative periodic-source gate. Reusable, bounded 512-point FFT at
// roughly 8–10 kHz analysis rate. This cannot separate harmonically related
// voices or establish that a source is a human singer.
export class MonoGuard{
 constructor(){this.n=512;this.re=new Float64Array(this.n);this.im=new Float64Array(this.n);this.mag=new Float64Array(this.n/2);this.window=Float64Array.from({length:this.n},(_,i)=>.5-.5*Math.cos(2*Math.PI*i/(this.n-1)));this.cos=Float64Array.from({length:this.n/2},(_,i)=>Math.cos(-2*Math.PI*i/this.n));this.sin=Float64Array.from({length:this.n/2},(_,i)=>Math.sin(-2*Math.PI*i/this.n));this.rev=Uint16Array.from({length:this.n},(_,i)=>{let x=0;for(let j=0;j<9;j++)x=x*2+((i>>j)&1);return x;});}
 evaluate(read,rate,hz){if(!(hz>=65&&hz<=1000))return false;const {n,re,im,mag,window,cos,sin,rev}=this;let power=0;for(let i=0;i<n;i++){let x=read(i)*window[i];if(!Number.isFinite(x))return false;power+=x*x;re[rev[i]]=x;im[rev[i]]=0;}if(power/n<1e-7)return false;
 for(let m=2;m<=n;m*=2){let stride=n/m;for(let k=0;k<m/2;k++){let wr=cos[k*stride],wi=sin[k*stride];for(let i=k;i<n;i+=m){let j=i+m/2,tr=re[j]*wr-im[j]*wi,ti=re[j]*wi+im[j]*wr;re[j]=re[i]-tr;im[j]=im[i]-ti;re[i]+=tr;im[i]+=ti;}}}
 let bin=rate/n,peak=0,energy=0;for(let k=1;k<mag.length;k++){let v=Math.hypot(re[k],im[k]);mag[k]=v;if(k*bin>=55&&k*bin<=Math.min(3800,rate*.46)){peak=Math.max(peak,v);energy+=v*v;}}if(!peak||peak*peak/Math.max(energy,1e-12)<.025)return false;
 let harmonic=0,foreign=0,fundamental=0,strongForeign=0;for(let k=2;k<mag.length-1;k++){let v=mag[k],f=k*bin;if(f<55||f>Math.min(3800,rate*.46)||v<peak*.09||v<=mag[k-1]||v<mag[k+1])continue;let l=Math.log(Math.max(1e-12,mag[k-1])),c=Math.log(v),r=Math.log(Math.max(1e-12,mag[k+1])),den=l-2*c+r,d=den?Math.max(-.5,Math.min(.5,.5*(l-r)/den)):0;f=(k+d)*bin;let h=Math.max(1,Math.round(f/hz)),err=Math.abs(f-h*hz),tol=Math.max(bin*.8,hz*.14,f*.018);if(err<=tol){harmonic+=v*v;if(h===1)fundamental=Math.max(fundamental,v);}else{foreign+=v*v;strongForeign=Math.max(strongForeign,v);}}
 // Missing fundamental is ambiguous (e.g. two distinct tones whose common
 // subharmonic passes YIN). Refuse rather than force a pitch on the mixture.
 return fundamental>=peak*.07&&harmonic>0&&foreign/(harmonic+foreign)<.12&&strongForeign<peak*.28;
 }
}
