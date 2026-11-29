"""Release screenshots of the new features (v1.1.2). Serve the tool first: python -m http.server 8765

    python make_release_shots.py [--url http://127.0.0.1:8765/index.html]
"""
import argparse
import base64
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[3]
ap = argparse.ArgumentParser()
ap.add_argument("--url", default="http://127.0.0.1:8765/index.html")
ap.add_argument("--out", default=str(ROOT / "docs" / "releases" / "v1.1.2"))
args = ap.parse_args()
OUT = Path(args.out)
OUT.mkdir(parents=True, exist_ok=True)

# a transparent foreground (white lettering) and a gradient background for the adaptive icon shot, drawn in the page
FG = """() => { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d');
  x.fillStyle = '#ffffff'; x.font = '700 300px system-ui, Segoe UI, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('Px', 256, 276);
  return c.toDataURL('image/png').split(',')[1]; }"""
BG = """() => { const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 512, 512); g.addColorStop(0, '#7c3aed'); g.addColorStop(1, '#2563eb'); x.fillStyle = g; x.fillRect(0, 0, 512, 512);
  return c.toDataURL('image/png').split(',')[1]; }"""

with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1600, "height": 1000}, device_scale_factor=1)
    pg.route("**/*googletagmanager.com/**", lambda r: r.abort())
    pg.route("**/analytics/track*", lambda r: r.abort())
    pg.goto(args.url, wait_until="networkidle")
    pg.fill("#appName", "Pixel Studio"); pg.fill("#appShortName", "Pixel")
    pg.set_input_files("#imageInput", str(ROOT / "assets" / "app_icon.png"))
    pg.wait_for_selector("#cropCard:not(.hidden) .cropper-crop-box", state="attached")
    pg.wait_for_function("cropper && cropper.ready")
    pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(500)
    pg.click("#tabIcon"); pg.wait_for_function("cropper && cropper.ready")
    pg.click("button[data-mask=ios]")
    pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(900)
    pg.evaluate("window.scrollTo(0, 0)"); pg.wait_for_timeout(300)
    pg.evaluate("document.querySelectorAll('.ot-toast').forEach(e => e.remove())")
    pg.screenshot(path=str(OUT / "01-icon-mask-and-previews.png"))
    print("saved 01-icon-mask-and-previews.png")

    pg.evaluate("document.getElementById('contrastDetails').open = true")
    pg.evaluate("setThemeValue('muted-foreground', '#9a8f88')"); pg.wait_for_timeout(300)   # one warning with its Fix button
    pg.click("#pinRows [data-role=accent] .pin-lock"); pg.wait_for_timeout(200)
    pg.evaluate("document.querySelectorAll('.ot-toast').forEach(e => e.remove())")
    pg.locator("#themeCard").screenshot(path=str(OUT / "02-theme-pins-and-contrast.png"))
    print("saved 02-theme-pins-and-contrast.png")

    # Android adaptive icon card with its own layers and the monochrome layer
    pg.evaluate("document.getElementById('adaptiveBox').open = true")
    tmp = OUT / "_layers"
    tmp.mkdir(exist_ok=True)
    (tmp / "foreground.png").write_bytes(base64.b64decode(pg.evaluate(FG)))
    (tmp / "background.png").write_bytes(base64.b64decode(pg.evaluate(BG)))
    pg.set_input_files("#adFgInput", str(tmp / "foreground.png")); pg.wait_for_function("adaptive.fg !== null")
    pg.click("button[data-bg=image]")
    pg.set_input_files("#adBgInput", str(tmp / "background.png")); pg.wait_for_function("adaptive.bgImage !== null")
    pg.check("#adMono"); pg.wait_for_timeout(700)
    pg.evaluate("document.querySelectorAll('.ot-toast').forEach(e => e.remove())")
    pg.locator("#adaptiveBox").screenshot(path=str(OUT / "03-android-adaptive-icon.png"))
    for f in tmp.iterdir():
        f.unlink()
    tmp.rmdir()
    print("saved 03-android-adaptive-icon.png")
    b.close()
