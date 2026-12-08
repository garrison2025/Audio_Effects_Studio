import test from 'node:test';
import assert from 'node:assert/strict';
import {pcm} from '../src/dsp.mjs';
import {estimateAudioFile,outputPCM} from '../src/encode.mjs';
import {encodeWaveBlocks} from '../src/wav-stream.mjs';
test('WAV estimate matches actual encoded bytes and layout including odd 24-bit padding',async()=>{
 const a=pcm(44100,[new Float32Array(44101)]);
 for(const settings of [{depth:24},{depth:16,rate:'48000',channel:'stereo'},{depth:24,rate:'48000',channel:'mono'}]){
  const e=estimateAudioFile(a,settings),b=outputPCM(a,settings.rate,settings.channel,'wav'),out=await encodeWaveBlocks(b,settings.depth);
  assert.equal(e.exact,true);assert.equal(e.bytes,out.blob.size);assert.equal(e.frames,b.channels[0].length);assert.equal(e.rate,b.sampleRate);assert.equal(e.channels,b.channels.length);
 }
});
test('MP3 estimate uses encoder fallback rate and reflects selected bitrate without claiming exact size',()=>{
 const a=pcm(32000,[new Float32Array(64000)]);
 for(const bitrate of [128,192,256,320]){
  const e=estimateAudioFile(a,{format:'mp3',bitrate,channel:'stereo',keepTags:true});
  assert.equal(e.rate,44100);assert.equal(e.channels,2);assert.equal(e.seconds,2);assert.equal(e.bytes,bitrate*250);assert.equal(e.exact,false);assert.equal(e.keepTags,true);
 }
 assert.throws(()=>estimateAudioFile(a,{format:'mp3',bitrate:64}));
 assert.throws(()=>estimateAudioFile(a,{depth:32}));
});
