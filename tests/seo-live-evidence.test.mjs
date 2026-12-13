import {test} from 'node:test';import assert from 'node:assert/strict';import {pageEvidence,liveEvidence} from '../scripts/seo-live-evidence.mjs';
const origin='https://example.org',paths=Array.from({length:29},(_,i)=>i?'/tool-'+i+'/':'/');
const rows=paths.map(p=>pageEvidence(p,origin,{status:200,headers:new Headers({'content-type':'text/html'}),body:Buffer.from('<title>Audio</title><meta name="robots" content="index,follow"><link rel="canonical" href="'+origin+p+'">')}));
const sitemap={status:200,headers:new Headers({'content-type':'application/xml'}),body:Buffer.from('<urlset>'+paths.map(p=>'<url><loc>'+origin+p+'</loc></url>').join('')+'</urlset>')};
const report={status:'PASS',expectedCommit:'sha',fingerprint:{matches:true},checks:[{name:'public sitemap',status:'PASS'}]};
test('accepted byte parity and complete public route evidence',()=>{const r=liveEvidence(origin,rows,report,sitemap);assert.equal(r.status,'PASS');assert.equal(r.pages.length,29);});
test('missing sitemap or route never becomes a passing baseline',()=>{const r=liveEvidence(origin,rows,report,null);assert.equal(r.status,'PARTIAL');assert.equal(r.pages[0].sitemap_listed,null);assert.equal(liveEvidence(origin,rows.slice(1),report,sitemap).status,'PARTIAL');});
test('failed original audit and added noindex preserved',()=>{assert.equal(liveEvidence(origin,rows,{...report,status:'FAIL'},sitemap).status,'FAIL');const changed=rows.map((r,i)=>i?r:{...r,robots_meta:['noindex']});assert.equal(liveEvidence(origin,changed,report,sitemap).status,'PARTIAL');});
