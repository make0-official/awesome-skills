---
name: product-photo-shoot
description: Turn one or two photos of a product into a full set of studio, lifestyle and ecommerce shots with AI image models — white background, in-context scenes, flat lays, seasonal variants. Use for product photos, Shopify/Amazon listings or catalog images.
metadata:
  make0:
    category: image
    requires: [generate_image, get_brand_kit, code_sandbox]
    author: Make0
    version: 1
---
# Product photo shoot

A virtual photo shoot: the user's real product, placed in scenes that would cost a day in a studio.

## 1. Brief (one message)

Ask only what's missing:

- **The product photo(s)**: front-on, even light, the whole product in frame. One is enough; two angles is better. Without a photo, generate from a written spec and say the result is a concept, not their product.
- **Where the images go**: Shopify/Amazon (needs a pure white background, square), website hero (16:9), social (4:5 or 9:16), ads.
- **Mood**: pull from the Brand Kit (`get_brand_kit`) when there is one; otherwise ask for 2–3 words ("warm, natural, premium").

## 2. Plan the shot list

Default set of 6, adjust to the use:

| # | Shot | Ratio |
|---|---|---|
| 1 | Clean white-background packshot | 1:1 |
| 2 | Hero on a styled surface matching the brand mood | 16:9 |
| 3 | In use / in hand (anonymous hands, no faces) | 4:5 |
| 4 | Lifestyle scene where the customer would use it | 4:5 |
| 5 | Flat lay with 3–4 related props | 1:1 |
| 6 | Detail close-up of the best material or feature | 1:1 |

Show the list with one line of art direction each. Go ahead unless the user wants changes.

## 3. Generate

- `generate_image` with `mode: edit` and the product photo in `sourceImages`, `purpose: scene`, one call per shot.
- Model: `fal-ai/nano-banana-pro/edit` for premium product fidelity; `openai/gpt-image-2/edit` when the label or packaging text must stay legible.
- Prompt like a photographer: surface, light direction and quality ("soft window light from the left"), lens ("85mm, shallow depth of field"), props, color palette. Always say: "keep the product's exact shape, color, label and proportions".
- For the white packshot, `code_sandbox` (background removal + pure #FFFFFF canvas + centered with 10% margin) is more faithful than a generative edit. Use it.

## 4. Check every image

Reject and regenerate any image where the product changed: wrong color, warped logo, misspelled label, extra parts, wrong scale next to hands or props. Generative models drift; compare against the source photo each time. Two failed tries on the same shot: switch model or simplify the scene.

## 5. Hand back

The set, named by shot (e.g. `mug-hero-16x9.png`), plus which marketplace each one suits. Offer: seasonal variants, more colorways, or a short product video from the hero shot (launch-video skill).
