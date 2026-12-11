# V1.3 acceptance record

**Current status (2026-12-11):** public site `slowedreverbtools.com` is owner-authorized for indexing, ad-free, with Fusion V3 design released. 26 scoped code remediation items have been merged through `d535c62a83f10f4bc6bbe71ab31ad12363b04c03`. Integrated PR98 evidence: 169/169 unit tests, three passing workflows including PWA 8/8. See [December 11 remediation closure](qa/remediation-closure-2026-12-11.md) for exact evidence and remaining gates. Final public deployment of that commit, commercial GO, qualified listening, physical mobile/device evidence, mailbox and legal/advertising approval remain separate and are not asserted here. The following sections are historical snapshots, not the current release policy. The 537 country-keyword records and 204 proposed active targets remain intact; manual geographic SERP and English intent review are open. Engineering gate register: [final release checklist](FINAL-RELEASE-CHECKLIST.md).

## Reproducible evidence (GitHub Actions)
- PR #4, main 97127d2: run 47757012901, 26 unit tests and Chrome batch: three source files × two versions, four real MP3 outputs in ZIP, damaged inputs, isolated retry.
- PR #5, main 83043b6: run 47758832447, 36 unit tests; source-frame selection, trim, loop, A/B mapping, portable backup, 16 × 3 static visualization outputs, real 1920×1080 video metadata, mono vocal correction worker and WAV export; static registry and all 29 routes.
- PR #6 intermediate run 47759615807, 40 unit tests: all 54 presets rendered and WAV decoded, 24-bit/48 kHz mono WAV and four MP3 bitrates decoded, actual offline reload/WAV export, actual AudioWorklet graph with synthetic oscillator F0 probe. The latter is not a physical microphone or round-trip latency test.
- PR #6 intermediate run 47760104440: MP3 ID3 editor preserves original MPEG payload in Chrome; ID3v2.3/v2.4 unknown-frame preservation and malformed input rejection fixtures.
- Latest complete acceptance: use the passing head commit/run linked from PR #6, not the intermediate evidence above. Failed runs are retained in Actions. In particular, run 47760252555 caught a disabled processed-source handoff option; the subsequent fix resynchronizes the control after render completion.

## Gate matrix
| Scope | Automated evidence | Remaining release evidence |
|---|---|---|
| Local decode, DSP, export | Node fixtures, Chrome WAV and MP3 decode, real 54-preset output, sample-peak limiter and budget estimates | Representative music listening, WSOLA/pitch/reverb quality, actual peak memory, real device stress/long file tests |
| Vocal correction | Note-specific offline PSOLA fixture, worker WAV export, synthetic live AudioWorklet control probe | Human vocal evaluation, actual mic permissions/feedback/round-trip latency and device quality; live prototype differs from offline algorithm |
| Visualization | 16 templates × 3 ratios static, real Full HD video metadata | All template video export combinations, content/timing/audio-video sync and browser/device recording compatibility |
| Local state and privacy | Project migration fixtures, backup restore, CAS conflict, batch retry, offline reload; no external requests observed in Chrome | Real simultaneous tabs, adversarial quota/migration/large-file cases, Safari/mobile storage behavior |
| Metadata | ID3 editing and original MPEG preservation; optional known tag/cover transfer on re-encode | Broader file corpus; unsupported formats/flags deliberately rejected |
| Routes and interaction | 29 HTTP 200 routes, static link audit, Chrome 320/390/768/1024/1440 viewport overflow checks | Six real environments and accessibility/user-task review; viewport emulation is not device certification |
| SEO | 537 country rows, 204 proposed targets, 23 tool route mapping, static noindex audit | Live US/UK SERP intent and independent follower business gate; production canonical/sitemap/indexing approval |
| Monetization and launch | Preview contains no ad SDK, backend or paid runtime API | Domain/contact email, authorized privacy/CMP and ad origin, actual Cloudflare production verification, business GO |

