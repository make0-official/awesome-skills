---
name: personal-site-from-brain
description: Build a personal website or portfolio from what the user's Brain already knows — bio, work, projects, writing and contact — in their style, as a live web page on the Make0 canvas. Use for "make me a personal website", "portfolio site" or "a page about me".
metadata:
  make0:
    category: canvas
    requires: [retrieve_memories, spotlight_search, get_brand_kit, create_web_app, create_public_file_urls]
    author: Make0
    version: 1
---
# Personal site from Brain

A site that sounds like them and shows their best work, without making them fill in a form.

## 1. Gather from Brain

- `retrieve_memories` for role, background, achievements, projects, writing, talks, interests and links.
- `spotlight_search` for past canvases and files worth showcasing (case studies, decks, articles).
- `get_brand_kit` (personal kit) for colors and fonts, if any.

Show a short outline of what you found and ask for: the site's goal (get hired, get clients, speaking, just presence), a photo if they want one, and anything to leave out. Never include private details (home address, phone, family) unless they ask.

## 2. Plan the page

Default one-page structure, trimmed to the goal:

1. Hero — name, one-line positioning, primary action (email, book a call, résumé).
2. About — 3–4 short paragraphs in first person.
3. Selected work — 3–6 projects, each with a title, one line on the problem, what they did, and the result.
4. Writing / talks — if they have them.
5. Contact — email link (or the built-in contact form, only if they ask).

Copy in their voice; check Brain for how they write. Specific results over adjectives.

## 3. Build

- Their photo and any project images: `create_public_file_urls` for permanent links (never signed URLs).
- `create_web_app` with the full brief: every section's final copy, image URLs, colors/fonts, tone ("minimal, lots of white space"), and mobile-first layout. Brand kit only if they asked to use it.

## 4. Check

Open it and read it as a stranger: is it clear in 5 seconds who they are and what to do? All links work? No placeholder text? Looks right on a narrow screen? Fix with `edit_web_app` if not.

## 5. Hand back

The site, plus how to publish it from the canvas, and 2 things that would make it stronger (a testimonial, a case study with numbers).
