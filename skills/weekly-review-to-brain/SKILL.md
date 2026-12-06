---
name: weekly-review-to-brain
description: Run a weekly review — what happened across the user's chats, canvases and files this week, what was decided and finished, what's still open — and save the lasting parts to Brain with their OK. Use for "weekly review", "what did I do this week", "recap my week" or a Friday wrap-up.
metadata:
  make0:
    category: memory
    requires: [spotlight_search, retrieve_memories, add_or_update_memory, manage_calendar_tasks]
    author: Make0
    version: 1
---
# Weekly review to Brain

Close the week: see what happened, keep what matters, carry over what's open.

## 1. Gather the week

- `spotlight_search` for the week's chats, canvases, documents, decks and files (search by project names and common topics; include dates).
- `retrieve_memories` for current goals and projects, to judge what moved.
- Ask the user for anything that happened outside Make0 that they want in the review (2–3 bullets is enough).

## 2. Review

- **Done**: things finished or shipped, grouped by project.
- **Decided**: decisions made, with the reason.
- **Learned**: new facts, corrections, or preferences that came up.
- **Open**: unfinished work and promises, with who owns them.
- **Goals check**: for each saved goal, did this week move it? (One line each.)
- **Next week**: the top 3 priorities, suggested from the open items and goals; the user edits.

Report only what the sources show; don't pad a quiet week.

## 3. Save the lasting parts (ask first)

Propose a few memories, not the whole review:

- Each decision and lasting fact as its own memory (`entityType` `topic`, `project` or `correction`).
- Project status updates as updates to existing project memories (`action: update`).
- Optionally one "Week of <date>" summary memory.

Save only what the user approves.

## 4. Make it a habit

Offer to schedule a Friday reminder with `manage_calendar_tasks` (`chat_message`, e.g. Fridays 16:00) that runs this review and emails it.
