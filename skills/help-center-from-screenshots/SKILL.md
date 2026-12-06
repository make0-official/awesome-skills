---
name: help-center-from-screenshots
description: Write help-center articles and a getting-started guide for the user's app from screenshots — taken in the Mac browser or attached — with numbered steps, annotated images and an FAQ. Use for "write docs for my app", "help articles", "user guide" or "how-to docs from these screenshots".
metadata:
  make0:
    category: canvas
    requires: [browser_open, browser_screenshot, browser_read, browser_click, code_sandbox, create_document]
    author: Make0
    version: 1
---
# Help center from screenshots

Docs for the people using the product, written from what's actually on screen.

## 1. Scope

- Which app (URL, or screenshots attached), who reads the docs (new users, admins), and which tasks to cover. Default: getting started + the 5–8 most common tasks.
- If the app needs a login, ask the user to sign in in the browser pane themselves. Never enter their credentials.

## 2. Capture

For each task, walk it in the browser: `browser_open`, then `browser_click` through each step, `browser_screenshot` at every screen, `browser_read` for exact button and field labels. Don't submit real data, delete anything, or change settings beyond what the walkthrough needs; on a live account, ask first.

With attached screenshots, order them by task and read labels from the images.

## 3. Annotate

In `code_sandbox` (Pillow): crop each screenshot to the relevant area, add a numbered marker or a box on the element to click, and blur any personal data (names, emails, numbers that aren't demo data). Keep a consistent marker color and size.

## 4. Write

One article per task:

- **Title** as the user's goal: "Invite a teammate", not "Team settings".
- One sentence on what this does and when to use it.
- Numbered steps, one action each, with the exact label in bold: "Click **Invite**." Image after the step it shows.
- "What's next" with links to related articles.
- Short FAQ / troubleshooting from things you noticed (disabled buttons, error messages, limits).

Plain words, second person, present tense. No marketing language.

## 5. Build

`create_document` with all articles, the getting-started guide first, and a table of contents. For a site instead, offer a single-page help center with `create_web_app` (search box over article titles).

## 6. Hand back

The docs, a list of anything confusing you hit in the product (useful feedback for the user), and which screens will need new screenshots when the UI changes.
