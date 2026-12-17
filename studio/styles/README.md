# Style Presets & Registry

All reusable video styles live under `studio/styles/presets/<preset-id>/` and are indexed in [registry.json](file:///Users/farhanasif/devuniv/ag-video/studio/styles/registry.json).

## Available Presets
- `neo-brutalist-paper` — Warm dot-matrix paper (`#E6E4DF`), `3px` black borders, hard offset shadows, signal red `#E13022`, `0` hard cuts (`~0.43s` median hold).
- `dark-isometric-tech` — Deep obsidian (`#0A0D12`), isometric wireframe grid, dark glass stepper HUD, neon-lime marker highlights (`#A3E635`), cyan/amber route lines, `5–7` hard cuts (`~0.63s` median hold, `-12.1 LUFS`).

## Adding a New Style
1. Drop 1–3 reference videos into `style referene/<new-style-id>/`.
2. Analyze them with `ffprobe` + `hyperframes measure` (`cuts`, `look`, `events`) + `ffmpeg` contact sheets.
3. Generate `studio/styles/presets/<new-style-id>/` (`tokens.css`, `components.css`, `motion.js`, `audio-guide.json`, `STYLE_GUIDE.md`).
4. Add an entry to `studio/styles/registry.json`.
