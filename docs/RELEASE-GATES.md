# V1.3 release status — 2026-12-08

> Current public status (2026-12-09): `slowedreverbtools.com` is live and owner-authorized for indexing, with 29 canonical pages and a sitemap. Both legacy hosts passed eight independent HTTP/HTTPS 301 checks in run 48193902247. Earlier preview-only/noindex and domain-purchase statements below are historical records, superseded for public indexing only. Commercial GO, physical-device/listening, legal/mailbox and advertising isolation acceptance remain separate and pending. See [public closure record](qa/public-site-closure-2026-12-09.md).

This is an engineering/preview register, not permission to publish. The original V1.3 §11.2 and §13 remain authoritative. No change to 23 tools, 29 routes, 54 presets, 16 templates, or 537 research / 204 proposed keyword rows.

- ENG-01: fixture/DSP tests and 132-file encoder distribution audit passed; qualified listening, real vocal/music fixtures and final license/legal review remain pending.
- ENG-02: local budgets, direct long WAV and repeat export tests; whole-buffer inputs/outputs and physical-device peaks remain restricted.
- ENG-03: preview denies third-party scripts and is noindex; distinct-origin production/CMP not yet authorized or proven.
- ENG-04: Chrome/Firefox/Edge/Linux WebKit automated checks and actual hosted macOS Safari smoke passed. Full desktop Safari codec/permission/video/offline matrix and physical iOS/Android evidence remain pending.
- ENG-05: 54 render/decode, 54 level-matched synthetic audition pairs and 48 video combinations generated; full visual and human listening review pending.
- ENG-06: transactional session/project and two-tab conflict tests, PWA update and rollback evidence passed in automated CI; physical device recovery remains pending.
- ENG-07: static page content and keyword mapping, target Google SERP/English review pending.
- ENG-08: build/resource/security/monthly checks and deployed-preview HTTP/version parity passed; production real-user CWV, account-wide quotas and actual scheduled invocation remain pending.

## Public research, not geographically verified Google rankings

2026-12-07 public web result samples: https://www.slowedandreverb.io/, https://slowedandreverb.app/, https://slowandreverb.com/, https://audioeditlab.com/, https://nightcore.tools/, https://makeaudio.app/nightcore-maker, https://naadmix.com/sped-up/, https://www.tunepocket.com/bpm-changer/, https://ownsound.org/waveform-generator/, https://toea.com/audio-waveform-image, https://reverseaudioonline.com/, https://www.tunepocket.com/reverse-audio/, https://soundlab.tools/en/8d-audio/, https://audio.clipsconvert.com/8d-audio/, https://pro-media.io/audio-equalizer/. These show task relevance and overlapping feature competition. Local processing already exists in several peers; privacy alone is not a unique advantage. No new entrant growth/ownership/traffic or US/UK Google top-ten ranking is established by this search. Keep all unconfirmed keywords PENDING and noindex; no invented traffic/RPM. Need dated target-country SERP and independent later entrant / weak growth comparison per §13, AI alternative task comparison, and approved paid-ad evidence. Cloudflare official limits https://developers.cloudflare.com/pages/platform/limits/ (25 MiB per asset, 500 builds/month on Free at check; account-wide consumption unknown). Google official CMP https://support.google.com/adsense/answer/13554116?hl=en.

## UI design choices

Retain Studio 3 compact timeline and original design language; improve information density and color contrast, 44px mobile primary actions, visible keyboard focus, reduced motion, light/dark consistency, semantic groups, live region and range value descriptions. Automated axe scans and screenshots are not visual or screen-reader certification. No design claims beyond evidence. Production gate remains PENDING / NO GO.

## Distinct-origin advertising boundary lab (not deployed)

`lab/editor-protocol.mjs` accepts only v1 NAVIGATE_TOOL with exact parent origin and source and allowlisted slug, rejecting all extra fields. `scripts/isolation-check.mjs` hosts the existing built editor and public and unapproved shells on three local origins, enforces exact frame-ancestors/Host and editor CSP, and probes cross-origin DOM/storage/CORS, malicious messages, retained local project, same-editor navigation, actual download and no private data crossing. This is a synthetic same-site localhost proof; its bridge is not injected in the public preview or production build. The user must approve the actual internal-origin deployment once a domain exists. Production DNS/TLS, same-registered-domain browser partition/PWA/mic, CMP/ad policies, malicious overlay and real ads remain unverified; continue no ads/no analytics. Do not use a same-origin script as an isolation substitute.

