import json
from _helper import *

PLATFORM = lambda pg: [pg.is_checked("#platform-" + k) for k in ("android", "ios", "web")]

with open_page() as pg:
    pg.context.grant_permissions(["clipboard-read", "clipboard-write"])
    # ---- C1: real manifest + head snippet, live
    man = json.loads(pg.text_content("#manifestJson"))
    check(man["name"] == "My App" and man["short_name"] == "My App" and len(man["icons"]) == 2, f"manifest JSON is real: {man['name']}")
    head = pg.text_content("#headSnippet")
    check('rel="manifest" href="/site.webmanifest"' in head and 'rel="apple-touch-icon"' in head and 'name="theme-color"' in head, "head snippet has icon, apple touch, manifest and theme-color")
    check("manifest_name" not in pg.content(), "the placeholder manifest card is gone")

    pg.fill("#appName", "Pixel Studio"); pg.fill("#appShortName", "Pixel")
    man = json.loads(pg.text_content("#manifestJson"))
    check(man["name"] == "Pixel Studio" and man["short_name"] == "Pixel", "manifest follows the names")
    pg.fill("#tp-hex-primary", "#2563eb")
    man = json.loads(pg.text_content("#manifestJson"))
    check(man["theme_color"] == "#2563eb" and 'content="#2563eb"' in pg.text_content("#headSnippet"), "theme color follows Primary")
    pg.fill("#tp-hex-bg", "#fafafa")
    check(json.loads(pg.text_content("#manifestJson"))["background_color"] == "#fafafa", "background color follows Background")

    # copy buttons
    pg.evaluate("document.getElementById('webSetup').closest('details').open = true")  # technical details holds the card
    pg.click("[data-copy=headSnippet]"); pg.wait_for_timeout(200)
    clip = pg.evaluate("navigator.clipboard.readText()").replace(chr(13) + chr(10), chr(10))  # Windows adds CRLF
    check(clip == pg.text_content("#headSnippet"), "Copy puts the snippet on the clipboard")
    check("Copied to clipboard" in pg.inner_text(".ot-toast-host"), "copy confirms with a toast")
    pg.click("[data-copy=manifestJson]"); pg.wait_for_timeout(200)
    check(json.loads(pg.evaluate("navigator.clipboard.readText()"))["name"] == "Pixel Studio", "Copy manifest gives valid JSON")

    # the ZIP carries exactly what is shown
    upload(pg); pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(200)
    pg.evaluate("window.__blob = null; window.saveAs = (b) => { window.__blob = b; }")
    pg.evaluate("generateAndDownloadZip()"); pg.wait_for_function("window.__blob !== null", timeout=30000)
    zipped = pg.evaluate("""async () => { const z = await JSZip.loadAsync(window.__blob);
        return { manifest: await z.file('site.webmanifest').async('string'), snippet: await z.file('README-head-snippet.txt').async('string') }; }""")
    check(json.loads(zipped["manifest"]) == json.loads(pg.text_content("#manifestJson")), "site.webmanifest in the ZIP equals the preview")
    check(zipped["snippet"].startswith("<!-- Paste inside <head> -->") and pg.text_content("#headSnippet") in zipped["snippet"], "README-head-snippet.txt contains the snippet")

    # ---- C2: counts and presets
    check([pg.text_content(f"[data-count={k}]") for k in ("android", "ios", "web")] == ["+19", "+16", "+15"], "per-set file counts shown")
    check(PLATFORM(pg) == [True, True, True] and pg.get_attribute("[data-preset=full]", "aria-pressed") == "true", "Full is the default")
    pg.click("[data-preset=min]")
    check(PLATFORM(pg) == [False, False, False] and pg.get_attribute("[data-preset=min]", "aria-pressed") == "true" and pg.get_attribute("[data-preset=full]", "aria-pressed") == "false", "Minimal unticks every set")
    check(pg.inner_text("#zipSummary").strip() == "22 files in the ZIP", f"summary follows the preset: {pg.inner_text('#zipSummary')}")
    pg.check("#platform-web")
    check(pg.get_attribute("[data-preset=min]", "aria-pressed") == "false" and pg.get_attribute("[data-preset=full]", "aria-pressed") == "false", "custom selection highlights neither preset")
    pg.click("[data-preset=full]")
    check(PLATFORM(pg) == [True, True, True] and pg.inner_text("#zipSummary").strip() == "72 files in the ZIP", "Full ticks every set")
    # the minimal ZIP really has no extra sets
    pg.click("[data-preset=min]")
    pg.evaluate("window.__blob = null"); pg.evaluate("generateAndDownloadZip()"); pg.wait_for_function("window.__blob !== null", timeout=30000)
    names = pg.evaluate("async () => Object.keys((await JSZip.loadAsync(window.__blob)).files)")
    check(not any(n.startswith("icons/") for n in names) and len([n for n in names if not n.endswith("/")]) == 22, "minimal ZIP has no icons/ folder and 22 files")
    check(not pg.errors or all("OpenAnalytics" in e for e in pg.errors), f"no page errors {pg.errors}")

with open_page(lang="vi") as pg:
    check(pg.inner_text("[data-preset=min]").strip() == "Tối thiểu" and pg.inner_text("[data-preset=full]").strip() == "Đầy đủ", "VI presets")
    check(pg.text_content("#webSetup [data-i18n='c1.head']").strip() == "Dán vào <head>", "VI head label")

with open_page(viewport=(375, 800)) as pg:
    check(pg.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), "no horizontal scroll at 375px")
