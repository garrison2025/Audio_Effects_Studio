# WSOLA resource optimization

V1.3 §7.2–7.3: one 46 ms window of overlap weights, precomputed Hann window and shared stereo correlation, exact output frame count after resampling. The source, optional resampled intermediate and final PCM remain resident; a worker still clones its input. Short inputs below the minimum window explicitly refuse nonlinked processing. Tests compare full-length-weight reference, test sine pitch at four ratios, stereo channel reversal, duration and memory preflight. Synthetic tone results do not establish listening quality for vocals, drums or mixes. CI pending.
