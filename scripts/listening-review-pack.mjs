// Reproducible audition material, not a substitute for human listening.
import {pathToFileURL} from 'node:url';
import {spawn} from 'node:child_process';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import {createHash,randomInt} from 'node:crypto';
import assert from 'node:assert/strict';
const {chromium}=await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE).href);
const base='http://127.0.0.1:4182',server=spawn(process.execPath,['scripts/serve.mjs'],{stdio:'ignore',env:{...process.env,PORT:'4182'}}),root='qa-listening';
const sha=b=>createHash('sha256').update(b).digest('hex');
let browser;
try{
  await mkdir(root+'/clips',{recursive:true});
  let ready=false;
  for(let i=0;i<40;i++){try{if((await fetch(base)).ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,250));}
  assert.ok(ready,'QA server unavailable');
  browser=await chromium.launch({headless:true,channel:'chrome',args:['--no-sandbox']});
  const context=await browser.newContext({serviceWorkers:'block'}),page=await context.newPage();
  await context.route('**/*',r=>r.request().url().startsWith(base)||r.request().url().startsWith('blob:')?r.continue():r.abort());
  await page.goto(base);
  const presets=await page.evaluate(async()=>{const {presets}=await import('/assets/presets.mjs');return presets.map(p=>({id:p.id,name:p.name,category:p.category,chain:p.chain}));});
  assert.equal(presets.length,54);
  const rows=[],key=[],real=process.env.REAL_RECORDINGS==='true',sources=real?JSON.parse(await readFile('qa-recording-sources/sources.json','utf8')):[];if(real){assert.equal(sources.length,3);await writeFile(root+'/ATTRIBUTION.txt',await readFile('qa-recording-sources/ATTRIBUTION.txt'));await writeFile(root+'/sources.json',JSON.stringify(sources,null,2));}
  for(const [i,preset] of presets.entries()){
    const selected=real?sources[i%sources.length]:null,input=selected?(await readFile(selected.excerptFile)).toString('base64'):null;
    const rendered=await page.evaluate(async ({chain,input})=>{
      const D=await import('/assets/dsp.mjs'),{render}=await import('/assets/engine.mjs');
      let source;if(input){const bytes=Uint8Array.from(atob(input),c=>c.charCodeAt(0)),ctx=new AudioContext({sampleRate:32000});try{const b=await ctx.decodeAudioData(bytes.buffer);source=D.pcm(b.sampleRate,Array.from({length:b.numberOfChannels},(_,i)=>b.getChannelData(i).slice()));}finally{await ctx.close();}}else source=D.demo(32000,6);const output=await render(source,chain,new AbortController().signal);
      const measure=a=>{let sum=0,n=0;for(const c of a.channels)for(const x of c){sum+=x*x;n++;}return {peak:D.peak(a),rms:Math.sqrt(sum/n),seconds:D.size(a)/a.sampleRate,channels:a.channels.length};};
      const a=measure(source),b=measure(output);
      if(!(a.rms>0&&b.rms>0&&Number.isFinite(a.peak)&&Number.isFinite(b.peak)))throw Error('Unexpected silent or invalid audition');
      // Full-clip RMS matching, attenuation only; no LUFS or true-peak claim.
      const target=Math.min(.05,a.rms,b.rms,.8*a.rms/a.peak,.8*b.rms/b.peak);
      const encode=x=>{const bytes=new Uint8Array(D.wav(x,16));let str='';for(let j=0;j<bytes.length;j+=8192)str+=String.fromCharCode(...bytes.subarray(j,j+8192));return btoa(str);};
      return {source:encode(D.scale(source,target/a.rms)),effect:encode(D.scale(output,target/b.rms)),sourceRaw:a,effectRaw:b,matchedRms:target};
    },{chain:preset.chain,input});
    const id='pair-'+String(i+1).padStart(2,'0'),flip=randomInt(2)===1,source=Buffer.from(rendered.source,'base64'),effect=Buffer.from(rendered.effect,'base64');
    for(const b of [source,effect])assert.equal(b.toString('ascii',0,4),'RIFF');
    await writeFile(root+'/clips/'+id+'-A.wav',flip?effect:source);
    await writeFile(root+'/clips/'+id+'-B.wav',flip?source:effect);
    rows.push({id,sourceId:selected?.id||'synthetic',A:sha(flip?effect:source),B:sha(flip?source:effect),matchedRms:rendered.matchedRms});
    key.push({id,sourceId:selected?.id||'synthetic',preset:preset.id,name:preset.name,category:preset.category,effect:flip?'A':'B',sourceRaw:rendered.sourceRaw,effectRaw:rendered.effectRaw,chain:preset.chain});
    console.log('AUDITION GENERATED',id,preset.id,rendered.effectRaw.seconds);
  }
  await writeFile(root+'/manifest.json',JSON.stringify({commit:process.env.GITHUB_SHA||null,browser:browser.version(),source:real?'Three attributed real recording excerpts; 54 pairs rotate between piano, percussion and spoken voice':'Original procedural D.demo(32000,6), not human speech or recorded music',method:'Full-clip RMS matched by attenuation, PCM16 WAV; randomized pair labels. No perceptual loudness claim.',rows},null,2));
  await writeFile(root+'/answer-key.json',JSON.stringify(key,null,2));
  await writeFile(root+'/review.csv','pair,reviewer,device,preferred_A_B_equal,clicks,warble,transient_damage,stereo_or_tail_problem,acceptable_yes_no,notes\n'+rows.map(r=>r.id+',,,,,,,,,').join('\n')+'\n');
  await writeFile(root+'/README.txt','Listen at a conservative volume with headphones. Review clips without opening answer-key.json. Use review.csv; report audible artifacts and accept/reject. Unblind after recording results and judge whether the intended effect is appropriate. Duration or effect differences may be audible, so this is label-blinded, not proof of perceptual blindness. Check manifest sourceId and attribution for actual recordings versus synthetic fixtures. These are not a complete musical corpus: isolated sung vocal, stereo music, native Safari/mobile and qualified human listening remain mandatory. No subjective PASS is produced.\n');
  console.log('Generated '+rows.length+' label-blinded A/B pairs; HUMAN_REVIEW_PENDING');
}finally{await browser?.close();server.kill();}
