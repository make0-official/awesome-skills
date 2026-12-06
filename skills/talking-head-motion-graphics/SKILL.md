---
name: talking-head-motion-graphics
description: Turn a raw talking-head video into a polished social edit — captions, kinetic titles on key lines, B-roll, zooms and cuts, timed to what's said — rendered with HyperFrames. Use when someone uploads a talking-head clip and wants it edited for Reels, Shorts, TikTok or LinkedIn.
metadata:
  make0:
    category: video
    requires: [code_sandbox, search_stock_media, get_brand_kit]
    author: Make0
    version: 1
---
# Talking head with motion graphics

Keep the speaker as the star; graphics land on the words that matter.

## 1. Look and listen

In `code_sandbox`: download the clip, `ffprobe` it (duration, size, fps, rotation), grab 4–6 frames to see the framing, then transcribe with word timestamps (`faster-whisper`). `get_brand_kit` for fonts and colors.

Ask only: platform (default 9:16 for Reels/Shorts/TikTok, 1:1 or 4:5 for LinkedIn) and the max length if they want it shorter.

## 2. Edit plan from the transcript

Mark up the transcript and show it as a short plan:

- **Cuts**: ums, false starts, repeated takes, silences > 0.4s. Keep breaths that carry rhythm.
- **Hook**: the strongest line in the first 3 seconds; move it to the front if it's later.
- **Emphasis**: 1 kinetic title per 8–12 seconds, on the key phrase (≤ 5 words).
- **B-roll**: 2–4 moments where the speaker describes something visual; `search_stock_media` for video with concrete queries.
- **Zooms**: punch-in (110–120%) on emphasis lines, alternating with the wide shot to hide jump cuts.

## 3. Build

HyperFrames over the original footage, in `code_sandbox`:

- Captions: 1–3 words at a time, word-level timing, brand font, high contrast, inside the safe area (9:16: keep out of the top 15% and bottom 25% for platform UI).
- Kinetic titles animate in on the first syllable of the phrase, out before the next one.
- B-roll cuts keep the speaker's audio running; max 3s each.
- Loudness −14 LUFS; light compression on voice; music bed only if asked, at −20 dB under speech.

Lint, check, render, and look at frames at each title and B-roll moment.

## 4. Quality bar

No caption covering the face. No title on screen with the wrong words. No jump cut without a zoom, B-roll or transition. Captions match the audio after cuts (re-check timing on the cut transcript).

## 5. Hand back

The MP4, the editable project, and a suggested caption to copy. Offer other aspect ratios or a 15s cut.
