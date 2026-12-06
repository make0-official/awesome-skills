---
name: youtube-thumbnail
description: Design click-worthy YouTube thumbnails — 3 distinct concepts at 16:9 with bold, legible text, tested at small size. Use when someone asks for a thumbnail, cover image for a video, or wants to improve a thumbnail's click-through.
metadata:
  make0:
    category: image
    requires: [generate_image, code_sandbox, get_brand_kit]
    author: Make0
    version: 1
---
# YouTube thumbnail

A thumbnail has one job: make the right viewer curious in under a second, at 200 px wide.

## 1. Brief

- Video title and the one thing the video delivers.
- A photo of the creator, if they want their face on it (their own photo only; never generate a real person's likeness).
- Brand Kit for colors (`get_brand_kit`), if any.

## 2. Three concepts, not three variations

Write three different ideas, one line each:

1. **Result**: the after state, big and clear ("$0 → $10k").
2. **Tension**: a question or contrast the title doesn't answer.
3. **Face + object**: the creator's reaction next to the subject.

Thumbnail text ≤ 4 words, never the title repeated.

## 3. Generate

- `generate_image`, `purpose: scene`, `aspectRatio: 16:9`.
- Text in the image: `openai/gpt-image-2`. Scene without text: `fal-ai/imagen4/preview/ultra`, then add the text in `code_sandbox` for exact type.
- With the creator's photo: `mode: edit` with their photo in `sourceImages`; ask for an exaggerated but natural expression and keep their face unchanged.
- Composition: one focal subject, filling 40–60% of the frame; text on the opposite side; bottom-right corner empty (YouTube's timestamp sits there).

## 4. Small-size test

In `code_sandbox`, downscale each to 320×180 and 168×94 and look: can you read the text and tell what it is? If not, bigger text, fewer elements, more contrast. Fix before showing.

## 5. Hand back

The three thumbnails at 1280×720 (under 2 MB, JPG or PNG), with the small-size previews side by side. Suggest which to A/B test first and why.
