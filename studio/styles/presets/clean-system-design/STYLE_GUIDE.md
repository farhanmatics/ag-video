# Clean System Design Style Preset

Extracted from `vectordb_reel_sample_60s.mp4` (`1080×1920`, `30 fps`, `60.50s`). Designed to work for both **9:16 Reels/Shorts**, **4:5 IG Feed**, and **16:9 YouTube** via `data-aspect`.

## 1. Visual System (`tokens.css` & `components.css`)
- **Canvas**: Cool off-white `#f4f5f7` with soft radial highlight (`--csd-bg-vignette`).
- **Cards**: Pure white `#ffffff`, `1.5px solid #e2e5ea` border, `16–22px` radius, and soft layered elevation shadows (`--csd-shadow-md`).
- **Accents**: Cobalt Blue (`#2563eb`) for active nodes/queries/highlights, Coral Red (`#dc2626`) for problem/error states, Emerald (`#16a34a`) for verified results, Dark Slate (`#111827`) for eyebrow pills and SQL/code bars.
- **Dark B-Roll Cutout**: Full-bleed dimmed video backdrop (`.csd-broll-scene`) with floating white pill callouts (`.csd-float-pill`).

## 2. Typography
- **Display & UI**: `Plus Jakarta Sans` / `Inter` (`700–800`, `-0.03em` tracking).
- **Emphasis**: `.csd-mark` / `.csd-mark--red` adds the soft marker highlight bar behind key words.
- **Code / Eyebrows / Telemetry**: `JetBrains Mono`.

## 3. Cuts & Transitions (`motion.js`)
- **White-canvas transitions**: Smooth slide/scale/fade via `sceneTransition()` (no harsh cuts).
- **B-roll cuts**: Instant hard cut via `brollCut()` (matching the `30.37s` / `33.27s` cuts in the reference).
- **Diagram animations**: `drawConnector()`, `activateNode()`, `popIn()`, `staggerCards()`, and `fillBar()`.

## 4. Sounds (`audio-guide.json`)
- Mapped directly to `studio/assets/sfx/earshot/*.wav` (`whoosh.wav`, `card_click.wav`, `bubble_pop.wav`, `warning_ping.wav`, `typing.wav`, `save_click.wav`, `low_bass_hit.wav`) with `-14 LUFS` / `-1.0 dBTP` mastering targets.

## Usage in HyperFrames
```html
<link rel="stylesheet" href="./styles/presets/clean-system-design/tokens.css" />
<link rel="stylesheet" href="./styles/presets/clean-system-design/components.css" />
<div id="root" class="csd-canvas" data-aspect="16:9"><!-- or omit for 9:16 --></div>
<script type="module">
  import { popIn, sceneTransition, brollCut, drawConnector, activateNode } from "./styles/presets/clean-system-design/motion.js";
</script>
```
