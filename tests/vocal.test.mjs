import test from 'node:test';import assert from 'node:assert/strict';import {pcm,size,peak} from '../src/dsp.mjs';import {VOCAL_DEFAULT,detectPitch,correctVocal,targetNote,vocalComparisonEligible} from '../src/vocal.mjs';
const sr=16000,params={...VOCAL_DEFAULT,strength:1,responseMs:5,vibrato:0};
const sine=f=>pcm(sr,[Float32Array.from({length:sr},(_,i)=>.35*Math.sin(2*Math.PI*f*i/sr))]);
const median=xs=>xs.sort((a,b)=>a-b)[Math.floor(xs.length/2)];
test('scale-aware correction detects detuned note and moves pitch toward nearest A',()=>{let input=sine(452),original=detectPitch(input,params).filter(x=>x.hz),before=median(original.map(x=>x.hz)),out=correctVocal(input,params),after=median(detectPitch(out,params).filter(x=>x.hz).map(x=>x.hz));assert.ok(Math.abs(before-452)<3,'original '+before);assert.equal(size(out),size(input));assert.ok(Math.abs(after-440)<7,'corrected '+after);assert.ok(Math.abs(after-440)<Math.abs(before-440));assert.ok(peak(out)<.5);});
test('silence unchanged, zero strength bypass, mono guard and custom note',()=>{let a=pcm(sr,[new Float32Array(sr)]);assert.deepEqual(correctVocal(a,params),a);let s=sine(452);assert.equal(correctVocal(s,{...params,strength:0}),s);assert.throws(()=>correctVocal(pcm(sr,[s.channels[0],s.channels[0]]),params));assert.equal(targetNote(70,{...params,scale:'custom',customMask:1<<9}),69);});

test('pitch comparison requires a fresh mono result on the identity timeline',()=>{
 const source=sine(452),result=sine(440),n=size(source),identity=[{s0:0,s1:n,o0:0,o1:n}];
 assert.equal(vocalComparisonEligible(source,result,identity),true);
 assert.equal(vocalComparisonEligible(source,result,identity,false),false);
 assert.equal(vocalComparisonEligible(source,source,identity),false);
 assert.equal(vocalComparisonEligible(source,pcm(sr,[result.channels[0],result.channels[0]]),identity),false);
 assert.equal(vocalComparisonEligible(source,pcm(sr,[new Float32Array(n+1)]),identity),false);
 assert.equal(vocalComparisonEligible(source,pcm(48000,[result.channels[0]]),identity),false);
 assert.equal(vocalComparisonEligible(source,result,[{s0:0,s1:n,o0:n,o1:0}]),false);
 assert.equal(vocalComparisonEligible(source,result,[{s0:0,s1:n/2,o0:0,o1:n/2},{s0:n/2,s1:n,o0:n/2,o1:n}]),false);
});
