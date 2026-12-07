// Explicit, bounded local microphone permission. Native permission prompts
// cannot be dismissed programmatically; a late stream must never be retained.
export function releaseMicrophone(stream){try{for(const t of stream?.getTracks?.()||[])try{t.stop();}catch{}}catch{}}
export function microphoneError(e){switch(e?.name){case 'NotAllowedError':case 'PermissionDeniedError':case 'SecurityError':return 'Microphone permission denied. You can still import and process audio files.';case 'NotFoundError':case 'DevicesNotFoundError':return 'No microphone was found. Import an audio file instead.';case 'NotReadableError':case 'TrackStartError':return 'Microphone is busy or unavailable. Import an audio file instead.';default:return e?.message||'Microphone unavailable. File processing remains available.';}}
export function requestMicrophone(devices,constraints,{timeoutMs=30000,signal}={}){
 if(typeof devices?.getUserMedia!=='function')return Promise.reject(Error('Microphone capture is not supported in this browser. Import an audio file instead.'));
 return new Promise((resolve,reject)=>{let done=false,timer;const cleanup=()=>{clearTimeout(timer);signal?.removeEventListener('abort',abort);},fail=e=>{if(done)return;done=true;cleanup();reject(e);},abort=()=>fail(Error('Microphone request cancelled. File processing remains available.'));
 if(signal?.aborted){abort();return;}signal?.addEventListener('abort',abort,{once:true});timer=setTimeout(()=>fail(Error('Microphone permission request timed out. Dismiss the browser prompt and try again, or import a file.')),timeoutMs);
 try{Promise.resolve(devices.getUserMedia(constraints)).then(stream=>{if(done){releaseMicrophone(stream);return;}done=true;cleanup();resolve(stream);},fail);}catch(e){fail(e);}
 });
}
