"""Two release screenshots of the new features (v1.1.2). Serve the tool first: python -m http.server 8765

    python make_release_shots.py [--url http://127.0.0.1:8765/index.html]
"""
import argparse
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[3]
ap = argparse.ArgumentParser()
ap.add_argument("--url", default="http://127.0.0.1:8765/index.html")
ap.add_argument("--out", default=str(ROOT / "docs" / "releases" / "v1.1.2"))
args = ap.parse_args()
OUT = Path(args.out)
OUT.mkdir(parents=True, exist_ok=True)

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
    b.close()
