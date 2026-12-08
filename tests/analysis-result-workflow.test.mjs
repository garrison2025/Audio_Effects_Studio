import test from 'node:test';
import assert from 'node:assert/strict';
import {sortAnalysisRows,beatTimesCSV,openKey} from '../src/analysis-tools.mjs';
test('batch sort keeps unknown and failed values last in both directions',()=>{
 const rows=[{name:'a',beat:{bpm:128,confidence:.8},confirmed:129},{name:'b',beat:{bpm:50,confidence:.1}},{name:'c',beat:{bpm:100,confidence:.8},confirmed:101},{name:'d',error:'corrupt'}];
 assert.deepEqual(sortAnalysisRows(rows,'bpm').map(x=>x.name),['c','a','b','d']);
 assert.deepEqual(sortAnalysisRows(rows,'bpm',true).map(x=>x.name),['a','c','b','d']);
 assert.deepEqual(sortAnalysisRows(rows,'confirmed').map(x=>x.name),['c','a','b','d']);
 assert.deepEqual(rows.map(x=>x.name),['a','b','c','d']);
});
test('estimated beat CSV labels values and protects formula-like filenames',()=>{
 const csv=beatTimesCSV('=unsafe.wav','Original',{beatTimes:[.25,.75,1.25,NaN],analyzedSeconds:2,confidence:.8});
 assert.match(csv,/estimated_beat_index,time_seconds,analyzed_seconds,tempo_correlation/);
 assert.ok(csv.includes('"\'=unsafe.wav","Original","1","0.250000","2","0.8"'));
 assert.equal(csv.split('\r\n').length,4);
 assert.ok(!csv.includes('NaN'));
});

test('all 24 Camelot keys map to unique Open Key codes with correct wrap and mode',()=>{const major=['6d','7d','8d','9d','10d','11d','12d','1d','2d','3d','4d','5d'];assert.deepEqual(major.map((_,i)=>openKey((i+1)+'B')),major);assert.deepEqual(major.map((_,i)=>openKey((i+1)+'A')),major.map(k=>k.replace('d','m')));for(const bad of ['0A','13B','1C','',null])assert.equal(openKey(bad),'');});
