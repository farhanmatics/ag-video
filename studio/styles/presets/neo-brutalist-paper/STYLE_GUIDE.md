# Master Style Guide (`style referene/`)

Extracted from the 3 vertical (`720x1280`, `30 fps`) reference videos:
- `fvidgo.com_7e28f78aad17.mp4` (`50.07s`, luma `195.9`, saturation `0.05`, warmth `6.9`)
- `fvidgo.com_a33d4f699e3f.mp4` (`48.50s`, luma `205.8`, saturation `0.035`, warmth `7.0`)
- `fvidgo.com_ed3aa4e6f3b3.mp4` (`55.20s`, luma `201.6`, saturation `0.039`, warmth `6.4`)

## 1. Visual System (`tokens.css` & `components.css`)
- **Canvas**: `9:16` vertical (`1080x1920` for Full HD export), warm off-white paper `#E6E4DF` with subtle radial vignette and `32px` dot-matrix grid.
- **Top Chrome**: `8px` red progress bar at `y: 0`, monospace breadcrumb (`// 01 · hook · ...`) on top-left, and step-indicator dots/pill on top-right.
- **Colors**: Near-black ink `#141414`, pure white `#FFFFFF` cards, signal red-orange `#E13022` for emphasis/progress/stamps, cobalt blue `#2563EB` and emerald green `#16A34A` for status pills.
- **Borders & Shadows**: `3px solid #141414` borders with zero-blur hard offset shadows (`6px 8px 0px #141414`).

## 2. Typography
- **Headlines**: `Plus Jakarta Sans` (`700–800`, `-0.025em` tracking)
- **Emphasis Words**: `Instrument Serif` italic in `#E13022` (`1–2` words per headline)
- **HUD / Terminal / Metadata**: `JetBrains Mono`
- **Bottom Captions**: Floating white pill (`hf-caption-pill`) with 3-state word highlighting (`.is-spoken`, `.is-active`, `.is-upcoming`).

## 3. Cuts & Transitions (`motion.js`)
- **Zero hard cuts** (`cuts: []` measured across all 3 references).
- Scenes transition continuously via `sceneTransition()` (outgoing recedes/fades, incoming slides up).
- Micro-events land every `~0.43s` (median hold) using `popIn()`, `stampSlam()`, `staggerCards()`, and `fillBar()`.

## 4. Sound & Voiceover (`audio-guide.json`)
- *Note*: The 3 reference `.mp4` files contain video-only streams (no embedded audio track).
- `audio-guide.json` defines the recommended `-14 LUFS` loudness target, Edge-TTS pacing (`+8%`), and SFX cue mappings aligned to `motion.js` triggers.

## Usage in HyperFrames
In `studio/index.html`:
```html
<link rel="stylesheet" href="./styles/tokens.css" />
<link rel="stylesheet" href="./styles/components.css" />
<script type="module">
  import { popIn, stampSlam, sceneTransition, staggerCards } from "./styles/motion.js";
</script>
```
