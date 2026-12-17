# Dark Isometric Tech Style Guide (`style referene/new-sample-2/dark.mp4`)

Extracted from `dark.mp4` (`88.73s`, `30 fps`, `9:16` vertical, `luma 36.4`, `contrast 41.4`, `saturation 0.341`, `warmth -6.9`, `-12.1 LUFS`).

## 1. Visual System (`tokens.css` & `components.css`)
- **Canvas**: Deep obsidian `#0A0D12` with faint `30deg / 150deg` isometric wireframe grid lines and subtle cyan radial glow.
- **Top Stepper HUD**: Single dark glass bar (`rgba(20, 25, 35, 0.88)`, `1px` hairline border) with a 4-stage segmented progress bar filling in neon lime (`#A3E635`).
- **Colors**: Off-white ink `#F8FAFC`, neon lime `#A3E635` (marker highlights & active steps), electric cyan `#38BDF8` (routes/shortcuts), amber `#FBBF24` (packages/halos), coral `#F43F5E` (inefficient paths).
- **Cards**: Sleek dark glass surfaces with `1.5px` translucent white hairline borders (no thick black outlines or hard drop shadows).

## 2. Typography & Captions
- **Headlines**: Bold geometric sans (`Inter` / `Noto Sans Bengali`), **no italic serif**. Key words use a solid neon-lime marker box (`.dt-marker`).
- **Bottom Captions**: Bare floating white text (`52px` bold, no pill container) where the active word gets a neon-lime outline/tint and upcoming words are dimmed & softly blurred (`opacity: 0.25`, `blur(1.5px)`).
- **Bottom Brand Pill**: Centered small white pill (`.dt-brand-pill`).

## 3. Cuts, Transitions & Sound (`motion.js` & `audio-guide.json`)
- **Cuts**: Hybrid — **5–7 hard cuts** at chapter switches (`hardCut()`), paired with smooth isometric camera glides (`cameraGlide()`), SVG route draws (`wireframeDraw()`), and `0.63s` median holds.
- **Audio**: Measured `-12.1 LUFS` integrated (`-0.3 dB` sample peak), zero dead air, paired with crisp sub-thump, synth-swipe, and data-pulse SFX cues.
