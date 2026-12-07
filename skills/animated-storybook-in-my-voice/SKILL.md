---
name: animated-storybook-in-my-voice
description: Turn a story (book-page photo, pasted text or idea, any language) into a 2.5D animated storybook video narrated in the user's cloned voice — rigged characters, parallax world, synced captions, rendered with HyperFrames. Use for "animate this story in my voice" or a narrated cartoon reel.
metadata:
  make0:
    category: video
    requires: [generate_speech, generate_image, code_sandbox, retrieve_memories]
    author: Make0
    version: 1
---
# Animated storybook in my voice

A story that moves: characters that breathe, blink and react, a world with depth, the user's own voice telling it, and captions a child can follow. Not a slideshow. For a quick bedtime picture book with gentle zooms and a printable PDF, use `kids-story-in-my-voice` instead.

## 1. Ask (one message, only what's missing)

- **Story**: a photo of a book page, pasted text, or an idea. For an idea, write an original story (no famous or brand characters) and show it before going on.
- **Format**: 9:16 vertical for Reels/Shorts (default), 16:9 landscape, or 1:1.
- **Style**: colourful 2D storybook cartoon with 2.5D parallax depth (default), or what they describe.
- **Captions**: short synced captions only, nothing else on screen (default).
- **Voice**: check the saved voices in the turn context first. With a saved voice, ask only "your saved voice (name it) or a preset voice?"; never ask them to record a sample they already have. With none, offer a preset or recording one in **Settings → Voices**. Only the user's own voice or one they have permission to use.

`retrieve_memories` may already know the child's name, favourite things or preferred style.

House rules unless the user overrides them: no small text, labels, watermarks, progress bars or accent bars on screen; always synced captions; smooth easing and continuous life on every character, never stiff static cutouts or flat pan-and-zoom.

## 2. Clean script and beats

- From a photo, read the text exactly and check spelling and punctuation in its own script.
- Make a spoken script: plain words only, no headings or stage directions. Keep sentence-ending punctuation (`.`, `?`, `!`, `।`, `。`…) so pauses land naturally.
- Split it into 5–7 beats, e.g. setup → struggle → low point → turn → discovery → resolution/moral. Give each beat a mood (warm, sad, magical, triumphant) and the expression each character needs.

## 3. Voiceover

`generate_speech` with the whole script in one take, the user's `customVoiceId`, the story's `languageCode`, `expressiveness` 0.85–1.0 for warm storytelling. Keep the returned file and its exact duration: **the composition's total duration, scene cuts and captions are all locked to the real audio length**, never to a word count.

## 4. Word timestamps and beat sheet

In `code_sandbox`, transcribe the narration with `faster-whisper` (`word_timestamps=True`). Build a beat-sheet JSON of caption cards (4–7 words each) with `start`, `end`, `text`, `scene`, `mood`, `expressions` and `camera`.

Caption `text` always comes from the clean script, not the raw transcript, so spelling and script (Devanagari, Arabic, CJK…) are exactly right. Use the transcript only for timing.

## 5. Characters as rigged parts

Read [reference/characters.md](reference/characters.md) before generating. In short:

- One consistent style for everything (e.g. warm hand-inked outlines, soft watercolour fills), every part on a pure white `#FFFFFF` background.
- Per character: a base body, an approved base head, then **every expression head made with `generate_image` `mode: edit` from that same base head** (same colours, line weight, angle, proportions; only the face changes). Then separate moving parts (ears, tail, arms, wings) and key props.
- Use a high-quality, consistent image model for recurring characters. Fast draft models drift in style and break anatomy (missing limbs, wrong features) across shots.
- **Never split a continuous body part** (trunk, long neck, tail, long hair, scarf) across two sprites; keep it whole on one sprite and pivot from its joint.
- Remove backgrounds with border flood-fill, not a global white threshold (that punches holes in white eyes, teeth, tusks and highlights). Code is in the reference file.
- Render a contact sheet of every transparent part on a tinted background and inspect it before building.

## 6. World, light and camera

Never animate over one flat background. Build the 6-layer parallax stack, mood lighting and camera moves in [reference/world-and-motion.md](reference/world-and-motion.md): sky, far, mid, ground/stage, characters, blurred foreground. Lighting shifts with each beat's mood; camera uses gentle push-ins, parallax pans, rack focus and match cuts instead of plain crossfades.

## 7. Animate and caption (HyperFrames)

- Scaffold the HyperFrames project; put the narration and every part PNG in its assets.
- **Life loops** on every visible character all the time: breathing, blinking, head bob, ear/tail/appendage sway; small hops or a walk cycle on entrances and exits.
- **Expression swaps**: stack all expression heads in one head wrapper at the same anchor, toggle opacity on beat timestamps.
- **Captions**: one short phrase at a time, large, bold, high contrast with a soft shadow or dark backing, inside the mobile safe zone (on 1080×1920 keep them ~180px+ above the bottom, clear of Reels/Shorts UI). Load a font that covers the story's script (`Noto Sans` + the script variant, e.g. `Noto Sans Devanagari`). Every caption animates in and out; nothing stale stays on screen.
- If one composition passes ~25–30 timed elements, split scenes into sub-compositions.

## 8. Check, render, QA, package

1. Lint and check the project; fix every error before rendering.
2. Render the master MP4. If the render fails with `EPERM` on the HyperFrames lock folder, point `HYPERFRAMES_RENDER_LOCK_DIR` at a writable temp folder.
3. Make a share copy under ~25 MB: `ffmpeg -c:v libx264 -crf 24 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart`.
4. **QA before handing back**:
   - `ffprobe`: duration matches the composition and the audio stream is present.
   - Extract 4–6 frames (opening, emotional low, a close-up of each character, climax, ending) and look at every one for clipped limbs or appendages, white fringes or seams between head and body, and caption spelling, readability and safe-zone margins.
   - Fix any defect and re-render. Don't deliver a video you haven't looked at.
5. Zip the editable project (without `node_modules`, caches, renders and video files).

## 9. Hand back

The share-ready video, the master, the project zip, and an offer to make more stories with the same characters.

## Pitfalls

| Problem | Cause | Fix |
|---|---|---|
| Character changes between shots, anatomy broken | Fast draft model, or expressions generated from scratch | Quality model; every variant via `mode: edit` from the approved base |
| Seam or cut-off appendage | Continuous part split across sprites, or wrapper too small | Keep it whole on one sprite; size the wrapper to the full part, `transform-origin` at the joint |
| Holes in eyes, teeth, white details | Global white threshold | Border-seeded flood-fill + 1px de-fringe |
| Captions misspelled | Captions taken from the transcript | Text from the clean script, timing from the transcript |
| Captions show as boxes | Font lacks the script | Load the matching Noto font |
| Video drifts out of sync | Timing from word count | Lock everything to the real audio duration and word timestamps |
| `EPERM` on render locks | Lock folder not writable | Set `HYPERFRAMES_RENDER_LOCK_DIR` to a temp folder |
| File too big to share | Delivery-quality master | Re-encode the share copy with `-crf 24 -movflags +faststart` |
