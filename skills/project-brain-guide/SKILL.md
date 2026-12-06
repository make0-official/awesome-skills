---
name: project-brain-guide
description: Set up or tidy a project's Brain — a pinned guide with what it is, goals, rules, people, key decisions and a Mermaid map — so every chat in the project starts with the right context. Use for "set up this project's memory", "project guide" or "what should the project remember".
metadata:
  make0:
    category: memory
    requires: [retrieve_memories, add_or_update_memory, spotlight_search, read_file, search_files]
    author: Make0
    version: 1
---
# Project Brain guide

In a project chat, saves go to the project's Brain, and pinned memories load in full on every turn. Keep the pinned part short and essential; everything else stays searchable.

## 1. Check where you are

- This must be a project chat with its own Brain the user can write to. If the project uses the personal Brain or is read-only, say so and stop (or offer a document instead).
- `retrieve_memories` for what the project Brain already has. Tidy and update rather than duplicate.

## 2. Gather

- From the user: what the project is, who it's for, the goal and deadline, people and roles, rules ("always use British spelling", "never mention the client by name").
- From the project's files and folder (`search_files`, `read_file`): README, briefs, specs, plans, package/config files for commands.
- `spotlight_search` for past chats and canvases in the project: decisions made, corrections given.

## 3. Draft the guide

**Pinned (≤ 4 memories, each ≤ ~1,500 chars):**

1. **Project overview**: what, for whom, goal, deadline, status.
2. **Rules and preferences**: standing instructions and corrections.
3. **People**: names, roles, who decides what.
4. **Map** (optional): a ```mermaid diagram of the parts, workflow or timeline.

**Not pinned (searchable):** decisions with reasons (one memory each, `entityType: correction` or `topic`), glossary terms, useful commands and paths (`workflow`), sources and links (`source`).

Show the draft. Pinned space costs context on every turn, so ask before pinning more than four.

## 4. Save

On their OK: `add_or_update_memory` for each, `pin: true` for the guide memories. Update existing ones in place (`action: update`, `matchQuery`). Unpin outdated guide memories with `pin: false`.

## 5. Hand back

The list of what's pinned and what's saved. Remind them the project keeps its Brain current as they work, and to run this skill again at milestones.
