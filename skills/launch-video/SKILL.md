---
name: launch-video
description: Make a 30–60s product launch video with voiceover, stock footage and motion graphics, rendered to MP4 with HyperFrames. Use when someone asks for a launch film, promo, announcement or product video.
metadata:
  make0:
    category: video
    requires: [code_sandbox, generate_speech, search_stock_media, get_brand_kit, retrieve_memories]
    author: Make0
    version: 1
---
# Launch video

A short, punchy launch film: hook, problem, product, proof, call to action. Voiceover drives the timing; footage and type follow it.

## 1. Gather (before writing anything)

- `get_brand_kit` for name, tagline, colors, fonts and tone. If there's no kit, ask for the product name and one color, or pick a restrained palette and say so.
- `retrieve_memories` for what the product does, who it's for, launch date, pricing, and any claims already approved.
- Ask only what's still missing, in one message: the product, the audience, the one thing viewers should do after watching, and the length (default 45s, 16:9; 9:16 if it's for Reels/TikTok/Shorts).

## 2. Script

Write the script as scenes, 1 line of voiceover each. Follow [reference/structure.md](reference/structure.md). Rules:

- 110–130 spoken words per minute; a 45s video is about 90 words. Cut, don't speed up.
- Lead with the viewer's problem or the outcome, never "Introducing…".
- One idea per scene. On-screen text ≤ 6 words and never a copy of the voiceover line.
- End on the call to action plus the URL or product name, held for at least 2.5s.

Show the script and a one-line visual note per scene. Wait for a go-ahead unless the user said to just make it.

## 3. Voiceover

`generate_speech` with the whole script in one take (it keeps the delivery even). Use the user's own voice if they have one and want it; otherwise a calm, confident preset. Get the MP3 duration (ffprobe in the sandbox) and time every scene to the real audio, not the word count.

## 4. Footage

`search_stock_media` for video, one search per scene that needs footage, with concrete nouns ("hands typing on laptop at night", not "productivity"). Prefer clips ≥ 1080p, ≥ the scene length, without visible logos or text. Product scenes use the user's own screenshots or screen recordings when they've shared any; ask for them if the product is software.

## 5. Build and render

In `code_sandbox`, build a HyperFrames composition:

- Voiceover as the master track; optional music bed at −20 dB under it, ducked further under speech.
- Brand fonts and colors from the kit; type animates in on the beat of the line, not all at once.
- Cuts land on sentence ends. No scene shorter than 1.5s; no ken-burns on everything.
- Safe margins: keep text inside the central 90% (80% for 9:16).

Lint and check until clean, render, then look at 4–6 frames (first, each scene change, last) before handing it over. Fix anything you'd be embarrassed to post: cut-off text, a clip with a watermark, type over a busy background without a scrim.

## 6. Hand back

The MP4, the script, and the list of stock clips with their sources. Offer the obvious next steps: a 9:16 cut, a 15s version, captions burned in.
