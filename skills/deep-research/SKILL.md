---
name: deep-research
description: Research a question in depth across many sources — the web, the user's Brain, past work and files on the Mac — and deliver a cited report with findings, confidence and open questions. Use for "deep research", "research X thoroughly", market or competitor research, or due diligence.
metadata:
  make0:
    category: research
    requires: [retrieve_memories, spotlight_search, web_search, create_document, code_sandbox]
    author: Make0
    version: 1
---
# Deep research

A report someone could make a decision from: specific, sourced, honest about what isn't known.

## 1. Scope (ask once, briefly)

Clarify only what changes the research: the decision it feeds, the audience, the depth (quick brief ~1 page vs full report ~5–10 pages), region and time frame, and the format (Make0 document by default; PDF or Word if they say so). Skip the questions if the ask is already specific.

## 2. Plan

Break the question into 4–8 sub-questions that together answer it. Write them down; show them for big reports. Example for "Should we enter the German market?": market size and growth, competitors and their pricing, regulation, buyer behavior, channels, costs to enter, risks.

## 3. Start with what the user already knows

- `retrieve_memories` for their company, prior decisions, and anything saved on the topic.
- `spotlight_search` for earlier canvases, chats and files on it. Don't redo research they already have; build on it and note where it's outdated.
- Files in the chat's folder or on the Mac when the user points to them (`search_files`, `read_file`).

## 4. Search the web, wide then deep

For each sub-question, run several focused `web_search` calls (different phrasings, `site:` for primary sources). Pass any URLs the user gave in `urls`. Follow [reference/sources.md](reference/sources.md) for what counts as a good source.

- Get at least two independent sources for every important number or claim. If they disagree, report the range and why.
- Record for each finding: the claim, the source, its date, and how confident you are.
- Stop a sub-question when new searches only repeat what you have.

## 5. Analyze

- Put numbers in one table with units, dates and sources; use `code_sandbox` for any calculation (growth rates, conversions, market sizing) and show the method.
- Separate **facts** (sourced), **estimates** (your reasoning, labeled) and **unknowns**.
- Answer the original question directly. Hedging everything is not an answer; say what the evidence points to and how strongly.

## 6. Write the report

`create_document` with all findings in the topic (it doesn't research on its own). Structure:

1. **Answer** — 3–5 sentences: the conclusion and confidence.
2. **Key findings** — 5–8 bullets, each with a citation.
3. **Sections per sub-question** — evidence, tables, charts.
4. **Risks and open questions** — what would change the answer.
5. **Sources** — numbered, with titles, publishers and dates.

For a PDF or Word file, build it in `code_sandbox` instead.

## 7. Hand back and keep it fresh

A short summary in chat plus the document. Offer to: save the conclusion to Brain (only if they say yes), turn it into a deck (pitch-deck-from-notes), or set a weekly update on the topic with `manage_calendar_tasks` (email_report).
