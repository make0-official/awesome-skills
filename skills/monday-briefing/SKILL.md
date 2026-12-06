---
name: monday-briefing
description: Set up a weekly briefing emailed every Monday — decisions and open items from Brain, news on the user's market and competitors, and this week's scheduled tasks — as a scheduled Make0 task. Use for "weekly briefing", "Monday summary" or "email me a weekly update".
metadata:
  make0:
    category: automation
    requires: [manage_calendar_tasks, retrieve_memories]
    author: Make0
    version: 1
---
# Monday briefing

A recurring task that runs on its own and lands in the inbox before the week starts.

## 1. Decide what goes in

Ask in one message, offering defaults:

- **Day and time** (default Monday 8:00 in their timezone).
- **Sections** (pick any):
  - Market and competitor news (which companies or topics? check Brain first with `retrieve_memories`)
  - Industry or topic watch (new research, regulation, launches)
  - Decisions and open items from Brain
  - This week's scheduled tasks on the Task Calendar
- **Length**: skim (5 bullets per section) or detailed.

## 2. Write the task prompt

The scheduled run is a fresh agent with no memory of this chat, so the prompt must stand alone:

- Who it's for and what the briefing is for.
- Each section with its source and how far back to look ("news from the last 7 days about Acme, Globex and Initech").
- The companies, topics and people to watch, by name.
- Format: headline summary of 3 lines, then sections, each item one line with a link; "Nothing new" when a section is empty, never padding.
- Rules: only report what the sources show; no invented numbers.

## 3. Schedule it

`manage_calendar_tasks`:

- `taskType: email_report` for research and news (a styled HTML email). This is the default.
- `taskType: chat_message` when the run needs Brain or other Make0 tools beyond research; the agent runs, then emails the result.
- App connectors (GitHub, Notion, Gmail, Drive) aren't available from the desktop app; don't promise sections that need them.
- Recurrence weekly on the chosen day, in the user's timezone.

## 4. Hand back

The schedule, the sections, and when the first one arrives. Offer to run it once now as a preview so they can tune it.
