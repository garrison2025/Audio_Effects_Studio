import {pitchTempo} from './dsp.mjs';
import {partitionedReverb} from './convolution.mjs';
import {correctVocal} from './vocal.mjs';
self.onmessage=e=>{try{let {audio,rate,mode,semitones,quality,operation,params}=e.data,a=operation==='vocal'?correctVocal(audio,params):operation==='reverb'?partitionedReverb(audio,params):pitchTempo(audio,rate,mode,semitones,quality);self.postMessage({audio:a},a.channels.map(c=>c.buffer));}catch(error){self.postMessage({error:String(error.message||error)});}};