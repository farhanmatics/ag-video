#!/usr/bin/env python3
"""Generate voiceover audio and subtitle timing using Edge-TTS."""

from __future__ import annotations

import argparse
import asyncio
from pathlib import Path

import edge_tts


async def synthesize(
    text: str,
    output_audio: Path,
    voice: str,
    rate: str,
    pitch: str,
    write_subtitles: bool,
) -> None:
    """Synthesize speech audio and optional VTT subtitles."""
    output_audio.parent.mkdir(parents=True, exist_ok=True)
    communicate = edge_tts.Communicate(text=text, voice=voice, rate=rate, pitch=pitch)

    if not write_subtitles:
        await communicate.save(str(output_audio))
        return

    submaker = edge_tts.SubMaker()
    with output_audio.open("wb") as audio_file:
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                audio_file.write(chunk["data"])
            elif chunk["type"] in ("WordBoundary", "SentenceBoundary"):
                submaker.feed(chunk)

    srt_path = output_audio.with_suffix(".srt")
    srt_path.write_text(submaker.get_srt(), encoding="utf-8")
    print(f"Wrote {output_audio} and {srt_path}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate voiceover using Edge-TTS.")
    source = parser.add_mutually_exclusive_group(required=True)
    source.add_argument("-t", "--text", help="Text to synthesize.")
    source.add_argument("-f", "--text-file", type=Path, help="Path to a UTF-8 text file.")
    parser.add_argument(
        "-o",
        "--output",
        type=Path,
        default=Path("studio/assets/audio/voiceover.mp3"),
        help="Output audio path (default: studio/assets/audio/voiceover.mp3).",
    )
    parser.add_argument(
        "-v",
        "--voice",
        default="en-US-AndrewMultilingualNeural",
        help="Edge-TTS voice name (default: en-US-AndrewMultilingualNeural).",
    )
    parser.add_argument("--rate", default="+0%", help="Speech rate adjustment (e.g. +10%%).")
    parser.add_argument("--pitch", default="+0Hz", help="Pitch adjustment (e.g. +0Hz).")
    parser.add_argument(
        "--no-subtitles",
        action="store_true",
        help="Skip writing companion .srt subtitle file.",
    )
    args = parser.parse_args()

    text = (
        args.text
        if args.text is not None
        else args.text_file.read_text(encoding="utf-8").strip()
    )
    asyncio.run(
        synthesize(
            text=text,
            output_audio=args.output,
            voice=args.voice,
            rate=args.rate,
            pitch=args.pitch,
            write_subtitles=not args.no_subtitles,
        )
    )


if __name__ == "__main__":
    main()
