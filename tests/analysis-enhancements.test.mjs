import test from 'node:test';
import assert from 'node:assert/strict';
import {tempoOptions,beatEnvelope} from '../src/analysis-tools.mjs';
test('tempo alternatives preserve halves and reject unreliable or out-of-range values',()=>{
 assert.deepEqual(tempoOptions({bpm:121,confidence:.8}),[{label:'Half',value:60.5},{label:'Detected',value:121},{label:'Double',value:242}]);
 assert.deepEqual(tempoOptions({bpm:240,confidence:.8}).map(x=>x.value),[120,240]);
 assert.deepEqual(tempoOptions({bpm:40,confidence:.8}).map(x=>x.value),[40,80]);
 assert.deepEqual(tempoOptions({bpm:120,confidence:.1}),[]);
 assert.deepEqual(tempoOptions({bpm:null,confidence:1}),[]);
});
test('beat envelope covers only analyzed prefix, including either stereo channel',()=>{
 const audio={sampleRate:8000,channels:[new Float32Array(16000),new Float32Array(16000)]};
 audio.channels[1].fill(.75,4000,8000);
 audio.channels[0].fill(1,8000);
 const envelope=beatEnvelope(audio,1,4);
 assert.deepEqual([...envelope],[0,0,.75,.75]);
 assert.equal(beatEnvelope(audio,0).length,0);
 assert.equal(beatEnvelope(audio,1,2001).length,0);
});
test('beat envelope bounds amplitudes and handles a very short prefix',()=>{
 const a={sampleRate:8000,channels:[Float32Array.from([2,-.5,0])]};
 assert.deepEqual([...beatEnvelope(a,1,3)],[1,.5,0]);
});

test('beat envelope retains narrow transients regardless of sampling phase',()=>{
 const audio={sampleRate:8000,channels:[new Float32Array(8000),new Float32Array(8000)]};
 audio.channels[1][1]=-.75;audio.channels[0][4003]=.5;
 assert.deepEqual([...beatEnvelope(audio,1,2)],[.75,.5]);
});
