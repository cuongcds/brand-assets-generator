"""Build the YouTube thumbnail (1280x720 PNG) from the video's opening card.

The card is drawn at 2x (3840x2160) and downscaled with Lanczos for smooth,
anti-aliased edges. Texts and colors come from make_video.py (CONFIG block).

Usage:
    python make_thumbnail.py
"""
import argparse
import os

from PIL import Image

from make_video import ROOT, title_card

ap = argparse.ArgumentParser()
ap.add_argument("--out", default=str(ROOT / "docs" / "promo" / "thumbnail.png"))
args = ap.parse_args()

title_card(2).resize((1280, 720), Image.LANCZOS).save(args.out, optimize=True)
print("saved", args.out, os.path.getsize(args.out) // 1024, "KB")
