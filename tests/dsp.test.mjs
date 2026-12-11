import test from 'node:test';import assert from 'node:assert/strict';import * as D from '../src/dsp.mjs';import {writeTags,readTags,tagOffset} from '../src/id3.mjs';
const a=D.pcm(48000,[Float32Array.from({length:48000},(_,i)=>.25*Math.sin(2*Math.PI*440*i/48000))]);
test('6 dB gain',()=>assert.ok(Math.abs(D.peak(D.scale(a,D.gain(6)))/D.peak(a)-1.995)<.002));
test('double reverse',()=>assert.deepEqual(D.reverse(D.reverse(a)).channels,a.channels));
test('speed 0.5 and pitch shift lengths',()=>{assert.equal(D.size(D.resample(a,.5)),96000);assert.equal(D.size(D.resample(a,2)),24000);});
test('WSOLA duration',()=>assert.equal(D.size(D.stretch(a,.75)),64000));
test('pitch independent duration',()=>assert.ok(Math.abs(D.size(D.pitchTempo(a,1,'independent',5))-48000)<=2));
test('WAV PCM16 and PCM24 headers',()=>{for(const b of [16,24]){let v=new DataView(D.wav(a,b));assert.equal(v.getUint16(34,true),b);assert.equal(v.getUint32(40,true),48000*b/8);}});
test('trim and channel',()=>{assert.equal(D.size(D.trim(a,10,100)),90);assert.equal(D.channel(a,'stereo').channels.length,2);assert.deepEqual(D.channel(a,'stereo').channels[0],a.channels[0]);});
test('pan extremes',()=>assert.equal(D.peak(D.pcm(48000,[D.pan(a,-1).channels[1]])),0));
test('FFT peak',()=>{let m=D.spectrum(a,0,4096),k=m.indexOf(Math.max(...m));assert.ok(Math.abs(k*48000/4096-440)<12);});
test('deterministic IR',()=>assert.deepEqual(D.impulse(8000,.2,10,1),D.impulse(8000,.2,10,1)));
test('ID3 text and audio bytes',()=>{let m=Uint8Array.of(255,251,144,0,1,2,3,4),o=writeTags(m,{title:'音楽',artist:'Artist'});assert.deepEqual(o.subarray(tagOffset(o)),m);assert.equal(readTags(o).title,'音楽');});
test('silence analysis',()=>{let s=D.pcm(8000,[new Float32Array(8000)]);assert.equal(D.bpm(s).bpm,null);assert.equal(D.key(s).key,null);});

test('zero-lookahead peak protection preserves quiet prefix and clamps hot samples',()=>{const x=D.pcm(8000,[Float32Array.of(.1,.1,2,.1)]),r=D.limit(x,-1,0);assert.ok(Math.abs(r.channels[0][0]-.1)<1e-6);assert.ok(D.peak(r)<=D.gain(-1)+1e-6);});
test('preserve pitch ignores stale independent semitone state',()=>{let x=D.pitchTempo(a,1,'preservePitch',12);assert.deepEqual(x.channels,a.channels);});

for(const tempo of [60,90,120,180])test('BPM synthetic pulse '+tempo,()=>{const sr=8000,signal=Float32Array.from({length:sr*16},(_,i)=>{const dt=(i/sr)%(60/tempo);return dt<.08?.6*Math.sin(2*Math.PI*200*dt)*Math.exp(-dt*60):0;});const result=D.bpm(D.pcm(sr,[new Float32Array(signal.length),signal]));assert.ok(Math.abs(result.bpm-tempo)<=1,JSON.stringify(result));assert.ok(result.confidence>.22);});

// V1.3 §4 Pitch Changer: both real processing paths retain the timing target.
test('pitch quality modes are deterministic, distinct and preserve old defaults',()=>{const sr=32000,source=D.pcm(sr,[Float32Array.from({length:sr*2},(_,i)=>.18*Math.sin(i*2*Math.PI*440/sr)+.03*Math.sin(i*2*Math.PI*7500/sr)),Float32Array.from({length:sr*2},(_,i)=>.13*Math.sin(i*2*Math.PI*440/sr+.4))]);const outputs={};for(const quality of ['standard','detailed']){const result=D.pitchTempo(source,1,'independent',12,quality);assert.equal(D.size(result),D.size(source));assert.equal(result.channels.length,2);D.assertPCM(result);const spectrum=D.spectrum(result,16000,8192),frequency=spectrum.indexOf(Math.max(...spectrum))*sr/8192;assert.ok(Math.abs(frequency-880)<10,quality+': '+frequency);outputs[quality]=result;}assert.deepEqual(D.pitchTempo(source,1,'independent',12).channels,outputs.standard.channels);assert.notDeepEqual(outputs.standard.channels,outputs.detailed.channels);assert.throws(()=>D.pitchTempo(source,1,'independent',12,'invalid'),/quality/);assert.deepEqual(D.pitchTempo(source,1,'linked',0,'detailed').channels,source.channels);});

test('BPM detects rhythmic pulses at every phase of the former four-sample stride',()=>{
 const sr=8000,period=sr/2;
 for(let phase=0;phase<4;phase++){
  const signal=new Float32Array(sr*12);
  for(let i=phase;i<signal.length;i+=period)for(let j=i;j<Math.min(i+160,signal.length);j+=4)signal[j]=.65;
  const result=D.bpm(D.pcm(sr,[new Float32Array(signal.length),signal]));
  assert.ok(result.bpm!==null&&Math.abs(result.bpm-120)<=1,JSON.stringify({phase,result}));
  assert.ok(result.confidence>=.22);
 }
});
