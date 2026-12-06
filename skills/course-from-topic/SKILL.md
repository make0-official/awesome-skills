---
name: course-from-topic
description: Create a short online course on a topic — outline, lesson documents, a slide deck per module, a quiz page and narrated lesson videos (optionally in the user's voice). Use for "make a course", "training for my team", "teach X as a course" or "turn my expertise into lessons".
metadata:
  make0:
    category: canvas
    requires: [retrieve_memories, web_search, create_document, create_presentation, create_web_app, generate_speech, code_sandbox]
    author: Make0
    version: 1
---
# Course from topic

A course people finish: small lessons, one outcome each, practice at the end.

## 1. Define the outcome

Ask (once): who is it for, what they should be able to *do* afterwards, how long (default: 4 modules × 3 lessons, ~5 min each), and which parts they want (outline only, lessons, slides, quiz, narrated videos). `retrieve_memories` for the user's own expertise and examples on the topic; their experience is the course's edge.

## 2. Outline

- 3–6 modules, each with 2–4 lessons. Each lesson has one learning objective starting with a verb ("Write a…", "Choose between…").
- Order from concrete to abstract; first lesson gives a quick win.
- Show the outline and get a go-ahead before building anything.

## 3. Research and write

- `web_search` for current facts, stats and examples where the topic needs them; cite sources in the lesson docs.
- Each lesson: hook (why it matters), explanation, one worked example, one exercise, a 3-line recap. 600–900 words.
- Prefer the user's own examples and stories from Brain over generic ones.

## 4. Build the parts they asked for

- **Lesson documents:** `create_document` per module with all its lessons (pass the full researched text in the topic).
- **Slides:** `create_presentation` per module, 1 slide per key idea, with speaker notes = the narration script.
- **Quiz:** `create_web_app` — 5 questions per module, multiple choice, instant feedback explaining each answer, a score at the end. No accounts or backend.
- **Narrated videos:** a script per lesson (~140 words per minute), `generate_speech` per lesson (the user's own voice if they want it; see narrate-in-my-voice), then `code_sandbox` to render slides + narration into an MP4 per lesson, timed to the audio.

## 5. Check

Every objective is taught and tested. Quiz answers are correct (re-verify each). No lesson over ~8 minutes of narration.

## 6. Hand back

The outline with links to every part, total runtime, and suggestions for where to host it (their site, a course platform, an internal wiki).
