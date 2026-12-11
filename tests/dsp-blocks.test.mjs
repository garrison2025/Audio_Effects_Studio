import test from 'node:test';import assert from 'node:assert/strict';import * as D from '../src/dsp.mjs';import {renderBlocks,createBlockYield} from '../src/dsp-blocks.mjs';
const sr=16000,fixture=mono=>D.pcm(sr,Array.from({length:mono?1:2},(_,c)=>Float32Array.from({length:34005},(_,i)=>.7*Math.sin(i*.043+c)+.42*Math.cos(i*.13+c))));const immediate=()=>Promise.resolve();
const cases=[
 ['gain',{db:5},a=>D.scale(a,D.gain(5))],
 ['normalize',{db:-3},a=>D.normalize(a,-3)],
 ['channel',{mode:'mono'},a=>D.channel(a,'mono')],
 ['channel',{mode:'left'},a=>D.channel(a,'left')],
 ['channel',{mode:'right'},a=>D.channel(a,'right')],
 ['channel',{mode:'stereo'},a=>D.channel(a,'stereo')],
 ['pan',{position:-.63},a=>D.pan(a,-.63)],
 ['pan',{position:.42},a=>D.pan(a,.42)],
 ['autoPan',{periodSeconds:2.13,depth:.91,phaseDegrees:73},a=>D.pan(a,0,2.13,.91,73*Math.PI/180)],
 ['spatial',{width:1.63,earlyReflectionWet:.2,earlyReflectionMs:19.3},a=>D.spatial(a,1.63,.2,19.3)],
 ['distortion',{driveDb:12,wet:.57},a=>D.distort(a,12,.57)],
 ['bitcrush',{bits:7,targetRateHz:4100,wet:.77},a=>D.distort(a,0,.77,7,4100)],
 ['limiter',{ceilingDb:-3,lookaheadMs:19,releaseMs:83},a=>D.limit(a,-3,19,83)]];
for(const [type,params,reference] of cases)test('block boundary continuity '+type+' '+JSON.stringify(params),async()=>{for(let mono of [true,false]){let a=fixture(mono),expected=reference(a),r=await renderBlocks(a,{type,params},undefined,{blockSize:997,yieldBlock:immediate});assert.equal(D.size(r),D.size(expected));assert.equal(r.channels.length,expected.channels.length);for(let c=0;c<r.channels.length;c++){let max=0;for(let i=0;i<D.size(r);i++)max=Math.max(max,Math.abs(r.channels[c][i]-expected.channels[c][i]));assert.ok(max<1e-7,'max error '+max);}}});
test('normalization does not restart peak scan each block',async()=>{let a=D.pcm(sr,[Float32Array.of(.1,.1,.8,.1,.1)]),r=await renderBlocks(a,{type:'normalize',params:{db:0}},undefined,{blockSize:2,yieldBlock:immediate});assert.ok(Math.abs(r.channels[0][0]-.125)<1e-6);assert.equal(r.channels[0][2],1);});
test('DSP cancellation stops mid-block sequence without mutating source',async()=>{let a=fixture(false),before=a.channels[0].slice(),ctrl=new AbortController(),count=0;await assert.rejects(()=>renderBlocks(a,{type:'spatial',params:{}},ctrl.signal,{blockSize:997,yieldBlock:async()=>{if(++count===2)ctrl.abort();}}),/Cancelled/);assert.equal(count,2);assert.deepEqual(a.channels[0],before);});

test('cooperative block yield uses elapsed CPU time, excluding time waiting for the task',async()=>{let clock=0,passes=0;const y=createBlockYield({now:()=>clock,task:async()=>{passes++;clock+=100;},sliceMs:8});for(let i=0;i<7;i++){clock++;await y();}assert.equal(passes,0);clock++;await y();assert.equal(passes,1);await y();assert.equal(passes,1);clock+=7;await y();assert.equal(passes,1);clock++;await y();assert.equal(passes,2);});
test('time-sliced default preserves exact PCM across small block boundaries',async()=>{const a=fixture(false);for(const [type,params] of cases){const stage={type,params},expected=await renderBlocks(a,stage,undefined,{blockSize:997,yieldBlock:immediate}),actual=await renderBlocks(a,stage,undefined,{blockSize:997});assert.deepEqual(actual,expected,type);}});
