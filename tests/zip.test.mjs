import test from 'node:test';import assert from 'node:assert/strict';import {zipStore,crc32,zipBlob,zipLayout} from '../src/zip.mjs';test('CRC32 reference',()=>assert.equal(crc32(new TextEncoder().encode('123456789')),0xcbf43926));test('ZIP local and central records',()=>{const b=zipStore([{name:'a.txt',data:new Uint8Array([1,2,3])},{name:'b.txt',data:new Uint8Array([4])}]),v=new DataView(b.buffer);assert.equal(v.getUint32(0,true),0x04034b50);assert.equal(v.getUint32(b.length-22,true),0x06054b50);assert.equal(v.getUint16(b.length-12,true),2);const p=v.getUint32(b.length-6,true);assert.equal(v.getUint32(p,true),0x02014b50);assert.deepEqual([...b.subarray(35,38)],[1,2,3]);});
test('bounded Blob ZIP is byte-identical to contiguous archive, including UTF-8 names',async()=>{
 const entries=[{name:'音声.wav',data:new Uint8Array([0,1,2,255])},{name:'track.mp3',data:new Uint8Array([5,6])}];
 const expected=zipStore(entries),blob=zipBlob(entries);
 assert.equal(blob.type,'application/zip');assert.equal(zipLayout(entries).bytes,expected.length);
 assert.equal(blob.size,expected.length);assert.deepEqual(new Uint8Array(await blob.arrayBuffer()),expected);
 entries[0].data.fill(9);assert.deepEqual(new Uint8Array(await blob.arrayBuffer()),expected);
});
test('ZIP preflight rejects over-budget retained assets before archive assembly',()=>{
 const entries=[{name:'a.wav',data:new Uint8Array(1024)}],limit=128*1024*1024;
 assert.throws(()=>zipBlob(entries,{retained:110*1024*1024,limit}),/working memory/);
 assert.ok(zipBlob(entries,{retained:1024,limit}).size>1024);
 for(const name of ['','..','a/b','a\\b','x'.repeat(513)])assert.throws(()=>zipBlob([{name,data:new Uint8Array(1)}]),/ZIP input/);
});
