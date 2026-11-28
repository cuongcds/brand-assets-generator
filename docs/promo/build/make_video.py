"""Build the 45 s intro video (1920x1080, H.264 + AAC) from the guide screenshots.

Scenes are rendered with Pillow (supersampled for smooth edges), animated with a
slow zoom and cross-faded by ffmpeg. Edit the CONFIG block to change texts, order,
timings or colors.

Usage:
    python make_video.py                               # synthesized background music
    python make_video.py --music path/to/track.mp3     # your own track
"""
import argparse
import os
import subprocess
import wave
from pathlib import Path

import imageio_ffmpeg
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[3]            # tools/app-asset-generator
SHOTS = ROOT / "guide" / "images"                     # screenshots used as scenes
APP_ICON = ROOT / "assets" / "app_icon.png"
DEFAULT_OUT = ROOT / "docs" / "promo" / "brand-assets-generator-intro.mp4"

# ----------------------------- CONFIG -----------------------------
W, H, FPS = 1920, 1080, 30
SS = 2                                                 # supersampling factor for cards
FADE = 0.5                                             # cross-fade seconds
TOTAL = 45                                             # final length in seconds
ORANGE = (221, 72, 20)
BG_TOP, BG_BOTTOM = (255, 112, 54), (190, 52, 8)

TITLE = {
    "duration": 4.0,
    "title": "Brand Assets Generator",
    "subtitle": "One image, every brand asset",
    "tagline": "Logo  ·  App icon  ·  Favicon  ·  Color theme  ·  ZIP",
}
# (screenshot in guide/images, caption); each scene lasts SCENE_SECONDS
SCENES = [
    ("02-upload.png", "Upload one image"),
    ("03-crop-logo.png", "Crop your logo"),
    ("04-theme-picker.png", "Get a matching color theme"),
    ("05-crop-icon.png", "Crop app icon & favicon (1:1)"),
    ("07-theme-preview.png", "Preview the theme on a live page"),
    ("08-result-preview.png", "Check every variant"),
    ("09-download.png", "Download everything as one ZIP"),
]
SCENE_SECONDS = 5.0
END = {
    "duration": 6.0,
    "line1": "Free  ·  Private  ·  Runs in your browser",
    "line2": "Your images never leave your device.",
    "url": "brand-assets-generator.web.app",
}
# Background music (used with --music): volume in dB, fade in/out in seconds
MUSIC_GAIN_DB, MUSIC_FADE_IN, MUSIC_FADE_OUT = -10, 2, 3
# ------------------------------------------------------------------

FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()


def font(name, size):
    return ImageFont.truetype("C:/Windows/Fonts/" + name, int(size))


def gradient(w, h):
    top, bot = np.array(BG_TOP), np.array(BG_BOTTOM)
    t = (np.arange(h) / h)[:, None, None]
    px = (top + (bot - top) * t).repeat(w, axis=1).astype(np.uint8)
    return Image.fromarray(px).convert("RGB")


def centered(d, text, y, fnt, fill, width):
    d.text(((width - d.textlength(text, font=fnt)) / 2, y), text, font=fnt, fill=fill)


