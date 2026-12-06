---
name: clean-up-my-audio
description: Clean up a voice recording or video's audio — remove ums, long pauses and background noise, even out loudness, and export at the right level for podcasts, YouTube or social. Use for "clean up this audio", "remove filler words", "make my recording sound better" or "fix the sound".
metadata:
  make0:
    category: voice
    requires: [code_sandbox]
    author: Make0
    version: 1
---
# Clean up my audio

Sounds like a better take of the same recording, not like a processed one.

## 1. Listen first

In `code_sandbox`: `ffprobe` the file; measure loudness (`ffmpeg -af ebur128`), peak level and noise floor (quietest 2s). Transcribe with word timestamps (`faster-whisper`) to find fillers and pauses. Report what you found in a line: "−27 LUFS, quiet; steady fan noise; 41 ums; 12 pauses over 1.5s."

Ask only: where it's going (podcast, YouTube, social, voice memo) and whether to cut fillers (default yes) — some people want a natural feel.

## 2. Clean, in this order

1. **Noise**: gentle reduction from a noise-only sample (`noisereduce` or `afftdn`). Stop before voices sound watery; less is better.
2. **Cuts** (from the transcript):
   - Fillers: um, uh, er (and "like", "you know" only when clearly filler). Don't cut "so" or "and" at sentence starts unless asked.
   - Pauses: shorten anything over 1.0s to 0.5–0.7s. Keep short breaths; remove loud ones.
   - False starts and repeated words.
   - Every cut at a zero crossing with a 10–20 ms crossfade; never mid-word.
3. **Tone**: high-pass at 80 Hz; reduce harshness around 3–6 kHz only if needed; light de-essing.
4. **Dynamics**: gentle compression (3:1, a few dB of gain reduction) so quiet and loud parts sit together.
5. **Loudness**: normalize — podcasts −16 LUFS (stereo) / −19 (mono), YouTube −14, social −14, true peak ≤ −1 dBTP.

For a video, process the audio and remux with `-c:v copy`; if cuts were made, cut the video at the same points (jump cuts) and say so, or keep the video and only clean without cuts.

## 3. Check

Re-measure loudness and peaks. Re-transcribe 2–3 cut-heavy passages to confirm no words were clipped. Compare a 20s before/after.

## 4. Hand back

The cleaned file (same format, or WAV + MP3 for podcasts), the before/after numbers, how much was cut (e.g. "2m10s removed"), and a short before/after clip to compare.
