import test from 'node:test';
import assert from 'node:assert/strict';
import {waitForEncoder,longVideoConfig} from '../src/video-encode.mjs';
import {budgets} from '../src/resource.mjs';
test('encoder wait passes completed operation and preserves native errors',async()=>{
 assert.equal(await waitForEncoder(()=>Promise.resolve(42)),42);
 await assert.rejects(waitForEncoder(()=>Promise.reject(Error('native failure'))),/native failure/);
});
test('encoder wait rejects before starting when already cancelled',async()=>{
 const c=new AbortController();c.abort();let called=false;
 await assert.rejects(waitForEncoder(()=>{called=true;},c.signal),/cancelled/);
 assert.equal(called,false);
});
test('encoder wait cancels an unresolved native operation promptly',async()=>{
 const c=new AbortController();
 let entered=false;const pending=waitForEncoder(()=>{entered=true;return new Promise(()=>{});},c.signal,1000);
 await Promise.resolve();assert.equal(entered,true);c.abort();await assert.rejects(pending,/cancelled/);
});
test('encoder wait rejects a stalled native operation',async()=>{
 await assert.rejects(waitForEncoder(()=>new Promise(()=>{}),undefined,5),/stalled/);
});
test('long video configuration rejects non-landscape even with matching encoder',()=>{
 const source={sampleRate:8000,channels:[new Float32Array(8000*61)]};
 const config={video:{width:720,height:1280,bitrate:2000000},audio:{codec:'opus',sampleRate:48000,numberOfChannels:1}};
 assert.throws(()=>longVideoConfig(source,{quality:720,aspect:'9:16'},config,0,budgets.desktop),/720p/);
});
