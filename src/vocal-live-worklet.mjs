import {LivePitchCore} from './vocal-live-core.mjs';
class VocalLiveProcessor extends AudioWorkletProcessor{
 constructor(options){super();this.core=new LivePitchCore(sampleRate,options.processorOptions?.params);this.frames=0;}
 process(inputs,outputs){const x=inputs[0]?.[0],y=outputs[0]?.[0];if(!y)return true;for(let i=0;i<y.length;i++)y[i]=this.core.processSample(x?.[i]||0);this.frames+=y.length;if(this.frames>=sampleRate/4){this.frames=0;this.port.postMessage({hz:this.core.hz,cents:this.core.cents,voiced:this.core.voiced,reason:this.core.reason});}return true;}
}
registerProcessor('aes-vocal-live',VocalLiveProcessor);
