// Original, task-specific English content; source: V1.3 §4, §8.2 and implemented preview controls.
export const toolContent={
  "slowed-reverb": {
    "heading": "Make a slower, spacious version of your own track",
    "input": "Browser-decodable local audio (standard import up to 32 MiB)",
    "output": "A separate WAV or MP3 remix",
    "fixture": "rhythm",
    "example": "Start with a 120 BPM synthetic rhythm, choose 0.87× and compare the original with the effect. Without the tail, eight seconds becomes about 9.20 seconds.",
    "steps": [
      "Set Speed between 0.50× and 1.00×; linked mode lowers pitch by the same ratio.",
      "Increase Wet mix gradually; use Studio mode for decay and pre-delay. For a short social clip, loop a selected phrase in Studio and compare the exact rendered original/effect before exporting.",
      "In Studio, keep the reverb tail enabled for an uncut ending; listen before downloading."
    ],
    "params": [
      [
        "Speed",
        "0.50–1.00×",
        "Lower values stretch duration; linked pitch also falls."
      ],
      [
        "Wet mix",
        "0–100%",
        "Balances original and reverberated signal."
      ],
      [
        "Decay / pre-delay",
        "0.2–8 s / 0–100 ms",
        "Changes tail length and separation from the attack."
      ],
      [
        "Standard preview import",
        "Up to 32 MiB",
        "Main effect-editor import limit; browser decoding and available memory also constrain practical file size."
      ],
      [
        "Long WAV direct export",
        "Desktop: 100 MiB / 15 min; mobile: 40 MiB / 5 min",
        "Available only in Volume Changer and Stereo to Mono. It does not apply the slowed/reverb effect chain."
      ]
    ],
    "faq": [
      [
        "Can I make slowed reverb without lowering the pitch?",
        "Choose Preserve pitch in Studio mode; time stretching is experimental."
      ],
      [
        "Why is the output longer than the speed calculation?",
        "The enabled reverb tail adds time after the stretched audio."
      ],
      [
        "Can I slow an online song link?",
        "Import a file you have permission to process; no URL extraction or music catalog is provided."
      ],
      [
        "Can I process a WAV larger than 32 MiB?",
        "The regular effect editor has a 32 MiB import limit. Open Volume Changer or Stereo to Mono, switch to Studio, then expand Long WAV · direct block export for integer PCM WAV up to 100 MiB or 15 minutes on desktop, and 40 MiB or 5 minutes on mobile. It changes gain, channels and peak level only; it does not apply the slowed/reverb effect chain. Browser memory limits still apply."
      ]
    ],
    "compare": "Choose Slowed & Reverb for a combined slower, spacious remix; use Reverb Adder for ambience without a speed change, Tempo Changer for a specific target BPM, or Nightcore Maker for faster, higher-pitched music."
  },
  "nightcore": {
    "heading": "Create a faster, brighter edit rather than simply a shorter file",
    "input": "Local audio track",
    "output": "WAV or MP3 with linked or independent pitch",
    "fixture": "rhythm",
    "example": "At 1.25× linked speed, a 440 Hz reference rises to 550 Hz and an eight-second input takes 6.4 seconds before any tail.",
    "steps": [
      "Choose a Nightcore preset or set speed to 1.25×.",
      "In Studio, adjust the high shelf and choose linked or independent pitch.",
      "Compare with the original and check the peak meter before export."
    ],
    "params": [
      [
        "Speed",
        "1.00–1.75×",
        "Linked speed raises pitch."
      ],
      [
        "High shelf",
        "dB",
        "Shapes brightness without creating missing high frequencies."
      ],
      [
        "Independent pitch",
        "semitones / cents",
        "Experimental duration-preserving transposition."
      ]
    ],
    "faq": [
      [
        "Is Nightcore the same as sped up songs?",
        "Nightcore typically combines faster tempo and higher pitch. Sped Up Audio defaults to preserving pitch."
      ],
      [
        "Will a Nightcore converter download music from a URL?",
        "No; choose a local audio file."
      ],
      [
        "Why do vocals sound thin?",
        "Higher pitch and excessive high shelf can make vocals thin; reduce speed or brightness."
      ]
    ],
    "compare": "Use Sped Up Audio Maker for a shorter version with the original pitch, or BPM & Tempo Changer if you need an exact tempo ratio. Nightcore starts with linked speed and raised pitch, rather than simple trimming."
  },
  "tempo-changer": {
    "heading": "Match a track to a target BPM without relying on a song catalog",
    "input": "Local audio with a known or estimated pulse",
    "output": "WAV or MP3 at the selected tempo",
    "fixture": "rhythm",
    "example": "The synthetic beat has 120 BPM. Enter 120 as original BPM and 90 as target; the ratio is 0.75× and eight seconds becomes about 10.67 seconds.",
    "steps": [
      "Enter the source BPM, or use Detect original BPM and verify by listening. For manual tapping, use BPM & Key Finder and send the confirmed original BPM back to Tempo Changer.",
      "Enter target BPM and apply the BPM ratio; confirm the speed is within range.",
      "Choose Preserve pitch or Linked speed & pitch, then audition and export."
    ],
    "params": [
      [
        "Original / target BPM",
        "30–300 BPM",
        "Speed is target divided by original."
      ],
      [
        "Speed",
        "0.50–2.00×",
        "Duration is approximately original duration divided by speed."
      ],
      [
        "Pitch mode",
        "linked / preserve / independent",
        "Preserve and independent use experimental waveform alignment."
      ]
    ],
    "faq": [
      [
        "Can I change the BPM of an MP3 without changing key?",
        "Use Preserve pitch; check the rendered audio for artifacts."
      ],
      [
        "Why does the detector show half or double my tempo?",
        "The pulse can be interpreted at multiple metrical levels. Confirm by listening."
      ],
      [
        "Can I increase the tempo of a song to any value?",
        "The ratio must be within 0.5–2.0; an out-of-range target is rejected."
      ]
    ],
    "compare": "For pitch without tempo change, use Pitch Changer; detect the original BPM with BPM & Key Finder."
  },
  "waveform-image": {
    "heading": "Turn an amplitude envelope into an image for artwork or documentation",
    "input": "Mono or stereo local audio",
    "output": "PNG or self-contained SVG",
    "fixture": "stereo",
    "example": "Load the eight-second stereo example: its left and right signals differ. Enable Separate stereo channels and select the square 1080 × 1080 preset.",
    "steps": [
      "Select the whole track or a source selection.",
      "Choose Classic Envelope for analysis, Gradient Poster for cover artwork, Rounded Podcast Bars for a speech clip, or Minimal Trace for an editorial layout; refine density, amplitude, width and colors.",
      "Select transparent or solid background and dimensions; export PNG or SVG."
    ],
    "params": [
      [
        "Peak / RMS",
        "amplitude envelope",
        "Peak highlights transients; RMS summarizes energy."
      ],
      [
        "Size",
        "100–4096 px per dimension",
        "Actual raster dimensions, not audio duration."
      ],
      [
        "Separate channels",
        "mono / stereo display",
        "Shows distinct envelopes where stereo input exists."
      ]
    ],
    "faq": [
      [
        "Does a waveform PNG contain playable audio?",
        "No. It contains a drawing only."
      ],
      [
        "Can I export a transparent waveform picture?",
        "Enable transparent background; PNG and SVG support the geometry without an embedded audio file."
      ],
      [
        "How is an audio waveform different from a spectrogram?",
        "A waveform depicts amplitude over time; a spectrogram maps frequency energy."
      ]
    ],
    "compare": "Choose Waveform Image for static amplitude artwork in PNG or SVG, Music Visualizer for moving graphics with sound, or Spectrogram to inspect frequency energy over time."
  },
  "bpm-key-finder": {
    "heading": "Find the BPM and musical key of a song from its audio file",
    "input": "Local audio, including browser-decodable MP3",
    "output": "BPM/key estimates, beat grid, CSV report",
    "fixture": "harmony",
    "example": "The example combines a synthesized 120 BPM pulse with a C-major cadence. The reference is known by construction; compare the estimated BPM, key and confidence rather than assuming agreement.",
    "steps": [
      "Import audio or use the known-reference example.",
      "Compare the waveform against the estimated beat grid. Choose half, detected or double BPM as a draft, listen to the track and confirm the source tempo before changing it. Review the estimated key and alternative tonal candidates.",
      "For DJ library preparation, queue multiple original files, sort estimated BPM and key, confirm ambiguous tempos and download the table or estimated beat timestamps; send a confirmed source tempo to Tempo Changer."
    ],
    "params": [
      [
        "BPM",
        "beats/min",
        "Estimated from rhythmic energy changes."
      ],
      [
        "Key / Camelot",
        "major/minor; 1A–12B",
        "Chroma similarity, not a song database."
      ],
      [
        "Confidence",
        "relative algorithm score",
        "Not a calibrated probability; ambiguous sources may be unknown."
      ]
    ],
    "faq": [
      [
        "Can an MP3 BPM detector identify a song by name?",
        "No. It analyzes samples from the file."
      ],
      [
        "What if 60 and 120 BPM both seem right?",
        "Choose the musical beat level you intend to use and confirm the BPM."
      ],
      [
        "Does a neighboring Camelot key guarantee a good mix?",
        "No. Listen to the actual harmony and rhythm before combining tracks."
      ],
      [
        "How do I find the BPM of a song and its key online?",
        "Open a local audio file in the BPM and key finder. The browser estimates tempo from rhythmic energy and musical key from chroma. No audio upload or song title is required. Compare the estimates with listening before use."
      ],
      [
        "Is the song key finder accurate for every track?",
        "No. Silence, percussion, modulating tracks, unusual tuning and ambiguous rhythms can produce unknown or competing estimates. Tempo uses up to the first 90 seconds, while key uses sampled windows across the file."
      ],
      [
        "Is this key finder safe for unreleased demos and beats?",
        "Yes. This MP3 key finder and beat key finder runs 100% locally in your browser via Web Audio and a Web Worker. Your MP3, WAV, FLAC, M4A or OGG files never leave your device, and no account or upload is required."
      ],
      [
        "Why does a fast track show half-time BPM, and how can I verify it?",
        "Drums with alternating accents or double-time hi-hats often create competing half-time and double-time peaks (for example 67.5 vs 135 BPM). Switch between Half, Detected and Double, turn on the Metronome click during playback, or tap along to confirm the pulse by ear."
      ],
      [
        "How do I use the key detector and Camelot Wheel to find compatible tracks?",
        "Use the key detector to find the key of a song and its Camelot code (such as 8A for A minor). For harmonic mixing, test tracks with the same code, one step up or down on the wheel (7A or 9A), or the relative major/minor switch (8B for C major), then confirm by ear."
      ],
      [
        "Can I batch analyze multiple audio files and export BPM and key to CSV?",
        "Yes. Drop or select multiple local tracks at once in this song key and bpm finder, then choose Analyze queued originals. Tracks are processed sequentially on your device, and you can adjust half/double BPM per row, copy single lines, or download the full CSV report."
      ]
    ],
    "compare": "Use this file-based MP3 BPM detector to estimate the original tempo before changing it. Open Tempo Changer to apply a target BPM to the confirmed original or processed version."
  },
  "reverse-audio": {
    "heading": "Reverse a whole sound or a precise section while preserving channel order",
    "input": "Local audio or a user-initiated recording",
    "output": "WAV or MP3 containing reversed samples",
    "fixture": "transient",
    "example": "The example has separated attacks and decays. Reverse the whole file and compare how the attacks become swells; a second unmodified PCM reversal restores the sample order.",
    "steps": [
      "Choose a file; use Select range to set source boundaries or use the full track.",
      "Apply the selection to the first Reverse effect; adjust selection gain and fades if needed.",
      "Listen to the reversed region and save a separate copy."
    ],
    "params": [
      [
        "Start / end",
        "seconds or source frames",
        "Defines the reversed region."
      ],
      [
        "Gain",
        "−24 to +18 dB",
        "Changes the selected reversed samples."
      ],
      [
        "Fade in/out",
        "seconds",
        "Softens the selection edges."
      ]
    ],
    "faq": [
      [
        "Does a sound reverser swap left and right?",
        "No. Sample order reverses within each channel."
      ],
      [
        "Will reversing change the pitch?",
        "The operation itself does not transpose frequency."
      ],
      [
        "Can I reverse only a sentence?",
        "Yes; zoom, select a nonempty section and apply it to the effect."
      ]
    ],
    "compare": "Trim unwanted material with Audio Trimmer before using a backwards sound effect."
  },
  "audio-equalizer": {
    "heading": "Shape a file with a ten-band EQ or editable parametric filters",
    "input": "Local audio",
    "output": "Equalized WAV or MP3",
    "fixture": "spectrum",
    "example": "The test tone contains 100 Hz, 1 kHz and 6 kHz components. Cut the low band by 6 dB, then compare the frequency response and sound.",
    "steps": [
      "Start with the graphic EQ bands; make small cuts and boosts.",
      "Open Studio to change filter type, center frequency or Q and add/remove bands.",
      "Check the combined response curve and rendered peak; reset gains to compare."
    ],
    "params": [
      [
        "Gain",
        "−12 to +12 dB",
        "Boosts or cuts a filter band."
      ],
      [
        "Frequency",
        "20–20,000 Hz, limited by sample rate",
        "Sets the center or cutoff."
      ],
      [
        "Q",
        "0.2–10",
        "Controls selectivity for applicable filters."
      ]
    ],
    "faq": [
      [
        "Is this a system-wide online equalizer?",
        "No; it changes your local file, not system output."
      ],
      [
        "What does parametric equalizer mean?",
        "Frequency, gain and Q can be adjusted rather than using fixed bands."
      ],
      [
        "Why can boosted EQ distort?",
        "The combined response may exceed full scale; use peak protection or lower gain."
      ]
    ],
    "compare": "Choose Bass Booster when only the low end needs adjustment. This equalizer offers ten graphic bands and editable parametric filters for balancing bass, midrange and treble; use Spectrogram to inspect frequency energy."
  },
  "reverb": {
    "heading": "Add room-like ambience to dry audio with an original synthetic impulse response",
    "input": "Local voice or music",
    "output": "WAV or MP3 with optional tail",
    "fixture": "transient",
    "example": "The dry pulse example exposes the difference between attack and tail. Set wet mix near 25%, decay 2 seconds and pre-delay 30 ms, then enable tail retention.",
    "steps": [
      "Choose an original synthetic room-like preset or adjust wet mix.",
      "Set decay, pre-delay and damping; listen for blurred consonants or drum attacks.",
      "Keep the tail if required, or disable it to fit the original length."
    ],
    "params": [
      [
        "Wet mix",
        "0–100%",
        "Balances dry sound and synthetic reverberation."
      ],
      [
        "Decay",
        "0.2–8 s",
        "Controls the synthetic impulse envelope."
      ],
      [
        "Pre-delay / damping",
        "0–100 ms / Hz",
        "Separates attack and softens the tail."
      ]
    ],
    "faq": [
      [
        "Can I add reverb to an MP3 locally?",
        "Yes, if your browser can decode it; export a new WAV or MP3."
      ],
      [
        "Does the concert-like effect reproduce a real venue?",
        "No. The impulse response is generated, not measured in a venue."
      ],
      [
        "Why is my export longer?",
        "Keeping the tail includes decay plus pre-delay."
      ]
    ],
    "compare": "Use Slowed & Reverb if you also need speed and linked pitch changes."
  },
  "spectrogram": {
    "heading": "Inspect the time-frequency structure of a recording",
    "input": "Browser-decodable audio",
    "output": "PNG visualization and bounded CSV data",
    "fixture": "spectrum",
    "example": "The example includes a 1 kHz component. At 48 kHz with a 4096-sample FFT, adjacent frequency bins are about 11.72 Hz apart; check the peak near 1 kHz.",
    "steps": [
      "Set FFT size and window function; select a hop size and frequency range.",
      "Choose linear or logarithmic frequency, dynamic range and a palette.",
      "Hover over the image for time/frequency/relative dB; use a shorter selection for CSV."
    ],
    "params": [
      [
        "FFT size",
        "512–4096 samples",
        "Frequency-bin spacing is sample rate / FFT size."
      ],
      [
        "Hop",
        "128–4096 samples",
        "Time separation between analysis windows."
      ],
      [
        "Relative dB",
        "display range 30–100 dB",
        "Magnitude relative to the implementation reference, not calibrated SPL."
      ]
    ],
    "faq": [
      [
        "Can I convert an MP3 to a spectrogram image?",
        "Import a decodable file and download the rendered PNG."
      ],
      [
        "Why is my CSV refused?",
        "The output is limited to 200,000 rows. Reduce the selected time/frequency region or increase hop."
      ],
      [
        "Does a large FFT always improve results?",
        "It separates close frequencies better but smears rapid changes in time."
      ]
    ],
    "compare": "Use Waveform Image for amplitude shape, not frequency content."
  },
  "8d-audio": {
    "heading": "Make a sound move cyclically between stereo channels",
    "input": "Mono or stereo audio",
    "output": "Stereo WAV or MP3",
    "fixture": "stereo",
    "example": "The eight-second stereo fixture makes movement audible. Try a four-second orbit and moderate depth; use stereo headphones at a comfortable level.",
    "steps": [
      "Set orbit period and depth; enable reverb only if you need ambience.",
      "Use Studio mode to adjust phase and inspect peak protection.",
      "Listen in stereo and export with stereo channels rather than mono."
    ],
    "params": [
      [
        "Orbit period",
        "2–30 s",
        "Duration of a complete panning cycle."
      ],
      [
        "Depth",
        "0–1",
        "Amount of left/right movement."
      ],
      [
        "Phase",
        "0–360°",
        "Starting point of the cycle."
      ]
    ],
    "faq": [
      [
        "Does 8D audio use eight channels?",
        "No. It is a moving stereo effect."
      ],
      [
        "Why does the movement disappear on mono speakers?",
        "The stereo channel differences are combined during mono playback."
      ],
      [
        "Is this Dolby Atmos encoding?",
        "No. It generates conventional stereo."
      ]
    ],
    "compare": "Choose 8D for repeated movement, 3D Audio for fixed stereo width and early reflections, or Audio Panner for direct placement and optional cyclic panning. None of these outputs is head-tracked surround audio."
  },
  "bass-booster": {
    "heading": "Boost low-frequency energy without blindly raising the entire track",
    "input": "Local audio",
    "output": "WAV or MP3 with low-shelf EQ",
    "fixture": "spectrum",
    "example": "The example contains 100 Hz and 1 kHz tones. Try a 100 Hz shelf and +6 dB, then compare low-frequency balance rather than assuming twice the perceived loudness.",
    "steps": [
      "Set shelf frequency within the available range and begin at a modest gain.",
      "Preview with peak protection enabled; reduce gain if clipping is indicated.",
      "Save a separate file and compare on your intended speakers."
    ],
    "params": [
      [
        "Shelf frequency",
        "40–250 Hz",
        "Sets the low-frequency transition."
      ],
      [
        "Boost",
        "0–18 dB",
        "Increases the low shelf; extreme values may clip."
      ],
      [
        "Peak ceiling",
        "dBFS",
        "Sample-peak safety, not loudness or true-peak normalization."
      ]
    ],
    "faq": [
      [
        "Can a bass boost recreate missing low notes?",
        "No. A filter changes existing frequency energy."
      ],
      [
        "Why does bass boosted sound crackle?",
        "Excessive gain or existing distortion can overload the signal; reduce boost and output level."
      ],
      [
        "Does this boost all system audio?",
        "No. It processes your imported file."
      ]
    ],
    "compare": "Use the full Audio Equalizer for other frequency bands and Volume Changer for overall level."
  },
  "vocal-tuner": {
    "heading": "Correct the pitch of a short isolated monophonic vocal",
    "input": "Isolated mono audio, up to 30 seconds for correction",
    "output": "WAV or MP3 plus pitch CSV; optional local live monitoring",
    "fixture": "voice",
    "example": "The original synthetic detuned reference is 452 Hz, near A4. Set chromatic scale, strength 100% and a fast response to compare the detected and corrected pitch; this is not a real singer.",
    "steps": [
      "Choose an isolated mono voice and inspect the detected pitch trace.",
      "Set root, scale, strength, response time and vibrato; enable experimental file correction.",
      "Compare the rendered trace and A/B. For live use, explicitly enable monitoring with headphones."
    ],
    "params": [
      [
        "Scale",
        "chromatic / major / minor / custom",
        "Determines permitted target notes."
      ],
      [
        "Strength / response",
        "0–100% / 5–200 ms",
        "Amount and speed of correction."
      ],
      [
        "Reference A",
        "432–448 Hz",
        "Defines the tuning reference."
      ]
    ],
    "faq": [
      [
        "Can I tune vocals from a complete mix?",
        "No. This is not source separation; ambiguous frames may be bypassed but related voices can still confuse the detector."
      ],
      [
        "Is this an official Auto-Tune product?",
        "No. It is an independent experimental monophonic pitch tool."
      ],
      [
        "Why is there no microphone output?",
        "Permission, secure context and AudioWorklet support are required; file correction remains available."
      ]
    ],
    "compare": "Use Pitch Changer for whole-track transposition rather than note-by-note correction."
  },
  "music-visualizer": {
    "heading": "Create audio-reactive artwork or a short video with your own sound",
    "input": "Local mono or stereo audio; optional local background image",
    "output": "PNG or a real supported WebM/MP4 video",
    "fixture": "rhythm",
    "example": "Load the rhythmic fixture and choose Spectrum Bars, square 1080 × 1080, title and color. Compare with Radial Spectrum or Live Waveform before exporting.",
    "steps": [
      "For a music teaser, choose portrait 9:16; for square cover artwork choose 1:1; for a longer desktop visualizer choose 720p landscape. Browse rendered previews of all 16 original templates.",
      "Adjust sensitivity, smoothing and graphic opacity; use an owned or licensed background image and adjust its shade. Title and artist stay readable; output has an opaque background.",
      "Export a static frame or video up to 60 seconds. Supported desktop offline encoders can export up to 180 seconds at 720p landscape, subject to memory and file-size checks."
    ],
    "params": [
      [
        "Aspect ratio",
        "16:9 / 1:1 / 9:16",
        "Landscape, square or portrait."
      ],
      [
        "Quality",
        "720p / 1080p",
        "Resolution of actual exported frames."
      ],
      [
        "Video cadence",
        "30 fps target",
        "Offline encoding uses source-time frames; real-time fallback can vary."
      ]
    ],
    "faq": [
      [
        "Will the video contain audio?",
        "The supported recorder/encoder produces a real audio and video track; unsupported combinations are refused."
      ],
      [
        "Can I always download MP4?",
        "No. Actual codec availability determines the format; WebM is used when supported."
      ],
      [
        "Can I use copyrighted cover art?",
        "Only use art and audio you own or are allowed to process."
      ]
    ],
    "compare": "Use this audio visualizer to create moving music graphics with sound; choose Waveform Image for static PNG/SVG amplitude artwork or Spectrogram for time-frequency analysis and bounded CSV data."
  },
  "audio-metadata-editor": {
    "heading": "Edit ID3 information without re-encoding MP3 audio",
    "input": "Local MP3 with supported ID3 tag layout",
    "output": "New tagged MP3 copy",
    "fixture": "metadata",
    "example": "The example generates a short MP3 locally from original synthetic tones, then lets you set a title and artist. The encoded MPEG audio bytes are preserved when saving supported tags.",
    "steps": [
      "Choose an MP3 file or generate the example; inspect existing title, artist and album.",
      "Edit common fields or choose a supported PNG/JPEG cover; remove artwork if needed.",
      "Save tagged MP3 and reopen it to verify metadata."
    ],
    "params": [
      [
        "Text fields",
        "title, artist, album, year, track",
        "Common ID3 values."
      ],
      [
        "Cover",
        "local PNG/JPEG",
        "Bounded file size; unsupported layouts are refused."
      ],
      [
        "Audio frames",
        "unchanged bytes",
        "No audio re-encoding in this workflow."
      ]
    ],
    "faq": [
      [
        "Can I edit MP3 metadata without losing sound quality?",
        "The supported tag writer preserves MPEG audio bytes."
      ],
      [
        "Can I tag FLAC or M4A here?",
        "No. This editor targets MP3 ID3v2.3/v2.4, subject to supported layouts."
      ],
      [
        "What happens to unsupported tags?",
        "Known-safe frames can be preserved; unsafe or unsupported tag flags/layouts are rejected."
      ]
    ],
    "compare": "Use Audio Trimmer for sample editing; that operation requires audio decoding and export."
  },
  "volume-changer": {
    "heading": "Make a file louder or quieter while controlling clipping",
    "input": "Local audio; long direct mode supports integer PCM WAV",
    "output": "WAV or MP3; long mode outputs WAV",
    "fixture": "voice",
    "example": "Use the detuned tone as a level reference. +6 dB multiplies amplitude by approximately 1.995 before peak protection.",
    "steps": [
      "Set Gain and compare with the original; the monitor volume does not change the exported file.",
      "Use peak normalization in the effect chain or adjust the sample peak ceiling.",
      "For long PCM WAV files use the separate direct block export mode in Studio."
    ],
    "params": [
      [
        "Gain",
        "−24 to +18 dB",
        "Amplitude multiplier is 10^(dB/20)."
      ],
      [
        "Sample peak ceiling",
        "−12 to 0 dBFS",
        "Limits sample peaks, not true peaks."
      ],
      [
        "Long direct mode",
        "5/15 min caps; 40/100 MiB",
        "Mobile/desktop absolute input limits, subject to budget and format."
      ]
    ],
    "faq": [
      [
        "Is an MP3 volume booster a speaker amplifier?",
        "No. It changes the file amplitude."
      ],
      [
        "Is peak normalization the same as LUFS normalization?",
        "No. This tool does not claim measured integrated loudness or LUFS targeting."
      ],
      [
        "Can I make an already clipped file clean again?",
        "Not by changing gain alone; clipping information may be lost."
      ]
    ],
    "compare": "Choose Bass Booster to raise only low frequencies."
  },
  "3d-audio": {
    "heading": "Create a fixed stereo spatial impression without cyclic movement",
    "input": "Mono or stereo audio",
    "output": "Stereo WAV or MP3",
    "fixture": "stereo",
    "example": "The example has different left and right tones. Compare width 1.0 and 1.5 with a small reflection mix; inspect mono fold-down before saving.",
    "steps": [
      "Set Stereo width and early reflection mix; use Studio to adjust delay.",
      "Set the static Pan position instead of automatic movement.",
      "Review mono compatibility and listen at a conservative level."
    ],
    "params": [
      [
        "Width",
        "0–2×",
        "Scales the side component of mid-side stereo."
      ],
      [
        "Reflection delay",
        "1–50 ms",
        "Short cross-channel early reflection."
      ],
      [
        "Reflection mix",
        "0–0.5",
        "Controls reflection amount."
      ]
    ],
    "faq": [
      [
        "Is a 3D audio effect the same as 8D?",
        "No. This tool creates fixed width/position; 8D varies pan over time."
      ],
      [
        "Does stereo widening create real surround?",
        "No. Output is mono/stereo, not multichannel or Atmos."
      ],
      [
        "Why does my audio get quieter in mono?",
        "Opposite-phase side energy can cancel; reduce width or use a channel extraction."
      ]
    ],
    "compare": "Choose 3D Audio for fixed stereo width and reflections, Audio Panner for simple positioning, or 8D Audio for cyclic movement. This is a conventional stereo effect, not HRTF binaural rendering."
  },
  "pitch-changer": {
    "heading": "Transpose an audio file by semitones and cents",
    "input": "Local audio",
    "output": "WAV or MP3 with independent or linked pitch",
    "fixture": "voice",
    "example": "The reference tone is 452 Hz. A +12 semitone independent shift targets 904 Hz, approximately an octave above, while attempting to retain duration.",
    "steps": [
      "Choose Independent pitch (experimental) to preserve timing, or open Studio and choose Linked speed & pitch to adjust the speed ratio.",
      "Set semitones or enter the offset in cents; 100 cents equal one semitone.",
      "Choose Standard or Detailed quality mode. Detailed uses a longer resampling filter and finer overlap search; processing takes more time and is not guaranteed to sound better. Compare with the original before downloading."
    ],
    "params": [
      [
        "Pitch shift",
        "−12 to +12 st",
        "One octave down/up."
      ],
      [
        "Cents",
        "1-cent input increment",
        "Fine numerical adjustment, not guaranteed accuracy."
      ],
      [
        "Linked speed",
        "ratio",
        "Pitch and duration change together."
      ]
    ],
    "faq": [
      [
        "Can a semitone changer keep song length?",
        "Independent mode attempts this using time stretching."
      ],
      [
        "Does it preserve vocal formants?",
        "Formant preservation is not guaranteed."
      ],
      [
        "How do I shift a note exactly one octave?",
        "Set +12 or −12 semitones; listen and verify the actual result."
      ]
    ],
    "compare": "Use Vocal Tuner for isolated vocal note correction or Tempo Changer for beat matching."
  },
  "sped-up-audio": {
    "heading": "Make a faster version while keeping pitch when possible",
    "input": "Local music or spoken audio",
    "output": "WAV or MP3 accelerated file",
    "fixture": "rhythm",
    "example": "At 1.5×, eight seconds becomes approximately 5.33 seconds. A 120 BPM beat predicts 180 BPM, before re-analysis.",
    "steps": [
      "Choose a speed between 1× and 2×.",
      "Keep Preserve pitch for the default workflow, or choose linked mode for a raised voice.",
      "Check attacks and vocal timing, then download the result."
    ],
    "params": [
      [
        "Speed",
        "1.00–2.00×",
        "Duration divides by speed."
      ],
      [
        "Pitch mode",
        "preserve / linked / independent",
        "Chooses whether to raise pitch."
      ],
      [
        "Independent offset",
        "semitones / cents",
        "Experimental independent pitch adjustment."
      ]
    ],
    "faq": [
      [
        "How do I make a sped up song without the high voice?",
        "Use Preserve pitch and audition the time-stretched result."
      ],
      [
        "Is the new BPM always the old BPM multiplied by speed?",
        "That is the predicted ratio; re-detect when you need a measured estimate."
      ],
      [
        "How is this different from Nightcore?",
        "Nightcore emphasizes a higher pitch and brightness, while this tool starts with preserve pitch."
      ]
    ],
    "compare": "Use BPM & Tempo Changer when a specific target BPM matters."
  },
  "432hz-converter": {
    "heading": "Convert a known reference tuning to A432",
    "input": "Audio whose source reference tuning you know",
    "output": "WAV or MP3 retuned to the requested ratio",
    "fixture": "reference",
    "example": "The example is an original 440 Hz tone. With source reference 440 Hz, the ratio is 432/440 ≈ 0.981818 and the shift is about −31.77 cents.",
    "steps": [
      "Enter the actual source reference frequency, default 440 Hz.",
      "Choose linked conversion or Preserve original duration (experimental).",
      "Compare the output and save; do not apply the ratio again to an already converted track."
    ],
    "params": [
      [
        "Source reference",
        "300–600 Hz",
        "User-confirmed input tuning, not detected automatically."
      ],
      [
        "Target reference",
        "432 Hz",
        "Fixed conversion target."
      ],
      [
        "Preserve duration",
        "on / off",
        "Independent pitch path when enabled."
      ]
    ],
    "faq": [
      [
        "Does the 432Hz converter automatically detect source tuning?",
        "No. Confirm the original tuning yourself."
      ],
      [
        "Is 432 Hz a health treatment?",
        "No. The conversion is a musical tuning choice; no health benefits are claimed."
      ],
      [
        "Does the full song become a 432 Hz tone?",
        "No. Every frequency is shifted by the selected ratio."
      ]
    ],
    "compare": "Use Pitch Changer for another arbitrary musical interval."
  },
  "stereo-to-mono": {
    "heading": "Convert stereo channels into mono or duplicate mono into stereo",
    "input": "Local mono or stereo audio; direct PCM WAV option",
    "output": "Mono or stereo WAV/MP3",
    "fixture": "phase",
    "example": "The example contains an opposite-phase component in the two channels. Average mono attenuates it; left or right extraction preserves the selected channel.",
    "steps": [
      "Review correlation and fold-down diagnostics before choosing Average stereo → mono.",
      "Select left/right extraction if averaging removes desired content.",
      "Choose output channels and export; use direct long WAV mode for supported long PCM."
    ],
    "params": [
      [
        "Average mono",
        "(L + R) / 2",
        "Can cancel opposing phase."
      ],
      [
        "Left / right",
        "one channel",
        "Copies the selected channel."
      ],
      [
        "Dual mono",
        "two identical channels",
        "Does not invent spatial information."
      ]
    ],
    "faq": [
      [
        "Can I convert MP3 stereo to mono?",
        "Yes, if the browser decodes the file, then export mono."
      ],
      [
        "Does mono to stereo create width?",
        "No. It duplicates the same signal."
      ],
      [
        "Why do vocals disappear when summed?",
        "Opposite phase can cause cancellation. Check the source channels individually."
      ]
    ],
    "compare": "Use 3D Audio or Audio Panner only when intentional spatial modification is needed."
  },
  "audio-panner": {
    "heading": "Position a sound precisely in the stereo image",
    "input": "Mono or stereo audio",
    "output": "Stereo WAV or MP3",
    "fixture": "stereo",
    "example": "Set Pan to −1, then +1 and compare left and right levels. For cyclic panning switch to automatic and try a four-second period.",
    "steps": [
      "Choose static Pan for fixed position or Use automatic pan for movement.",
      "Set position or orbit period/depth; listen in stereo.",
      "Check peaks and preserve stereo channels on export."
    ],
    "params": [
      [
        "Pan",
        "−1 to +1",
        "Full left, center, full right."
      ],
      [
        "Orbit period",
        "2–30 s",
        "Cycle length in automatic mode."
      ],
      [
        "Depth",
        "0–1",
        "Extent of automatic movement."
      ]
    ],
    "faq": [
      [
        "Does audio panning change pitch?",
        "No; it changes channel balance."
      ],
      [
        "Why does extreme pan behave differently with stereo input?",
        "Stereo balance and crossfeed differ from equal-power panning of a mono source."
      ],
      [
        "Can I export movement to mono?",
        "You can export mono, but stereo movement will be lost."
      ]
    ],
    "compare": "Use 8D Audio for movement with reverb or Channel Converter for channel extraction."
  },
  "audio-trimmer": {
    "heading": "Keep or remove a precise audio region and soften edit boundaries",
    "input": "Local audio",
    "output": "Trimmed WAV or MP3",
    "fixture": "transient",
    "example": "The eight-second fixture contains spaced pulses. Select 2–6 seconds and retain the selection: the PCM duration should be four seconds before any other effects.",
    "steps": [
      "Zoom and select start/end in seconds or source frames.",
      "Choose retain or remove; apply short fades and preview the loop.",
      "Export WAV for sample-oriented editing or MP3 for a compressed copy."
    ],
    "params": [
      [
        "Start / end",
        "seconds or source frames",
        "Source interval boundaries."
      ],
      [
        "Fade in/out",
        "seconds",
        "Applies edge attenuation."
      ],
      [
        "Remove selection",
        "on / off",
        "Retains everything outside the chosen interval when enabled."
      ]
    ],
    "faq": [
      [
        "Can a WAV trimmer cut a selected region exactly?",
        "PCM editing uses source-frame boundaries; compressed output may include encoder delay/padding."
      ],
      [
        "Can I cut an Ogg file?",
        "Only if the browser decodes it; output is WAV or MP3, not Ogg."
      ],
      [
        "Why is a zero-length selection rejected?",
        "An empty result is not a valid audio export."
      ]
    ],
    "compare": "Use Reverse Audio if the selected region needs to play backwards."
  },
  "audio-distortion": {
    "heading": "Intentionally create saturated or low-fidelity audio",
    "input": "Local audio",
    "output": "WAV or MP3 with creative distortion",
    "fixture": "spectrum",
    "example": "The example includes multiple tones. Compare a low drive setting against +12 dB and then try a bitcrush preset; listen at reduced monitor volume.",
    "steps": [
      "Choose distortion or an original low-fi preset.",
      "Adjust drive and wet mix; in Studio edit bitcrush resolution or sample hold when present.",
      "Compare bypassed output and retain peak protection before exporting."
    ],
    "params": [
      [
        "Drive",
        "0–18 dB",
        "Increases soft nonlinear saturation."
      ],
      [
        "Bit depth / sample hold",
        "4–16 bits / 4–48 kHz",
        "Creates quantization and stepped-sample artifacts."
      ],
      [
        "Wet mix",
        "0–100%",
        "Blends the effect with the original."
      ]
    ],
    "faq": [
      [
        "Can a sound distorter repair a bad recording?",
        "No. It deliberately adds nonlinear artifacts."
      ],
      [
        "Does low quality audio maker mean changing only the MP3 bitrate?",
        "No. Bitcrush and sample hold modify the actual signal."
      ],
      [
        "Why does distortion sound louder even with the same peak?",
        "Nonlinear effects change spectral balance and average energy; compare at a conservative listening level."
      ]
    ],
    "compare": "Use Equalizer or Volume Changer for clean tonal or level changes."
  }
};
