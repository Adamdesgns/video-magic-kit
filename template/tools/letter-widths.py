"""Measure a font so captions fit the frame. Writes src/caps.json.
  uv run --with pillow python tools/letter-widths.py public/fonts/YourFont.ttf"""
import json, sys
from pathlib import Path
from PIL import ImageFont

font = ImageFont.truetype(sys.argv[1], 1000)
chars = "".join(chr(c) for c in range(32, 127)) + "’‘“”·…"
out = Path(__file__).resolve().parent.parent / "src" / "caps.json"
out.write_text(json.dumps({c: round(font.getlength(c) / 1000, 4) for c in chars}), encoding="utf-8")
print("measured", len(chars), "characters")