## Actual screenshot review

Run 47794926093 artifact 16048628486: manually inspected desktop 1440 dark and 390 mobile dark screenshots. Workbench hierarchy was legible, but an erroneous first-install PWA update notice obstructed the waveform, with cramped text on mobile. This change suppresses notice on first installation and places genuine updates in normal page layout above main. Added exact regression. Axe initially flagged generic-span aria-label on rendered peak in all 31 scans; now exposed as adjacent screen-reader-readable text. Re-run all scans, retain screenshots. Previous main PWA PR #16 and convolution PR #18 passed and merged; combined main run 47795167385 succeeded.

Run 47796474266: 31 automated accessibility scans zero rule findings; 8 isolation scenarios passed. Last Host check returned 200 via Node fetch; retry using raw HTTP and log actual rejected Host (not a relaxed assertion). Also repaired task-specific example button lost after in-place tool navigation; added browser regression. Latest branch remains pending until full checks pass.

## Additional format, permission and performance evidence candidate

PR #19 merged at e9229a4 after 125 unit, 21 engine, 48 media, 9 stress, 8 PWA, 31 axe scans with zero findings, 9 isolation tests and in-place example handoff regression. Lab Host rejection explicitly recorded `other.example` and HTTP 421. §7.4 input matrix uses original synthetic 440 Hz audio with actual FFmpeg-generated MP3/WAV/FLAC/AAC/Ogg, real browser import and WAV download, duration/frequency and SHA checks. Unsupported optional codecs are explicitly distinguished from successful decode; WAV/MP3 failures block tests. Microphone rejection injected at platform API: both recorder and live monitoring must recover and preserve file/export. §12.1 cold local Chrome test records actual fetched initial JS gzip, LCP, CLS, and limited event-duration proxy at 390/1440, three runs each; not field INP or real devices. Await CI; no production gate change.

PR #20 initial run: Chrome 5/5 codecs and 2/2 denied permission recovery; Firefox 5/5 codecs but live rejection timed out; Linux WebKit WAV passed, MP3 zero-crossing estimate failed (not yet a confirmed codec defect); lab mobile LCP median 1000 ms, CLS max 0.2234 (above 0.1), desktop 156 ms / 0.0065; initial JS 95804 gzip bytes. Revised permission sequence avoids awaiting suspended AudioContext before requesting microphone, times out resume after permission; spectral dominant frequency and energy concentration used to test the actual fundamental rather than codec-edge noise crossings (retain crossings diagnostic); pre-hydration mobile rail geometry matches collapsed layout, and shift source attribution records actual remaining sources. Full retest required.

Second PR #20 run (47799338033 / 47799338022): all 15 actual format conversions passed; Chrome/Firefox both denial paths passed. Linux WebKit recorded MP3 2.03755 seconds (encoder padding) and 441.43 Hz dominant frequency, but recording denial expected literal message timed out. Capability-aware QA now records native MediaRecorder/capture/worklet support before injection, distinguishes unsupported graceful fallback from actual denial, and requires successful recovery export. Bounded microphone request releases late tracks after timeout/cancellation; four new unit tests. Mobile CLS dropped from 0.2234 to 0 across three runs; LCP 968ms, desktop LCP 144ms/CLS 0.00649, gzip 95956 bytes, click proxy 72/40ms. Monthly extended and release lab failure reporters create/update exact-title issue only on scheduled failures; actual scheduled invocation not yet observed. No production gate change.


## Project-store concurrency evidence candidate (V1.3 §5.5/§5.8)

PR candidate adds an actual Chromium two-tab IndexedDB test: explicit save/restore, metadata-only BroadcastChannel notifications, compare-and-swap update, simultaneous writes against the same revision (one update + one conflict copy), stale-delete rejection, invalid schema atomic rejection, recipe-only save and clear. Synthetic 4096-frame fixture only. Await CI before ENG-06 status changes; does not establish iOS Safari/Android storage quota or multi-device/cloud sync.


## Additional browser matrix coverage

