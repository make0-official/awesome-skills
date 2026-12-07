# World, light and motion

## 6-layer parallax stack

Generate each layer as its own image in the same style as the characters (wide enough to pan across), and stack them in the composition. Adapt the content to the story's world (forest, village, sea, city, sky, space); the depth structure stays the same.

| Layer | z-index | Content | Motion and depth |
|---|---|---|---|
| 1 | 10 | Sky gradient, sun/moon, light rays | Slowest drift (~0.1× camera), hue shifts with mood |
| 2 | 20 | Far hills, skyline or distant silhouettes | Slow parallax (~0.25×), soft atmospheric haze |
| 3 | 30 | Midground trees, houses, rocks | Medium parallax (~0.55×) |
| 4 | 40 | Ground, path or stage plane, contact shadows | 1.0× — the plane characters stand on |
| 5 | 50 | Rigged characters and props | Part animation and expression swaps |
| 6 | 60–70 | Foreground leaves, grass, branches; floating particles (pollen, dust, snow, sparkles) | Fastest parallax (~1.35×), `filter: blur(2–3px)` for depth of field |

Give every character a soft contact shadow on layer 4 so it doesn't float.

## Mood lighting

A full-frame colour-grade overlay (gradient + blend mode) that eases between moods on beat boundaries, never cuts:

- **Opening / happy**: warm sunlit amber.
- **Sad / lonely**: cool, dimmer twilight blue; slightly desaturated.
- **Magical / divine**: radiant golden top-down glow with rising sparkles.
- **Danger / tension** (keep gentle for children): deeper shadows, slower particles.
- **Ending / moral**: bright golden-hour warmth.

## Camera

Move a camera group that wraps all layers, letting each layer's parallax factor scale the move:

- Gentle push-ins (scale 1.0 → 1.08) on emotional lines.
- Horizontal parallax pans to follow a character or reveal the next place.
- Rack focus: blur the background and sharpen the speaker (or the reverse) on reveals.
- Match cuts between beats (a shape, movement or colour carries across) rather than plain crossfades.

## Character life loops

Running on every visible character the whole time, with offset phases so nothing moves in lockstep:

- Torso breathing: `scaleY` 1.0 ↔ 1.025, slow sine.
- Blink every 2.5–5s (randomised), 120–160ms.
- Head bob and small tilt synced loosely to speech beats.
- Ear twitches, tail swish, appendage sway, hair or cloth flutter.
- Entrances and exits: small hops or a simple walk cycle, never a slide.

Expression swaps happen on the beat-sheet timestamps, a few frames before the line that motivates them.
