import {robotsMeta} from './index-policy.mjs';
import {siteIdentity} from '../src/site-identity.mjs';
import {staticBudget} from './release-budget.mjs';import {mkdir,writeFile} from 'node:fs/promises';
import {readFile,readdir,stat} from 'node:fs/promises';import {routes,supports} from '../src/routes.mjs';import {presets,visualizers} from '../src/presets.mjs';import assert from 'node:assert/strict';import {gzipSync} from 'node:zlib';
const all=[...routes,...supports],urls=new Set(all.map(r=>r.url)),titles=new Set(all.map(r=>r.title));assert.equal(all.length,29);assert.equal(urls.size,29);assert.equal(titles.size,29);assert.equal(presets.length,54);assert.equal(new Set(presets.map(x=>x.id)).size,54);assert.equal(visualizers.length,16);for(const r of routes){assert.ok(r.related.length>=3);assert.ok(r.related.every(u=>urls.has(u)));assert.ok(r.primary&&r.guide&&r.question&&r.answer);for(const p of r.proposedTerms)assert.ok(p.trim());}for(const r of all){let h=await readFile('dist'+r.url+'index.html','utf8');assert.equal((h.match(/<h1>/g)||[]).length,1);assert.ok(h.includes('content="'+robotsMeta+'"'));assert.ok(!/https?:\/\/[^"]+\.js/i.test(h));}const deploymentBudget=await staticBudget('dist');await mkdir('qa-budget',{recursive:true});await writeFile('qa-budget/static-assets.json',JSON.stringify(deploymentBudget,null,2)+'\n');console.log('STATIC BUDGET',JSON.stringify(deploymentBudget));assert.ok(deploymentBudget.pass,'Deployment raw asset budget failed: '+JSON.stringify([...deploymentBudget.oversized,...deploymentBudget.invalid]));let js=0;for(const f of await readdir('dist/assets')){let path='dist/assets/'+f;assert.ok((await stat(path)).size<=25*1024*1024);if(f.endsWith('.mjs'))js+=gzipSync(await readFile(path)).length;}assert.ok(js<=250*1024);console.log('PASS: 29 routes, unique titles, internal links, 54 presets, 16 templates, index policy, local assets; all modules gzip '+js+' bytes');

// Support pages must be substantive and preserve the preview/production distinction.
for(const r of supports.filter(r=>r.url!=='/tools/')){const h=await readFile('dist'+r.url+'index.html','utf8');const article=h.match(/<article class="article support-guide"[\s\S]*?<\/article>/)?.[0];assert.ok(article,'Missing support body '+r.url);assert.ok((article.match(/<h2>/g)||[]).length>=3,'Thin support body '+r.url);assert.ok(article.replace(/<[^>]*>/g,' ').trim().length>=700,'Insufficient support copy '+r.url);const emails=[...article.matchAll(/href="mailto:([^"]+)"/gi)].map(m=>m[1]);assert.ok(emails.every(e=>e===siteIdentity.contact),'Unexpected contact email '+r.url);assert.doesNotMatch(article,/<!--\/?email_off-->/);assert.doesNotMatch(article,/development preview|preview-use terms|production legal review remain pending/i);if(['/about/','/contact/','/privacy/','/copyright/'].includes(r.url))assert.ok(emails.includes(siteIdentity.contact),'Missing owner-provided contact '+r.url);}console.log('PASS: five substantive preview support pages; only owner-provided contact email');

const manifest=JSON.parse(await readFile('dist/manifest.webmanifest','utf8'));assert.equal(manifest.name,siteIdentity.name);assert.equal(manifest.short_name,siteIdentity.shortName);for(const r of all){const h=await readFile('dist'+r.url+'index.html','utf8');assert.ok(h.includes('aria-label="'+siteIdentity.name+'"'));assert.ok(r.title.includes(siteIdentity.name));assert.ok(!h.includes('Audio Effects Studio'),'Stale public brand '+r.url);}console.log('PASS: consistent public site identity, authorized index policy');

const deployedHeaders=await readFile('dist/_headers','utf8');for(const path of ['/about/','/contact/','/privacy/','/copyright/'])assert.ok(deployedHeaders.includes(path+'\n  Cache-Control: public, max-age=0, must-revalidate, no-transform\n'),'Missing targeted no-transform '+path);

// Ad-free trusted editor baseline: generated executable scripts must be exactly
// the expected local modules, while JSON-LD is inert metadata. External anchors
// for technical references remain permitted. This is a build gate, not a proof
// of deployed Cloudflare settings or future separate-origin advertising.
for(const r of all){
 const h=await readFile('dist'+r.url+'index.html','utf8');
 const tags=[...h.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
 const executable=tags.filter(m=>!/(?:^|\s)type="application\/ld\+json"(?:\s|$)/i.test(m[1]));
 const sources=executable.map(m=>{const src=m[1].match(/(?:^|\s)src="([^"]+)"/i)?.[1];assert.ok(src&&/^[\s]*$/.test(m[2]),'Unexpected inline executable script '+r.url);return src;}).sort();
 assert.deepEqual(sources,(r.slug?['/assets/app.mjs','/assets/design-preview.mjs']:['/assets/app.mjs']).sort(),'Unexpected executable script on '+r.url);
}
for(const directive of ["script-src 'self'","connect-src 'self'","worker-src 'self'","frame-ancestors 'none'","object-src 'none'"]){assert.ok(deployedHeaders.includes(directive+';')||deployedHeaders.includes(directive+'\n'),'Trusted baseline CSP missing '+directive);}
const aliasRules=(await readFile('dist/_redirects','utf8')).trim().split(/\r?\n/);
assert.deepEqual(aliasRules,['/slowed-reverb/ / 301','/slowed-and-reverb-generator/ / 301','/bpm-changer/ /tempo-changer/ 301']);
console.log('PASS: local executable-script allowlist, trusted CSP baseline and legacy alias manifest');
