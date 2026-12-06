---
name: what-did-we-decide
description: Answer "what did we decide about X?" by searching the user's Brain, past chats, canvases and files, and return the decision, when it was made, why, and what's still open — with sources. Use for questions about past decisions, agreements or plans.
metadata:
  make0:
    category: memory
    requires: [retrieve_memories, spotlight_search, add_or_update_memory]
    author: Make0
    version: 1
---
# What did we decide?

Find a past decision and report it precisely, with where it came from. Never fill gaps with a guess.

## 1. Pin down the topic

Turn the question into 2–4 search phrases: the topic, its likely synonyms, and any names, product or project involved ("pricing" → "pricing", "price tiers", "plan cost", "Pro plan"). If the question is too vague to search ("what did we decide?"), ask which topic.

## 2. Search, Brain first

1. `retrieve_memories` with each phrase. Brain holds saved decisions and facts; treat them as the strongest source.
2. `spotlight_search` with the same phrases for past conversations, canvases, messages and files.
3. If results point to a specific chat or file, open the relevant part rather than relying on the snippet.

Stop when you've found the decision and anything that came after it; later sources can reverse earlier ones.

## 3. Work out the current answer

- Order what you found by date. The latest explicit decision wins; say so if it changed ("First X on 3 Oct, changed to Y on 20 Oct").
- Separate **decided** (someone said "let's do", "agreed", "final") from **discussed** (options, maybes). Only call it a decision if it was one.
- Note who decided, when an owner or reason was given.

## 4. Answer

Keep it short:

- **Decision**: one or two sentences.
- **When**: the date (and who, if known).
- **Why**: the reason given, if any.
- **Still open**: unresolved questions or follow-ups mentioned.
- **Sources**: each memory, chat or file you used, with its date.

If nothing clear was decided, say that plainly and summarize what was discussed instead. If sources conflict and you can't tell which is later, show both.

## 5. Offer to save

If the decision came from chats or files and isn't in Brain yet, offer to save it as one memory ("Decision: … (date, source)"). Call `add_or_update_memory` only after the user says yes.
