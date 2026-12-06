---
name: screenshot-site-audit
description: Audit a website from the Mac's browser — screenshots of key pages on desktop and mobile widths, then a prioritized list of fixes for clarity, conversion, copy, accessibility and broken things. Use for "audit my website", "review my landing page" or "what's wrong with this site".
metadata:
  make0:
    category: mac
    requires: [browser_open, browser_screenshot, browser_read, browser_scroll, browser_click]
    author: Make0
    version: 1
---
# Screenshot site audit

Look at the site the way a first-time visitor does, then say what to fix first.

## 1. Scope

The URL, the site's goal (sign-ups, sales, bookings, leads), and the audience. Default pages: home, pricing, one product/feature page, sign-up or contact. Ask only for the goal if it isn't obvious.

## 2. Walk the site

For each page:

1. `browser_open` the URL; `browser_screenshot` above the fold.
2. `browser_scroll` down and screenshot each screenful (cap ~6 per page).
3. `browser_read` for the text, headings, links and form fields.
4. Click the main call to action with `browser_click` to check where it goes. Never submit forms, sign up, or buy anything.

If the browser can't emulate a phone width, note mobile as not checked rather than guessing.

## 3. Judge against the checklist

- **5-second test**: from the first screenshot alone — what is it, who is it for, what do I do next?
- **Conversion**: one primary CTA per page, visible above the fold, repeated after proof; pricing clear; friction in forms.
- **Copy**: outcomes over features, specific over vague, no jargon the audience wouldn't use.
- **Trust**: real logos, testimonials with names, security/privacy cues near forms.
- **Visual**: hierarchy, contrast, consistent spacing and type, images that load and fit.
- **Accessibility basics**: text contrast, alt text present (from `browser_read`), link text that makes sense alone, form labels.
- **Broken things**: 404s, dead links you clicked, console-visible errors, placeholder text, lorem ipsum, outdated years.

## 4. Report

Prioritized, not exhaustive:

- **Top 5 fixes**, each with: the screenshot, what's wrong, why it costs them, the exact fix (rewrite the headline, don't just say "improve it"), and effort (S/M/L).
- **Quick wins** — 5-minute changes.
- **What's working** — keep these.

As a Make0 document (`create_document`) with screenshots, or in chat if short.
