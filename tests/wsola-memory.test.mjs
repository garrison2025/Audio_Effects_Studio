import test from 'node:test';import assert from 'node:assert/strict';import * as D from '../src/dsp.mjs';import {renderEstimate,budgets} from '../src/resource.mjs';
const sr=16000,tone=Float32Array.from({length:sr},(_,i)=>.35*Math.sin(2*Math.PI*440*i/sr));
const fixture=D.pcm(sr,[tone]);
// Independent full-length weighting reference using the same stereo score.
// Deliberately retains the whole weights array only in this small test.
function reference(a,rate){let n=Math.round(D.size(a)/rate),win=Math.min(D.size(a),Math.round(a.sampleRate*.046)),hop=Math.max(16,Math.floor(win/2)),search=Math.round(a.sampleRate*.012),weights=new Float32Array(n),out=a.channels.map(()=>new Float32Array(n));for(let pos=0;pos<n;pos+=hop){let center=D.clamp(Math.round(pos*rate),0,D.size(a)-win),best=center,score=-Infinity;if(pos)for(let cand=Math.max(0,center-search);cand<=Math.min(D.size(a)-win,center+search);cand+=4){let xy=0,xx=0,yy=0;for(let ch=0;ch<out.length;ch++)for(let i=0;i<Math.min(hop,n-pos);i+=8){let x=a.channels[ch][cand+i],y=out[ch][pos+i]/Math.max(weights[pos+i],1e-7);xy+=x*y;xx+=x*x;yy+=y*y;}let s=xy/Math.sqrt(xx*yy+1e-12);if(s>score){best=cand;score=s;}}for(let j=0;j<win&&pos+j<n;j++){let w=Math.max(.0001,.5-.5*Math.cos(2*Math.PI*j/(win-1)));weights[pos+j]+=w;for(let c=0;c<out.length;c++)out[c][pos+j]+=(a.channels[c][best+j]||0)*w;}}for(const c of out)for(let i=0;i<n;i++)c[i]/=Math.max(weights[i],.0001);return D.pcm(a.sampleRate,out);}
function pitch(a){let m=D.spectrum(a,2000,4096),k=m.indexOf(Math.max(...m)),l=Math.log(m[k-1]),v=Math.log(m[k]),r=Math.log(m[k+1]);return (k+.5*(l-r)/(l-2*v+r))*a.sampleRate/4096;}
for(const rate of [.5,.75,1.25,2])test('bounded WSOLA '+rate+'x exact duration and sine pitch',()=>{let a=D.stretch(fixture,rate),r=reference(fixture,rate);assert.equal(D.size(a),Math.round(sr/rate));assert.deepEqual(a.channels,r.channels);let cents=1200*Math.log2(pitch(a)/440);assert.ok(Math.abs(cents)<20,'cents '+cents);});
test('joint stereo alignment is channel-swap equivariant for silent-left source',()=>{let zero=new Float32Array(sr),a=D.pcm(sr,[zero,tone]),b=D.pcm(sr,[tone,zero]),r=D.stretch(a,.75),q=D.stretch(b,.75);assert.deepEqual(r.channels[0],q.channels[1]);assert.deepEqual(r.channels[1],q.channels[0]);assert.deepEqual(r.channels,reference(a,.75).channels);assert.ok(Math.abs(1200*Math.log2(pitch(D.pcm(sr,[r.channels[1]]))/440))<20);});
test('independent transposition keeps exact requested duration after intermediate rounding',()=>{let a=D.pcm(sr,[tone.subarray(0,15997)]);for(let semitones of [-9,5,12])assert.equal(D.size(D.pitchTempo(a,.75,'independent',semitones)),Math.round(D.size(a)/.75));});
test('short audio explicitly refuses preserve-pitch rather than silently changing pitch',()=>{let a=D.pcm(sr,[Float32Array.of(.2,.3,.1)]);assert.throws(()=>D.pitchTempo(a,.5,'preservePitch'),/too short/);assert.equal(D.size(D.pitchTempo(a,.5,'linked')),6);});
test('resource estimator accounts for window-bounded weights and retained buffers',()=>{let a=D.pcm(48000,[new Float32Array(480000)]),p={type:'tempoPitch',params:{rate:.5,mode:'preservePitch'}};let estimate=renderEstimate(a,a,p,0,budgets.mobile);assert.ok(estimate<32*1024*1024);assert.throws(()=>renderEstimate(a,a,p,120*1024*1024,budgets.mobile));});

test('validated recipe pitch extremes at minimum and maximum speed render without internal ratio rejection',()=>{
 for(const [rate,semitones] of [[.5,13],[2,-13]]){
  const result=D.pitchTempo(fixture,rate,'independent',semitones);
  assert.equal(D.size(result),Math.round(sr/rate));
  assert.ok(Number.isFinite(D.peak(result))&&D.peak(result)>.01);
 }
 assert.throws(()=>D.stretch(fixture,5),/ratio/);
 assert.throws(()=>D.stretch(fixture,.2),/ratio/);
});