## Preview engineering limits
Input file 32 MiB; decoded PCM estimate 96 MB; conservative estimated render/export budgets 128 MiB mobile / 384 MiB desktop, not measured browser RSS. Batch 9 sources × 3 versions with 48 MiB retained outputs; sequential jobs, session-only. Local projects capped at 30 and 256 MiB. Vocal correction mono ≤30 s; video ≤60 s and 48 MiB. Limits are intentionally conservative and require real-device validation. No background audio/video processing or paid cloud service. MP3 uses pinned, locally served lamejs 1.2.1 with source/license materials; full distribution and patent/legal review still required.

Monthly GitHub Actions rechecks the same gates, stores evidence and reports failures without automatically publishing or buying anything. Production must not be marked GO merely because CI passes.

## Extended QA candidate
Main 96fb7cf passed run 47760851511. The extended evidence workflow adds 48 actual Full HD downloads, independent ffprobe and ffmpeg decoding, geometry/packet timing/frame rate and audio energy. Spectrum Bars has a separate synthetic content-onset measurement; packet offsets alone do not establish content sync. Linux Chrome, Playwright Firefox and Playwright WebKit (not Safari) probes cover five file replacement/export cycles, format decode, Quick/Studio changes, two-tab CAS, offline export and video. Video export cancels if the page becomes hidden instead of silently producing stalled animation. Extended evidence pending until CI returns results; no real mobile or physical microphone certification.

First extended run 47770301741: Chrome 7/7, Firefox and WebKit 6/7, real-time Full HD matrix 1/48; failures in frame cadence and stream end timing. Deterministic VP8/VP9 + Opus WebCodecs path now generates fixed source-time frames and local WebM, with bounded packet memory, encoder cleanup, actual capability checks and fallback to MediaRecorder. This is a candidate until decoded media matrix passes; no claim of support merely from API presence.

## Long-file resource candidate
PR #7 main 1f87d47, run 47772410928 passed; extended run 47772141031 passed 48/48 short Full HD videos and 21/21 browser engine probes. This change counts retained editor/queue/download resources with shared buffer deduplication, adds pre-decode and video memory estimates, bounds frame queues, and emits WebM via Blob parts instead of repeated whole-file copies. Long fixture candidate: 160s stereo WAV, mobile-emulated refusal/recovery, five 10s replacement/exports, extreme tempo/cancellation, 30s Full HD and 60s 720p stereo video, cancellation/recovery. Linux browser process-tree RSS is sampled, not exact physical device peak memory; results pending CI. Current 32 MiB input/60s video caps unchanged, 5/15 minute targets remain unapproved.

## V1.3 missing workflow implementation
Custom preset JSON storage/import/export (strict schema, no file-specific selection nodes), editable parametric EQ with actual Biquad response plot and filter types, and original-file batch BPM/key analysis in a cancellable worker with per-file CSV and Camelot neighbors. Automated evidence pending. No change to production gate.

## Audio precision candidate
Band-limited polyphase resampling, 432 Hz preserve-duration control, explicit auto/static panner, fixed-space positioning, source-select reverse gain and fade, mono fold-down warning, estimated beat grid and uncertain key alternatives. 24 Camelot mappings checked independently of key detection; synthetic pitch fixtures and noise guards do not constitute human listening approval. Evidence pending CI.

## Chunked WAV candidate
Regular WAV export now generates bounded chunks with cancellation. Volume Changer and Channel Converter have a distinct direct integer PCM WAV workflow (original sample rate, gain, optional global peak attenuation/normalization, channel selection, PCM16/24). It reads file slices, does not decode or retain whole PCM, and can optionally write to a user-chosen file via File System Access where available. Complex chains and compressed inputs still require the existing whole-buffer budget; direct mode does not apply that chain. Absolute limits and memory estimates are conservative, device-specific, and not certification. Automated tests pending.

