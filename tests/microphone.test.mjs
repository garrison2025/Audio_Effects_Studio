import test from 'node:test';import assert from 'node:assert/strict';import {requestMicrophone,microphoneError,completeMicrophoneSetup} from '../src/microphone.mjs';
const delayed=()=>{let resolve;const promise=new Promise(r=>resolve=r);return {promise,resolve};};
test('permission denial keeps explicit reason',async()=>{let e=new DOMException('Denied','NotAllowedError');await assert.rejects(requestMicrophone({getUserMedia:()=>Promise.reject(e)},{audio:true}),{name:'NotAllowedError'});assert.match(microphoneError(e),/permission denied/);});
test('unsupported capture is distinct from denied permission',async()=>{await assert.rejects(requestMicrophone({},{}),/not supported/);});
test('timed-out permission releases a late stream',async()=>{const d=delayed();let stopped=0;await assert.rejects(requestMicrophone({getUserMedia:()=>d.promise},{},{timeoutMs:10}),/timed out/);d.resolve({getTracks:()=>[{stop:()=>stopped++}]});await Promise.resolve();assert.equal(stopped,1);});
test('page cancellation releases late stream, successful request retains tracks',async()=>{const d=delayed(),ctrl=new AbortController();let stopped=0;const p=requestMicrophone({getUserMedia:()=>d.promise},{},{signal:ctrl.signal});ctrl.abort();await assert.rejects(p,/cancelled/);const stream={getTracks:()=>[{stop:()=>stopped++}]};d.resolve(stream);await Promise.resolve();assert.equal(stopped,1);assert.equal(await requestMicrophone({getUserMedia:()=>Promise.resolve(stream)},{}),stream);assert.equal(stopped,1);});

test('post-permission cancellation releases stream during a pending worklet load',async()=>{
 const ctrl=new AbortController(),d=delayed();let stopped=0,entered=false;
 const stream={getTracks:()=>[{stop:()=>stopped++}]};
 const p=completeMicrophoneSetup(stream,ctrl.signal,[()=>{entered=true;return d.promise;}]);
 await Promise.resolve();assert.equal(entered,true);ctrl.abort();await assert.rejects(p,/cancelled/);
 assert.equal(stopped,1);d.resolve();await Promise.resolve();
});
test('post-permission timeout releases tracks and skips remaining setup',async()=>{
 let stopped=0,continued=false;const stream={getTracks:()=>[{stop:()=>stopped++}]};
 await assert.rejects(completeMicrophoneSetup(stream,undefined,[()=>new Promise(()=>{}),()=>{continued=true;}],{timeoutMs:5}),/timed out/);
 assert.equal(stopped,1);assert.equal(continued,false);
});
test('successful post-permission setup leaves tracks available',async()=>{
 let stopped=0;const stream={getTracks:()=>[{stop:()=>stopped++}]};
 await completeMicrophoneSetup(stream,new AbortController().signal,[()=>Promise.resolve(),()=>Promise.resolve()]);
 assert.equal(stopped,0);
});
