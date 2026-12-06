---
name: narrate-in-my-voice
description: Narrate a script, video, deck or web page in the user's own cloned voice. Use when someone says "in my voice", "use my voice", or wants a voiceover that sounds like them.
metadata:
  make0:
    category: voice
    requires: [generate_speech, code_sandbox, create_public_file_urls]
    author: Make0
    version: 1
---
# Narrate in my voice

Turn words into a voiceover that sounds like the user, then put it where it's needed.

## 1. Find the voice

- The turn context lists the user's saved voices (title + customVoiceId). If one is clearly theirs, use it; if there are several, ask which in one short question.
- No saved voice? Two ways, in this order:
  1. They record one in **Settings → Voices** (best quality, reusable).
  2. They attach a clip of themselves talking alone: 15–60s, no music, no other voices. Clone from it with `referenceAudio` and `speakerConsentConfirmed: true` (it's their own voice). Offer `saveAsVoiceTitle` so next time is instant; there are 5 voice slots.
- Never clone a voice that isn't the user's unless they say they have that person's permission.

## 2. Write for the ear

If they gave a finished script, keep their words; only fix things that trip a speaker (long numbers, URLs, acronyms). Otherwise write it:

- Short sentences, one idea each. Contractions. Words they'd actually say — check Brain or their past writing for tone if unsure.
- Numbers and URLs spelled as spoken ("twenty-four seven", "Make0 dot A I").
- Pauses with punctuation, not tags (cloned voices drop audio tags).
- About 140 words per minute for a calm read.

Show the script and wait for a go-ahead unless they said to just do it.

## 3. Generate

- One `generate_speech` call per section (scene, slide, step), up to 5000 characters each. Run independent sections in parallel.
- Cloned voices take `expressiveness` (0–1), not stability: 0.6–0.8 for explainers, 1.0 for energetic promos.
- Listen-check by duration: if a clip is much longer or shorter than words ÷ 140 × 60 seconds, something's off (a skipped line, a stray pause); regenerate that section.

## 4. Put it where it goes

- **Video:** pass the audioFileKey to `code_sandbox` as an input file and use it as the master track; time scenes and captions to the real durations.
- **Deck:** one clip per slide; offer an MP4 of the deck with narration (render slides as images in `code_sandbox`, cut to each clip).
- **Web page or app:** `create_public_file_urls` for permanent links, then embed one audio per step. Never use signed URLs.
- **Just audio:** the speech card is the deliverable.

## 5. Hand back

What was narrated, the total length, and which voice was used. Offer: captions, a shorter cut, or another language (see the translate-and-dub skill).
