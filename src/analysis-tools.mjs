import {bpm,key,size} from './dsp.mjs';
export function analyzeAudio(a){const beat=bpm(a),tonal=key(a);return {beat,tonal,duration:size(a)/a.sampleRate};}
export function csvCell(v){let s=String(v??'');if(/^[=+@\-\t\r\n]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';}
export function analysisCSV(rows){return ['file,version,BPM,confirmed_BPM,correlation,key,Camelot,key_confidence,error',...rows.map(r=>[r.name,r.version,r.beat?.bpm,r.confirmed,r.beat?.confidence,r.tonal?.key,r.tonal?.camelot,r.tonal?.confidence,r.error].map(csvCell).join(','))].join('\r\n');}
// Open Key uses C major = 1d / A minor = 1m, Camelot 8B / 8A.
export function openKey(code){const m=/^(1[0-2]|[1-9])([AB])$/.exec(code||'');return m?((Number(m[1])+4)%12+1)+(m[2]==='A'?'m':'d'):'';}
export function camelotNeighbors(code){const m=/^(1[0-2]|[1-9])([AB])$/.exec(code||'');if(!m)return [];let n=+m[1],letter=m[2];return [((n+10)%12+1)+letter,(n%12+1)+letter,n+(letter==='A'?'B':'A')];}
export function workerAnalysis(a,signal){if(signal?.aborted)return Promise.reject(Error('Cancelled'));return new Promise((resolve,reject)=>{let w=new Worker(new URL('./analysis-worker.mjs',import.meta.url),{type:'module'});const cleanup=()=>{signal?.removeEventListener('abort',abort);w.terminate();},abort=()=>{cleanup();reject(Error('Cancelled'));};signal?.addEventListener('abort',abort,{once:true});w.onmessage=e=>{cleanup();e.data.error?reject(Error(e.data.error)):resolve(e.data.result);};w.onerror=e=>{cleanup();reject(Error(e.message||'Analysis failed'));};try{w.postMessage(a);}catch(e){cleanup();reject(e);}});}

export function beatTimesCSV(name,version,beat){
 return ['file,version,estimated_beat_index,time_seconds,analyzed_seconds,tempo_correlation',...(beat.beatTimes||[]).filter(Number.isFinite).map((t,i)=>[name,version,i+1,t.toFixed(6),beat.analyzedSeconds,beat.confidence].map(csvCell).join(','))].join('\r\n');
}
export function sortAnalysisRows(rows,key='name',descending=false){
 const val=r=>key==='bpm'?(r.beat?.confidence>=.22?r.beat.bpm:null):key==='key'?(r.tonal?.confidence>.12?r.tonal.key:null):key==='confirmed'?(r.confirmed||null):key==='duration'?r.duration:r.name;
 return [...rows].sort((a,b)=>{const x=val(a),y=val(b),missing=v=>v===null||v===undefined||v==='';if(missing(x)||missing(y))return Number(missing(x))-Number(missing(y));return (descending?-1:1)*(typeof x==='number'&&typeof y==='number'?x-y:String(x).localeCompare(String(y),'en',{numeric:true,sensitivity:'base'}));});
}
