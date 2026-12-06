---
name: daily-learning-drip
description: Set up a daily 5-minute lesson on any topic, emailed every morning by the Make0 Task Calendar — a planned curriculum that builds day by day, with a quick exercise each time. Use for "teach me X every day", "daily lesson", "learn a little each morning" or a learning plan.
metadata:
  make0:
    category: automation
    requires: [manage_calendar_tasks, retrieve_memories]
    author: Make0
    version: 1
---
# Daily learning drip

Small, daily, cumulative. Each email takes five minutes and builds on yesterday's.

## 1. Set the goal

Ask in one message, with defaults:

- **Topic** and the goal ("read basic Spanish menus", "understand options trading", "learn SQL joins").
- **Level** now: new, some basics, or intermediate. Check `retrieve_memories` for what they already know.
- **Length**: 14, 30 (default) or 60 days.
- **Time**: default 7:30 in their timezone, every day or weekdays only.

## 2. Plan the curriculum

Write the full day-by-day plan up front: one concept per day, in an order that builds, with a review day every 7th day that revisits the week. Show it as a compact list and get a go-ahead. The plan goes into the task prompt, so each run knows exactly what day it's on.

## 3. Write the task prompt

The scheduled run starts fresh, so the prompt must stand alone:

- Who the learner is, their level and the goal.
- The whole curriculum as a numbered list, plus the start date, with the rule: "Today's lesson is the day number = days since <start date> + 1. After the last day, send a short wrap-up and stop."
- Email format: title "Day N: <concept>", a 150–300 word explanation with one concrete example, a 2-minute exercise, the answer hidden at the bottom ("Answer ↓"), and one line previewing tomorrow.
- Tone: friendly, plain, no filler. Facts must be accurate; for fast-moving topics, check current sources.

## 4. Schedule

`manage_calendar_tasks` with `taskType: email_report`, recurring daily (or weekdays) at the chosen time in the user's timezone, first run tomorrow unless they want one now. Note the end date in the task title ("Spanish drip, ends 5 Jan").

## 5. Hand back

The curriculum, the schedule, and how to pause or change it (ask Make0 to pause or edit the task). Offer to send day 1 right now as a preview.
