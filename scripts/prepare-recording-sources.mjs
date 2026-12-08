// QA-only external recordings. Never imported by the production application.
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const cc0='https://creativecommons.org/publicdomain/zero/1.0/';
const sources=[
 {id:'piano',file:'Study2.ogg',title:'Studies for Piano',author:'Richard Kearns',license:'CC BY 3.0',licenseUrl:'https://creativecommons.org/licenses/by/3.0/',revision:953773289,excerptStart:8},
 {id:'percussion',file:'Djembe_accompaniment.ogg',title:'Djembe accompaniment',author:'Michi Henning',license:'CC0 1.0',licenseUrl:cc0,revision:1207231227,expectedBytes:232896,excerptStart:1},
 {id:'speech',file:'Joris_Luyendijk_-_voice_-_en.flac',title:'Joris Luyendijk - voice - en',author:'Vera de Kok',license:'CC0 1.0',licenseUrl:cc0,excerptStart:2}
];
const sha=(b,algorithm='sha256')=>createHash(algorithm).update(b).digest('hex');
const root='qa-recording-sources';
await mkdir(root,{recursive:true});
const records=[];
for(const s of sources){
 const encoded=encodeURIComponent(s.file),hash=sha(s.file,'md5'),url='https://upload.wikimedia.org/wikipedia/commons/'+hash[0]+'/'+hash.slice(0,2)+'/'+encoded;
 const original=root+'/'+s.id+'.'+s.file.split('.').pop(),excerpt=root+'/'+s.id+'.wav';
 execFileSync('curl',['--fail','--silent','--show-error','--location','--proto','=https','--max-redirs','3','--max-time','60','--max-filesize','8388608','--user-agent','AudioEffectsStudioQA/1.0 (https://github.com/garrison2025/Audio_Effects_Studio)','--output',original,url],{timeout:70000,stdio:'inherit'});
 const bytes=await readFile(original);if(s.expectedBytes)assert.equal(bytes.length,s.expectedBytes);
 const probe=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-show_format','-of','json',original],{encoding:'utf8',timeout:15000}));
 const stream=probe.streams.find(x=>x.codec_type==='audio');assert.ok(stream);assert.ok([1,2].includes(stream.channels));assert.ok(Number(probe.format.duration)>=s.excerptStart+6);
 const tags={...probe.format.tags,...stream.tags};assert.ok(!Object.entries(tags).some(([k,v])=>/copyright|license/i.test(k)&&/all rights reserved|noncommercial|no derivatives|cc.by.nc|cc.by.nd/i.test(String(v))), 'Conflicting copyright metadata: '+s.id);
 execFileSync('ffmpeg',['-nostdin','-v','error','-xerror','-y','-ss',String(s.excerptStart),'-i',original,'-t','6','-map','0:a:0','-ar','32000','-c:a','pcm_s16le',excerpt],{timeout:30000});
 const wav=await readFile(excerpt);assert.equal(wav.toString('ascii',0,4),'RIFF');
 records.push({...s,page:'https://commons.wikimedia.org/wiki/File:'+encoded,revisionUrl:s.revision?'https://commons.wikimedia.org/w/index.php?oldid='+s.revision:null,url,originalSHA256:sha(bytes),originalBytes:bytes.length,originalCodec:stream.codec_name,originalChannels:stream.channels,originalRate:Number(stream.sample_rate),originalTags:tags,excerptSHA256:sha(wav),excerptSeconds:6,excerptRate:32000,excerptFile:excerpt,changes:'Six-second excerpt, resampled to 32 kHz PCM16; audition output additionally processed and RMS-matched by attenuation.'});
 console.log('RECORDING ACQUIRED',s.id,bytes.length,stream.channels,sha(bytes));
}
await writeFile(root+'/sources.json',JSON.stringify(records,null,2)+'\n');
await writeFile(root+'/ATTRIBUTION.txt',records.map(s=>s.title+' — '+s.author+' — '+s.license+' '+s.licenseUrl+'\n'+s.page+'\n'+s.changes+'\nNo endorsement implied.\n').join('\n'));
