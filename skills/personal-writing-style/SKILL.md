---
name: personal-writing-style
description: Learn how the user writes from samples — emails, posts, docs — and save a precise style guide to their Brain, so drafts from any Make0 skill sound like them. Use for "learn my writing style", "write like me", "make it sound like me" or when drafts keep sounding generic.
metadata:
  make0:
    category: memory
    requires: [spotlight_search, retrieve_memories, add_or_update_memory, read_file]
    author: Make0
    version: 1
---
# Personal writing style

Describe their voice precisely enough that someone else could imitate it.

## 1. Collect samples

Aim for 5–15 pieces they wrote themselves (not edited by others or AI), ideally of the kind they want help with:

- Pasted text, attached files, or files on the Mac (`read_file`).
- `spotlight_search` for things they wrote in past chats and canvases.
- `retrieve_memories` for an existing style memory to update rather than duplicate.

Fewer than 3 samples: say the guide will be rough and ask for more.

## 2. Analyze

Look for patterns that show up in most samples, with examples:

- **Sentences**: average length, variety, fragments, questions.
- **Words**: plain vs formal, jargon, favorite words and phrases, words they never use, contractions, British vs American spelling.
- **Structure**: how they open (straight to the point? a story? a question?), paragraph length, lists vs prose, how they close.
- **Tone**: warm/dry, humor (what kind), confidence, hedging, emoji and exclamation marks.
- **Per format**: differences between their emails, posts and long-form, if samples allow.

## 3. Write the guide

A memory under ~1,500 characters, structured so it's easy to apply:

- 5–8 rules ("Opens with the point, no greeting fluff", "Uses 'we' for the company, never 'our team'").
- Do / don't word list.
- 2 short quoted examples of their voice at its best.

Test it: rewrite a generic paragraph in their style and show before/after. Adjust from their feedback.

## 4. Save

On their OK, `add_or_update_memory` with `entityType: preference`, category "Writing style", content = the guide. Update in place next time (`action: update`, `matchQuery: "writing style"`).

Tell them it'll now be used when drafting, and they can say "too formal" or "more like me" any time to refine it.
