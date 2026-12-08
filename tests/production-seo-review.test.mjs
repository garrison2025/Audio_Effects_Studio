import test from 'node:test';
import assert from 'node:assert/strict';
import {makeReviewBundle} from '../scripts/prepare-production-seo.mjs';
import {routes,supports} from '../src/routes.mjs';
const origin='https://audio-studio.example';
const indexableRoutes=[...routes,...supports].map(r=>r.url);
test('offline review covers all 29 routes with unique absolute canonicals and sitemap',()=>{
 const b=makeReviewBundle({origin,indexableRoutes,rehearsal:true});
 assert.equal(b.status,'REVIEW_ONLY_NOT_APPROVED_NOT_DEPLOYED');
 assert.equal(b.entries.length,29);
 assert.equal(new Set(b.entries.map(e=>e.canonical)).size,29);
 assert.equal((b.sitemap.match(/<loc>/g)||[]).length,29);
 assert.ok(b.entries.every(e=>e.canonical===origin+e.route));
 const tool=b.entries.find(e=>e.route==='/nightcore/');
 assert.deepEqual(tool.breadcrumb.itemListElement.map(e=>e.item),[origin+'/',origin+'/tools/',origin+'/nightcore/']);
 assert.equal(b.hostRedirectReview[1].requiresExplicitProductionApproval,true);
});
test('excluded and consolidated routes do not enter proposed sitemap',()=>{
 const b=makeReviewBundle({origin,indexableRoutes:['/','/tools/'],aliases:{'/nightcore/':'/'},rehearsal:true});
 assert.equal((b.sitemap.match(/<loc>/g)||[]).length,2);
 const merged=b.entries.find(e=>e.route==='/nightcore/');
 assert.equal(merged.proposedHttpStatus,301);assert.equal(merged.canonical,null);assert.equal(merged.redirectTarget,origin+'/');
 const excluded=b.entries.find(e=>e.route==='/about/');
 assert.equal(excluded.proposedHttpStatus,200);assert.equal(excluded.robots,'noindex,nofollow');
});
test('reject unapproved domain shapes, unknown or duplicate routes and alias collisions',()=>{
 const cfg={origin,indexableRoutes:['/'],rehearsal:true};
 for(const o of ['http://example.com','https://www.example.com','https://x.pages.dev','https://example.com/','https://example.com:444','https://localhost','https://example.com/path'])assert.throws(()=>makeReviewBundle({...cfg,origin:o}));
 assert.throws(()=>makeReviewBundle({...cfg,rehearsal:false}));
 for(const rs of [[],['/','/'],['/','/fake/'],['/tools/']])assert.throws(()=>makeReviewBundle({...cfg,indexableRoutes:rs}));
 for(const aliases of [{'/':'/tools/'},{'/bad/':'/bad/'},{'/a/':'/b/','/b/':'/'},{'/x/':'/tools/'},{'//evil/':'/'}])assert.throws(()=>makeReviewBundle({...cfg,aliases}));
});

test('review explicitly retains unregistered legacy aliases without adding indexable routes',()=>{const b=makeReviewBundle({origin,indexableRoutes:['/','/nightcore/'],aliases:{'/old-nightcore/':'/nightcore/'},rehearsal:true});assert.equal(b.entries.length,29);assert.deepEqual(b.redirectEntries,[{from:'/old-nightcore/',proposedHttpStatus:301,target:origin+'/nightcore/',preserveQuery:true,registeredRoute:false}]);assert.ok(!b.sitemap.includes('old-nightcore'));assert.equal((b.sitemap.match(/<loc>/g)||[]).length,2);});
