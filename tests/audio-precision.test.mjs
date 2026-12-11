import test from 'node:test';import assert from 'node:assert/strict';import * as D from '../src/dsp.mjs';
const sr=48000,sine=f=>D.pcm(sr,[Float32Array.from({length:sr},(_,i)=>.5*Math.sin(2*Math.PI*f*i/sr))]);
test('downsampling attenuates out-of-band content while retaining passband',()=>{let high=D.resample(sine(18000),2),low=D.resample(sine(1000),2),rms=a=>Math.sqrt(a.channels[0].subarray(100,a.channels[0].length-100).reduce((s,x)=>s+x*x,0)/(D.size(a)-200));assert.ok(rms(high)<.015,'alias '+rms(high));assert.ok(rms(low)>.34&&rms(low)<.37);assert.equal(D.size(low),24000);});
test('432 Hz linked and preserved duration objective fixture',()=>{let a=sine(440);for(const [rate,mode,st] of [[432/440,'linked',0],[1,'independent',12*Math.log2(432/440)]]){let b=D.pitchTempo(a,rate,mode,st),m=D.spectrum(b,4000,8192),k=m.indexOf(Math.max(...m)),l=Math.log(m[k-1]),v=Math.log(m[k]),r=Math.log(m[k+1]),hz=(k+.5*(l-r)/(l-2*v+r))*sr/8192;assert.ok(Math.abs(hz-432)<1.5,'frequency '+hz);assert.ok(Math.abs(D.size(b)/D.size(a)-1/rate)<.01);}});
test('24 distinct standard Camelot codes and relative keys',()=>{const majors=[8,3,10,5,12,7,2,9,4,11,6,1],minors=[5,12,7,2,9,4,11,6,1,8,3,10],codes=[];for(let i=0;i<12;i++){let a=D.keyLabel(i,false),b=D.keyLabel(i,true);assert.equal(a.camelot,majors[i]+'B');assert.equal(b.camelot,minors[i]+'A');assert.equal(D.keyLabel(i+9,true).camelot,a.camelot.replace('B','A'));codes.push(a.camelot,b.camelot);}assert.equal(new Set(codes).size,24);});
test('monophonic tone and noise do not force musical key',()=>{assert.equal(D.key(sine(440)).key,null);let state=1,c=Float32Array.from({length:sr},()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/2**32-.5;});let k=D.key(D.pcm(sr,[c]));assert.ok(!k.key||k.confidence<=.12);});
test('stereo cancellation diagnostics and reverse selection envelope',()=>{let l=Float32Array.of(1,.5,-.5,-1,1,.5,-.5,-1),r=Float32Array.from(l,x=>-x),a=D.pcm(sr,[l,r]);let d=D.stereoDiagnostics(a);assert.equal(d.correlation,-1);assert.ok(d.warning);let b=D.reverse(a,1,5,1,1,-6);assert.equal(b.channels[0][0],1);assert.equal(b.channels[0][1],0);assert.equal(b.channels[0][4],0);assert.equal(b.channels[0][5],.5);});

test('mono compatibility detects phase-locked content between every fourth sample',()=>{
  const l=Float32Array.from({length:4800},(_,i)=>[0,.5,0,-.5][i%4]),r=Float32Array.from(l,x=>-x);
  const d=D.stereoDiagnostics(D.pcm(sr,[l,r]));
  assert.equal(d.correlation,-1);assert.ok(d.warning);assert.ok(d.foldDownDb<=-100);
  const inPhase=D.stereoDiagnostics(D.pcm(sr,[l,l]));
  assert.equal(inPhase.correlation,1);assert.equal(inPhase.foldDownDb,0);assert.equal(inPhase.warning,false);
  const oneSide=D.stereoDiagnostics(D.pcm(sr,[l,new Float32Array(l.length)]));
  assert.equal(oneSide.correlation,null);assert.ok(Math.abs(oneSide.foldDownDb+3.0103)<.001);assert.equal(oneSide.warning,false);
});
test('in-memory PCM24 WAV has a zero RIFF pad for odd data size',()=>{
  for(const n of [1,2,3,4]){
    const a=D.pcm(sr,[Float32Array.from({length:n},()=>.25)]),bytes=D.wav(a,24),v=new DataView(bytes),data=n*3,pad=data%2;
    assert.equal(bytes.byteLength,44+data+pad);
    assert.equal(v.getUint32(4,true),bytes.byteLength-8);
    assert.equal(v.getUint32(40,true),data);
    if(pad)assert.equal(v.getUint8(bytes.byteLength-1),0);
  }
});
