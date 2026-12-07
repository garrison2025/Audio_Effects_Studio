// Local, bounded job queue. A captured recipe and format are never read from live UI.
export const MAX_RESULTS=48*1024*1024,MAX_JOBS=27;
const clone=x=>JSON.parse(JSON.stringify(x));
const safe=s=>String(s).replace(/[\\/:*?"<>|\u0000-\u001f]/g,'_').slice(0,60);
export function createBatch(files,variants,settings){
 if(!files.length||files.length>9||!variants.length||variants.length>3||files.length*variants.length>MAX_JOBS)throw Error('Batch limit: nine files, three versions per file.');
 if(!['wav','mp3'].includes(settings.format)||![16,24].includes(settings.depth)||![128,192,256,320].includes(settings.bitrate)||!['source','44100','48000'].includes(settings.rate)||!['source','mono','stereo'].includes(settings.channels))throw Error('Unsupported batch export settings');
 return files.flatMap((file,i)=>variants.map((v,j)=>({id:i*variants.length+j+1,file,variant:v.name,presetId:v.id,snapshot:clone(v.chain),settings:{...settings},name:String(i+1).padStart(2,'0')+'-'+String(j+1)+'-'+safe(file.name.replace(/\.[^.]+$/,''))+'-'+safe(v.name)+'.'+settings.format,status:'waiting',progress:0,error:'',data:null})));
}
export class BatchQueue{
 constructor(jobs,process,onChange=()=>{},budget=MAX_RESULTS){this.jobs=jobs;this.process=process;this.onChange=onChange;this.budget=budget;this.running=false;this.paused=false;this.active=null;this.controller=null;}
 get bytes(){return this.jobs.reduce((n,j)=>n+(j.data?.byteLength||0),0);}
 emit(){this.onChange(this);}
 pause(){this.paused=true;this.emit();}
 cancelCurrent(){this.controller?.abort();}
 cancelAll(){this.paused=true;for(const j of this.jobs)if(j.status==='waiting'){j.status='cancelled';j.error='Cancelled before start';}this.cancelCurrent();this.emit();}
 retry(id){if(this.running)throw Error('Pause or finish the queue before retrying.');const j=this.jobs.find(x=>x.id===id);if(!j||!['failed','cancelled'].includes(j.status))throw Error('Only failed or cancelled jobs can be retried.');j.status='waiting';j.error='';j.progress=0;this.emit();}
 release(id){const j=this.jobs.find(x=>x.id===id);if(j?.status==='done'){j.data=null;this.emit();}}
 async run(onlyId=null){if(this.running)return;this.running=true;this.paused=false;this.emit();try{
 for(const j of this.jobs){if(this.paused)break;if(j.status!=='waiting'||(onlyId!==null&&j.id!==onlyId))continue;
 this.active=j;const ctrl=new AbortController();this.controller=ctrl;j.status='running';j.progress=0;j.error='';this.emit();
 try{const data=await this.process(j,ctrl.signal,p=>{if(!ctrl.signal.aborted){j.progress=Math.min(99,Math.max(0,Math.round(p)));this.emit();}},()=>this.budget-this.bytes);
 if(ctrl.signal.aborted)throw Error('Cancelled');if(!(data instanceof Uint8Array)||!data.length)throw Error('No encoded output');if(this.bytes+data.length>this.budget)throw Error('Result budget reached. Download and release completed files, then retry.');j.data=data;j.status='done';j.progress=100;
 }catch(e){j.status=ctrl.signal.aborted?'cancelled':'failed';j.error=ctrl.signal.aborted?'Cancelled':String(e.message||e);}
 finally{this.active=null;this.controller=null;this.emit();}
 }
 }finally{this.running=false;this.emit();}}
}
