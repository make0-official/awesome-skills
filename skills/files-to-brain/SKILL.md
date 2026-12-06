---
name: files-to-brain
description: Turn documents on the Mac — notes, briefs, specs, reports, a folder of markdown — into concise, well-labeled Brain memories the user approves, so Make0 remembers what's in them. Use for "add these files to my Brain", "remember this document", "import my notes" or "learn from this folder".
metadata:
  make0:
    category: memory
    requires: [list_files, read_file, search_files, retrieve_memories, add_or_update_memory]
    author: Make0
    version: 1
---
# Files to Brain

Brain stores facts, not whole documents. Extract what's worth remembering, in the user's words where it matters.

## 1. Scope

The files or folder (attached, or a path on the Mac). `list_files` / `search_files` to see what's there; for a big folder, show the list and ask which to include. Skip binaries, drafts marked as such, and anything that looks like secrets (keys, passwords, `.env`) — never save those.

## 2. Read and extract

For each file (`read_file`):

- What it is (one line) and its date.
- **Lasting facts**: decisions and reasons, goals, numbers, names and roles, definitions, processes, preferences.
- Skip what's one-off, obvious, or likely to change weekly.

## 3. Check against Brain

`retrieve_memories` for each topic. If a memory exists, propose an update rather than a duplicate; if they conflict, ask which is current.

## 4. Propose

A list grouped by file: proposed memory text (≤ ~800 chars each, markdown OK, a ```mermaid diagram for processes or org charts when it really helps), with `entityType` (`project`, `person`, `workflow`, `source`, `topic`) and add vs update. Include the source file name and date in each memory.

Keep it to what matters: 3–10 memories per document, not every sentence.

## 5. Save on approval

`add_or_update_memory` for each approved item. If Brain's memory limit is reached, stop and tell the user.

## 6. Hand back

What was saved, from which files, and what was left out and why.
