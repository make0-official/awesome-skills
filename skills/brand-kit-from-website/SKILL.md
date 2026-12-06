---
name: brand-kit-from-website
description: Build or refresh the user's Make0 Brand Kit from their website — name, tagline, voice, colors, fonts, dos and don'ts. Use when someone shares their site and asks to set up their brand, or says "make a brand kit from <url>".
metadata:
  make0:
    category: brand
    requires: [web_search, get_brand_kit, update_brand_kit, retrieve_memories]
    author: Make0
    version: 1
---
# Brand kit from website

Turn a live website into a Brand Kit every other Make0 tool (images, decks, videos, posts) can use.

## 1. Start from what's saved

- `get_brand_kit`. If a kit exists, this is a refresh: you'll propose changes field by field, not overwrite it.
- `retrieve_memories` for the company, product and audience; the user may have told Make0 things the site doesn't say.

## 2. Read the site

`web_search` with the URL passed in `urls`, plus the about, pricing and one product or blog page if they exist (pass those URLs too). Collect:

- **Name and tagline**: the tagline is the hero headline or the line under the logo, not the page title.
- **What they do and for whom**: one sentence, in their words.
- **Voice**: 3 adjectives, each backed by a phrase quoted from the site. Note sentence length, person ("we"/"you"), jargon, humor, emoji.
- **Colors**: primary (logo, buttons), secondary, accent, background, text. Use hex values found in the page's CSS or inline styles; if only screenshots are available, say the values are approximate.
- **Fonts**: heading and body families from the CSS (`font-family`). Map to the closest Google Font when it's a paid font, and say which.
- **Dos and don'ts**: 3–5 each, derived from what the site actually does (e.g. "Do lead with customer outcomes", "Don't use exclamation marks").

Never invent a color, font or quote. If something can't be found, leave the field empty and say so.

## 3. Propose, then save

Show the kit as a short table (field, value, where it came from). For a refresh, show only fields that would change, old → new. Ask "Save this?" unless the user already asked you to save it.

On yes, `update_brand_kit` with only the fields that are new or changed. Keep the user's existing notes.

## 4. Hand back

One line confirming what was saved, plus 2 suggestions to try it: an on-brand social graphic, a launch video, or a deck.
