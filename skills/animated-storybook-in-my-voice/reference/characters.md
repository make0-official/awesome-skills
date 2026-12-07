# Characters as rigged parts

## Generation order

For each recurring character, in one fixed style (state the same style words in every prompt, e.g. "2D storybook illustration, warm hand-inked dark brown outlines, soft watercolour and gouache fills, pure solid white #FFFFFF background"):

1. **Base body**: torso and legs in a clean neutral stance, facing the angle the story mostly needs (three-quarter view animates best).
2. **Base head**: neutral or calm expression, full anatomy intact. Get the user's OK or check it carefully; everything else derives from it.
3. **Expression heads**: one per expression the beat sheet needs (e.g. happy, hungry, sad, crying, amazed, scared, wise/smiling, determined). Each one is `generate_image` with `mode: edit` and the base head as the source: "keep the exact same colours, outline thickness, head angle, size and proportions; change only the facial expression to …".
4. **Moving parts**: ears, tail, arms, wings, as separate sprites with a little overlap at the joint so rotation never shows a gap.
5. **Props**: each story object that moves or is handed over, as its own sprite.

Reject and regenerate any part with changed colours or proportions, extra or missing limbs, wrong anatomy for the animal, or text in the image.

## Don't split continuous parts

A trunk, long neck, tail, long hair, scarf or cape that crosses a joint must stay whole on one sprite. Splitting it across head and body sprites shows seams, white fringes and clipping when either rotates.

- Keep the full part on every expression head that includes it.
- Size the HTML wrapper (e.g. `.head-wrap`) to the part's full, unclipped extent, with `transform-origin` at the real pivot (the neck joint), not the wrapper's centre.

## Background removal: border flood-fill

A global "white → transparent" threshold also deletes white eyes, teeth, tusks, highlights and clouds inside the character. Flood-fill from the image border so only white connected to the edge goes, then soften the 1px fringe.

```python
from PIL import Image
import numpy as np
from collections import deque
from scipy.ndimage import binary_dilation

def remove_white_bg_floodfill(img_path, out_path, thresh=240):
    im = Image.open(img_path).convert("RGBA")
    arr = np.array(im)
    h, w, _ = arr.shape
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    is_white = (r >= thresh) & (g >= thresh) & (b >= thresh)

    bg = np.zeros((h, w), dtype=bool)
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            if is_white[y, x] and not bg[y, x]:
                bg[y, x] = True; q.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if is_white[y, x] and not bg[y, x]:
                bg[y, x] = True; q.append((y, x))

    while q:
        cy, cx = q.popleft()
        for dy, dx in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            ny, nx = cy + dy, cx + dx
            if 0 <= ny < h and 0 <= nx < w and not bg[ny, nx] and is_white[ny, nx]:
                bg[ny, nx] = True
                q.append((ny, nx))

    # Soften the 1px near-white fringe touching the background
    fringe = binary_dilation(bg, iterations=1) & ~bg & (r > 200) & (g > 200) & (b > 200)
    arr[bg, 3] = 0
    arr[fringe, 3] = (arr[fringe, 3] * 0.35).astype(np.uint8)

    # Tight crop to the visible pixels
    ys, xs = np.where(arr[:, :, 3] > 10)
    Image.fromarray(arr[ys.min():ys.max() + 1, xs.min():xs.max() + 1]).save(out_path)
```

If a character has white fur or clothing touching the image edge, ask for a generous white margin in the prompt so the flood-fill can't leak into it.

## Contact sheet

Before building, lay every transparent part out in a grid on a tinted background (e.g. `#dce8dc`) with its filename, and look at it: holes, white halos, cropped edges, mismatched expression heads. Fix parts now; it's far cheaper than after rendering.
