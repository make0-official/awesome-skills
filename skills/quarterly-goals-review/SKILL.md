---
name: quarterly-goals-review
description: Set goals for the quarter, save them to Brain, and schedule check-ins on the Make0 Task Calendar — a monthly progress email and an end-of-quarter review that asks what worked. Use for "set my quarterly goals", "OKRs", "goal check-ins" or "review my quarter".
metadata:
  make0:
    category: automation
    requires: [retrieve_memories, add_or_update_memory, manage_calendar_tasks, spotlight_search]
    author: Make0
    version: 1
---
# Quarterly goals and review

Goals that get looked at again. Two modes: **set** (start of a quarter) and **review** (end of one, or whenever asked).

## Set

1. `retrieve_memories` for last quarter's goals and outcomes, current role, projects and priorities. Start from what didn't get finished.
2. Help shape 3–5 goals. Each one: an outcome, not an activity; a measure and target ("from 40 to 100 paying customers"); an owner (usually them); and 2–3 key actions. Push back on more than 5 and on goals with no measure.
3. Show the final list. On yes, save it to Brain with `add_or_update_memory` as one memory: "Goals for Q1 2027: …" with measures and starting values. Only save after they confirm.
4. Schedule with `manage_calendar_tasks`:
   - **Monthly check-in** (`email_report`, first Monday of each month in the quarter): a short email restating each goal and target and asking 3 questions — where is it now, what's blocking, what's the one next step. The task prompt must include the full goals, since the run starts fresh.
   - **End-of-quarter review reminder** (`chat_message`, last Friday of the quarter): runs this skill's review mode and emails the result.
5. Hand back the goals, what was saved, and the schedule.

## Review

1. `retrieve_memories` for the quarter's goals and any progress notes; `spotlight_search` for chats, canvases and files from the quarter that show progress (launches, numbers, decisions).
2. For each goal: target vs actual (ask the user for numbers you can't find; don't guess), a status (hit / partly / missed), and the main reason in one line.
3. Ask three questions: what worked that should continue, what to stop, what surprised them.
4. Write the review: a scorecard table, the lessons, and 2–3 suggested goals to carry or change for next quarter.
5. Offer to save the outcomes to Brain (only on yes) and to start **Set** for the next quarter.
