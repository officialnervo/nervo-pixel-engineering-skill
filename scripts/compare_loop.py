#!/usr/bin/env python3

import subprocess
import sys
import tempfile
from pathlib import Path

if len(sys.argv) != 2:
    raise SystemExit("Usage: python compare_loop.py path\\to\\out.mp4")

video = Path(sys.argv[1])

if not video.exists():
    raise SystemExit(f"Video not found: {video}")

with tempfile.TemporaryDirectory() as temp:
    temp = Path(temp)
    first = temp / "first.png"
    last = temp / "last.png"

    subprocess.run([
        "ffmpeg", "-y", "-loglevel", "error",
        "-i", str(video),
        "-frames:v", "1",
        "-update", "1",
        str(first),
    ], check=True)

    subprocess.run([
        "ffmpeg", "-y", "-loglevel", "error",
        "-sseof", "-0.04",
        "-i", str(video),
        "-frames:v", "1",
        "-update", "1",
        str(last),
    ], check=True)

    result = subprocess.run([
        "ffmpeg",
        "-loglevel", "error",
        "-i", str(first),
        "-i", str(last),
        "-lavfi", "blend=all_mode=difference,signalstats",
        "-f", "null",
        "-"
    ])

    print("First and last frames were extracted successfully.")
    print("For strict pixel-percentage validation, install Pillow and use")
    print("the optional pixel comparison test described in README.md.")
    raise SystemExit(result.returncode)
