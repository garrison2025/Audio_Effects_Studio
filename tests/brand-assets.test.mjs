import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {inflateSync} from 'node:zlib';
import {brandFiles,brandSvg,writeBrandAssets} from '../scripts/brand-assets.mjs';
function readPng(b){assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');const w=b.readUInt32BE(16),h=b.readUInt32BE(20);assert.equal(b[24],8);assert.equal(b[25],6);const data=[];for(let i=8;i<b.length;){let n=b.readUInt32BE(i),type=b.toString('ascii',i+4,i+8);if(type==='IDAT')data.push(b.subarray(i+8,i+8+n));i+=12+n;}const p=inflateSync(Buffer.concat(data)),stride=w*4+1;assert.equal(p.length,stride*h);for(let y=0;y<h;y++)assert.equal(p[y*stride],0);return {w,h,pixel:(x,y)=>[...p.subarray(y*stride+1+x*4,y*stride+5+x*4)]};}
test('Echo Trace brand generates valid PNG dimensions, square maskable background and same source SVG',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'aes-brand-'));
 try{
  await writeBrandAssets(dir);
  assert.equal(await readFile(join(dir,'logo.svg'),'utf8'),brandSvg);
  assert.equal(await readFile(new URL('../public/logo.svg',import.meta.url),'utf8'),brandSvg);
  assert.equal(brandFiles.length,6);
  const sizes={'icon-192.png':[192,192],'icon-512.png':[512,512],'icon-maskable-512.png':[512,512],'apple-touch-icon.png':[180,180],'social-card.png':[1200,630]};
  for(const [name,[w,h]] of Object.entries(sizes)){const b=await readFile(join(dir,name)),p=readPng(b);assert.deepEqual([p.w,p.h],[w,h]);assert.ok(b.length<200000);if(name==='icon-maskable-512.png'){assert.deepEqual(p.pixel(0,0),[41,35,44,255]);assert.deepEqual(p.pixel(511,511),[41,35,44,255]);for(let y=0;y<h;y+=2)for(let x=0;x<w;x+=2){const rgba=p.pixel(x,y);assert.equal(rgba[3],255);if(Math.hypot(x-255.5,y-255.5)>204.8)assert.deepEqual(rgba,[41,35,44,255]);}}else if(name!=='social-card.png')assert.equal(p.pixel(0,0)[3],0);}
  const first=await readFile(join(dir,'icon-192.png'));await writeBrandAssets(dir);assert.deepEqual(await readFile(join(dir,'icon-192.png')),first);
 }finally{await rm(dir,{recursive:true,force:true});}
});