PR candidate adds a Linux Microsoft Edge channel (`msedge`) job in the core quality workflow, so it runs on PRs and main checks independent of the extended workflow's path filter for the automated engine and actual input-codec matrix, alongside the existing Chrome, Firefox and Playwright WebKit workflows. This is an additional reproducible Edge engine check, not proof of Windows-specific Edge behavior or a substitute for native Safari, iOS Safari, or Android Chrome. Those physical/browser-specific environments remain pending under V1.3 §7.4 and §11.

WebKit permission test note: Linux Playwright WebKit may reject native microphone permission before the injected own-property wrapper increments its counter. The test now records and requires the explicit in-page headphone confirmation, a fresh `Live monitoring unavailable: ... permission denied` status, preserved source, and a successful export; if the wrapper intercepts, it records deterministic denial instead. This is a real browser permission-denial path, not proof of physical microphone hardware.

The Edge job is attached to `.github/workflows/quality.yml` (not a newly added workflow file), so the base-branch PR workflow dispatches it reliably. It is included in scheduled failure issue reporting; the extended Chrome/Firefox/WebKit matrix remains unchanged.


## Support-page content and launch prerequisites (2026-12-08)

V1.3 §§8–9, 11: replace the five previously thin support pages with individually authored preview content: About (methodology and limitations, source/reference links), Contact (confirmed public issue tracker for non-confidential technical feedback), Privacy (local storage, permissions, caching, host requests, deletion, no ads), Terms (rights, backup, limitations), Copyright (rights and no public song library). No new route, no runtime dependency, no invented email, identity, legal jurisdiction or licensing grant. The GitHub repository is public and issues are enabled; it is NOT a private copyright or privacy contact. Production operator identity, private contact, applicable legal review and advertising/CMP disclosures remain pending. Audit the five rendered page bodies. Preview noindex and third-party script ban unchanged.


Edge actual Linux browser evidence: run 47946620969, seven environment checks, five actual input formats and both microphone permission recovery tests passed. Combined support-page and Edge candidate includes corrected Playwright dialog.type() verification for native WebKit denial. No production release authorization.

## Verified merged evidence — 2026-12-08

Historical candidate notes above are superseded by these dated results, not deleted. All engineering gates remain pending where mandatory evidence is missing. §13 GO is unchanged.

- #25 merged dd49c188: live probe 47949257720 recorded 33/33 PASS, 29/29 HTML byte matches, same service-worker hash, noindex/CSP/robots/404. #26 merged 2127ca03 after all three workflows passed: 47950684957 / 47950684838 / 47950684834. Encoder report: 132 pinned files byte matched, 609875-byte source archive, GPL/LGPL texts and ISC notice. Technical integrity only, not legal approval.
- #27 merged 55eb7de5: run 47951022228 generated 54 synthetic A/B pairs (108 WAVs), RMS matched, reviewer CSV and answer key. Artifact 16118172608 (69,596,950 bytes, 14-day retention). HUMAN_REVIEW_PENDING. No real human music/vocal or listening approval.
- Main run 47951553038 passed; actual live probe recorded 29/29 byte-matched pages and SW hash cd3d9f94cf9bf52b4391434311adea5e9c289b38b4ad8c3a1a1356d3906134d6 on both sides. Noindex and ads-off preserved.
- #28 merged b344a447: native SafariDriver run 47951445468, job 147090287055, macOS 15.8.2 ARM64 hosted, reported Safari 27.2, 29 route checks + UI demo + combined DSP and WAV16/24 native decode (3.02 seconds, 2 channels, decoded rate 48000 Hz for both, source render rate 44100). Artifact 16119361227 includes screenshot and JSON. This is actual desktop browser smoke evidence, not a complete §7.4 matrix, physical hardware, actual download/share, microphone, or iOS proof. PR quality and release lab also passed. Native Safari runs on demand only.
- New live probe candidate adds every runtime asset byte comparison, required HTML parity, and public encoder archive member-content comparison. Await actual CI and deployed probe output before claiming these new checks passed.

## Remaining native device and listening evidence requirements

