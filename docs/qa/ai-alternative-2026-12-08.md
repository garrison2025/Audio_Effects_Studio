# AI replacement experiment — 2026-12-08

Status: PARTIAL for V1.3 §13.3. Not commercial GO. The three site tasks were tested in real Chrome 158 through actual workbench UI (PR53, 47989225257, artifact 16136706184). A separately AI-authored Python/SciPy and FFmpeg 7.1.5 local replacement was actually executed from the same original six-second stereo 44100 Hz WAV. Source SHA256: 253067bf21d12c7fc71a01ee931e0bae23b73c19389bf06aa42b7cf8956568df. No private user audio. The comparison archive aes-ai-comparison.zip was delivered in the project chat; output hashes below preserve the evidence independently of CI retention.

| Task | Site result | Independent replacement |
|---|---|---|
| Linked .8x speed, .25 wet mix | 9.92 s, 349.91455 Hz dominant, peak .186285; 1749932 B; 2861 ms | 9.899977 s, 349.91455 Hz, peak .182465; 1746400 B; 124.66 ms |
| Preserve pitch .75x | 8 s, 441.43066 Hz, peak .220832; 1411244 B; 865 ms | 7.992721 s, 441.43066 Hz, peak .220795; 1409994 B; 168.15 ms |
| Waveform PNG 1080x1080 | 254074 B; 231 ms | 5659 B; 147.70 ms |

Site timings include automated local UI import, settings and download, four scripted actions per task. Independent script times start after imports and source read. Different hosts, timing boundaries, IR, limiter and visual styling; no comparison of elapsed time or file size as quality indicators. No human listening, matched human task times, public AI SaaS or search alternative tested.

## Alternative recipe and output integrity

Slowed: scipy.signal.resample_poly(x,5,4,axis=0); stereo 2.4s decaying Gaussian-noise impulse response using numpy RNG seed 17, exponential time constant 0.34 s, normalized channel energy; 0.75 dry + 0.25 fftconvolve wet, ceiling -1 dB, PCM16. SHA256 b10ee0083e670370fd89df09e8023058b5632583d450f3947b86f71c7b57dd33.

Preserve: ffmpeg -i original-6s.wav -af atempo=0.75 -c:a pcm_s16le preserve-pitch.wav. SHA256 7f9ca9195907289804999a43f148fee7d22fa2a81115c5c564bffdd86f75a1fa.

Waveform: ffmpeg -i original-6s.wav -filter_complex showwavespic=s=1080x1080:colors=0x7ee7c4 -frames:v 1 waveform.png. SHA256 c772a0f857271f177b18554d45b8dc14c24a522329d3caa09b50501be9db8d72.

Site report and original fixture: https://github.com/garrison2025/Audio_Effects_Studio/actions/runs/47989225257/artifacts/16136706184 (14-day retention). Original comparison log: issue #24 comment 7506428930.

## Interpretation

AI-generated code can substitute the basic computation. Browser UI, repeatability, immediate audition and local workflow without dependency installation are defensible product directions, not proven user preference or resistance to AI. No production authorization. No runtime Python/FFmpeg dependency, external service, scope expansion or recurring expenditure. Further tests should compare a publicly available alternative on the same tasks and settings, record consent/network/upload, actual outputs, human steps and timing, and never infer unavailable data.