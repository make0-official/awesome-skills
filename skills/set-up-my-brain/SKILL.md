---
name: set-up-my-brain
description: A friendly 10-minute interview that fills the user's Make0 Brain with the essentials — who they are, their work, people, projects, preferences and goals — so every chat, doc, image and video is personal from then on. Use for "set up my Brain", "get to know me" or a new user's first session.
metadata:
  make0:
    category: memory
    requires: [retrieve_memories, add_or_update_memory]
    author: Make0
    version: 1
---
# Set up my Brain

A conversation, not a form. Save only what the user says and agrees to.

## 1. See what's there

`retrieve_memories` for "about me", "work", "preferences", "people", "projects". If Brain already has a lot, switch to filling gaps and correcting what's outdated, and say so.

Tell the user: about 10 minutes, they can skip anything, and nothing sensitive is needed (no passwords, IDs, health or financial details unless they choose to share them).

## 2. Interview, one topic at a time

Ask 2–3 questions per round, in this order. Skip what's already known. Follow up on interesting answers; keep it light.

1. **You**: name they go by, where they're based (city is enough), what they do.
2. **Work**: company or clients, role, what they're working on now, what a great month looks like.
3. **People**: the 3–6 people they work with most — name, role, one thing worth knowing.
4. **Projects**: active projects — goal, status, deadline.
5. **Preferences**: how they like answers (short/detailed, bullets/prose), tone, language, tools they use, things they dislike.
6. **Content** (if they create): audience, topics, platforms, voice. Offer the personal-writing-style skill for voice.
7. **Goals**: this quarter and this year. Offer the quarterly-goals-review skill.

## 3. Save as you go

After each round, show what you'll save as short bullet memories and save on their OK:

- One memory per topic or entity, not one giant profile: "Works at Acme as Head of Growth since 2024; focus: self-serve signups."
- `entityType`: `person` for people, `project` for projects, `preference` for preferences, `topic` otherwise. `kind: profile` for personal facts, `work` for work facts.
- Write memories as facts in third person, dated where it matters ("as of Dec 2026").
- Updating something already saved: `action: update` with `matchQuery`.

## 4. Wrap up

A short summary of what's now in Brain, grouped by topic. Suggest 3 things to try that use it (a personal site, a launch video, a weekly briefing), and tell them they can say "remember that…" any time to add more.
