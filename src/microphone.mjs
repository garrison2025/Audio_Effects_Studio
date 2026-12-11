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

// Keep native audio setup cancellable after permission has been granted.
// Release the acquired stream immediately if the page leaves during setup.
export async function completeMicrophoneSetup(stream,signal,steps,{timeoutMs=5000}={}){
 let timer,onAbort,finished=false;
 try{
  if(signal?.aborted)throw Error('Microphone setup cancelled.');
  for(const step of steps){
   try{
    await Promise.race([Promise.resolve().then(()=>{if(signal?.aborted)throw Error('Microphone setup cancelled.');return step();}),new Promise((_,reject)=>{
     onAbort=()=>{releaseMicrophone(stream);reject(Error('Microphone setup cancelled.'));};
     signal?.addEventListener('abort',onAbort,{once:true});
     timer=setTimeout(()=>reject(Error('Microphone audio setup timed out. Try again or import a file.')),timeoutMs);
    })]);
   }finally{clearTimeout(timer);signal?.removeEventListener('abort',onAbort);}
  }
  if(signal?.aborted)throw Error('Microphone setup cancelled.');
  finished=true;
 }finally{if(!finished)releaseMicrophone(stream);}
}
