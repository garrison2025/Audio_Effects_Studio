// ZIP32 stored entries (no compression), original implementation. Bounded inputs.
const table=Uint32Array.from({length:256},(_,n)=>{for(let i=0;i<8;i++)n=(n&1)?(0xedb88320^(n>>>1)):(n>>>1);return n>>>0;});
export function crc32(bytes){let x=0xffffffff;for(const b of bytes)x=table[(x^b)&255]^(x>>>8);return (x^0xffffffff)>>>0;}
import {requireBudget,deviceBudget,ownedBytes} from './resource.mjs';
export function zipLayout(entries){
 if(!entries.length||entries.length>32)throw Error('ZIP entry count limit');
 let bytes=22,metadata=22;const enc=new TextEncoder();
 for(const e of entries){const name=enc.encode(e.name);if(name.length>512||!name.length||/[\\/]/.test(e.name)||e.name==='..'||!(e.data instanceof Uint8Array))throw Error('ZIP input exceeds budget');const header=76+2*name.length;bytes+=header+e.data.length;metadata+=header;}
 if(bytes>100*1024*1024)throw Error('ZIP input exceeds budget');return {bytes,metadata};
}
function zipParts(entries){let blocks=[],central=[],pos=0,cdSize=0;const enc=new TextEncoder();for(let e of entries){const name=enc.encode(e.name),data=e.data;let crc=crc32(data),h=new Uint8Array(30+name.length),v=new DataView(h.buffer);v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0x800,true);v.setUint16(12,0x21,true);v.setUint32(14,crc,true);v.setUint32(18,data.length,true);v.setUint32(22,data.length,true);v.setUint16(26,name.length,true);h.set(name,30);let c=new Uint8Array(46+name.length),d=new DataView(c.buffer);d.setUint32(0,0x02014b50,true);d.setUint16(4,20,true);d.setUint16(6,20,true);d.setUint16(8,0x800,true);d.setUint16(14,0x21,true);d.setUint32(16,crc,true);d.setUint32(20,data.length,true);d.setUint32(24,data.length,true);d.setUint16(28,name.length,true);d.setUint32(42,pos,true);c.set(name,46);blocks.push(h,data);central.push(c);pos+=h.length+data.length;cdSize+=c.length;}let end=new Uint8Array(22),v=new DataView(end.buffer);v.setUint32(0,0x06054b50,true);v.setUint16(8,entries.length,true);v.setUint16(10,entries.length,true);v.setUint32(12,cdSize,true);v.setUint32(16,pos,true);return [...blocks,...central,end];}
export function zipStore(entries){const {bytes}=zipLayout(entries);let out=new Uint8Array(bytes),offset=0;for(const part of zipParts(entries)){out.set(part,offset);offset+=part.length;}return out;}
// Blob snapshots the existing parts without an intermediate full-size ZIP array.
// Retained must include other live resources, excluding the entry backing buffers.
export function zipBlob(entries,{retained=0,limit=deviceBudget()}={}){
 const {bytes,metadata}=zipLayout(entries);
 requireBudget({input:ownedBytes(entries.map(e=>e.data)),retained,metadata,archive:bytes,overhead:8*1024*1024},limit);
 return new Blob(zipParts(entries),{type:'application/zip'});
}

