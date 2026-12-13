// Derive advisory SEO evidence from the existing exact-byte domain diagnostic.
export function pageEvidence(route,origin,response){
 const p={route,http_status:response.status,final_url:origin+route};
 if(response.status===200&&/html/i.test(response.headers.get('content-type')||'')){
  const html=response.body.toString('utf8');
  p.canonical=[...html.matchAll(/<link rel="canonical" href="([^"]+)"/gi)].map(m=>m[1]);
  p.robots_meta=[...html.matchAll(/<meta name="(?:robots|googlebot)" content="([^"]*)"/gi)].map(m=>m[1]);
  const h=response.headers.get('x-robots-tag');if(h)p.robots_meta.push(h);
  const title=html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);if(title)p.title=title[1].trim();
 }
 return p;
}
export function liveEvidence(origin,pages,report,sitemap){
 const usable=sitemap?.status===200&&/xml/i.test(sitemap.headers.get('content-type')||'')&&/<urlset\b/i.test(sitemap.body.toString('utf8'));
 const listed=new Set(usable?[...sitemap.body.toString('utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1]):[]);
 const exact=report.checks.some(x=>x.name==='public sitemap'&&x.status==='PASS');
 const observed=pages.map(p=>({...p,sitemap_listed:usable&&listed.has(origin+p.route)?true:usable&&exact?false:null}));
 const complete=observed.length===29&&new Set(observed.map(p=>p.route)).size===29&&observed.every(p=>p.http_status===200&&p.canonical?.length===1&&p.canonical[0]===origin+p.route&&p.robots_meta?.length&&!p.robots_meta.some(v=>/\bnoindex\b/i.test(v))&&p.sitemap_listed===true);
 return {kind:'seo-live',production:origin,status:report.status!=='PASS'?'FAIL':complete&&exact&&report.expectedCommit&&report.fingerprint?.matches?'PASS':'PARTIAL',pages:observed,scope:'Existing exact-byte primary-domain audit of 29 public pages; separate crawler and alias evidence; not actual indexing'};
}
