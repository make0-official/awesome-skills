---
name: audiogram
description: Turn a short audio clip — a podcast moment, voice note or narration — into a shareable video with an animated waveform, captions, title and artwork, rendered with HyperFrames for Reels, Shorts, LinkedIn or YouTube. Use for "audiogram", "waveform video" or "make this audio into a video".
metadata:
  make0:
    category: voice
    requires: [code_sandbox, get_brand_kit, generate_image]
    author: Make0
    version: 1
---
# Audiogram

Audio people can watch: big captions, a moving waveform, and the show's look.

## 1. Pick the moment

- From a long file, transcribe (`faster-whisper` in `code_sandbox`) and propose 3 clips of 30–60s, each starting on a strong line and ending on a complete thought. Let the user pick, or take the one they named.
- Ask the format: 9:16 (Reels, Shorts, TikTok — default), 1:1 (LinkedIn, X), 16:9 (YouTube).

## 2. Look

- `get_brand_kit` for colors and fonts.
- Artwork: the podcast cover or a speaker photo if they have one; otherwise `generate_image` for an abstract background in brand colors (no text, no faces).
- Title: the show or speaker name and a 3–6 word hook from the clip.

## 3. Build

HyperFrames composition in `code_sandbox`:

- Waveform or bars driven by the real audio (compute amplitude per frame with `ffmpeg`/`numpy`, not a fake loop).
- Captions: word-level timing from the transcript, 2–4 words at a time, large and high-contrast, the active word highlighted.
- Layout for 9:16: artwork top third, waveform middle, captions lower-middle, clear of the bottom 20% (platform UI).
- Audio: trim with 0.3s fades; normalize to −14 LUFS.

Lint, check, render; look at 4 frames (start, two mid, end) for caption overlap and cut-off text.

## 4. Hand back

The MP4, the caption file (`.srt`), and a suggested post caption to copy. Offer the other formats from the same clip.