Added actual 900-second desktop and 300-second mobile-emulated mono PCM WAV fixtures at 44.1 kHz, direct block export and sample gain verification. This does not extend the complex DSP editor to those durations, nor certify physical mobile memory. File System Access physical save dialog remains user-driven and is not automated; cancellation is tested through a mock sink.

## Mobile interaction candidate
Source plan §6.1: two-pointer pinch with anchored midpoint, zoomed waveform drag pan, numeric range and keyboard equivalents, coarse-pointer 44px transport/selection targets, safe-area spacing and explicit last-export Web Share capability detection. Playback pauses on hidden page and requires explicit resume. Browser tests use synthetic pointer input and mocked OS share API (not physical touch or actual system sharing). Real iOS/Android device and screen-reader review remain open. PR #11 c2bb7bf passed 62 unit, 21 engine, 48 video and 9 stress checks; 900s desktop and 300s mobile-emulated direct WAV passed.

## Analysis and selection safety candidate
Plan §4.3/4.4/5.4/7.2: actual 24 synthesized chord cadences (separate from mapping tests), offline and live bounded harmonic-evidence guard to bypass ambiguous/multitone frames, pitch CSV classification, and per-file time-domain trim/reverse mapping. First enabled selection effect only for multi-file batch; full-length end follows the target file, partial out-of-range selections fail individually. Harmonic ambiguity is inherently not proof of isolated human voice; cannot certify all polyphony or listening quality. Tests pending CI. Previous PR #12 main 757aab7 and Cloudflare deployment 59ee2be6 confirmed.

## Tool-specific static content candidate
Replaced generic paragraphs with 23 independently authored workflows, input/output specifications, parameter tables, examples, 69 FAQs and related-task distinctions. Original generated PCM examples cover 9 source types; metadata generates an MP3 locally. No autoplay; optional preview RMS attenuation only (not calibrated loudness or export modification). Static SEO audit maps all 204 proposed placements to actual visible HTML and reports normalized phrase presence as a diagnostic, never a keyword-density requirement or SERP pass. Manual English/intent review, all real-device tests, exact SERP and publication gates remain open. Prior main 0aae2d9 Cloudflare deployment 5c1fc731 and post-merge build confirmed.

## Stateful DSP block candidate
V1.3 §7.3: fixed-length gain, normalize, channel, pan, autoPan, spatial, distortion, bitcrush and limiter stages use 32768-frame maximum chunks with cancellation, global phase/hold indices, source-index reflections and persistent limiter deque/envelope. Normalize/limiter scan peak globally. Input/output PCM still reside in memory; no expansion of import duration caps. Tests compare nonaligned 997-frame blocks with original whole-buffer reference across mono/stereo and assert mid-stage cancellation. EQ, convolution, WSOLA and vocal remain whole-buffer algorithms; no claim of full streaming or listening certification. Prior main 48ed6b6 Cloudflare deployment ea000ecd confirmed.

## PWA update transaction candidate
§6.1/ENG-06: include service-worker generator code in content cache hash so worker-only changes cannot reuse the active cache name. Do not mix uncached static version assets from network; fail closed. Explicit update locks the workbench only after confirmation; require sole requesting client; unblock on rejected activation. Real Chrome update/failed-install/rollback tests on localhost and same-origin IDB hash/restore, synthetic audio only; actual installed mobile PWA and eviction remain unverified. Prior main 9c797e2: 109 unit, 21 environment, 48 video, 9 stress passes on PR #15.

PWA first regression: five scenarios passed; confirmed activation after closing the second tab timed out (run 47791398448). Strengthened client eligibility polling, MessageChannel activation acknowledgment, controller takeover detection, retry recovery and nonempty static-cache checks; full retest required.

Second PWA regression (47792448837) stopped at first-install exact cache key assertion; do not count previous superficial install check as full pass. Install now uses absolute same-origin requests and verifies each cached response before succeeding; browser evidence logs actual cache request URLs, missing manifest entries, and requires exact allowlist equivalence. Retest required.
