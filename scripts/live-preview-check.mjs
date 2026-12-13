import {robotsMeta} from './index-policy.mjs';
import {pageEvidence,liveEvidence} from './seo-live-evidence.mjs';
import {siteIdentity} from '../src/site-identity.mjs';
import {readFile,mkdir,writeFile,readdir,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {routes,supports} from '../src/routes.mjs';

const custom=process.env.CHECK_CUSTOM_HOST==='true';
const origin=custom?siteIdentity.origin:siteIdentity.previewOrigin;
const hash=b=>createHash('sha256').update(b).digest('hex');
const report={checkedAt:new Date().toISOString(),origin,expectedCommit:process.env.GITHUB_SHA||null,checks:[],status:'PENDING'};
const seoPages=[];let seoSitemap=null;
const add=(name,pass,details={})=>report.checks.push({name,status:pass?'PASS':'FAIL',...details});
const request=async path=>{
  const r=await fetch(origin+path,{redirect:'manual',cache:'no-store',signal:AbortSignal.timeout(15000),headers:{'Cache-Control':'no-cache'}});
  return {status:r.status,headers:r.headers,body:Buffer.from(await r.arrayBuffer())};
};
try {
  const home=await request('/');
  if(!custom&&[301,308].includes(home.status)&&home.headers.get('location')===siteIdentity.origin+'/'){const deep=await request('/nightcore/?qa=1');add('old host permanent redirect', [301,308].includes(deep.status)&&deep.headers.get('location')===siteIdentity.origin+'/nightcore/?qa=1',{httpStatus:home.status,deepStatus:deep.status});throw new Error('REDIRECT_ONLY');} add('site reachable',home.status===200,{httpStatus:home.status});
  if(home.status!==200)throw Error('Homepage not HTTP 200');
  const all=[...routes,...supports];
  if(all.length!==29)throw Error('Unexpected route count: '+all.length);
  const checkRoute=async r=>{
    try{
      const response=r.url==='/'?home:await request(r.url);
      if(custom)seoPages.push(pageEvidence(r.url,origin,response));
      const html=response.body.toString('utf8'),robots=response.headers.get('x-robots-tag')||'',csp=response.headers.get('content-security-policy')||'';
      const directives=Object.fromEntries(csp.split(';').map(x=>x.trim().split(/\s+/)).filter(x=>x[0]).map(([key,...value])=>[key,value]));
      const ownOnly=key=>directives[key]?.length===1&&directives[key][0]==="'self'";
      const scripts=[...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)].map(x=>x[1]);
      const localScripts=scripts.every(s=>s.startsWith('/')&&!s.startsWith('//'));
      const noindexMeta=/<meta\s+name=["']robots["']\s+content=["'][^"']*\bnoindex\b/i.test(html);
      const support=supports.some(s=>s.url===r.url)&&r.url!=='/tools/';
      const supportBody=!support||/data-support-content=/.test(html);
      const expected=await readFile('dist'+r.url+'index.html');
      const targeted=['/about/','/contact/','/privacy/','/copyright/'].includes(r.url),cacheControl=response.headers.get('cache-control')||'',noTransform=/(?:^|,)\s*no-transform\s*(?:,|$)/i.test(cacheControl);
      const expectedText=expected.toString('utf8'),bodyMatches=expected.equals(response.body);let difference=null;if(!bodyMatches){let first=0;while(first<Math.min(expectedText.length,html.length)&&expectedText[first]===html[first])first++;let suffix=0;while(suffix<Math.min(expectedText.length,html.length)-first&&expectedText[expectedText.length-1-suffix]===html[html.length-1-suffix])suffix++;difference={firstChar:first,commonSuffixChars:suffix,expectedBytes:expected.length,actualBytes:response.body.length,expectedSHA256:hash(expected),actualSHA256:hash(response.body),expectedWindow:expectedText.slice(Math.max(0,first-40),first+120),actualWindow:html.slice(Math.max(0,first-40),first+120),actualEmailMarkers:(html.match(/<!--\/?email_off-->/g)||[]).length,onlyEmailMarkersDiffer:expectedText.replaceAll('<!--email_off-->','').replaceAll('<!--/email_off-->','')===html.replaceAll('<!--email_off-->','').replaceAll('<!--/email_off-->','')};}
      add(r.url,response.status===200&&!/\bnoindex\b/i.test(robots)&&!noindexMeta&&html.includes('rel="canonical" href="'+siteIdentity.origin+r.url+'"')&&ownOnly('script-src')&&ownOnly('connect-src')&&localScripts&&supportBody&&/<h1>/i.test(html)&&bodyMatches&&(!targeted||noTransform),
        {httpStatus:response.status,cacheControl,targetedNoTransform:targeted?noTransform:null,difference,noindexHeader:robots,noindexMeta,localScripts,restrictedCsp:ownOnly('script-src')&&ownOnly('connect-src'),supportBody,bodyMatchesBuild:bodyMatches,emailObfuscationDetected:/__cf_email__|email-decode\.min\.js|cdn-cgi\/l\/email-protection/.test(html),emailLinksPreserved:!support||!expected.toString('utf8').includes('mailto:')||html.includes('mailto:'+siteIdentity.contact),socialImagePresent:html.includes('property="og:image" content="'+siteIdentity.origin+'/social-card.png"')});
    }catch(error){add(r.url,false,{error:String(error.message)});}
  };
  for(let i=0;i<all.length;i+=5)await Promise.all(all.slice(i,i+5).map(checkRoute));
  const sw=await request('/sw.js'),expectedSw=await readFile('dist/sw.js');
  report.fingerprint={expected:hash(expectedSw),actual:hash(sw.body),matches:sw.status===200&&hash(expectedSw)===hash(sw.body)};
  add('service worker version fingerprint',report.fingerprint.matches,{httpStatus:sw.status});
  // Check bytes of each independently served runtime asset, not just the SW declaration.
  const runtimePaths=[...(await readdir('dist/assets')).map(x=>'/assets/'+x),'/logo.svg','/icon-192.png','/icon-512.png','/icon-maskable-512.png','/apple-touch-icon.png','/social-card.png','/manifest.webmanifest','/vendor/lame.min.js','/vendor/LICENSES.txt'].sort();
  const assetCheck=async path=>{
    try{const actual=await request(path),expected=await readFile('dist'+path),matches=hash(expected)===hash(actual.body);
      add('asset '+path,actual.status===200&&matches,{httpStatus:actual.status,expectedSHA256:hash(expected),actualSHA256:hash(actual.body),matches});
    }catch(error){add('asset '+path,false,{error:String(error.message)});}
  };
  for(let i=0;i<runtimePaths.length;i+=5)await Promise.all(runtimePaths.slice(i,i+5).map(assetCheck));
  // tar/gzip metadata can change between independent builds. Compare actual member names and contents.
  const temp=await mkdtemp(join(tmpdir(),'aes-live-license-'));
  try{
    const response=await request('/vendor/lamejs-source.tgz'),download=join(temp,'download.tgz'),local='dist/vendor/lamejs-source.tgz';
    if(response.status!==200||response.body.length>5*1024*1024)throw Error('Unexpected license archive HTTP status or size');
    await writeFile(download,response.body);
    const members=file=>execFileSync('tar',['-tzf',file],{encoding:'utf8',maxBuffer:2*1024*1024,timeout:15000}).trim().split('\n').sort();
    const expected=members(local),actual=members(download);
    if(JSON.stringify(expected)!==JSON.stringify(actual))throw Error('Archive member list mismatch');
    if(expected.some(p=>!p.startsWith('lamejs-source/')||p.split('/').includes('..')))throw Error('Unsafe archive member');
    const files=expected.filter(p=>!p.endsWith('/'));
    // Read to stdout only: never unpack remote paths into the working tree.
    const member=(file,path)=>execFileSync('tar',['-xOzf',file,path],{maxBuffer:16*1024*1024,timeout:15000});
    const differences=files.filter(path=>hash(member(local,path))!==hash(member(download,path)));
    add('public encoder corresponding source archive',differences.length===0,{httpStatus:response.status,bytes:response.body.length,comparedFiles:files.length,differences});
  }catch(error){add('public encoder corresponding source archive',false,{error:String(error.message)});}
  finally{await rm(temp,{recursive:true,force:true});}
  const robots=await request('/robots.txt'),robotText=robots.body.toString('utf8');
  add('robots permits crawling',robots.status===200&&/^Allow:\s*\/\s*$/im.test(robotText)&&!/^Disallow:\s*\/\s*$/im.test(robotText),{httpStatus:robots.status});
  const sitemap=await request('/sitemap.xml'),llms=await request('/llms.txt');seoSitemap=sitemap;add('public sitemap',sitemap.status===200&&hash(sitemap.body)===hash(await readFile('dist/sitemap.xml')),{httpStatus:sitemap.status});add('public AI reference',llms.status===200&&hash(llms.body)===hash(await readFile('dist/llms.txt')),{httpStatus:llms.status});
  const missing=await request('/aes-qa-nonexistent-404-6f2b9/');
  add('real 404',missing.status===404&&/<meta\s+name="robots"\s+content="[^"]*\bnoindex\b/i.test(missing.body.toString('utf8')),{httpStatus:missing.status,noindexMeta:/<meta\s+name="robots"\s+content="[^"]*\bnoindex\b/i.test(missing.body.toString('utf8'))});
  // Probe actual legacy path aliases on the canonical public origin.
  for(const [from,to] of [['/slowed-reverb/','/'],['/slowed-and-reverb-generator/','/'],['/bpm-changer/','/tempo-changer/']]){
    try{const response=await request(from),location=response.headers.get('location'),target=location?new URL(location,origin+from).href:null;add('legacy path '+from,[301,308].includes(response.status)&&target===origin+to,{httpStatus:response.status,location,target});}
    catch(error){add('legacy path '+from,false,{error:String(error.message)});}
  }
}catch(error){if(error.message!=='REDIRECT_ONLY')add('probe completion',false,{error:String(error.message)});}
report.status=report.checks.every(x=>x.status==='PASS')?'PASS':'FAIL';
await mkdir('qa-live',{recursive:true});
await writeFile(custom?'qa-live/custom-domain-report.json':'qa-live/preview-report.json',JSON.stringify(report,null,2)+'\n');
if(custom)await writeFile('qa-live/seo-live.json',JSON.stringify(liveEvidence(origin,seoPages,report,seoSitemap),null,2)+'\n');
console.log(JSON.stringify(report,null,2));
// PR/push may run before Pages publishes. Record observations without claiming deployed parity.
// Monthly/manual strict checks run on the selected main build and report failures.
if(report.status==='FAIL'){
  console.error('Preview verification incomplete or failed; inspect report. No deployment or index change performed.');
  if(process.env.LIVE_PREVIEW_STRICT==='true')process.exitCode=1;
}
