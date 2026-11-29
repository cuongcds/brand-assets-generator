"""Capture the guide screenshots with Playwright by driving the live tool.

Each step performs the real action, draws numbered blue markers around the key
controls, and saves a 1600x900 PNG into guide/images/. The same files feed the
guide page (guide/index.html) and the intro video (make_video.py).

Analytics requests are blocked so test runs do not pollute real statistics.

Usage:
    python capture_screenshots.py
    python capture_screenshots.py --url http://127.0.0.1:8000/ --name "My App"
"""
import argparse
import json
import zipfile
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[3]

ap = argparse.ArgumentParser()
ap.add_argument("--url", default="https://brand-assets-generator.web.app/")
ap.add_argument("--image", default=str(ROOT / "assets" / "app_icon.png"), help="source image to upload")
ap.add_argument("--out", default=str(ROOT / "guide" / "images"))
ap.add_argument("--name", default="Pixel Studio")
ap.add_argument("--short", default="Pixel")
args = ap.parse_args()
OUT = Path(args.out)
OUT.mkdir(parents=True, exist_ok=True)
APPLY = "button[onclick='applyCurrentCrop()']"

MARK_JS = """
(items) => {
  document.querySelectorAll('.pw-mark').forEach(e => e.remove());
  items.forEach((it) => {
    let el = document.querySelector(it.sel);
    if (el && it.up) el = el.closest(it.up) || el;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const box = document.createElement('div');
    box.className = 'pw-mark';
    box.style.cssText = `position:fixed;left:${r.left-4}px;top:${r.top-4}px;width:${r.width+8}px;height:${r.height+8}px;border:3px solid #2563eb;border-radius:10px;box-shadow:0 0 0 3px rgba(37,99,235,.25);z-index:99999;pointer-events:none`;
    const n = document.createElement('div');
    n.className = 'pw-mark';
    n.textContent = it.n;
    n.style.cssText = `position:fixed;left:${Math.max(6, r.left-18)}px;top:${Math.max(6, r.top-18)}px;width:30px;height:30px;border-radius:50%;background:#2563eb;color:#fff;font:700 16px system-ui;display:flex;align-items:center;justify-content:center;z-index:100000;pointer-events:none;box-shadow:0 2px 6px rgba(0,0,0,.35)`;
    document.body.appendChild(box); document.body.appendChild(n);
  });
}
"""


def shot(page, name, marks=None, scroll=None):
    if scroll:
        page.evaluate("(s)=>{const e=document.querySelector(s); if(e) e.scrollIntoView({block:'center'})}", scroll)
        page.wait_for_timeout(400)
    page.evaluate(MARK_JS, marks or [])
    page.wait_for_timeout(250)
    page.screenshot(path=str(OUT / name))
    page.evaluate("()=>document.querySelectorAll('.pw-mark').forEach(e=>e.remove())")
    print("saved", name)


def block_tracking(page):
    page.route("**/*googletagmanager.com/**", lambda r: r.abort())
    page.route("**/analytics/track*", lambda r: r.abort())


