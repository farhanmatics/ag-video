# ag-video

Style-guided programmatic video engine powered by **HyperFrames**, **FFmpeg**, **OpenAI Whisper**, and **Edge-TTS**.

## Directory Layout

- `raw footage/` — Source video/audio clips.
- `style referene/` — Reference videos, screenshots, or style guides to match.
- `studio/` — HyperFrames composition workspace (`index.html`, `hyperframes.json`, `assets/`).
- `export/` — Final rendered MP4/WebM outputs.
- `scripts/` — Python helpers for Whisper transcription and Edge-TTS voiceovers.
- `.venv/` — Python 3.12 virtual environment (`openai-whisper`, `edge-tts`).

## Common Commands

### 1. Transcribe raw footage (Whisper)
```bash
npm run transcribe -- "raw footage/clip.mp4" --model base
```
Outputs JSON (with word-level timestamps) and `.srt` captions to `studio/assets/transcripts/`.

### 2. Generate voiceover & subtitles (Edge-TTS)
```bash
npm run tts -- --text "Hello world" --output studio/assets/audio/voiceover.mp3
```
Outputs `.mp3` audio and `.srt` timing to `studio/assets/audio/`.

### 3. Preview, validate, and render (HyperFrames + FFmpeg)
```bash
npm run dev      # Launch live preview studio
npm run check    # Run lint + runtime validation + layout inspection
npm run render   # Render composition to export/output.mp4
npm run doctor   # Check system dependencies
```

### 4. Measure a style reference
```bash
cd studio && ../node_modules/.bin/hyperframes measure "../style referene/ref.mp4"
```
