# Audio Effects Studio
Browser-local, ad-free V1.3 development preview. Business status: PENDING_NEW_ENTRANT_VALIDATION. No production launch, advertising, paid service or domain purchase is authorized by this preview.

## Run
Node 22. `npm ci`, `npm run check`, then `npm run dev` (http://localhost:4173/).
Cloudflare Pages: Framework None, build command `npm run build`, output `dist`, Node 22. No backend, database or runtime external API. Preview is noindex; production canonical, sitemap, domain, email and monetization remain gated.

## Implemented preview
- 23 tool routes and six support routes; shared workbench, source selection, A/B, waveform transport, effect chain, local WAV/MP3 export.
- 54 editable presets, 16 visualizer templates, 3 aspect ratios, Full HD video recording, waveform images and spectrum export.
- File-based experimental mono vocal pitch correction and experimental live F0-controlled AudioWorklet. Neither is certified studio-quality.
- Local project library with IndexedDB transactions, portable backup, batch queue with ZIP and isolated retry, local preset favorites, recent tools and explicit original/processed handoff.
- ID3v2.3/v2.4 editing, original MPEG payload and untouched supported frames preserved; unsupported flags rejected.
- 537 country-keyword rows reconciled from the supplied plan, 204 proposed targets, static mapping audit. Not live search-volume verification.
- Versioned PWA cache, offline export, conservative decode/render/export estimates, monthly GitHub quality checks.

## Release gates
See [QA evidence](docs/QA.md) for exact tested behavior, explicit limits and unresolved quality/business gates. Automated Chrome results do not establish actual mobile/Safari performance, audio fidelity, real microphone latency or production readiness.
