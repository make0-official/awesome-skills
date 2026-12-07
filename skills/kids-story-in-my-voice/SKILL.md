---
name: kids-story-in-my-voice
description: Write an illustrated bedtime story for a child, read aloud in a parent's own cloned voice — as a narrated video and a printable picture-book PDF. Use for "bedtime story in my voice", "a story for my kid" or "read this story to my child as me".
metadata:
  make0:
    category: voice
    requires: [generate_speech, generate_image, code_sandbox, retrieve_memories]
    author: Make0
    version: 1
---
# Kids' story in my voice

A short story a child will ask for again, in the voice they know best. For a fully animated video (rigged characters, parallax world, synced captions) of an existing or new story, use `animated-storybook-in-my-voice` instead.

## 1. Ask (one message, warm)

- The child's first name (optional) and age; things they love (animals, trucks, space…); `retrieve_memories` may already know.
- A theme or lesson if any (first day of school, being brave, sharing), or "surprise me".
- Length: 3 minutes (default, ~400 words) or 5 minutes.
- Voice: the parent's saved voice (customVoiceId). If they have none, they record one in **Settings → Voices** or attach 15–60s of themselves reading aloud. Only the user's own voice, or one they have permission to use.

## 2. Write the story

- Age-fit language: ages 2–4 short repetitive sentences and sounds; 5–7 simple plot with a small problem solved; 8+ more dialogue and a twist.
- Gentle arc, a calm ending that winds down toward sleep. No scary peril, no brand characters or famous copyrighted characters; invent original ones.
- 8–12 scenes, one picture per scene. The child can be in the story by name, drawn as an illustrated character, not from photos.

Show the story; adjust before making pictures and audio.

## 3. Illustrate

- Fix a character sheet first: one `generate_image` (`purpose: scene`, `fal-ai/nano-banana-pro`) of the main character(s) in the chosen style (watercolor, soft 3D, crayon…).
- Each scene: `generate_image` with `mode: edit` using the character sheet as a source image, so characters stay consistent. Same style words in every prompt. 3:4 for the book, or 16:9 for video.
- Reject any picture with a changed character, extra limbs, or text in the image; regenerate.

## 4. Narrate

`generate_speech` with the parent's voice, one clip per scene, `expressiveness` 0.7–0.9, slow and warm (about 120 words per minute). Natural pauses at scene ends.

## 5. Make the book and the video

In `code_sandbox`:

- **Video**: each picture on screen for its clip's length with a slow gentle zoom, soft crossfades, quiet at the end (no music unless they provide it). MP4, 16:9.
- **Book**: PDF, one picture per page with the scene's text below in a large, rounded font; a cover with the title.

## 6. Hand back

The video, the PDF, and an offer to make a series with the same characters.
