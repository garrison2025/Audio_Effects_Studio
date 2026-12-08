# V1.3 §7.4 final native environment evidence refresh

No production or commercial approval. Baseline: main `1e597629a58d387026a24f6a126e290b7802851e`, PR72 Extended preview evidence run 48022401354: Chromium, Firefox, Playwright WebKit, media, stress and project-store jobs succeeded. Main run 48025794027: actual preview HTTP, all 29 HTML bodies, runtime asset bytes and service-worker fingerprint matched; report status PASS; noindex/CSP and actual 404 checks passed. Linux Edge quality job passed. These runs are not physical device tests.

This dedicated branch adds only an opt-in branch condition to the existing native Safari and Windows Edge workflows. It does not enable recurring native runs, paid services, ads, tracking, indexing or additional product scope. Record the new native workflow run IDs, exact commit, OS/browser, fixture and checks after completion; no results prefilled.

## Physical device evidence still required

For each of iOS Safari and Android Chrome record actual device model, OS and browser versions, date, exact deployed commit, source fixture and settings, output hash, result and failure or unsupported reason. Do not mark PASS based on desktop emulation.

| Capability | iOS Safari | Android Chrome |
|---|---|---|
| Real picker MP3/WAV/FLAC/AAC/Ogg individually | UNTESTED | UNTESTED |
| WAV16/24 at 44.1/48kHz independent readback | UNTESTED | UNTESTED |
| MP3 128/192/256/320 actual export | UNTESTED | UNTESTED |
| Preserve-pitch tempo / independent pitch | UNTESTED | UNTESTED |
| Microphone grant/denial/recovery and live latency | UNTESTED | UNTESTED |
| 1080p video + audio, conditional 720p, independent container/track/fps/duration/sync and download/share | UNTESTED | UNTESTED |
| IndexedDB save/restore/delete and storage restrictions | UNTESTED | UNTESTED |
| PWA install/offline/update and foreground/background recovery | UNTESTED | UNTESTED |
| Cross-tool state, repeated export, low-memory/Blob limits | UNTESTED | UNTESTED |
| Actual production ad isolation | NOT AUTHORIZED | NOT AUTHORIZED |

Physical hardware, qualified listening and country-specific Google SERP / independent growth evidence remain open. No claimed field CWV, ad approval or RPM. Do not change scope or enable production until V1.3 gates are satisfied or explicitly revised by owner.