with sync_playwright() as p:
    browser = p.chromium.launch()
    ctx = browser.new_context(viewport={"width": 1600, "height": 900}, accept_downloads=True, locale="en-US")
    page = ctx.new_page()
    block_tracking(page)
    page.goto(args.url, wait_until="networkidle")
    page.wait_for_timeout(800)

    shot(page, "01-home.png", [{"sel": "#appName", "n": 1}, {"sel": "#appShortName", "n": 2}, {"sel": "#dropZone", "n": 3}])

    page.fill("#appName", args.name)
    page.fill("#appShortName", args.short)
    page.set_input_files("#imageInput", args.image)
    page.wait_for_selector("#cropperImage", state="visible")
    page.wait_for_timeout(1500)
    shot(page, "02-upload.png", [{"sel": "#appName", "n": 1}, {"sel": "#appShortName", "n": 2}, {"sel": "#changeImageBtn", "n": 3}, {"sel": "#sourceCheck", "n": 4}])

    page.click("#tabLogo")
    page.wait_for_timeout(800)
    shot(page, "03-crop-logo.png", [{"sel": "#cropTabs", "n": 1}, {"sel": ".cropper-container", "n": 2}, {"sel": "#removeAllWhite", "up": "label", "n": 3}, {"sel": APPLY, "n": 4}], scroll="#cropCard")
    page.click(APPLY)
    page.wait_for_timeout(1500)

    page.wait_for_selector("#themeCard", state="visible")
    shot(page, "04-theme-picker.png", [{"sel": "#themeSwatchList", "n": 1}, {"sel": "#pinStage", "n": 2}, {"sel": "#pinRows", "n": 3},
                                       {"sel": "#themeGrid", "n": 4}, {"sel": "button[onclick='changeThemeStyle()']", "n": 5}], scroll="#themeSwatches")
    page.evaluate("()=>{document.getElementById('contrastDetails').open = true}")
    page.wait_for_timeout(400)
    shot(page, "13-contrast.png", [{"sel": "#contrastBadge", "n": 1}, {"sel": "#contrastList", "n": 2}], scroll="#contrastDetails")
    page.evaluate("()=>{document.getElementById('contrastDetails').open = false}")
    page.click("button[onclick='changeThemeStyle()']")
    page.wait_for_timeout(600)

    page.click("#tabIcon")
    page.wait_for_timeout(800)
    page.click("#aspectSquareBtn")
    page.wait_for_timeout(500)
    page.evaluate("()=>{const s=document.getElementById('paddingSlider'); s.value=10; s.dispatchEvent(new Event('input',{bubbles:true}));}")
    page.wait_for_timeout(500)
    page.click("button[data-mask=ios]")
    page.wait_for_timeout(300)
    shot(page, "05-crop-icon.png", [{"sel": "#tabIcon", "n": 1}, {"sel": "#aspectSquareBtn", "n": 2}, {"sel": "#maskOptions", "n": 3}, {"sel": "#paddingSlider", "n": 4}], scroll="#cropCard")
    page.click("button[data-mask=none]")
    page.click(APPLY)
    page.wait_for_timeout(1200)

    page.click("#tabFavicon")
    page.wait_for_timeout(800)
    shot(page, "06-crop-favicon.png", [{"sel": "#tabFavicon", "n": 1}, {"sel": APPLY, "n": 2}], scroll="#cropCard")
    page.click(APPLY)
    page.wait_for_timeout(1500)

    page.evaluate("()=>document.getElementById('themeCard').scrollIntoView({block:'center'})")
    page.click("button[onclick='openThemePreview()']")
    page.wait_for_timeout(1200)
    shot(page, "07-theme-preview.png")
    page.click("button[onclick='closeThemePreview()']")
    page.wait_for_timeout(500)

    page.evaluate("()=>window.scrollTo(0,0)")
    page.wait_for_timeout(400)
    shot(page, "08-result-preview.png", [{"sel": "#ctxHeader", "n": 1}, {"sel": "#ctxTab", "n": 2}, {"sel": "#ctxDevices", "n": 3}, {"sel": "#iconBgOptions", "n": 4}], scroll="#ctxPreview")

    page.evaluate("()=>{document.getElementById('adaptiveBox').open = true}")
    page.check("#adMono")
    page.evaluate("()=>{const i=document.getElementById('adBgColor'); i.value='#2563eb'; i.dispatchEvent(new Event('input',{bubbles:true}));}")
    page.wait_for_timeout(500)
    shot(page, "11-adaptive-icon.png", [{"sel": "#adFgName", "up": "div", "n": 1}, {"sel": "#adBgMode", "up": "div.flex", "n": 2}, {"sel": "#adMono", "up": "label", "n": 3}, {"sel": "#adPrev_circle", "up": "div.flex-col", "n": 4}], scroll="#adaptiveBox")
    page.uncheck("#adMono")
    page.evaluate("()=>{document.getElementById('adaptiveBox').open = false}")

    page.evaluate("()=>{const d=document.getElementById('webSetup').closest('details'); d.open = true}")
    page.wait_for_timeout(400)
    shot(page, "12-web-setup.png", [{"sel": "#headSnippet", "n": 1}, {"sel": "#manifestJson", "n": 2}], scroll="#webSetup")
    page.evaluate("()=>{const d=document.getElementById('webSetup').closest('details'); d.open = false}")

    page.evaluate("()=>document.getElementById('downloadBtn').scrollIntoView({block:'center'})")
    page.wait_for_timeout(500)
    shot(page, "09-download.png", [{"sel": "#platformPresets", "n": 1}, {"sel": "#zipSummary", "n": 2}, {"sel": "#downloadBtn", "n": 3}], scroll="#downloadBtn")
    with page.expect_download(timeout=60000) as dl:
        page.click("#downloadBtn")
    download = dl.value
    zip_path = OUT / "_result.zip"
    download.save_as(str(zip_path))
    (OUT / "_zip.json").write_text(json.dumps({"filename": download.suggested_filename,
                                               "files": zipfile.ZipFile(zip_path).namelist()}, indent=1))
    print("zip:", download.suggested_filename)

    vi = ctx.new_page()
    block_tracking(vi)
    vi.goto(args.url + ("&" if "?" in args.url else "?") + "lang=vi", wait_until="networkidle")
    vi.wait_for_timeout(800)
    vi.screenshot(path=str(OUT / "10-vietnamese.png"))
    print("saved 10-vietnamese.png")
    browser.close()
