import assert from 'node:assert/strict';
import {readFile,readdir,stat,mkdir,writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {join} from 'node:path';

const lock=JSON.parse(await readFile('package-lock.json','utf8'));
const upstream='node_modules/lamejs',archive='dist/vendor/lamejs-source.tgz';
const encoder=lock.packages['node_modules/lamejs'],dependency=lock.packages['node_modules/use-strict'];
assert.equal(encoder.version,'1.2.1');assert.equal(encoder.license,'LGPL-3.0');assert.equal(dependency.version,'1.0.1');assert.equal(dependency.license,'ISC');
const sha=b=>createHash('sha256').update(b).digest('hex');
const distributed=await readFile('dist/vendor/lame.min.js');
assert.deepEqual(distributed,await readFile(join(upstream,'lame.min.js')),'Runtime encoder must remain unmodified');
const listing=execFileSync('tar',['-tzf',archive],{encoding:'utf8',maxBuffer:8*1024*1024}).trim().split('\n');
assert.ok(listing.every(p=>p.startsWith('lamejs-source/')&&!p.split('/').includes('..')),'Unexpected source archive paths');
const archived=path=>execFileSync('tar',['-xOzf',archive,'lamejs-source/'+path],{maxBuffer:16*1024*1024});
const files=[];
async function walk(dir,rel){for(const item of await readdir(dir,{withFileTypes:true})){const path=join(dir,item.name),relative=rel+'/'+item.name;if(item.isDirectory())await walk(path,relative);else if(item.isFile())files.push(relative);else throw Error('Unexpected upstream source entry '+relative);}}
await walk(join(upstream,'src'),'src');
for(const path of ['LICENSE','package.json','lame.all.js','lame.min.js','README.md','makeall.sh','minify.sh','pom.xml'])files.push(path);
for(const path of files)assert.deepEqual(archived(path),await readFile(join(upstream,path)),'Source mismatch '+path);
const licenseTexts=(await readdir('licenses',{withFileTypes:true})).filter(f=>f.isFile()).map(f=>f.name);
let texts=[];
for(const path of licenseTexts){const b=await readFile(join('licenses',path));assert.deepEqual(archived('license-texts/'+path),b);texts.push(b.toString('utf8'));}
assert.ok(texts.some(t=>/GNU LESSER GENERAL PUBLIC LICENSE/i.test(t)&&/Version 3/i.test(t)),'Missing LGPLv3 text');
assert.ok(texts.some(t=>/GNU GENERAL PUBLIC LICENSE/i.test(t)&&/Version 3/i.test(t)),'Missing GPLv3 text');
assert.deepEqual(archived('use-strict-LICENSE.txt'),await readFile('node_modules/use-strict/LICENSE'));
const notice=await readFile('dist/vendor/LICENSES.txt','utf8');
assert.ok(notice.includes('/vendor/lamejs-source.tgz')&&notice.includes('LGPL-3.0'));
const about=await readFile('dist/about/index.html','utf8');
assert.ok(about.includes('href="/vendor/lamejs-source.tgz"')&&about.includes('href="/vendor/LICENSES.txt"'));
const terms=await readFile('dist/terms/index.html','utf8');
assert.ok(terms.includes('debugging modifications')&&terms.includes('LGPL'));
const report={status:'PASS',runtimeVersion:encoder.version,runtimeSHA256:sha(distributed),comparedSourceFiles:files.length,sourceArchiveBytes:(await stat(archive)).size,licenseFiles:licenseTexts,scope:'Artifact integrity and notice audit only; not legal opinion or patent clearance.'};
await mkdir('qa-license',{recursive:true});await writeFile('qa-license/encoder-report.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
