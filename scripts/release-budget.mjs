import {readdir,lstat} from 'node:fs/promises';
import {join,relative,sep} from 'node:path';
export const LIMITS=Object.freeze({staticBytes:25*1024*1024,initialGzip:250*1024,lcpMs:2500,cls:.1,interactionProxyMs:200});
// Use uncompressed bytes for every deployed file, including vendor archives,
// icons, pages, service-worker and other root files; never follow symlinks.
export async function staticBudget(root,{limit=LIMITS.staticBytes}={}){
 const files=[],invalid=[];
 const walk=async dir=>{for(const ent of await readdir(dir,{withFileTypes:true})){const path=join(dir,ent.name),name=relative(root,path).split(sep).join('/');if(ent.isSymbolicLink()){invalid.push({path:name,reason:'symlink'});continue;}if(ent.isDirectory()){await walk(path);continue;}const st=await lstat(path);if(!st.isFile()){invalid.push({path:name,reason:'not a regular file'});continue;}files.push({path:name,bytes:st.size});}};
 await walk(root);files.sort((a,b)=>b.bytes-a.bytes||a.path.localeCompare(b.path));
 const oversized=files.filter(f=>f.bytes>limit);
 return {scope:'all dist regular files; raw bytes, not compressed transfer',limitBytes:limit,fileCount:files.length,totalBytes:files.reduce((n,f)=>n+f.bytes,0),largest:files.slice(0,15),oversized,invalid,pass:files.length>0&&!oversized.length&&!invalid.length};
}
export function assessLabSummary(summary){
 const failures=[],diagnostics=[];
 for(const s of summary){const prefix=s.width+'px';if(!Number.isFinite(s.lcpMedianMs)||s.lcpMedianMs<=0||s.lcpMedianMs>LIMITS.lcpMs)failures.push(prefix+' LCP median target');if(!Number.isFinite(s.clsMax)||s.clsMax<0||s.clsMax>LIMITS.cls)failures.push(prefix+' CLS target');if(!Number.isFinite(s.initialJsGzipMax)||s.initialJsGzipMax>LIMITS.initialGzip)failures.push(prefix+' initial JS budget');if(s.interactionProxyMaxMs===null)diagnostics.push(prefix+' click proxy UNMEASURED');else if(!Number.isFinite(s.interactionProxyMaxMs)||s.interactionProxyMaxMs>LIMITS.interactionProxyMs)diagnostics.push(prefix+' click proxy target missed; inspect interaction trace, not field INP');}
 if(summary.length!==2||new Set(summary.map(s=>s.width)).size!==2||!summary.some(s=>s.width===390)||!summary.some(s=>s.width===1440))failures.push('Missing expected mobile/desktop lab samples');
 return {scope:'Synthetic lab targets only; no field p75 or real INP claim',pass:!failures.length,failures,diagnostics};
}
