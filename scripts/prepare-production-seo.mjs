import {siteIdentity} from '../src/site-identity.mjs';
// Offline release manifest only. Never writes dist, enables indexing, or publishes.
import {routes,supports} from '../src/routes.mjs';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const all=[...routes,...supports],byUrl=new Map(all.map(r=>[r.url,r]));
const previewHost=new URL(siteIdentity.previewOrigin).hostname;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
export function makeReviewBundle({origin,indexableRoutes,aliases={},rehearsal=false}){
 const u=new URL(origin);
 if(u.protocol!=='https:'||u.origin!==origin||u.hostname.startsWith('www.')||u.hostname.endsWith('.pages.dev')||u.hostname==='localhost'||!u.hostname.includes('.')||u.port)throw Error('Supply an explicit HTTPS primary custom origin without path, port, or www');
 if(!rehearsal&&(/(^|\.)(example|invalid|test|localhost)$/.test(u.hostname)))throw Error('Reserved rehearsal hostname cannot be a real candidate');
 if(!Array.isArray(indexableRoutes)||indexableRoutes.length===0||new Set(indexableRoutes).size!==indexableRoutes.length||!indexableRoutes.every(x=>byUrl.has(x)))throw Error('Supply unique explicit candidate routes from registry');
 const included=new Set(indexableRoutes);
 if(!included.has('/'))throw Error('Primary home must be included');
 const validPath=p=>typeof p==='string'&&/^\/(?:[a-z0-9]+(?:-[a-z0-9]+)*\/)*$/.test(p);
 for(const [from,to] of Object.entries(aliases)){
  if(!validPath(from)||!validPath(to)||from===to||included.has(from)||!included.has(to)||Object.hasOwn(aliases,to))throw Error('Alias must directly target approved candidate without collision/chain');
 }
 const abs=p=>origin+p;
 const entries=all.map(r=>{
  const alias=aliases[r.url],index=included.has(r.url),crumbs=r.url==='/'?[{name:r.h1,item:abs('/')}]:[{name:siteIdentity.name,item:abs('/')},...(r.slug&&included.has('/tools/')?[{name:'All tools',item:abs('/tools/')}]:[]),{name:r.h1,item:abs(r.url)}];
  return {route:r.url,proposedHttpStatus:alias?301:200,indexCandidate:index,canonical:index?abs(r.url):null,redirectTarget:alias?abs(alias):null,robots:index?'index,follow':'noindex,nofollow',openGraph:index?{url:abs(r.url),title:r.title,description:r.description}:null,breadcrumb:index&&r.url!=='/'?{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumbs.map((c,i)=>({'@type':'ListItem',position:i+1,...c}))}:null};
 });
 const redirectEntries=Object.entries(aliases).sort(([a],[b])=>a.localeCompare(b)).map(([from,to])=>({from,proposedHttpStatus:301,target:abs(to),preserveQuery:true,registeredRoute:byUrl.has(from)}));
 const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+entries.filter(e=>e.indexCandidate).map(e=>'  <url><loc>'+esc(e.canonical)+'</loc></url>').join('\n')+'\n</urlset>\n';
 return {status:'REVIEW_ONLY_NOT_APPROVED_NOT_DEPLOYED',rehearsal,origin,entries,aliases,redirectEntries,hostRedirectReview:[{from:'https://www.'+u.hostname,to:origin,code:301,preservePathAndQuery:true},{from:'https://'+previewHost,to:origin,code:301,preservePathAndQuery:true,requiresExplicitProductionApproval:true}],robotsCandidate:'User-agent: *\nAllow: /\nSitemap: '+abs('/sitemap.xml')+'\n',sitemap,remaining:['Final approved route and SERP decisions','Verified domain ownership/TLS and Cloudflare host-level redirects','Actual production HTML canonical/noindex/HTTP checks','Original share image, visible breadcrumb, private support contact and privacy review','Commercial GO and advertising boundary approval'],note:'These are candidate settings only. The public preview remains noindex and no redirects are installed.'};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const input=process.argv[2];
 if(!input)throw Error('Usage: node scripts/prepare-production-seo.mjs <review-config.json>; output is QA only');
 const cfg=JSON.parse(await readFile(input,'utf8')),bundle=makeReviewBundle(cfg);
 await mkdir('qa-production-seo',{recursive:true});
 await writeFile('qa-production-seo/review-manifest.json',JSON.stringify(bundle,null,2)+'\n');
 await writeFile('qa-production-seo/sitemap-candidate.xml',bundle.sitemap);
 await writeFile('qa-production-seo/robots-candidate.txt',bundle.robotsCandidate);
 await writeFile('qa-production-seo/redirect-review.json',JSON.stringify({status:bundle.status,routeRedirects:bundle.redirectEntries,hostRedirects:bundle.hostRedirectReview},null,2)+'\n');
 console.log('REVIEW ONLY: '+bundle.entries.filter(e=>e.indexCandidate).length+' candidate canonicals; no dist or deployment changes');
}
