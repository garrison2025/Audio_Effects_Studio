# Slowed Reverb Tools
[Slowed Reverb Tools](https://slowedreverbtools.com/) is a public, ad-free browser-local audio toolkit. The owner authorized indexing on 2026-12-08. Public contact: contact@slowedreverbtools.com. Commercial validation remains pending; no advertising or paid service is enabled.

## Run
Node 22. `npm ci`, `npm run check`, then `npm run dev` (http://localhost:4173/).
Cloudflare Pages: Framework None, build command `npm run build`, output `dist`, Node 22. No backend, database or runtime external API. Main builds publish canonical pages and a sitemap; branch previews remain noindex. Mailbox delivery, real-device acceptance, commercial and advertising gates remain separate. See [domain setup](docs/DOMAIN-SETUP.md).

## Implemented tools
- 23 tool routes and six support routes; shared workbench, source selection, A/B, waveform transport, effect chain, local WAV/MP3 export.
- BPM and song key finder: original/processed estimates, sampled tonal alternatives, Camelot/Open Key, waveform-aligned estimated beat grid, half/double tempo draft controls, manual confirmation, sequential local batch analysis and CSV export. Estimates are not verified ground truth.
- 54 editable presets, 16 visualizer templates, 3 aspect ratios, Full HD video recording, waveform images and spectrum export.
- File-based experimental mono vocal pitch correction and experimental live F0-controlled AudioWorklet. Neither is certified studio-quality.
- Local project library with IndexedDB transactions, portable backup, batch queue with ZIP and isolated retry, local preset favorites, recent tools and explicit original/processed handoff.
- ID3v2.3/v2.4 editing, original MPEG payload and untouched supported frames preserved; unsupported flags rejected.
- 537 country-keyword rows reconciled from the supplied plan, 204 proposed targets, static mapping audit. Not live search-volume verification.
- Versioned PWA cache, offline export, conservative decode/render/export estimates, monthly GitHub quality checks.

## Release gates
See [QA evidence](docs/QA.md) for exact tested behavior, explicit limits and unresolved quality/business gates. Automated Chrome results do not establish actual mobile/Safari performance, audio fidelity, real microphone latency or production readiness.
