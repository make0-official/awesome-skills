---
name: on-brand-social-graphic
description: Make a social media graphic in the user's brand — LinkedIn, Instagram, X or Stories — with their colors, fonts and voice, in the right size for the platform. Use for "make a post graphic", "announcement image", "quote card" or "promo image".
metadata:
  make0:
    category: image
    requires: [get_brand_kit, generate_image, code_sandbox]
    author: Make0
    version: 1
---
# On-brand social graphic

One strong graphic that looks like it came from the brand's designer, not from an AI.

## 1. Load the brand

`get_brand_kit`. If there's no kit, ask for the brand name and one color, or offer the brand-kit-from-website skill first. The kit's colors, fonts, tone and don'ts are rules, not suggestions.

## 2. Nail the message before the visual

- One message per graphic. Headline ≤ 8 words; optional subline ≤ 15 words.
- Write 3 headline options in the brand's voice and pick the strongest, or let the user pick if they care.
- Platform sets the size: LinkedIn/Instagram feed `social` (4:5), Stories/Reels `9:16`, X or link preview `16:9`, square `1:1`.

## 3. Choose the route

- **Designed post** (headline + layout + brand styling): `generate_image` with `purpose: social_post`. Pick `imageTheme` to match: `editorial` for announcements, `infographic` for stats, `flat_vector` for explainers, `article_highlight` when sharing a link.
- **Picture-led** (a photo or illustration with little or no text): `purpose: scene`, `openai/gpt-image-2` when any text must be exact, `fal-ai/imagen4/preview/ultra` for the most polished scene.
- Brand kit stays on (the default) unless they asked otherwise.

## 4. Quality bar

Check before showing:

- Every word spelled exactly as written. If not, regenerate with `openai/gpt-image-2`, or put the text on with `code_sandbox` (Pillow) over a text-free image.
- Text readable at phone size: high contrast, not over busy detail.
- Brand colors visibly dominant; nothing from the kit's don'ts.
- No fake logos, invented stats, or real people's faces.

## 5. Hand back

The graphic as a PNG at the platform size, plus a suggested caption as text they can copy. Posting happens outside the desktop app: they download the image and post it themselves. Offer other sizes (Stories, square) from the same design.
