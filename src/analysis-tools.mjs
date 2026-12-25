import {bpm,key,size} from './dsp.mjs';
export function analyzeAudio(a){const beat=bpm(a),tonal=key(a);return {beat,tonal,duration:size(a)/a.sampleRate};}
export function csvCell(v){let s=String(v??'');if(/^[=+@\-\t\r\n]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';}
export function tempoValue(beat){if(!beat)return null;const v=Number.isFinite(beat.exactBpm)?beat.exactBpm:beat.bpm;return Number.isFinite(v)&&v>0?v:null;}
export function formatBpm(beat){const v=tempoValue(beat);if(v===null)return '';return Number.isInteger(v)?String(v):v.toFixed(1);}
export function analysisCSV(rows){return ['file,version,BPM,confirmed_BPM,correlation,key,Camelot,key_confidence,error',...rows.map(r=>[r.name,r.version,tempoValue(r.beat)??'',r.confirmed,r.beat?.confidence,r.tonal?.key,r.tonal?.camelot,r.tonal?.confidence,r.error].map(csvCell).join(','))].join('\r\n');}
// Open Key uses C major = 1d / A minor = 1m, Camelot 8B / 8A.
export function openKey(code){const m=/^(1[0-2]|[1-9])([AB])$/.exec(code||'');return m?((Number(m[1])+4)%12+1)+(m[2]==='A'?'m':'d'):'';}
export function camelotNeighbors(code){const m=/^(1[0-2]|[1-9])([AB])$/.exec(code||'');if(!m)return [];let n=+m[1],letter=m[2];return [((n+10)%12+1)+letter,(n%12+1)+letter,n+(letter==='A'?'B':'A')];}
export function workerAnalysis(a,signal){if(signal?.aborted)return Promise.reject(Error('Cancelled'));return new Promise((resolve,reject)=>{let w=new Worker(new URL('./analysis-worker.mjs',import.meta.url),{type:'module'});const cleanup=()=>{signal?.removeEventListener('abort',abort);w.terminate();},abort=()=>{cleanup();reject(Error('Cancelled'));};signal?.addEventListener('abort',abort,{once:true});w.onmessage=e=>{cleanup();e.data.error?reject(Error(e.data.error)):resolve(e.data.result);};w.onerror=e=>{cleanup();reject(Error(e.message||'Analysis failed'));};try{w.postMessage(a);}catch(e){cleanup();reject(e);}});}

export function beatTimesCSV(name,version,beat){
 return ['file,version,estimated_beat_index,time_seconds,analyzed_seconds,tempo_correlation',...(beat.beatTimes||[]).filter(Number.isFinite).map((t,i)=>[name,version,i+1,t.toFixed(6),beat.analyzedSeconds,beat.confidence].map(csvCell).join(','))].join('\r\n');
}
export function sortAnalysisRows(rows,key='name',descending=false){
 const val=r=>key==='bpm'?(r.beat?.confidence>=.22?tempoValue(r.beat):null):key==='key'?(r.tonal?.confidence>.12?r.tonal.key:null):key==='confirmed'?(r.confirmed||null):key==='duration'?r.duration:r.name;
 return [...rows].sort((a,b)=>{const x=val(a),y=val(b),missing=v=>v===null||v===undefined||v==='';if(missing(x)||missing(y))return Number(missing(x))-Number(missing(y));return (descending?-1:1)*(typeof x==='number'&&typeof y==='number'?x-y:String(x).localeCompare(String(y),'en',{numeric:true,sensitivity:'base'}));});
}

/** Candidate beat levels are alternatives, not independent detections. */
export function tempoOptions(beat){
 const base=tempoValue(beat);
 if(base===null||!(beat.confidence>=.22))return [];
 const round1=v=>Number(v.toFixed(1));
 return [{label:'Half',value:round1(base/2)},{label:'Detected',value:round1(base)},{label:'Double',value:round1(base*2)}].filter(o=>o.value>=30&&o.value<=300);
}
/** Peak envelope for precisely the analyzed prefix; no transient-skipping stride. */
export function beatEnvelope(a,seconds,columns=900){
 if(!Number.isFinite(seconds)||seconds<=0||!Number.isInteger(columns)||columns<1||columns>2000||!a?.channels?.length)return [];
 const n=Math.min(size(a),Math.floor(seconds*a.sampleRate));if(n<1)return [];
 const values=new Float32Array(columns);
 for(let x=0;x<columns;x++){
  const start=Math.min(n-1,Math.floor(x*n/columns)),end=Math.min(n,Math.max(start+1,Math.floor((x+1)*n/columns)));
  let p=0;
  for(const c of a.channels)for(let i=start;i<end;i++){const v=Math.abs(c[i]);if(Number.isFinite(v))p=Math.max(p,v);}
  values[x]=Math.min(1,p);
 }
 return values;
}