Use the exact six-environment §7.4 matrix, recording date, hardware/OS/browser versions, fixture, settings, downloaded output hash and failure/unsupported reason. Physical iOS Safari and Android Chrome: actual local file picker (five codecs individually), WAV16/24 at 44.1/48kHz, four MP3 bitrates, independent tempo/pitch, microphone accept/deny and recovery, video 1080p/720p with real container/audio/video/fps/sync readback, IndexedDB save/restore/delete, PWA offline/update/install, cross-tool state, background/foreground resume and low-memory recovery, Blob download/system share. Keep unsupported conditional formats explicit. Ads/CMP/production isolation require separately approved actual deployment. Use own/authorized real vocal, percussion, piano and stereo music for level-matched human reviews, not synthetic evidence alone. Record actual review outcomes for each preset and visual template; no inferred pass from file existence.

## Latest merged preview evidence (2026-12-08)

- PR46 merged live playback FFT, bounded single-gain audition and 24 Open Key conversions; three CI suites passed.
- PR47 merged native EQ automation parity: Chrome max settled peak error 1.49e-8, native Safari 0 on the tested 1 kHz sine, 44.1/48 kHz stereo; native Safari five true codecs and four MP3 bitrates passed. This does not prove full filter-history equivalence or musical listening.
- PR48 merged at a66c868e after all three CI suites passed (47978103136, 47978103156, 47978103177); controlled live EQ is opt-in, limited to eligible fixed-topology single bell EQ, source headroom and matching rate, reduced monitor gain. Default peak protection remains on; complex chains retain background render. This is not general continuous DSP.
- Deployed main 832a1e36 verified in run 47977519460: HTTP, 29 exact page bodies, asset/source integrity, restrictive CSP, noindex and SW SHA256 a0c4d90892439678827e7d6a78fabe49085030f32d4814ef3bc7bcf567707868 matched. Latest merged a66c868e requires a fresh deploy probe.
- PR candidate adds real native Safari EQ workbench monitor test and three 16-template contact sheets. Human visual and musical listening, physical iOS/Android, full commercial evidence and domain/ad isolation remain pending. No production release authorization.

### Visual contact sheet inspection (2026-12-08)

Actual Chrome artifact run 47978594949 / browser-evidence 16131796112 contains 16×3 generated contact sheets, inspected across landscape, square and portrait. Radial Spectrum and Particle Pulse were barely legible at the chosen low-energy frame; Starfield, Retro Grid and Album Frame overlapped the title/artist region. These are review findings, not a pass. Candidate fixes reserve a clipped artwork area above text, group logarithmic spectral bins and compress display dynamics for visibility, and add a subdued radial guide/minimum particle size. Test 15 affected template/ratio combinations for visible artwork and zero mint artwork pixels in the reserved footer; regenerate all sheets. Retest actual exported video and keep human aesthetic review pending. Native Safari first workbench test failed at Canvas readback with InvalidStateError; candidate now observes real FFT bins from AnalyserNode and keeps actual UI state/screenshot evidence. No native test passed claim until retest.

### 180-second boundary and recording review candidate

PR50 merged at 1c8b9ab0 after four CI suites passed. Actual 180 s 44.1 kHz stereo WAV input (31,752,044 bytes) produced 16,385,350-byte VP8/Opus WebM, 1280x720, 5400 frames, 30 fps, 9001 audio packets, decoded Opus duration 180.0135 s, start/end packet timestamp skew 0/20 ms. FFmpeg 6.1.1 and libopus full decode passed; CI export 28.866 s, estimated working bytes 264122225 (not observed RSS). Artifact 16132053251 in run 47979868453. Main 47983069585 confirmed exact deployed preview version, matching SW SHA256 2eb90adaedd38ebd12514c7de0d5357ce4d42a95a9efc6dbc14674fd66c9b0c3. No mobile, 300 s, long 1080p or perceptual sync claim.

Candidate QA-only acquisition: Study2.ogg (Richard Kearns, CC BY 3.0), Djembe_accompaniment.ogg (Michi Henning, CC0), Joris Luyendijk - voice - en.flac (Vera de Kok, CC0), with source page, author, license URL, original/excerpt SHA256, FFprobe metadata and modifications. The 54 presets rotate over three six-second recording excerpts; this is not a full cross-product or proof of musical quality. Real isolated sung vocals and verified stereo music still needed. External source acquisition is a one-off dedicated PR action, never in the product, deployment or monthly maintenance. Acquisition failures block pack generation. Source-page licenses are a preliminary rights check, not legal clearance or consent to voice cloning. No synthetic fallback or human PASS claimed.
