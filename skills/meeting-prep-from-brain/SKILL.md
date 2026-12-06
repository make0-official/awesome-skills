---
name: meeting-prep-from-brain
description: Prepare for a meeting or call — what the user's Brain and past chats know about the person and company, past decisions and open items, fresh public news, and a short agenda with questions to ask. Use for "prep me for my call with X", "what do I know about Y" or "brief me before this meeting".
metadata:
  make0:
    category: memory
    requires: [retrieve_memories, spotlight_search, web_search, add_or_update_memory]
    author: Make0
    version: 1
---
# Meeting prep from Brain

Walk in knowing what was said last time and what you want this time.

## 1. Who and why

The person (and company), when the meeting is, and its purpose (sales call, investor, hiring, partner, 1:1). Ask only for the purpose if it isn't clear.

## 2. What the user already knows (first)

- `retrieve_memories` for the person, their company, and the shared project or deal.
- `spotlight_search` for past chats, canvases, notes and files mentioning them.
- Pull out: how they know each other, past meetings and what was agreed, promises either side made, open questions, personal details the user chose to save (interests, family names only if saved).

## 3. What's new publicly (second)

`web_search` for the company and person: news, launches, funding, hires, posts in the last 3 months. Primary sources first. Skip if it's an internal colleague.

## 4. The brief (one screen)

- **Who**: one line on the person and one on the company.
- **History**: the relationship in 3 bullets, with dates.
- **Open items**: what's owed by whom.
- **What's new**: 2–3 relevant updates with links.
- **Your goal**: the outcome to aim for.
- **Agenda**: 3–4 points.
- **Questions to ask**: 3–5, specific to them.
- **Watch out for**: sensitive topics or past friction, if any.

Never invent history. If Brain knows nothing, say so and base the brief on public info.

## 5. After the meeting

Offer to save what happened (new facts about the person, decisions, next steps) as memories — `entityType: person` for the person — once the user tells you or shares notes. Save only on their yes.
