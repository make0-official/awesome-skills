---
name: viral-reel-teardown
description: Break down why a viral Reel, TikTok or Short works — hook, structure, pacing, text, audio — and turn it into a reusable template, then remake it for the user's brand. Use when someone shares a reel link and asks "why did this go viral" or "make one like this for us".
metadata:
  make0:
    category: social
    requires: [web_search, get_brand_kit, code_sandbox]
    author: Make0
    version: 1
---
# Viral reel teardown

Learn the pattern, not the content. Never copy someone else's footage, script or audio.

## 1. Analyze

`web_search` with the reel URL(s) in `urls`; Instagram and TikTok videos are downloaded and analyzed automatically. For 2–3 reels in the same niche, compare them.

Break each one down in a table, second by second:

| Part | Time | What happens | Why it works |
|---|---|---|---|
| Hook | 0–2s | visual + first words + on-screen text | pattern interrupt, open loop, bold claim… |
| Setup | | | |
| Payoff | | | |
| CTA / loop | | | |

Also note: cut frequency (cuts per 10s), text style and placement, audio (trending sound, voiceover, music), length, caption, and comments' main reaction if visible.

## 2. Extract the template

Write the format as fill-in-the-blanks anyone could shoot: "Hook: [surprising result] in [time] → Show 3 steps, 2s each, text on screen → Reveal → 'Follow for part 2'". Note what's essential vs incidental.

## 3. Adapt to the brand

`get_brand_kit`. Write 3 versions of the template for the user's product or topic, each with hook line, shot list, on-screen text and caption. Flag anything that relies on a trending sound they'd need to pick in-app.

## 4. Make one (if asked)

Build the strongest version with HyperFrames in `code_sandbox` (or the launch-video / talking-head-motion-graphics skills if they have footage). Original visuals, stock footage or their own clips only.

## 5. Hand back

The teardown table, the template, the 3 adapted scripts, and the video if made. Suggest a test: hook A vs hook B.
