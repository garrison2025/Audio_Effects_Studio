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

## Verified native refresh results — 2026-12-08

PR74 merged at `2ba438c03d6e9ed3b61fc17568f355d53b0bde26`. Its head `d4e83488ee55a533ac8cee32135e62e87211709c` passed all four triggered workflows: Preview quality 48026714929, Preview release lab 48026714931, Native Safari 48026714959 and Windows Edge 48026715059. Windows Server 2025 Datacenter hosted VM: environment 7/7; five inputs WAV, MP3, FLAC, M4A/AAC and Ogg/Vorbis all DECODE_EXPORT_PASS; recorder and live monitoring permission-denial recovery both passed (job 147341238846). macOS 15.8.2 hosted Safari 27.2: all 29 routes, demo import, native DSP WAV16/24 decode, scheduled EQ parity, monitor FFT, five actual codec fixtures and MP3 128/192/256/320 kbps worker output passed (job 147341577712). Native Safari output was checked through encoder/decoder paths, not OS download/share or physical microphone. Physical iOS/Android rows remain untested.

Main `3eb80d787f06c70244deb815d84866d4ab2507d4` online verification run 48026685959, job 147340999930: report PASS, 29/29 HTML byte matches, no FAIL entries, SW expected and actual SHA256 `7a30761e88395d4e22112bcdc75f33a3d3b6a0ce5be2f8b54bfcdd6d8de177a1`. The PR74 merge changes workflows/docs only. Do not claim its exact deployment until independently verified.
