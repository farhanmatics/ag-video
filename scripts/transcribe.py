#!/usr/bin/env python3
"""Transcribe video or audio files using OpenAI Whisper and export JSON + SRT."""

from __future__ import annotations

import argparse
import json
from pathlib import Path

import whisper


def format_srt_timestamp(seconds: float) -> str:
    """Convert seconds into SRT timestamp format (HH:MM:SS,mmm)."""
    total_ms = max(0, int(round(seconds * 1000)))
    hours, rem = divmod(total_ms, 3_600_000)
    minutes, rem = divmod(rem, 60_000)
    secs, ms = divmod(rem, 1000)
    return f"{hours:02d}:{minutes:02d}:{secs:02d},{ms:03d}"


def write_srt(segments: list[dict], out_path: Path) -> None:
    """Write Whisper segments to an SRT subtitle file."""
    lines: list[str] = []
    for idx, seg in enumerate(segments, start=1):
        start = format_srt_timestamp(float(seg["start"]))
        end = format_srt_timestamp(float(seg["end"]))
        text = str(seg["text"]).strip()
        lines.append(f"{idx}\n{start} --> {end}\n{text}\n")
    out_path.write_text("\n".join(lines), encoding="utf-8")


def main() -> None:
    parser = argparse.ArgumentParser(description="Transcribe media with OpenAI Whisper.")
    parser.add_argument("input", type=Path, help="Path to input video or audio file.")
    parser.add_argument(
        "-m", "--model", default="base", help="Whisper model size (default: base)."
    )
    parser.add_argument(
        "-l", "--language", default=None, help="Optional language code (e.g. en)."
    )
    parser.add_argument(
        "-o",
        "--out-dir",
        type=Path,
        default=Path("studio/assets/transcripts"),
        help="Output directory for JSON and SRT files.",
    )
    parser.add_argument(
        "--word-timestamps",
        action="store_true",
        default=True,
        help="Include word-level timestamps in JSON output (default: True).",
    )
    args = parser.parse_args()

    if not args.input.exists():
        raise FileNotFoundError(f"Input file not found: {args.input}")

    args.out_dir.mkdir(parents=True, exist_ok=True)
    model = whisper.load_model(args.model)
    result = model.transcribe(
        str(args.input),
        language=args.language,
        word_timestamps=args.word_timestamps,
    )

    stem = args.input.stem
    json_path = args.out_dir / f"{stem}.json"
    srt_path = args.out_dir / f"{stem}.srt"

    json_path.write_text(json.dumps(result, indent=2, ensure_ascii=False), encoding="utf-8")
    write_srt(result.get("segments", []), srt_path)
    print(f"Wrote {json_path} and {srt_path}")


if __name__ == "__main__":
    main()