def title_card(scale=SS):
    """Opening card. Rendered at `scale`x and returned at that size (downscale for output)."""
    k, w, h = scale, W * scale, H * scale
    img = gradient(w, h)
    size, pad = 400 * k, 20 * k
    icon = Image.open(APP_ICON).convert("RGB").resize((size - 2 * pad,) * 2, Image.LANCZOS)
    card = Image.new("RGB", (size, size), "white")
    card.paste(icon, (pad, pad))
    mask = Image.new("L", (size * 4, size * 4), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, size * 4 - 1, size * 4 - 1], 70 * k * 4, fill=255)
    img.paste(card, ((w - size) // 2, 150 * k), mask.resize((size, size), Image.LANCZOS))
    d = ImageDraw.Draw(img)
    centered(d, TITLE["title"], 590 * k, font("segoeuib.ttf", 96 * k), "white", w)
    centered(d, TITLE["subtitle"], 715 * k, font("segoeui.ttf", 54 * k), (255, 238, 228), w)
    centered(d, TITLE["tagline"], 830 * k, font("segoeui.ttf", 38 * k), (255, 224, 205), w)
    return img


def end_card(scale=SS):
    k, w, h = scale, W * scale, H * scale
    img = gradient(w, h)
    d = ImageDraw.Draw(img)
    centered(d, END["line1"], 335 * k, font("segoeuib.ttf", 70 * k), "white", w)
    centered(d, END["line2"], 435 * k, font("segoeui.ttf", 46 * k), (255, 238, 228), w)
    f = font("segoeuib.ttf", 66 * k)
    pill_w = int(d.textlength(END["url"], font=f) + 140 * k)
    cy = 640 * k
    box = [(w - pill_w) // 2, cy - 70 * k, (w + pill_w) // 2, cy + 70 * k]
    d.rounded_rectangle(box, 70 * k, fill="white")
    d.text((w / 2, cy - 9 * k), END["url"], font=f, fill=ORANGE, anchor="mm")  # -9: optical centering
    return img


def shot_scene(src, number, caption, scale=SS):
    k, w, h = scale, W * scale, H * scale
    base = Image.open(SHOTS / src).convert("RGB").resize((w, h), Image.LANCZOS).convert("RGBA")
    ov = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    f = font("segoeuib.ttf", 52 * k)
    bw, bh = int(d.textlength(caption, font=f) + (150 + 60) * k), 112 * k
    x0, y0 = (w - bw) // 2, h - bh - 46 * k
    d.rounded_rectangle([x0, y0, x0 + bw, y0 + bh], 56 * k, fill=(15, 23, 42, 232))
    d.ellipse([x0 + 22 * k, y0 + 18 * k, x0 + 98 * k, y0 + 94 * k], fill=ORANGE)
    nf = font("segoeuib.ttf", 46 * k)
    d.text((x0 + 60 * k, y0 + 56 * k), str(number), font=nf, fill="white", anchor="mm")
    d.text((x0 + 122 * k, y0 + 22 * k), caption, font=f, fill="white")
    return Image.alpha_composite(base, ov).convert("RGB")


def synth_music(path, seconds=46):
    """Original soft pad (no copyright), used when no --music is given."""
    sr = 44100
    t = np.arange(int(sr * seconds)) / sr
    chords = [(220.00, 277.18, 329.63), (174.61, 220.00, 261.63), (196.00, 246.94, 293.66), (164.81, 207.65, 246.94)]
    seg = seconds / len(chords) / 2
    audio = np.zeros_like(t)
    for n in range(int(seconds / seg) + 1):
        s0, s1 = int(n * seg * sr), min(int((n + 1) * seg * sr + 0.8 * sr), len(t))
        if s0 >= len(t):
            break
        env, ramp = np.ones(s1 - s0), int(0.8 * sr)
        env[:ramp], env[-ramp:] = np.linspace(0, 1, ramp), np.linspace(1, 0, ramp)
        for f in chords[n % len(chords)]:
            audio[s0:s1] += (np.sin(2 * np.pi * f * t[s0:s1]) + 0.2 * np.sin(4 * np.pi * f * t[s0:s1])) * env * 0.08
    audio *= (1 + 0.15 * np.sin(2 * np.pi * 0.2 * t)) * np.minimum(1, np.minimum(t / 2.0, (seconds - t) / 3.0))
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1), w.setsampwidth(2), w.setframerate(sr)
        w.writeframes((np.clip(audio, -1, 1) * 32767).astype(np.int16).tobytes())


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--music", help="mp3/wav background track (trimmed to the video length)")
    ap.add_argument("--out", default=str(DEFAULT_OUT))
    ap.add_argument("--work", default=str(ROOT / "docs" / "promo" / "build" / ".work"), help="temp folder")
    args = ap.parse_args()
    work = Path(args.work)
    work.mkdir(parents=True, exist_ok=True)

    scenes = [(title_card(), TITLE["duration"])]
    scenes += [(shot_scene(src, i, cap), SCENE_SECONDS) for i, (src, cap) in enumerate(SCENES, 1)]
    scenes += [(end_card(), END["duration"])]
    paths = []
    for i, (img, dur) in enumerate(scenes):
        p = work / f"scene{i:02d}.png"
        img.resize((W * 2, H * 2), Image.LANCZOS).save(p)   # 2x source keeps the zoom smooth
        paths.append((p, dur))

    cmd = [FFMPEG, "-y"]
    for p, _ in paths:
        cmd += ["-i", str(p)]
    chains = []
    for i, (_, dur) in enumerate(paths):
        n = int((dur + FADE) * FPS)
        chains.append(f"[{i}:v]zoompan=z='1+0.07*on/{n}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'"
                      f":d={n}:s={W}x{H}:fps={FPS},format=yuv420p[v{i}]")
    cur, acc = "v0", paths[0][1]
    for i in range(1, len(paths)):
        chains.append(f"[{cur}][v{i}]xfade=transition=fade:duration={FADE}:offset={acc:.2f}[x{i}]")
        cur, acc = f"x{i}", acc + paths[i][1]

    if args.music:
        cmd += ["-ss", "0", "-t", str(TOTAL), "-i", args.music]
        afilter = (f"volume={MUSIC_GAIN_DB}dB,afade=t=in:st=0:d={MUSIC_FADE_IN},"
                   f"afade=t=out:st={TOTAL - MUSIC_FADE_OUT}:d={MUSIC_FADE_OUT}")
    else:
        music = work / "music.wav"
        synth_music(music)
        cmd += ["-i", str(music)]
        afilter = "anull"
    cmd += ["-filter_complex", ";".join(chains), "-map", f"[{cur}]", "-map", f"{len(paths)}:a", "-af", afilter,
            "-t", str(TOTAL), "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
            "-r", str(FPS), "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-movflags", "+faststart", args.out]
    subprocess.run(cmd, check=True)
    print("saved", args.out, os.path.getsize(args.out) // 1024, "KB")


if __name__ == "__main__":
    main()
