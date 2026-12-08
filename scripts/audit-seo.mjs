import {siteIdentity} from '../src/site-identity.mjs';
import {readFile,writeFile,mkdir,readdir} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {routes,supports} from '../src/routes.mjs';
import {toolContent} from '../src/tool-content.mjs';
const source=JSON.parse(await readFile('seo/seo-keywords.json','utf8')),rows=source.rows,active=new Set(['PRIMARY','SECONDARY','LONGTAIL','FAQ']),roles=new Set([...active,'NATURAL','CONDITIONAL','REVIEW','EXCLUDE']);
assert.equal(rows.length,537);assert.equal(rows.filter(r=>active.has(r.role)).length,204);assert.equal(new Set(rows.map(r=>r.country+'\\0'+r.keyword)).size,537);
// Source baseline extracted directly from the original V1.3 Markdown Appendices B/D.
const ordered=rows.slice().sort((a,b)=>a.country<b.country?-1:a.country>b.country?1:a.keyword<b.keyword?-1:a.keyword>b.keyword?1:0);
const sourceHash=fields=>createHash('sha256').update(ordered.map(r=>fields.map(f=>String(r[f])).join('\x1f')+'\n').join(''),'utf8').digest('hex');
const provenance={
 appendixB:sourceHash(['country','keyword','targetUrl','competitorRank','competitorTraffic','competitorUrl','originalStatus']),
 appendixD:sourceHash(['country','keyword','targetUrl','volume','kd','cpcUsd','role','placement','reason'])
};
assert.equal(provenance.appendixB,'57fce9dadbce763a0fdbbd7b097706ee067dd0fdacb4cffce6e517dc77566c08','Original Appendix B evidence changed; review source and authorized migration');
assert.equal(provenance.appendixD,'2119055b538dfa17dcbbe111de143e55bcdee02b42d4a19b008394a5f9523077','Original Appendix D baseline changed; preserve history and document approved migration');
const routeMap=new Map(routes.map(r=>[r.url,r])),countryMap=new Map(),issues=[];
for(const r of rows){assert.ok(['US','UK'].includes(r.country));assert.ok(typeof r.keyword==='string'&&r.keyword.trim());assert.ok(Number.isFinite(r.volume)&&r.volume>=0);assert.ok(r.kd===null||(Number.isFinite(r.kd)&&r.kd>=0&&r.kd<=100));assert.ok(Number.isFinite(r.cpcUsd)&&r.cpcUsd>=0);assert.ok(routeMap.has(r.targetUrl));assert.ok(roles.has(r.role));assert.equal(r.serpStatus,'PENDING');assert.notEqual(r.implementationStatus,'PASS');const key=r.keyword.toLowerCase();if(countryMap.has(key))assert.equal(countryMap.get(key),r.targetUrl,'Country URL conflict: '+key);countryMap.set(key,r.targetUrl);}
assert.deepEqual(Object.keys(toolContent).sort(),routes.map(r=>r.slug).sort());
const all=[...routes,...supports],htmls=new Map(),heads=new Set(),titles=new Set(),descriptions=new Set(),incoming=new Map(all.map(r=>[r.url,0]));
const robots=await readFile('dist/robots.txt','utf8');assert.match(robots,/^User-agent:\s*\*\s*$/im);assert.match(robots,/^Allow:\s*\/\s*$/im);assert.doesNotMatch(robots,/^Disallow:\s*\/\s*$/im);assert.doesNotMatch(robots,/^Sitemap:/im);const files=await readdir('dist');assert.ok(!files.some(f=>/^sitemap(?:[.-]|$)/i.test(f)),'Preview must not publish a production sitemap');const notFound=await readFile('dist/404.html','utf8');assert.match(notFound,/<meta name="robots" content="noindex"/);assert.match(notFound,/<h1>Page not found<\/h1>/);
for(const r of all){const html=await readFile('dist'+r.url+'index.html','utf8');htmls.set(r.url,html);assert.equal((html.match(/<h1(?:\s|>)/gi)||[]).length,1,'Exactly one H1 '+r.url);assert.equal((html.match(/<title(?:\s|>)/gi)||[]).length,1,'Exactly one title '+r.url);assert.equal((html.match(/<meta\s+name="description"/gi)||[]).length,1,'Exactly one description '+r.url);assert.equal((html.match(/<meta\s+name="robots"/gi)||[]).length,1,'Exactly one robots meta '+r.url);assert.doesNotMatch(html,/<link\b[^>]*\bhreflang\s*=/i,'No fabricated locale alternates '+r.url);for(const [re,set,type] of [[/<h1>([^<]*)<\/h1>/,heads,'H1'],[/<title>([^<]*)<\/title>/,titles,'title'],[/<meta name="description" content="([^"]+)"/,descriptions,'description']]){const value=html.match(re)?.[1];assert.ok(value,type+' missing '+r.url);assert.ok(!set.has(value),type+' duplicate '+r.url);set.add(value);}assert.ok(html.includes('noindex,nofollow'));assert.ok(!html.includes('rel="canonical"'),'Preview must not claim a production canonical');for(const match of html.matchAll(/href="(\/[^"#?]*)"/g)){const dest=match[1];if(dest.endsWith('/')){assert.ok(incoming.has(dest),'Broken internal route '+dest);if(dest!==r.url)incoming.set(dest,incoming.get(dest)+1);}}}
// Structured data must describe actual visible tool content, never claim rating, price, canonical or production approval.
const escMeta=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
for(const r of all){
 const h=htmls.get(r.url);
 for(const [key,value] of [['og:title',r.title],['og:description',r.description],['og:site_name',siteIdentity.name],['og:type','website']]){
  assert.ok(h.includes('<meta property="'+key+'" content="'+escMeta(value)+'">'),'Missing/mismatched '+key+' '+r.url);
 }
 const matches=[...h.matchAll(/<script type="application\/ld\+json" id="tool-schema">([\s\S]*?)<\/script>/g)];
 assert.equal(matches.length,r.slug?1:0,'Unexpected schema '+r.url);
 if(r.slug){const schema=JSON.parse(matches[0][1]);assert.deepEqual(schema,{'@context':'https://schema.org','@type':'WebApplication',name:r.h1,description:r.description,applicationCategory:'MultimediaApplication',operatingSystem:'Any supported browser',isAccessibleForFree:true,inLanguage:'en'});}
 assert.ok(!/<meta property="og:(url|image)"/.test(h),'Preview must not invent production social URL/image');
}
console.log('SEO metadata: 29 OpenGraph description sets and 23 WebApplication JSON-LD blocks verified; production URL/image/breadcrumb pending.');
for(const [url,n] of incoming)assert.ok(n>0,'Orphan route: '+url);
const demoDigest=createHash('sha256');
for(const f of (await readdir('dist/assets')).filter(f=>/\.(mjs|js)$/.test(f)).sort()){demoDigest.update(f+'\0');demoDigest.update(await readFile('dist/assets/'+f));}
demoDigest.update(await readFile('package-lock.json'));
const demoVersion=demoDigest.digest('hex').slice(0,16);
for(const r of routes){const h=htmls.get(r.url);assert.ok(h.includes('data-example-revision="'+demoVersion+'"'),'Example revision mismatch '+r.url);assert.ok(h.includes('Generator source'));assert.ok(h.includes('Values describe the generated source, not measured output.'));}
assert.ok(htmls.get('/about/').includes('Source change history'));
console.log('SEO demo provenance: 23 source references and deterministic shipped-code revision '+demoVersion+' verified.');
const contentChecks=[],placementChecks=[];for(const route of routes){const c=toolContent[route.slug],html=htmls.get(route.url);assert.ok(html.includes('data-tool-content="'+route.slug+'"'));assert.ok(c.input&&c.output&&c.example&&c.fixture&&c.steps.length>=3&&c.params.length>=3&&c.faq.length>=3);assert.ok(c.params.every(p=>p.length===3&&p.every(Boolean)));assert.ok(c.faq.every(p=>p.length===2&&p.every(Boolean)));assert.ok(route.related.length>=3&&route.related.length<=6);const region=html.match(/<article class="article tool-guide"[\s\S]*?<\/article>/)?.[0];assert.ok(region&&region.includes('id="load-example"'));const related=html.match(/<aside class="related">([\s\S]*?)<\/aside>/)?.[1];assert.ok(related,'Missing visible related links '+route.url);const relatedLinks=[...related.matchAll(/href="(\/[^"#?]*)"/g)].map(m=>m[1]);assert.deepEqual(relatedLinks,route.related,'Visible related links must match registry '+route.url);assert.equal(new Set(relatedLinks).size,relatedLinks.length,'Duplicate related link '+route.url);assert.ok(!relatedLinks.includes(route.url),'Self-related link '+route.url);assert.ok(relatedLinks.every(p=>routeMap.has(p)),'Related link must target actual tool '+route.url);for(const [pattern,label] of [[/<dl class="guide-io">/,'input/output'],[/<ol class="guide-steps">/,'workflow'],[/<table class="guide-table">/,'parameter table'],[/<section class="guide-example">/,'example'],[/<section class="guide-faq">/,'FAQ'],[/<h2>Choose the right tool<\/h2>/,'comparison/limitations']])assert.match(region,pattern,'Missing static answer region '+label+' '+route.url);assert.equal((region.match(/<details>/g)||[]).length,c.faq.length,'Visible FAQ count '+route.url);const normalize=s=>s.toLowerCase().replace(/&amp;/g,' and ').replace(/&/g,' and ').replace(/<[^>]*>/g,' ').replace(/[^a-z0-9]+/g,' ').trim(),visible=normalize(region+' '+route.title+' '+route.h1+' '+route.description);contentChecks.push({url:route.url,heading:c.heading,input:c.input,output:c.output,steps:c.steps.length,parameters:c.params.length,faq:c.faq.length,example:c.fixture,relatedLinks,staticAnswerRegions:true,status:'STATIC_CONTENT_PRESENT'});const proposed=rows.filter(r=>r.targetUrl===route.url&&active.has(r.role)),primary=proposed.filter(r=>r.role==='PRIMARY');assert.ok(primary.length>0,'Missing proposed primary '+route.url);const terms=new Set(route.proposedTerms.map(t=>t.toLowerCase()));for(const r of proposed){placementChecks.push({country:r.country,keyword:r.keyword,url:r.targetUrl,role:r.role,plannedPlacement:r.placement,exactNormalizedPhrasePresent:(' '+visible+' ').includes(' '+normalize(r.keyword)+' '),status:'MANUAL_INTENT_REVIEW_REQUIRED'});}for(const r of proposed)if(!terms.has(r.keyword.toLowerCase()))issues.push({severity:'REVIEW',country:r.country,keyword:r.keyword,url:r.targetUrl,expected:r.placement,actual:'Not in runtime proposedTerms; inspect natural wording',evidence:'Appendix D'});}
await mkdir('qa-seo',{recursive:true});await writeFile('qa-seo/keyword-audit.json',JSON.stringify({source:source.source,provenance,preview:true,rows:537,proposedActive:204,routeCount:routes.length,serpStatus:'PENDING',contentReview:'STATIC_CONTENT_PRESENT_MANUAL_REVIEW_PENDING',crawlerReview:{previewRobotsReadable:true,previewSitemapAbsent:true,uniqueHeadings:true,noInventedLocaleAlternates:true,static404Document:true,actualHttp404:'CHECK_LIVE_SEPARATELY',productionIndexing:'NOT_APPROVED'},contentChecks,placementChecks,issues},null,2));
console.log('SEO registry: 537 country-keywords, 204 proposed targets, 23 tool URLs, 29 static pages; '+issues.length+' mapping review notes; 23 task-specific guide checks passed; manual SERP and natural-language review pending.');

const csvCell=v=>'"'+String(v??'').replaceAll('"','""')+'"';
const columns=['country','keyword','targetUrl','role','volume','kd','cpcUsd','historicalCompetitorUrl','googleReviewUrl','plannedPlacement','phraseObserved','serpReviewStatus','observedCountry','observedDevice','observedAt','organicTop10Evidence','intentDecision','evidenceId','reviewerNotes'];
const queue=rows.filter(r=>active.has(r.role)).map(r=>{
 const place=placementChecks.find(p=>p.country===r.country&&p.keyword===r.keyword);
 const u=new URL('https://www.google.com/search');u.searchParams.set('q',r.keyword);u.searchParams.set('gl',r.country==='UK'?'gb':'us');u.searchParams.set('hl','en');u.searchParams.set('pws','0');
 return {country:r.country,keyword:r.keyword,targetUrl:r.targetUrl,role:r.role,volume:r.volume,kd:r.kd,cpcUsd:r.cpcUsd,historicalCompetitorUrl:r.competitorUrl,googleReviewUrl:u.href,plannedPlacement:r.placement,phraseObserved:place.exactNormalizedPhrasePresent,serpReviewStatus:'PENDING'};
}).sort((a,b)=>Number(b.role==='PRIMARY')-Number(a.role==='PRIMARY')||b.volume-a.volume||a.keyword.localeCompare(b.keyword));
assert.equal(queue.length,204);
const csv=items=>columns.map(csvCell).join(',')+'\n'+items.map(r=>columns.map(k=>csvCell(r[k])).join(',')).join('\n')+'\n';
await writeFile('qa-seo/serp-review-queue.csv',csv(queue));
await writeFile('qa-seo/primary-review-queue.csv',csv(queue.filter(r=>r.role==='PRIMARY')));
console.log('Original Appendix B/D SHA-256 verified; 204 review rows and 28 primary rows generated. Country query links are review shortcuts, not verified geographic SERP evidence.');
