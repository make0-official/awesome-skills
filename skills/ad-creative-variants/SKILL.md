---
name: ad-creative-variants
description: Produce a batch of ad creatives from one brief — several angles × several hooks, each sized for Meta, Instagram Stories and LinkedIn — with copy, ready to test. Use for "ad creatives", "Facebook/Instagram ads", "ad variations" or "creatives to A/B test".
metadata:
  make0:
    category: image
    requires: [get_brand_kit, retrieve_memories, generate_image, code_sandbox]
    author: Make0
    version: 1
---
# Ad creative variants

Paid social rewards volume of distinct ideas. Make a small, structured test matrix, not 20 lookalikes.

## 1. Brief

From `get_brand_kit`, `retrieve_memories` and the user: product, audience, offer, landing page, and platforms. Ask only for the offer and audience if missing.

## 2. Matrix

Pick **3 angles × 2 hooks = 6 concepts**:

- Angles: pain ("tired of…"), outcome ("get X in Y"), proof (number, review, logo), objection-killer (price, time, risk), comparison (vs the old way).
- Hooks: a headline on the image (≤ 6 words) — one direct, one curiosity.

Show the matrix as a table (angle, hook, visual idea, primary text). Wait for a go-ahead.

## 3. Make the images

- `generate_image`, one call per concept, master at `social` (4:5).
- Text on image: `openai/gpt-image-2`, or text-free image + type in `code_sandbox` for exact brand fonts.
- Product shown? Use the user's product photo with `mode: edit` so it's their real product.
- Then resize/re-compose in `code_sandbox` to `1:1` (feed), `9:16` (Stories/Reels, keep text out of the top 14% and bottom 20%), and `1.91:1` (LinkedIn/link ads). Re-compose, don't just crop: move the headline if it would be cut.

## 4. Copy per concept

Primary text (≤ 125 chars before "see more"), headline (≤ 40), description (≤ 30), CTA button. Brand voice; no claims the user can't back up.

## 5. Quality and compliance

- Text spelled right and readable on a phone.
- No before/after body images, no "you" + personal attributes ("Are you overweight?"), no fake UI buttons — these get ads rejected.
- Real numbers only; flag any claim that needs proof.

## 6. Hand back

A folder per concept (`a1-pain-direct/feed-4x5.png`, `stories-9x16.png`, …), a CSV of copy for bulk upload, and which two to launch first.
