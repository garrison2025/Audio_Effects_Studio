// The owner explicitly authorized indexing on 2026-12-08.
// Cloudflare branch previews remain private to search engines; no paid services.
export const publicBuild=process.env.SITE_PREVIEW!=='true'&&(!process.env.CF_PAGES_BRANCH||process.env.CF_PAGES_BRANCH==='main');
export const robotsMeta=publicBuild?'index,follow,max-image-preview:large':'noindex,nofollow';
