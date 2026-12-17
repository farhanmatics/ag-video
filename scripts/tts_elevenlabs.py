#!/usr/bin/env python3
"""Generate voiceover audio using ElevenLabs Text-to-Speech API."""

from __future__ import annotations

import argparse
import os
from pathlib import Path

import requests


def load_dotenv(env_path: Path = Path(".env")) -> None:
    """Load key=value pairs from .env into os.environ if not already set."""
    if not env_path.exists():
        return
    for raw_line in env_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, val = line.split("=", 1)
        os.environ.setdefault(key.strip(), val.strip().strip('"').strip("'"))


def main() -> None:
    load_dotenv()
    parser = argparse.ArgumentParser(description="Generate voiceover via ElevenLabs.")
    source = parser.add_mutually_exclusive_group(required=True)
    source.add_argument("-t", "--text", help="Text to synthesize.")
    source.add_argument("-f", "--text-file", type=Path, help="Path to UTF-8 text file.")
    parser.add_argument(
        "-o",
        "--output",
        type=Path,
        default=Path("studio/assets/audio/tourista-voiceover.mp3"),
        help="Output MP3 path.",
    )
    parser.add_argument(
        "-v",
        "--voice-id",
        default=os.environ.get("ELEVENLABS_VOICE_ID", "JgdzBHgMduD04r0jJSEd"),
        help="ElevenLabs voice ID.",
    )
    parser.add_argument(
        "-m",
        "--model-id",
        default="eleven_multilingual_v2",
        help="ElevenLabs model ID (default: eleven_multilingual_v2).",
    )
    parser.add_argument("--stability", type=float, default=0.5)
    parser.add_argument("--similarity", type=float, default=0.75)
    args = parser.parse_args()

    api_key = os.environ.get("ELEVENLABS_API_KEY", "").strip()
    if not api_key:
        raise SystemExit("ELEVENLABS_API_KEY is missing in .env or environment.")

    text = (
        args.text
        if args.text is not None
        else args.text_file.read_text(encoding="utf-8").strip()
    )

    url = f"https://api.elevenlabs.io/v1/text-to-speech/{args.voice_id}"
    headers = {
        "xi-api-key": api_key,
        "Content-Type": "application/json",
        "Accept": "audio/mpeg",
    }
    payload = {
        "text": text,
        "model_id": args.model_id,
        "voice_settings": {
            "stability": args.stability,
            "similarity_boost": args.similarity,
        },
    }

    resp = requests.post(url, headers=headers, json=payload, timeout=120)
    if not resp.ok:
        raise SystemExit(f"ElevenLabs error {resp.status_code}: {resp.text}")

    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_bytes(resp.content)
    print(f"Wrote {args.output} ({len(resp.content)} bytes)")


if __name__ == "__main__":
    main()
