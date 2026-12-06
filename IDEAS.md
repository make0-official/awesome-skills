# Skill ideas

Skills we'd like to write next. Each one should lean on Make0's own tools, so it does something a plain chat can't. Skills run in the desktop app, so nothing here posts to social networks or uses app connectors (GitHub, Notion, Figma, Gmail, Drive). Pick one, open a PR (see [CONTRIBUTING.md](CONTRIBUTING.md)), and remove it from this list.

✅ = already in `skills/`.

## Voice

| Skill | What it does | Tools |
|---|---|---|
| ✅ `narrate-in-my-voice` | Voiceover for a script, video, deck or page in the user's cloned voice | `generate_speech`, `code_sandbox` |
| ✅ `redub-in-my-voice` | Fix or replace lines in a recording without reshooting | `code_sandbox`, `generate_speech` |
| ✅ `translate-and-dub` | Dub a video into other languages in the same voice, with captions | `code_sandbox`, `generate_speech` |
| ✅ `meeting-recording-to-notes` | Recording to transcript, decisions, action items; decisions saved to Brain on request | `code_sandbox`, `add_or_update_memory` |
| ✅ `clean-up-my-audio` | Remove fillers, pauses and noise; even out loudness for the destination | `code_sandbox` |
| ✅ `audiogram` | Waveform video with live captions from a short audio clip | `code_sandbox`, `generate_image` |
| ✅ `kids-story-in-my-voice` | Illustrated bedtime story narrated in a parent's voice, as video and PDF | `generate_speech`, `generate_image`, `code_sandbox` |
| `explainer-with-my-voice` | Researched explainer video narrated by the user, with HyperFrames visuals | `web_search`, `generate_speech`, `code_sandbox` |
| `audio-article` | Turn a blog post or newsletter into a narrated audio version and an embeddable player | `generate_speech`, `create_public_file_urls`, `create_web_app` |
| `deck-to-narrated-video` | A slide deck becomes an MP4 with the user's voice per slide | `generate_speech`, `code_sandbox` |
| `voice-greeting-cards` | Personal voice messages for a list of customers or team members (birthdays, thank-yous) | `generate_speech`, `code_sandbox` |
| `course-lesson-audio` | Course modules narrated consistently in one voice, with chapter files | `generate_speech`, `code_sandbox` |
| `ad-read-variants` | Several 15/30/60s ad reads in the user's voice for podcasts and video ads | `generate_speech` |

## Images

| Skill | What it does | Tools |
|---|---|---|
| ✅ `product-photo-shoot` | Studio, lifestyle and ecommerce shots from one product photo | `generate_image`, `code_sandbox` |
| ✅ `on-brand-social-graphic` | A social graphic in the brand's colors, fonts and voice | `get_brand_kit`, `generate_image` |
| ✅ `youtube-thumbnail` | Three thumbnail concepts, tested at small size | `generate_image`, `code_sandbox` |
| ✅ `linkedin-banner-and-profile-kit` | Banner, headline, About and featured graphic | `generate_image`, `retrieve_memories` |
| ✅ `ad-creative-variants` | Angles × hooks test matrix, resized per placement, with copy | `generate_image`, `code_sandbox` |
| `headshot-studio` | Professional headshots in several settings from the user's own selfies | `generate_image` (edit) |
| `brand-illustration-set` | A consistent set of spot illustrations in one style for a site or deck | `generate_image`, `get_brand_kit` |
| `event-poster-and-assets` | Poster, social versions, banner and email header for an event, all matching | `generate_image`, `code_sandbox` |
| `festive-greetings-batch` | Branded holiday or festival greetings for each platform and language | `generate_image`, `get_brand_kit` |
| `packaging-mockups` | Label or packaging designs shown on realistic mockups | `generate_image` |
| `photo-restyle-batch` | Apply one look (season, lighting, style) to a batch of the user's photos | `generate_image` (edit), `code_sandbox` |
| `infographic-from-data` | Data or a report turned into an exact, on-brand infographic | `code_sandbox`, `generate_image` |
| `app-store-screenshots` | Framed, captioned App Store / Play Store screenshots from raw screens | `code_sandbox`, `generate_image` |

## Video

| Skill | What it does | Tools |
|---|---|---|
| ✅ `launch-video` | 30–60s product launch film with voiceover and motion graphics | `code_sandbox`, `generate_speech`, `search_stock_media` |
| ✅ `talking-head-motion-graphics` | Captions, titles, B-roll and cuts on a talking-head clip | `code_sandbox`, `search_stock_media` |
| `reels-from-long-video` | Find the best moments in a podcast or webinar and cut 5 vertical clips | `code_sandbox` |
| `data-story-video` | Animated chart story from a spreadsheet, narrated | `code_sandbox`, `generate_speech` |
| `edit-my-video` | General edit of uploaded footage: trim, stitch, color, music, titles | `code_sandbox` |
| `product-demo-video` | Screen recording turned into a polished demo with zooms, callouts and voiceover | `code_sandbox`, `generate_speech` |
| `testimonial-video` | Customer quotes or clips cut into a social-proof reel | `code_sandbox`, `search_stock_media` |
| `animated-logo-intro` | A short logo animation in brand colors for videos | `code_sandbox`, `get_brand_kit` |
| `video-captions-pack` | Burned-in captions plus SRT in several languages for any video | `code_sandbox` |

## Brand and social content

These make content for the user to post themselves; none of them posts.

