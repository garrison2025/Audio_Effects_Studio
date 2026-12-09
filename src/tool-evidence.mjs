// Task intent and technical scope, reviewed against V1.3 and existing implementation/CI.
export const toolEvidence={
  "slowed-reverb": [
    "slowed and reverb",
    "Combined speed and reverberation",
    "src/dsp.mjs",
    "Duration before the reverb tail is original duration divided by the speed ratio; linked pitch follows that same ratio. Preserve-pitch stretching is experimental."
  ],
  "nightcore": [
    "nightcore maker",
    "Faster tempo with raised linked pitch",
    "src/dsp.mjs",
    "Linked speed raises pitch, unlike the preserve-pitch default on Sped Up Audio."
  ],
  "tempo-changer": [
    "bpm changer",
    "Apply a target BPM or rate to a file",
    "src/dsp.mjs",
    "Speed ratio = target BPM / original BPM. Confirm an estimated source tempo before applying it."
  ],
  "waveform-image": [
    "waveform image",
    "Static amplitude-envelope artwork",
    "src/visual.mjs",
    "Peak and RMS envelopes describe amplitude; PNG and SVG are images, not playable audio."
  ],
  "bpm-key-finder": [
    "bpm detector mp3",
    "Estimate tempo and key from samples",
    "src/dsp.mjs",
    "Rhythmic autocorrelation and chroma matching estimate tempo and musical key; confidence is not a calibrated probability or a song database result."
  ],
  "reverse-audio": [
    "reverse audio",
    "Reverse sample order or a selected region",
    "src/dsp.mjs",
    "Reversal changes sample order without exchanging stereo channels. Reversing twice without other processing restores the original sample order."
  ],
  "audio-equalizer": [
    "equalizer online",
    "Ten-band or parametric file EQ",
    "src/engine.mjs",
    "Biquad filters shape frequency response; the editor applies them to the imported file, not system-wide audio."
  ],
  "reverb": [
    "reverb adder",
    "Synthetic reverberation without speed change",
    "src/convolution.mjs",
    "Synthetic impulse responses and convolution create a decay tail; they are not recordings of physical venues."
  ],
  "spectrogram": [
    "audio to spectrogram",
    "Time-frequency image and bounded data",
    "src/analysis-tools.mjs",
    "FFT window size trades time resolution for frequency resolution; relative energy is not calibrated sound pressure."
  ],
  "8d-audio": [
    "8d audio converter",
    "Cyclic stereo panning",
    "src/dsp.mjs",
    "The moving effect uses stereo channels, not eight-dimensional, head-tracked or multichannel audio."
  ],
  "bass-booster": [
    "bass boost audio",
    "Low-shelf frequency boost",
    "src/engine.mjs",
    "A low-shelf filter boosts low frequencies; sample-peak protection does not synthesize missing bass."
  ],
  "vocal-tuner": [
    "tune vocals free",
    "Experimental isolated mono vocal correction",
    "src/vocal.mjs",
    "Pitch correction targets monophonic voice within the short-file limit; polyphonic mixes and low-confidence estimates are not reliable targets."
  ],
  "music-visualizer": [
    "audio visualizer online",
    "Audio-reactive artwork and supported video",
    "src/video-encode.mjs",
    "Video encoding depends on browser codec support and resource limits. PNG output is static; video may use an offline encoder or real-time fallback."
  ],
  "audio-metadata-editor": [
    "mp3 metadata editor",
    "Modify ID3 tags, preserve MPEG bytes",
    "src/id3.mjs",
    "The supported tag writer changes ID3 information without re-encoding MPEG audio frames."
  ],
  "volume-changer": [
    "volume changer",
    "Overall gain or sample-peak normalization",
    "src/dsp.mjs",
    "Linear amplitude gain = 10^(dB/20). Sample peak is not integrated loudness or true peak."
  ],
  "3d-audio": [
    "3d audio effect",
    "Fixed stereo width and synthetic reflections",
    "src/dsp.mjs",
    "The effect uses conventional stereo width and early reflections, not HRTF or head-tracked binaural rendering."
  ],
  "pitch-changer": [
    "semitone changer",
    "Whole-file pitch transposition",
    "src/dsp.mjs",
    "A semitone shift uses the frequency ratio 2^(semitones/12). Independent duration preservation is experimental."
  ],
  "sped-up-audio": [
    "sped up maker",
    "Accelerated file with preserve-pitch default",
    "src/dsp.mjs",
    "Preserve-pitch stretching shortens duration without intentionally raising pitch; linked mode changes both."
  ],
  "432hz-converter": [
    "432hz converter",
    "Retune a known source reference",
    "src/dsp.mjs",
    "The conversion ratio is target frequency divided by source frequency; the tool does not verify a song's original tuning or promise health effects."
  ],
  "stereo-to-mono": [
    "stereo to mono converter",
    "Channel averaging, extraction or duplication",
    "src/dsp.mjs",
    "Average mono combines left and right samples; phase cancellation is possible. Direct PCM WAV mode changes channels without the general effect chain."
  ],
  "audio-panner": [
    "audio pan",
    "Direct stereo placement or cyclic movement",
    "src/dsp.mjs",
    "Panning changes the stereo balance or its motion, not the source tempo or musical key."
  ],
  "audio-trimmer": [
    "wav trimmer",
    "Keep or remove a selected sample region",
    "src/dsp.mjs",
    "Edit boundaries are mapped to sample indices; short fades soften transitions. Export is a new file."
  ],
  "audio-distortion": [
    "sound distorter",
    "Saturation or bit reduction",
    "src/dsp.mjs",
    "Creative waveshaping and reduced quantization deliberately change the signal; clean gain belongs in Volume Changer."
  ]
};
export const evidenceRevision='ee0bb4b9d20ad272d64a90caa8a7cbd8dcfc4996';
