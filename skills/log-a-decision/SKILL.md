---
name: log-a-decision
description: Record a decision properly in the user's Brain — what was decided, why, the options rejected, who decided, when, and when to revisit — so it can be found and trusted later. Use for "remember we decided…", "log this decision", "save this choice" or right after a decision is made in chat.
metadata:
  make0:
    category: memory
    requires: [retrieve_memories, add_or_update_memory]
    author: Make0
    version: 1
---
# Log a decision

The pair to what-did-we-decide: a decision saved well is easy to find and hard to misread.

## 1. Get the facts

From the conversation or the user, in one short message if anything is missing:

- **Decision**: one sentence, specific ("Price Pro at $29/month from 1 Feb", not "pricing sorted").
- **Why**: the main reasons.
- **Options considered** and why they lost.
- **Who** decided, and **when** (today's date by default).
- **Revisit** when or if (a date, or a trigger like "if churn > 5%").
- **Owner** of follow-up actions, if any.

## 2. Check for earlier decisions

`retrieve_memories` on the topic. If this replaces an earlier decision, say so and update that memory to point to the new one ("Superseded on <date>: …") instead of leaving both looking current.

## 3. Save

Show the memory, then on OK save with `add_or_update_memory` (`entityType: correction` if it overrides an earlier choice, otherwise `topic`; category "Decision"):

```
Decision (2026-12-06): Price Pro at $29/month from 1 Feb 2027.
Why: matches competitors at $25–35; tests showed no drop in signups at $29.
Rejected: $19 (margin too thin), $39 (lost 30% of trials in test).
Decided by: Alex with Priya. Revisit: end of Q1 or if conversion < 3%.
```

In a project chat this goes to the project's Brain; that's usually right for project decisions.

## 4. Confirm

One line: what was saved and how to find it later ("ask: what did we decide about pricing?").
