import {analyzeAudio} from './analysis-tools.mjs';
self.onmessage=e=>{try{self.postMessage({result:analyzeAudio(e.data)});}catch(err){self.postMessage({error:String(err.message||err)});}};
