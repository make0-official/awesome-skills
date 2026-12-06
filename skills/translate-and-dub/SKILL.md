---
name: translate-and-dub
description: Dub a video into another language in the speaker's own voice, with translated captions. Use when someone wants their video in Spanish, Hindi, French or any other language, or asks to "dub", "localize" or "translate this video".
metadata:
  make0:
    category: voice
    requires: [code_sandbox, generate_speech]
    author: Make0
    version: 1
---
# Translate and dub

Same video, same voice, new language.

## 1. Check first

- The speaker is the user, or the user has the speaker's permission. Ask if unclear.
- Target language(s), and whether they want **dub + captions** (default), dub only, or captions only.
- Keep on-screen text in the original language unless they ask; replacing burned-in text is a separate HyperFrames edit.

## 2. Transcribe and segment

In `code_sandbox`: extract audio, transcribe with timestamps (`faster-whisper`), and split into segments at sentence ends, each 3–12s. Keep each segment's start, end and text.

## 3. Translate for timing

Translate segment by segment, not as one block:

- Natural spoken language, not literal. Keep names, product names and brand terms as they are (check the Brand Kit if there is one).
- Fit the time: most languages run longer than English (Spanish, French, German about +15–25%). Rephrase shorter rather than speed up. Aim for each line to fit its segment within +10%.
- Show the translation table (time, original, translation) for review when the user reads the language, or when the content is legal, medical or pricing-related.

## 4. Generate the voice

- Clone once: `referenceAudio` from a 15–60s stretch of the speaker alone, or their saved customVoiceId. Reuse the same voice for every segment.
- One `generate_speech` call per segment with `languageCode` set; run them in parallel.
- If a clip runs > 10% over its slot, shorten the line and regenerate; don't time-stretch beyond 5%.

## 5. Mix

In `code_sandbox`:

- Separate speech from music/effects if there's a music bed (e.g. `demucs`); otherwise duck the original speech to silence under each new clip.
- Place each clip at its segment start; loudness-match to −16 LUFS for social, −14 for YouTube.
- Burn in or attach captions (`.srt`) in the target language, timed to the new clips.
- Keep the video stream unchanged.

## 6. Hand back

The dubbed MP4 per language, the `.srt` files, and a note on any line that was shortened noticeably. Lip sync isn't matched; say so for close-up talking heads and suggest captions-only if that matters.
