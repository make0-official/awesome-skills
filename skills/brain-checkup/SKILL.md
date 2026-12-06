---
name: brain-checkup
description: Review what the user's Brain says about a topic, person or project — find outdated, duplicate, conflicting or wrong memories and fix them with the user's OK. Use for "check my Brain", "is my memory up to date", "clean up what you know about X" or after a big change like a new job.
metadata:
  make0:
    category: memory
    requires: [retrieve_memories, add_or_update_memory, spotlight_search]
    author: Make0
    version: 1
---
# Brain checkup

Brain is treated as ground truth, so wrong memories cause wrong answers everywhere. Check one area at a time.

## 1. Pick the area

What to check: "everything about my work", a person, a project, preferences — or a life change ("I changed jobs", "we moved to Berlin"). For "everything", go topic by topic: profile, work, people, projects, preferences.

## 2. Pull what's saved

Several `retrieve_memories` queries per area, with different phrasings (the person's name, their role, their company). List every memory found with its id, text and date if shown.

## 3. Find problems

- **Outdated**: superseded by something newer (old job, finished project, past deadline).
- **Conflicting**: two memories that can't both be true.
- **Duplicate**: the same fact saved twice in different words.
- **Too vague** to be useful ("works on stuff").
- **Wrong**: contradicted by recent chats or files (`spotlight_search` to check), or by the user.
- **Sensitive**: secrets or details the user may not want kept (passwords, IDs, health) — flag these.

## 4. Propose fixes

A table: memory → problem → proposed fix (update text, merge into another, or remove). Ask the user to confirm each, or confirm all.

## 5. Apply

- Updates and merges: `add_or_update_memory` with `action: update` and the `memoryId`, writing the corrected, dated fact. For a merge, update one memory to hold the combined fact.
- Removals: there's no delete tool here. List those memories so the user can delete them in Make0's Brain view, or update them to a corrected fact instead.

## 6. Hand back

What was updated, what the user should delete, and a suggestion for when to check again (after the next big change).
