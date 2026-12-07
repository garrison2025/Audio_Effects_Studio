# Audio Effects Studio
Browser-local, ad-free development preview for the approved V1.3 specification. No production launch or purchase authorized; business status PENDING_NEW_ENTRANT_VALIDATION.

## Run
Node 22. `npm ci`, `npm run check`, then `npm run dev` (http://localhost:4173/). Cloudflare Pages preview settings: Framework None, build command `npm run build`, output `dist`, Node 22. No paid API, backend or database. Preview always sends noindex; canonical/sitemap/domain/email/advertising stay blocked until approval. Do not use preview as finished production.

## Code
- src/dsp.mjs: PCM primitives, experimental WSOLA, FFT, key/tempo estimates, WAV encoding.
- src/engine.mjs: local Web Audio offline filter/reverb, non-destructive chain.
- src/routes.mjs: 23 tool routes, six support routes, proposed keyword phrases.
- src/presets.mjs / visual.mjs: 54 recipes, 16 visualization algorithms.
- src/app.mjs: workbench, local import/demo, audition, parameter editing, effects chain, export, visualizer and analysis, one optional local project.
- scripts/build.mjs: static page generation, CSS, PWA, security headers.
- tests: synthetic unit fixtures; quality workflow on push and monthly.

## Not finished
Read docs/QA.md. Explicit blockers include professional vocal correction/live recording, MP3 audio encoding, complete ZIP/queue and project library, original complete SEO registry reconciliation, real-browser/mobile tests, video synchronization/quality, and approved advertising origin. No claim of full V1.3 completion. All audio recipes and algorithms need listening/quality validation.