| Skill | What it does | Tools |
|---|---|---|
| ✅ `brand-kit-from-website` | Build the Brand Kit from a website | `web_search`, `update_brand_kit` |
| `content-plan-month` | A month of post ideas and copy-paste drafts in the brand voice, as a document | `get_brand_kit`, `retrieve_memories`, `create_document` |
| ✅ `viral-reel-teardown` | Why a reel works, as a reusable template remade for the brand | `web_search`, `code_sandbox` |
| `brand-voice-check` | Review a draft against the Brand Kit's voice and dos/don'ts, with fixes | `get_brand_kit` |
| `linkedin-carousel` | A swipeable carousel deck from an idea or a post | `create_presentation`, `get_brand_kit` |
| `repurpose-everywhere` | One piece of content turned into post drafts, a thread, a newsletter and a short video | `create_text`, `code_sandbox`, `generate_image` |
| `local-trend-ideas` | Content ideas from what's trending on Reels/TikTok in the user's city | `web_search`, `create_text` |
| `founder-ghostwriter` | LinkedIn post drafts in the founder's voice from their Brain and recent work, to copy and post | `retrieve_memories`, `spotlight_search`, `create_text` |

## Research and automation

| Skill | What it does | Tools |
|---|---|---|
| ✅ `deep-research` | Cited, multi-source research report | `web_search`, `retrieve_memories`, `create_document` |
| ✅ `monday-briefing` | Weekly briefing emailed on a schedule | `manage_calendar_tasks` |
| ✅ `daily-learning-drip` | A planned daily lesson on any topic, emailed each morning | `manage_calendar_tasks` |
| ✅ `quarterly-goals-review` | Set goals, save to Brain, monthly check-ins and an end-of-quarter review | `manage_calendar_tasks`, `add_or_update_memory` |
| `competitor-watch-weekly` | Weekly email on competitors' launches, pricing and posts | `manage_calendar_tasks`, `web_search` |
| `research-digest` | A recurring digest on a topic, with sources | `manage_calendar_tasks` |
| `weekly-shipped-report` | What shipped this week, from the git history of repos on the Mac | `run_command`, `create_text`, `send_email` |
| `repo-release-notes` | Release notes and a changelog from a local repo's commits since the last tag | `run_command`, `read_file`, `create_text` |
| `lead-research-pack` | A one-pager on a prospect company and person before a call | `web_search`, `retrieve_memories`, `create_document` |
| `investor-update-monthly` | Monthly investor update drafted from Brain, metrics and shipped work | `retrieve_memories`, `spotlight_search`, `create_document` |

## Memory and knowledge

| Skill | What it does | Tools |
|---|---|---|
| ✅ `what-did-we-decide` | Find a past decision, with when, why and sources | `retrieve_memories`, `spotlight_search` |
| `meeting-to-memory` | Notes or a transcript turned into decisions and action items saved to Brain | `add_or_update_memory` |
| `personal-writing-style` | Learn the user's writing style from samples and save it to Brain | `add_or_update_memory`, `spotlight_search` |
| `project-handoff-doc` | A handoff doc for a project from Brain, canvases and files | `retrieve_memories`, `spotlight_search`, `create_document` |
| `weekly-review` | What happened this week across chats and canvases, saved as a Brain note | `spotlight_search`, `add_or_update_memory` |

## Docs, decks and canvas

| Skill | What it does | Tools |
|---|---|---|
| ✅ `pitch-deck-from-notes` | Investor or sales deck from rough notes | `create_presentation`, `web_search` |
| ✅ `tailored-resume` | Resume and cover letter matched to a job post, as Word and PDF | `web_search`, `retrieve_memories`, `code_sandbox` |
| ✅ `personal-site-from-brain` | Personal site or portfolio from what Brain knows | `retrieve_memories`, `create_web_app` |
| ✅ `course-from-topic` | Course outline, lessons, decks, quiz page and narrated videos | `create_document`, `create_presentation`, `create_web_app`, `generate_speech` |
| ✅ `help-center-from-screenshots` | Help articles with annotated screenshots of the user's app | `browser_screenshot`, `code_sandbox`, `create_document` |
| `landing-page-from-brief` | A landing page on the canvas from a short brief | `create_web_app`, `get_brand_kit` |
| `one-pager-report` | A one-page designed report from data or notes | `create_document`, `code_sandbox` |
| `screenshot-to-landing-page` | A design screenshot or export turned into a working web page | `create_web_app`, `code_sandbox` |
| `notes-folder-to-deck` | A folder of markdown notes on the Mac turned into a deck | `search_files`, `read_file`, `create_presentation` |
| `spreadsheet-to-report` | A spreadsheet on the Mac turned into a designed report with charts | `read_file`, `code_sandbox`, `create_document` |
| `proposal-from-call-notes` | A client proposal with scope, timeline and pricing from call notes | `create_document`, `get_brand_kit` |
| `interactive-quiz-or-calculator` | A lead-gen quiz or calculator page | `create_web_app` |

## Mac

| Skill | What it does | Tools |
|---|---|---|
| ✅ `screenshot-site-audit` | Website audit from screenshots with prioritized fixes | `browser_open`, `browser_screenshot`, `browser_read` |
| `organize-downloads` | Sort and rename files in Downloads by type and date (with a preview first) | `list_files`, `run_command` |
| `fill-web-form-from-file` | Fill a web form from a spreadsheet or document, stopping before submit | `read_file`, `browser_type`, `browser_click` |
| `local-video-batch` | Batch-convert, compress or caption a folder of videos | `list_files`, `run_command` |
| `competitor-screenshots` | Capture competitors' home and pricing pages weekly to compare changes | `browser_open`, `browser_screenshot`, `manage_calendar_tasks` |
