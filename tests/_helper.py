"""Shared Playwright helpers. Serve the tool first: python -m http.server 8765"""
from contextlib import contextmanager
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
URL = "http://127.0.0.1:8765/index.html"
IMAGE = str(ROOT / "assets" / "app_icon.png")


@contextmanager
def open_page(lang=None, viewport=(1400, 900), init_script=None, touch=False):
    with sync_playwright() as p:
        browser = p.chromium.launch()
        if touch:
            page = browser.new_context(viewport={"width": viewport[0], "height": viewport[1]}, has_touch=True).new_page()
        else:
            page = browser.new_page(viewport={"width": viewport[0], "height": viewport[1]})
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.route("**/*analytics*/**", lambda r: r.abort())
        page.route("**/googletagmanager.com/**", lambda r: r.abort())
        page.route("**/open-analytics*", lambda r: r.abort())
        if init_script:
            page.add_init_script(init_script)
        page.goto(URL + (f"?lang={lang}" if lang else ""))
        page.wait_for_function("typeof ToolUI !== 'undefined' && typeof Cropper !== 'undefined'")
        page.errors = errors
        yield page
        browser.close()


def upload(page, path=IMAGE):
    page.set_input_files("#imageInput", path)
    page.wait_for_selector("#cropCard:not(.hidden) .cropper-crop-box", state="attached")
    page.wait_for_timeout(600)


def check(cond, msg):
    print(("PASS " if cond else "FAIL ") + msg)
    if not cond:
        raise SystemExit(1)
