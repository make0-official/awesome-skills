---
name: pitch-deck-from-notes
description: Turn rough notes, a doc or files on the Mac into an investor or sales pitch deck — a tight narrative, researched market numbers with sources, and on-brand slides on the Make0 canvas. Use for "pitch deck", "investor deck", "sales deck" or "turn these notes into slides".
metadata:
  make0:
    category: canvas
    requires: [retrieve_memories, web_search, get_brand_kit, create_presentation, search_web_images]
    author: Make0
    version: 1
---
# Pitch deck from notes

The story first, slides second. A deck is an argument: every slide earns the next.

## 1. Collect the raw material

The user's notes (attached, pasted, or files on the Mac via `read_file`), plus `retrieve_memories` for the company, traction, team and past decisions. `get_brand_kit` for look and feel.

Ask: investor or customer deck? Stage and ask (raise amount, or deal size)? Slide count (default 12)?

## 2. Build the narrative

Investor default (adjust for sales: swap market/raise for use cases/pricing/next steps):

1. Title — company, one-line what it does
2. Problem — who hurts and how much
3. Solution — what you do, in their words
4. Product — 1 screenshot or demo frame
5. Why now
6. Market — bottom-up size with sources
7. Traction — the best real numbers
8. Business model
9. Competition — honest positioning, not a 2×2 where you win everything
10. Team — why these people
11. Ask and use of funds
12. Close — contact

Write one headline per slide as a full sentence that makes the point ("Teams lose 6 hours a week to X", not "Problem"). Show the headline outline and get a go-ahead.

## 3. Fill the gaps with evidence

- Market numbers: `web_search` for primary sources; compute bottom-up sizing yourself and show the math in speaker notes.
- Real logos or product shots: `search_web_images` (customer/partner logos only if the user confirms they may use them).
- Never invent traction, customers or quotes. Mark missing numbers as "[add]" and list them.

## 4. Create

`create_presentation` with the full narrative, headlines, body points, numbers and sources in the topic (it does no research itself), brand kit applied, image URLs passed in `images`. 16:9 unless told otherwise. For PowerPoint or Google Slides, build a .pptx with `code_sandbox` instead.

## 5. Hand back

The deck, the list of "[add]" gaps, and the 3 questions an investor will most likely ask, with suggested answers.
