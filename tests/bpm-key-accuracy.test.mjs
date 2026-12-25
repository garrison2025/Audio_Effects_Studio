import test from 'node:test';
import assert from 'node:assert/strict';
import * as D from '../src/dsp.mjs';
import {formatBpm,tempoOptions,tempoValue} from '../src/analysis-tools.mjs';

function pulseTrack(sr,seconds,tempo,introSilenceSeconds=0){
 const total=Math.round(sr*seconds),intro=Math.round(sr*introSilenceSeconds),out=new Float32Array(total);
 const period=60/tempo;
 for(let i=intro;i<total;i++){
  const dt=((i-intro)/sr)%period;
  if(dt<.07)out[i]=.65*Math.sin(2*Math.PI*190*dt)*Math.exp(-dt*55);
 }
 return D.pcm(sr,[out]);
}

function detunedCadence(sr,seconds,rootMidi,minor,refHz){
 const n=Math.round(sr*seconds),out=new Float32Array(n);
 const chords=minor?[[0,3,7],[5,8,12],[7,10,14],[0,3,7]]:[[0,4,7],[5,9,12],[7,11,14],[0,4,7]];
 const hz=m=>refHz*Math.pow(2,(m-69)/12);
 for(let i=0;i<n;i++){
  const t=i/sr,chord=chords[Math.floor((t/seconds)*chords.length)%chords.length];
  let v=0;
  for(const interval of chord){
   const f=hz(rootMidi+interval);
   v+=.18*Math.sin(2*Math.PI*f*t)+.07*Math.sin(2*Math.PI*2*f*t);
  }
  out[i]=v;
 }
 return D.pcm(sr,[out]);
}

test('BPM skips intro silence and preserves 0.1 BPM precision',()=>{
 for(const tempo of [127.5,135]){
  const track=pulseTrack(8000,24,tempo,8);
  const res=D.bpm(track);
  assert.ok(res.confidence>=.22,JSON.stringify(res));
  assert.ok(Math.abs(res.exactBpm-tempo)<=.6,JSON.stringify({tempo,res}));
  assert.ok(res.analyzedStartSeconds>=6,JSON.stringify({tempo,res}));
  assert.ok(res.beatTimes.length>10&&res.beatTimes[0]>=6,JSON.stringify({tempo,first:res.beatTimes[0]}));
 }
});

test('Key detector adapts to 432 Hz reference tuning for major and minor cadences',()=>{
 const cMaj432=D.key(detunedCadence(22050,6,60,false,432));
 assert.equal(cMaj432.key,'C major');
 assert.equal(cMaj432.camelot,'8B');
 assert.ok(cMaj432.confidence>.12,JSON.stringify(cMaj432));
 assert.ok(Math.abs(cMaj432.tuningHz-432)<=3,JSON.stringify(cMaj432));

 const aMin432=D.key(detunedCadence(22050,6,57,true,432));
 assert.equal(aMin432.key,'A minor');
 assert.equal(aMin432.camelot,'8A');
 assert.ok(aMin432.confidence>.12,JSON.stringify(aMin432));
 assert.ok(Math.abs(aMin432.tuningHz-432)<=3,JSON.stringify(aMin432));
});

test('formatBpm and tempoOptions preserve decimal BPM values safely',()=>{
 assert.equal(formatBpm({bpm:128,exactBpm:127.5}),'127.5');
 assert.equal(formatBpm({bpm:120,exactBpm:120.0}),'120');
 assert.equal(tempoValue({bpm:128,exactBpm:127.5}),127.5);
 assert.deepEqual(tempoOptions({bpm:128,exactBpm:127.5,confidence:.8}),[
  {label:'Half',value:63.8},
  {label:'Detected',value:127.5},
  {label:'Double',value:255}
 ]);
});
