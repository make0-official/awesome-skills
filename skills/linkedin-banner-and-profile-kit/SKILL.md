---
name: linkedin-banner-and-profile-kit
description: Create a LinkedIn profile kit — banner (1584×396), a polished headline and About section in the user's voice, and a featured-post graphic — from their Brain, Brand Kit and goals. Use for "LinkedIn banner", "fix my LinkedIn profile" or a personal brand refresh.
metadata:
  make0:
    category: image
    requires: [retrieve_memories, get_brand_kit, generate_image, code_sandbox]
    author: Make0
    version: 1
---
# LinkedIn banner and profile kit

A profile that says, in five seconds, who they help and why they're credible.

## 1. Gather

- `retrieve_memories` for role, company, achievements, audience and anything they've said about their goals.
- `get_brand_kit` (personal or company) for colors and fonts.
- Ask the one thing that's usually missing: what should a visitor do after reading (hire, book a call, follow, try the product)?

## 2. Words first

- **Headline** (≤ 220 chars): who they help + the result + one proof point. Give 3 options.
- **About** (≤ 2,000 chars, first 2 lines matter most, they show before "see more"): hook, what they do, proof, how to reach them. Written in first person, in their voice; check Brain for how they write.

## 3. Banner

- `generate_image`, `purpose: scene`, `aspectRatio: linkedin-banner`.
- Safe zone: the profile photo covers the bottom-left (about the left 30% of the lower half on desktop, center on mobile). Keep text and key visuals in the right two-thirds, vertically centered.
- Content: one short line (their promise or tagline), optionally a URL or "Booking calls for Q1". Use `openai/gpt-image-2` for text, or generate a text-free background and set type with `code_sandbox` for exact fonts.
- Check it in `code_sandbox` with a mock profile circle drawn over the bottom-left; fix any overlap.

## 4. Featured graphic

One `purpose: social_post` graphic (4:5) to upload to their Featured section: their offer, a case study number, or a lead magnet.

## 5. Hand back

Headline options, the About text, the banner (exact 1584×396 PNG) and the featured graphic, with a one-line note on where each goes in LinkedIn's settings.
