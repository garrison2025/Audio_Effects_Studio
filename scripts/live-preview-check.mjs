import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {routes,supports} from '../src/routes.mjs';

const origin='https://audio-effects-studio.pages.dev';
const hash=b=>createHash('sha256').update(b).digest('hex');
const report={checkedAt:new Date().toISOString(),origin,expectedCommit:process.env.GITHUB_SHA||null,checks:[],status:'PENDING'};
const add=(name,pass,details={})=>report.checks.push({name,status:pass?'PASS':'FAIL',...details});
const request=async path=>{
  const r=await fetch(origin+path,{redirect:'manual',cache:'no-store',signal:AbortSignal.timeout(15000),headers:{'Cache-Control':'no-cache'}});
  return {status:r.status,headers:r.headers,body:Buffer.from(await r.arrayBuffer())};
};
try {
  const home=await request('/');
  add('preview reachable',home.status===200,{httpStatus:home.status});
  if(home.status!==200)throw Error('Homepage not HTTP 200');
  const all=[...routes,...supports];
  if(all.length!==29)throw Error('Unexpected route count: '+all.length);
  const checkRoute=async r=>{
    try{
      const response=r.url==='/'?home:await request(r.url);
      const html=response.body.toString('utf8'),robots=response.headers.get('x-robots-tag')||'',csp=response.headers.get('content-security-policy')||'';
      const directives=Object.fromEntries(csp.split(';').map(x=>x.trim().split(/\s+/)).filter(x=>x[0]).map(([key,...value])=>[key,value]));
      const ownOnly=key=>directives[key]?.length===1&&directives[key][0]==="'self'";
      const scripts=[...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)].map(x=>x[1]);
      const localScripts=scripts.every(s=>s.startsWith('/')&&!s.startsWith('//'));
      const noindexMeta=/<meta\s+name=["']robots["']\s+content=["'][^"']*\bnoindex\b/i.test(html);
      const support=supports.some(s=>s.url===r.url)&&r.url!=='/tools/';
      const supportBody=!support||/data-support-content=/.test(html);
      const expected=await readFile('dist'+r.url+'index.html');
      add(r.url,response.status===200&&/\bnoindex\b/i.test(robots)&&noindexMeta&&ownOnly('script-src')&&ownOnly('connect-src')&&localScripts&&supportBody&&/<h1>/i.test(html),
        {httpStatus:response.status,noindexHeader:robots,noindexMeta,localScripts,restrictedCsp:ownOnly('script-src')&&ownOnly('connect-src'),supportBody,bodyMatchesBuild:hash(expected)===hash(response.body)});
    }catch(error){add(r.url,false,{error:String(error.message)});}
  };
  for(let i=0;i<all.length;i+=5)await Promise.all(all.slice(i,i+5).map(checkRoute));
  const sw=await request('/sw.js'),expectedSw=await readFile('dist/sw.js');
  report.fingerprint={expected:hash(expectedSw),actual:hash(sw.body),matches:sw.status===200&&hash(expectedSw)===hash(sw.body)};
  add('service worker version fingerprint',report.fingerprint.matches,{httpStatus:sw.status});
  const robots=await request('/robots.txt'),robotText=robots.body.toString('utf8');
  add('robots permits reading preview noindex',robots.status===200&&/^Allow:\s*\/\s*$/im.test(robotText)&&!/^Disallow:\s*\/\s*$/im.test(robotText),{httpStatus:robots.status});
  const missing=await request('/aes-qa-nonexistent-404-6f2b9/');
  add('real 404',missing.status===404,{httpStatus:missing.status});
}catch(error){add('probe completion',false,{error:String(error.message)});}
report.status=report.checks.every(x=>x.status==='PASS')?'PASS':'FAIL';
await mkdir('qa-live',{recursive:true});
await writeFile('qa-live/preview-report.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
// PR/push may run before Pages publishes. Record observations without claiming deployed parity.
// Monthly/manual strict checks run on the selected main build and report failures.
if(report.status==='FAIL'){
  console.error('Preview verification incomplete or failed; inspect report. No deployment or index change performed.');
  if(process.env.LIVE_PREVIEW_STRICT==='true')process.exitCode=1;
}
