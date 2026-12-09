import {mkdir,writeFile} from 'node:fs/promises';
import {siteIdentity} from '../src/site-identity.mjs';
import {routes,supports} from '../src/routes.mjs';
import {crawlAllowed} from './crawler-policy.mjs';
const origin=siteIdentity.origin,paths=['/','/nightcore/','/tools/','/robots.txt','/sitemap.xml','/llms.txt'];
const agents=['Googlebot','bingbot','OAI-SearchBot','ChatGPT-User','PerplexityBot','Claude-SearchBot','Claude-User','Applebot'];
const result={checkedAt:new Date().toISOString(),origin,scope:'HTTP requests with diagnostic user-agent strings only; not verified crawler IPs or evidence of indexing or AI citations. Training crawler access is a separate owner policy.',checks:[],redirects:[]};
const req=async(url,agent)=>{const r=await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(12000),headers:{'User-Agent':agent,'Cache-Control':'no-cache'}});return {status:r.status,headers:r.headers,body:await r.text()};};
const redirectsOnly=process.env.REDIRECTS_ONLY==='true';
if(!redirectsOnly)for(const agent of agents){
 try{
 const robots=await req(origin+'/robots.txt',agent);
 const blocked=[...routes,...supports].map(r=>r.url).filter(p=>!crawlAllowed(robots.body,agent,p));
 result.checks.push({agent,path:'/robots.txt',status:robots.status,blocked,pass:robots.status===200&&blocked.length===0&&robots.body.includes('Sitemap: '+origin+'/sitemap.xml')});
 }catch(e){result.checks.push({agent,path:'/robots.txt',pass:false,error:e.message});}
 await Promise.all(paths.filter(p=>p!=='/robots.txt').map(async path=>{
 try{const r=await req(origin+path,agent),html=path.endsWith('/'),canonical=html?r.body.includes('rel="canonical" href="'+origin+path+'"'):null,noindex=html&&(/\bnoindex\b/i.test(r.headers.get('x-robots-tag')||'')||/<meta\s+name="robots"\s+content="[^"]*\bnoindex\b/i.test(r.body)),challenge=r.headers.get('cf-mitigated')==='challenge'||/<title>Just a moment/i.test(r.body),contentOk=html?canonical&&/<h1>/i.test(r.body):path==='/sitemap.xml'?([...r.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]).sort().join('\n')===[...routes,...supports].map(x=>origin+x.url).sort().join('\n')):r.body.startsWith('# '+siteIdentity.name);
 result.checks.push({agent,path,status:r.status,canonical,noindex,challenge,contentOk,pass:r.status===200&&!challenge&&!noindex&&contentOk});}catch(e){result.checks.push({agent,path,pass:false,error:e.message});}
 }));
}
for(const host of ['www.'+new URL(origin).hostname,new URL(siteIdentity.previewOrigin).hostname])for(const scheme of ['https:','http:'])for(const path of ['/','/nightcore/?qa=1']){
 const source=scheme+'//'+host;
 try{const r=await req(source+path,'Mozilla/5.0');const location=r.headers.get('location');result.redirects.push({url:source+path,status:r.status,location,pass:[301,308].includes(r.status)&&location===origin+path});}catch(e){result.redirects.push({url:source+path,pass:false,error:e.message,cause:e.cause?.code||null});}
}
result.crawlerStatus=redirectsOnly?'NOT_RUN':result.checks.every(x=>x.pass)?'PASS':'FAIL';result.redirectStatus=result.redirects.every(x=>x.pass)?'PASS':'FAIL';
await mkdir('qa-live',{recursive:true});await writeFile('qa-live/public-crawler-report.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));if((result.crawlerStatus==='FAIL'||result.redirectStatus==='FAIL')&&process.env.LIVE_PREVIEW_STRICT==='true')process.exitCode=1;
