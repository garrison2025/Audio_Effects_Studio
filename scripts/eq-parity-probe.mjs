// Runs inside actual browser contexts; no simulated filter response.
export async function eqParityProbe(){
 const D=await import('/assets/dsp.mjs'),E=await import('/assets/engine.mjs'),rows=[];
 const rms=(v,start,end)=>{let sum=0;for(let i=start;i<end;i++)sum+=v[i]*v[i];return Math.sqrt(sum/(end-start));};
 for(const sr of [44100,48000]){
  const a=D.pcm(sr,[Float32Array.from({length:sr*2},(_,i)=>.12*Math.sin(2*Math.PI*1000*i/sr)),Float32Array.from({length:sr*2},(_,i)=>.08*Math.sin(2*Math.PI*1000*i/sr+.5))]);
  const band={type:'peaking',frequencyHz:1000,Q:1,gainDb:0},boost={...band,gainDb:6},disabled={...band,gainDb:18,enabled:false};
  const c=new OfflineAudioContext(2,D.size(a),sr),s=c.createBufferSource();s.buffer=E.toBuffer(c,a);
  const g=E.createEQGraph(c,s,[band,disabled]);if(g.nodes.length!==1)throw Error('Bypass did not preserve topology');
  E.scheduleEQBand(g.nodes[0],boost,.5,sr);
  let typeRejected=false;try{E.scheduleEQBand(g.nodes[0],{...band,type:'lowpass'},1,sr);}catch{typeRejected=true;}
  g.tail.connect(c.destination);s.start();const dynamic=await c.startRendering();
  const exact=await E.render(a,[{type:'eq',enabled:true,params:{bands:[boost,disabled]}}],new AbortController().signal);
  const bypass=await E.render(a,[{type:'eq',enabled:true,params:{bands:[disabled]}}],new AbortController().signal);
  for(let ch=0;ch<2;ch++){
   const d=dynamic.getChannelData(ch),x=a.channels[ch],y=exact.channels[ch],start=sr,end=sr*2;let peakError=0,energy=0;
   for(let i=start;i<end;i++){let e=d[i]-y[i];peakError=Math.max(peakError,Math.abs(e));energy+=e*e;}
   rows.push({rate:sr,channel:ch,initialRatio:rms(d,Math.floor(sr*.15),Math.floor(sr*.4))/rms(x,Math.floor(sr*.15),Math.floor(sr*.4)),settledRatio:rms(d,start,end)/rms(x,start,end),peakError,rmsError:Math.sqrt(energy/(end-start)),bypassIdentity:bypass===a,typeRejected});
  }
 }
 return rows;
}
export function verifyEQParity(rows){
 if(rows.length!==4)throw Error('Expected four rate/channel rows');
 for(const r of rows)if(Math.abs(r.initialRatio-1)>.002||Math.abs(r.settledRatio-10**(.3))>.01||r.peakError>.0005||r.rmsError>.0001||!r.bypassIdentity||!r.typeRejected)throw Error('EQ parity failed '+JSON.stringify(r));
 return rows;
}
