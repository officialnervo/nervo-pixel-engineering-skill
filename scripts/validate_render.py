#!/usr/bin/env python3

import json
import subprocess
import sys
from pathlib import Path

if len(sys.argv) != 2:
    raise SystemExit("Usage: python validate_render.py path\\to\\out.mp4")

video = Path(sys.argv[1])

if not video.exists():
    raise SystemExit(f"Video not found: {video}")

raw = subprocess.check_output([
    "ffprobe",
    "-v", "error",
    "-select_streams", "v:0",
    "-show_entries", "stream=width,height,r_frame_rate:format=duration",
    "-of", "json",
    str(video),
], text=True, encoding="utf-8")

data = json.loads(raw)
stream = data["streams"][0]

width = int(stream["width"])
height = int(stream["height"])
fps = stream["r_frame_rate"]

failures = []

if width != 720:
    failures.append(f"Width is {width}; expected 720.")

if height != 1280:
    failures.append(f"Height is {height}; expected 1280.")

if fps not in {"30/1", "30000/1000"}:
    failures.append(f"Frame rate is {fps}; expected 30 fps.")

if failures:
    for failure in failures:
        print("FAIL:", failure)
    raise SystemExit(1)

print("PASS: video is 720x1280 at 30 fps.")
