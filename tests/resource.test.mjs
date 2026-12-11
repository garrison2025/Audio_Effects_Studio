import test from 'node:test';import assert from 'node:assert/strict';import {pcm,wav,limit,peak,gain} from '../src/dsp.mjs';import {parseWaveHeader,decodeEstimate,renderEstimate,exportEstimate,budgets,requireBudget,projectTransferEstimate} from '../src/resource.mjs';
test('bounded WAV header and decoded estimate',()=>{let a=pcm(48000,[new Float32Array(48000),new Float32Array(48000)]),bytes=new Uint8Array(wav(a,24)),h=parseWaveHeader(bytes.subarray(0,64),bytes.length);assert.equal(h.duration,1);assert.equal(h.channels,2);assert.equal(h.bits,24);assert.ok(decodeEstimate(bytes.length,1,48000,2,budgets.mobile)<budgets.mobile);assert.throws(()=>decodeEstimate(1000,1800,48000,2,budgets.desktop));assert.throws(()=>parseWaveHeader(bytes.subarray(0,64),100));});
test('dynamic budget refuses expansion and reserves headroom',()=>{let a=pcm(48000,[new Float32Array(48000),new Float32Array(48000)]);assert.ok(renderEstimate(a,a,{type:'tempoPitch',params:{rate:.5,mode:'preservePitch'}},0,budgets.mobile)>0);assert.throws(()=>renderEstimate(a,a,{type:'reverb',params:{tail:true,decaySeconds:8,preDelayMs:100}},120*1024*1024,budgets.mobile));assert.throws(()=>requireBudget({output:110*1024*1024},budgets.mobile));assert.ok(exportEstimate(a,48000,2,'mp3',0,budgets.mobile)>0);});
test('lookahead limiter protects actual samples while preserving quiet audio',()=>{let c=new Float32Array(2000).fill(.1);c[1000]=1.8;let a=pcm(48000,[c]),b=limit(a,-1,5,100);assert.ok(peak(b)<=gain(-1)+1e-6);assert.equal(b.channels[0][100],c[100]);assert.ok(b.channels[0][999]<c[999]);assert.ok(b.channels[0][1001]<c[1001]);});

test('zero wet reverb preflight budgets only actual bypass buffers',()=>{
 const a=pcm(48000,[new Float32Array(48000)]),retained=90*1024*1024,params={wet:0,tail:true,decaySeconds:8,preDelayMs:100};
 assert.ok(renderEstimate(a,a,{type:'reverb',params},retained,budgets.mobile)<budgets.mobile);
 assert.throws(()=>renderEstimate(a,a,{type:'reverb',params:{...params,wet:.5}},retained,budgets.mobile),/memory/);
});

test('project restore, backup and import account for retained editor and transfer copies',()=>{
 const MiB=1024*1024,limit=budgets.mobile;
 assert.ok(projectTransferEstimate(20*MiB,'restore',40*MiB,limit)<limit);
 assert.throws(()=>projectTransferEstimate(70*MiB,'restore',40*MiB,limit),/memory/);
 for(const op of ['backup','import']){
  assert.ok(projectTransferEstimate(10*MiB,op,40*MiB,limit)<limit);
  assert.throws(()=>projectTransferEstimate(40*MiB,op,40*MiB,limit),/memory/);
 }
 assert.ok(projectTransferEstimate(70*MiB,'backup',40*MiB,budgets.desktop)<budgets.desktop);
 assert.throws(()=>projectTransferEstimate(NaN,'restore',0,limit),/Invalid/);
});
