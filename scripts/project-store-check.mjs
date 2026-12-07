import {spawn} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {mkdir,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';

const {chromium}=await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE).href);
const base='http://127.0.0.1:4189';
const server=spawn(process.execPath,['scripts/serve.mjs'],{stdio:'ignore',env:{...process.env,PORT:'4189'}});
const report={scope:'Synthetic audio only; real Chromium IndexedDB across two independent tabs, optimistic revision conflict, deletion guard and metadata-only BroadcastChannel.',checks:[]};
let browser,context,p1,p2;
const pass=(name,details={})=>{report.checks.push({name,status:'PASS',...details});console.log('PROJECT STORE',name,'PASS',JSON.stringify(details));};
async function poll(label,fn,ms=15000){const end=Date.now()+ms;let last;while(Date.now()<end){try{last=await fn();if(last)return last;}catch(e){last=String(e.message);}await new Promise(r=>setTimeout(r,100));}throw Error(label+' timed out: '+String(last));}
const attach=p=>p.evaluate(async()=>{window.__aesStorage=await import('/assets/storage.mjs');window.__aesMessages=[];window.__aesChannel=new BroadcastChannel('aes-project-revisions');window.__aesChannel.onmessage=e=>window.__aesMessages.push(e.data);return true;});
const fixture=(name,offset=0)=>({schemaVersion:2,name,label:'Synthetic local fixture',slug:'slowed-reverb',original:{sampleRate:44100,channels:[Float32Array.from({length:4096},(_,i)=>.1*Math.sin((i+offset)*2*Math.PI*440/44100))]},rawFile:null,chain:[],selection:{start:0,end:4096},settings:{},mode:'studio'});
try{
 for(let i=0;i<40;i++){try{if((await fetch(base)).ok)break;}catch{}await new Promise(r=>setTimeout(r,250));}
 browser=await chromium.launch({headless:true,channel:'chrome',args:['--no-sandbox']});
 context=await browser.newContext({serviceWorkers:'block'});
 p1=await context.newPage();p2=await context.newPage();
 await p1.goto(base);await p2.goto(base);await attach(p1);await attach(p2);
 const first=await p1.evaluate(async p=>window.__aesStorage.save(p),fixture('Two-tab source project'));
 assert.equal(first.revision,1);assert.equal(first.conflict,false);
 await poll('metadata-only cross-tab notification',()=>p2.evaluate(()=>window.__aesMessages.length>0));
 const messages=await p2.evaluate(()=>window.__aesMessages);
 assert.ok(messages.length>0);
 assert.ok(messages.every(m=>JSON.stringify(m)==='{"type":"library-changed"}'),'BroadcastChannel leaked project metadata or content');
 pass('cross-tab notifications carry no project data',{messages:messages.length,shape:Object.keys(messages[0])});
 const restored=await p2.evaluate(async id=>{const p=await window.__aesStorage.restore(id);const a=p.original.channels[0];return {name:p.name,revision:p.revision,frames:a.length,sampleRate:p.original.sampleRate,first:a[0]};},first.id);
 assert.deepEqual(restored,{name:'Two-tab source project',revision:1,frames:4096,sampleRate:44100,first:0});
 pass('save and restore across independent tabs',{id:first.id,frames:restored.frames});
 const update=await p1.evaluate(async ({id,revision,p})=>window.__aesStorage.save(p,{id,revision}),{id:first.id,revision:1,p:fixture('Revision two',4)});
 assert.equal(update.id,first.id);assert.equal(update.revision,2);assert.equal(update.conflict,false);
 pass('revision compare-and-swap update',{revision:update.revision});
 const races=await Promise.all([
  p1.evaluate(async ({id,revision,p})=>window.__aesStorage.save(p,{id,revision}),{id:first.id,revision:2,p:fixture('Concurrent tab A',8)}),
  p2.evaluate(async ({id,revision,p})=>window.__aesStorage.save(p,{id,revision}),{id:first.id,revision:2,p:fixture('Concurrent tab B',12)})
 ]);
 assert.equal(races.filter(x=>!x.conflict&&x.id===first.id&&x.revision===3).length,1,'Exactly one writer must win original revision');
 assert.equal(races.filter(x=>x.conflict&&x.id!==first.id&&x.revision===1).length,1,'Losing writer must become a separate conflict copy');
 const rows=await p1.evaluate(()=>window.__aesStorage.list());
 assert.equal(rows.length,2);const original=rows.find(x=>x.id===first.id),copy=rows.find(x=>x.id!==first.id);
 assert.equal(original.revision,3);assert.match(copy.name,/\(conflict copy\)$/);
 pass('concurrent writes preserve both versions',{originalRevision:original.revision,conflictCopy:copy.name});
 const stale=await p2.evaluate(async ({id,revision})=>{try{await window.__aesStorage.remove(id,revision);return 'unexpected deletion';}catch(e){return e.message;}},{id:first.id,revision:2});
 assert.match(stale,/changed in another tab/i);
 assert.equal((await p1.evaluate(()=>window.__aesStorage.list())).length,2);
 pass('stale revision cannot delete newer project',{message:stale});
 await p1.evaluate(async ({id,revision})=>window.__aesStorage.remove(id,revision),{id:copy.id,revision:copy.revision});
 await p1.evaluate(async ({id,revision})=>window.__aesStorage.remove(id,revision),{id:original.id,revision:original.revision});
 assert.equal((await p2.evaluate(()=>window.__aesStorage.list())).length,0);
 pass('revision-checked deletion removes selected projects only');
 const invalid=await p1.evaluate(async()=>{try{await window.__aesStorage.save({schemaVersion:99});return 'unexpected save';}catch(e){return e.message;}});
 assert.notEqual(invalid,'unexpected save');assert.equal((await p1.evaluate(()=>window.__aesStorage.list())).length,0);
 pass('invalid schema rejected without catalog mutation',{message:invalid});
 const recipe=await p1.evaluate(async p=>window.__aesStorage.save(p),{...fixture('Recipe-only'),original:null,rawFile:null,selection:null,label:'Recipe only'});
 const recipeRestored=await p2.evaluate(async id=>{const p=await window.__aesStorage.restore(id);return {name:p.name,hasAudio:!!p.original,chain:p.chain.length};},recipe.id);
 assert.deepEqual(recipeRestored,{name:'Recipe-only',hasAudio:false,chain:0});
 await p1.evaluate(()=>window.__aesStorage.clear());assert.equal((await p2.evaluate(()=>window.__aesStorage.list())).length,0);
 pass('recipe-only persistence and clear all',{id:recipe.id});
 await p1.evaluate(()=>{window.__aesChannel.close();});await p2.evaluate(()=>{window.__aesChannel.close();});
 assert.equal(report.checks.length,8);
 console.log('PROJECT STORE SUMMARY',report.checks.length+'/8');
}finally{
 try{await p1?.evaluate(()=>window.__aesStorage?.clear());}catch{}
 await browser?.close();server.kill();await mkdir('qa-project-store',{recursive:true});await writeFile('qa-project-store/report.json',JSON.stringify(report,null,2));
}
