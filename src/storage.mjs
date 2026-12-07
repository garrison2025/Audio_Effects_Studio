const dbName='aes-local-preview';
async function db(){return await new Promise((ok,fail)=>{let r=indexedDB.open(dbName,1);r.onupgradeneeded=()=>r.result.createObjectStore('projects');r.onsuccess=()=>ok(r.result);r.onerror=()=>fail(r.error);});}
async function op(mode,fn){const d=await db();try{return await new Promise((ok,fail)=>{let t=d.transaction('projects',mode),r=fn(t.objectStore('projects')),value;r.onsuccess=()=>value=r.result;t.oncomplete=()=>ok(value);t.onerror=()=>fail(t.error);t.onabort=()=>fail(t.error||Error('Storage transaction aborted'));});}finally{d.close();}}
export const save=p=>op('readwrite',s=>s.put(p,'last'));
export const restore=()=>op('readonly',s=>s.get('last'));
export const clear=()=>op('readwrite',s=>s.delete('last'));
