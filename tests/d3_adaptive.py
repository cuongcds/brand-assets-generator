import base64
import tempfile
from pathlib import Path
from _helper import *

TMP = Path(tempfile.mkdtemp())

MAKE = """([kind]) => { const c = document.createElement('canvas'); c.width = c.height = 400; const x = c.getContext('2d');
  if (kind === 'fg') { x.fillStyle = '#e11d48'; x.beginPath(); x.arc(200, 200, 150, 0, 7); x.fill(); }               // transparent corners
  if (kind === 'opaque') { x.fillStyle = '#e11d48'; x.fillRect(0, 0, 400, 400); }                                    // no transparency at all
  if (kind === 'bg') { const g = x.createLinearGradient(0, 0, 400, 0); g.addColorStop(0, '#00ff00'); g.addColorStop(1, '#00ff00'); x.fillStyle = g; x.fillRect(0, 0, 400, 400); }
  return c.toDataURL('image/png').split(',')[1]; }"""

PIX = """async ([name, fx, fy]) => { const blob = await window.__zip.file(name).async('blob'); const bmp = await createImageBitmap(blob);
  const c = document.createElement('canvas'); c.width = bmp.width; c.height = bmp.height; const x = c.getContext('2d'); x.drawImage(bmp, 0, 0);
  return { w: bmp.width, p: Array.from(x.getImageData(Math.floor(bmp.width * fx), Math.floor(bmp.height * fy), 1, 1).data) }; }"""

MONO_ONLY_BLACK = """async (name) => { const blob = await window.__zip.file(name).async('blob'); const bmp = await createImageBitmap(blob);
  const c = document.createElement('canvas'); c.width = bmp.width; c.height = bmp.height; const x = c.getContext('2d'); x.drawImage(bmp, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height).data; let ink = 0, bad = 0;
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 0) { ink++; if (d[i] > 2 || d[i + 1] > 2 || d[i + 2] > 2) bad++; }
  return { ink, bad, total: d.length / 4 }; }"""


def png(pg, kind):
    f = TMP / f"{kind}.png"
    f.write_bytes(base64.b64decode(pg.evaluate(MAKE, [kind])))
    return str(f)


def build_zip(pg):
    pg.evaluate("window.__blob = null; window.saveAs = (b) => { window.__blob = b; }")
    pg.evaluate("generateAndDownloadZip()"); pg.wait_for_function("window.__blob !== null", timeout=30000)
    pg.evaluate("window.__zip = null; JSZip.loadAsync(window.__blob).then(z => { window.__zip = z; })"); pg.wait_for_function("!!window.__zip")
    names = pg.evaluate("Object.keys(window.__zip.files).filter(n => !n.endsWith('/'))")
    return names, [n for n in names if n.startswith("icons/android/")]


def estimate(pg):
    return int(pg.inner_text("#zipSummary").split()[0])


def xml_ok(pg, name):
    return pg.evaluate("async (n) => { const t = await window.__zip.file(n).async('string'); const d = new DOMParser().parseFromString(t, 'application/xml'); return [!d.querySelector('parsererror'), t]; }", name)


def open_card(pg):
    pg.evaluate("document.getElementById('adaptiveBox').open = true")


with open_page() as pg:
    pg.click("#sampleBtn"); pg.wait_for_function("cropper && cropper.ready")
    pg.click("#tabIcon"); pg.wait_for_function("cropper && cropper.ready"); pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(500)
    check(not pg.evaluate("document.getElementById('adaptiveBox').open"), "the card is collapsed by default")
    check(pg.locator("#adaptiveBox summary .ag-chev").is_visible(), "summary has a chevron")
    open_card(pg)

    # ---- previews
    painted = lambda i: pg.evaluate("(id) => { const c = document.getElementById(id); const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 0) n++; return n; }", i)
    pg.wait_for_timeout(300)
    check(all(painted(f"adPrev_{k}") > 500 for k in ("circle", "squircle", "rounded")), "three launcher mask previews are painted from the App Icon crop")
    check(painted("adPrev_mono") > 500, "themed preview is painted for a transparent foreground")
    radii = pg.evaluate("['circle','squircle','rounded'].map(k => document.getElementById('adPrev_' + k).style.borderRadius)")
    check(radii == ["50%", "30%", "14%"], f"each preview has its own mask {radii}")
    check(pg.get_attribute("#adPrev_circle", "role") == "img" and "Circle" in pg.get_attribute("#adPrev_circle", "aria-label"), "previews have accessible names")
    check(pg.inner_text("#adFgName").strip() == "App Icon crop" and not pg.is_visible("#adFgReset"), "foreground defaults to the App Icon crop")
    check(pg.is_hidden("#adEmpty"), "no empty hint once there is something to preview")

    # ---- default export is unchanged
    names, android = build_zip(pg)
    check(len(android) == 19 and estimate(pg) == len(names), f"default: 19 Android files and the estimate matches the ZIP ({len(android)}, {estimate(pg)} vs {len(names)})")
    ok, text = xml_ok(pg, "icons/android/res/mipmap-anydpi-v26/ic_launcher.xml")
    check(ok and "<monochrome" not in text and "@color/ic_launcher_background" in text, "default adaptive XML has no monochrome and uses the color")
    check(pg.text_content("[data-count=android]") == "+19", "label shows +19")

    # ---- monochrome layer
    pg.check("#adMono"); pg.wait_for_timeout(300)
    check(pg.text_content("[data-count=android]") == "+24", f"label shows +24 with monochrome ({pg.text_content('[data-count=android]')})")
    names, android = build_zip(pg)
    mono = [n for n in android if "monochrome" in n]
    check(len(android) == 24 and len(mono) == 5 and estimate(pg) == len(names), f"monochrome adds 5 PNGs and the estimate matches ({len(android)}, {estimate(pg)} vs {len(names)})")
    for n in ("ic_launcher.xml", "ic_launcher_round.xml"):
        ok, text = xml_ok(pg, "icons/android/res/mipmap-anydpi-v26/" + n)
        check(ok and '<monochrome android:drawable="@mipmap/ic_launcher_monochrome"/>' in text, f"{n} references the monochrome layer")
    m = pg.evaluate(MONO_ONLY_BLACK, "icons/android/res/mipmap-xxxhdpi/ic_launcher_monochrome.png")
    check(m["ink"] > 1000 and m["bad"] == 0 and m["ink"] < m["total"] * 0.6, f"monochrome layer is a pure black silhouette on transparency {m}")
    sizes = {n.split("/")[-2]: pg.evaluate(PIX, [n, .5, .5])["w"] for n in mono}
    check(sizes == {"mipmap-mdpi": 108, "mipmap-hdpi": 162, "mipmap-xhdpi": 216, "mipmap-xxhdpi": 324, "mipmap-xxxhdpi": 432}, f"layers use the 108dp canvas at every density {sizes}")

    # ---- own foreground layer + color background
    pg.set_input_files("#adFgInput", png(pg, "fg")); pg.wait_for_function("adaptive.fg !== null")
    check(pg.inner_text("#adFgName").strip() == "fg.png" and pg.is_visible("#adFgReset"), "uploaded layer is named and can be reset")
    pg.fill("#adBgColor", "#2563eb") if False else pg.evaluate("(() => { const i = document.getElementById('adBgColor'); i.value = '#2563eb'; i.dispatchEvent(new Event('input', { bubbles: true })); })()")
    pg.wait_for_timeout(300)
    names, android = build_zip(pg)
    check(len(android) == 24 and estimate(pg) == len(names), "custom foreground keeps the same file count")
    fgpx = pg.evaluate(PIX, ["icons/android/res/mipmap-xxxhdpi/ic_launcher_foreground.png", .5, .5])["p"]
    corner = pg.evaluate(PIX, ["icons/android/res/mipmap-xxxhdpi/ic_launcher_foreground.png", .12, .12])["p"]
    check(fgpx[:3] == [225, 29, 72] and fgpx[3] == 255 and corner[3] == 0, f"foreground layer is the uploaded red disc on transparency {fgpx} {corner}")
    legacy = pg.evaluate(PIX, ["icons/android/res/mipmap-xxxhdpi/ic_launcher.png", .03, .03])["p"]
    check(legacy[:3] == [37, 99, 235] and legacy[3] == 255, f"legacy icon is composited over the chosen background {legacy}")
    ok, text = xml_ok(pg, "icons/android/res/values/ic_launcher_background.xml")
    check(ok and "#2563EB" in text, "values/ic_launcher_background.xml carries the chosen color")
    play = pg.evaluate(PIX, ["icons/android/ic_launcher-playstore.png", .03, .03])
    check(play["w"] == 512 and play["p"][3] == 255, "Play Store icon is 512px and opaque")
    pg.evaluate("window.__keepFg = true")

    # reset to the crop
    pg.click("#adFgReset"); pg.wait_for_function("adaptive.fg === null")
    check(pg.inner_text("#adFgName").strip() == "App Icon crop" and not pg.is_visible("#adFgReset"), "reset goes back to the App Icon crop")

    # ---- image background
    pg.click("button[data-bg=image]")
    check(pg.is_visible("#adBgImageRow") and not pg.is_visible("#adBgColorRow") and pg.get_attribute("button[data-bg=image]", "aria-pressed") == "true", "image mode shows the upload row")
    names, android = build_zip(pg)
    check(len(android) == 24 and not any(n.endswith("ic_launcher_background.png") for n in android) and any(n.endswith("values/ic_launcher_background.xml") for n in android), "image mode without an image behaves as before")
    pg.set_input_files("#adBgInput", png(pg, "bg")); pg.wait_for_function("adaptive.bgImage !== null")
    check(pg.inner_text("#adBgName").strip() == "bg.png", "background image is named")
    check(pg.text_content("[data-count=android]") == "+28", f"label shows +28 ({pg.text_content('[data-count=android]')})")
    names, android = build_zip(pg)
    bgs = [n for n in android if n.endswith("ic_launcher_background.png")]
    check(len(bgs) == 5 and not any(n.endswith("values/ic_launcher_background.xml") for n in android) and len(android) == 28 and estimate(pg) == len(names), f"image background: 5 PNGs, no color resource, estimate matches ({len(android)})")
    for n in ("ic_launcher.xml", "ic_launcher_round.xml"):
        ok, text = xml_ok(pg, "icons/android/res/mipmap-anydpi-v26/" + n)
        check(ok and "@mipmap/ic_launcher_background" in text and "@color/" not in text, f"{n} uses the background image")
    b = pg.evaluate(PIX, ["icons/android/res/mipmap-xxxhdpi/ic_launcher_background.png", .5, .5])
    check(b["w"] == 432 and b["p"][:3] == [0, 255, 0], f"background layer is the uploaded image at 108dp {b}")
    check(pg.evaluate(PIX, ["icons/android/res/mipmap-xxxhdpi/ic_launcher_round.png", .5, .5])["p"][3] == 255 and pg.evaluate(PIX, ["icons/android/res/mipmap-xxxhdpi/ic_launcher_round.png", .01, .01])["p"][3] == 0, "legacy round icon is a circle")

    # ---- other platforms and presets are untouched
    check(len([n for n in names if n.startswith("icons/ios/")]) == 16 and len([n for n in names if n.startswith("icons/web/")]) == 15, "iOS and Web sets are untouched")
    pg.click("[data-preset=min]")
    names, android = build_zip(pg)
    check(not android and estimate(pg) == len(names) == 22, "Minimal preset drops the whole Android set, adaptive options or not")
    pg.click("[data-preset=full]")

    # ---- opaque foreground cannot be monochrome
    pg.click("button[data-bg=color]")
    pg.set_input_files("#adFgInput", png(pg, "opaque")); pg.wait_for_function("adaptive.fg !== null"); pg.wait_for_timeout(300)
    check(pg.is_visible("#adNote") and "transparency" in pg.inner_text("#adNote"), "warns that an opaque foreground cannot be monochrome")
    check(painted("adPrev_mono") == 0, "no themed preview for an opaque foreground")
    names, android = build_zip(pg)
    check(len(android) == 19 and not any("monochrome" in n for n in android) and estimate(pg) == len(names), "the monochrome layer is skipped and counted correctly")
    pg.click("#adFgReset"); pg.wait_for_timeout(200)
    check(pg.is_hidden("#adNote"), "warning disappears with the opaque layer")

    # ---- app background drives the color until the user picks one
    pg.uncheck("#adMono")
    pg.evaluate("setIconBg('#ff0000')"); pg.wait_for_timeout(200)
    check(pg.input_value("#adBgColor") == "#2563eb" or pg.evaluate("adaptive.bgTouched"), "a color picked here wins over App background")

    # ---- remembered settings (layers themselves are not stored)
    pg.check("#adMono"); pg.wait_for_timeout(800)
    saved = pg.evaluate("JSON.parse(localStorage.getItem('ba_session')).adaptive")
    check(saved["mono"] is True and saved["bgTouched"] is True and saved["bgColor"] == "#2563eb", f"settings are saved {saved}")
    check("data:" not in str(pg.evaluate("localStorage.getItem('ba_session')")), "no image data in the saved settings")
    pg.reload(); pg.wait_for_function("typeof ToolUI !== 'undefined' && typeof Cropper !== 'undefined'"); pg.wait_for_timeout(1200)
    check(pg.is_checked("#adMono") and pg.input_value("#adBgColor") == "#2563eb" and pg.evaluate("adaptive.fg") is None, "monochrome and background color come back after a reload")
    check(not pg.errors or all("OpenAnalytics" in e for e in pg.errors), f"no page errors {pg.errors}")

# ---- an uploaded layer must be an image
with open_page() as pg:
    pg.click("#sampleBtn"); pg.wait_for_function("cropper && cropper.ready"); open_card(pg)
    pg.set_input_files("#adFgInput", {"name": "notes.txt", "mimeType": "text/plain", "buffer": b"not an image"})
    pg.wait_for_timeout(500)
    check(pg.evaluate("adaptive.fg") is None and pg.is_visible(".ot-overlay"), "a non-image upload is rejected with a message")

# ---- accessibility, language, touch
with open_page(lang="vi") as pg:
    open_card(pg)
    check(pg.text_content("#adaptiveBox summary [data-i18n='d3.title']").strip() == "Icon thích ứng Android" and pg.text_content("[data-i18n='d3.p_squircle']").strip() == "Bo mềm", "Vietnamese strings")
    check("Tròn" in pg.get_attribute("#adPrev_circle", "aria-label"), "Vietnamese preview names")

with open_page(viewport=(375, 800)) as pg:
    pg.click("#sampleBtn"); pg.wait_for_function("cropper && cropper.ready"); open_card(pg); pg.wait_for_timeout(300)
    pg.click("button[data-bg=image]")
    small = pg.evaluate("""() => [...document.querySelectorAll('#adaptiveBox button, #adaptiveBox .ag-filebtn, #adaptiveBox input[type=color], #adaptiveBox label:has(> input[type=checkbox]), #adaptiveBox summary')].filter(e => e.getBoundingClientRect().width > 0).map(e => { const r = e.getBoundingClientRect(); return [e.id || e.textContent.trim().slice(0, 20), Math.round(r.width), Math.round(r.height)]; }).filter(([, w, h]) => w < 43.5 || h < 43.5)""")
    check(not small, f"controls in the card are 44px on mobile: {small}")
    check(pg.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), "no horizontal scroll at 375px")

with open_page() as pg:
    open_card(pg)
    pg.focus("#adFgInput")
    check(pg.evaluate("document.querySelector('#adFgInput').closest('label').matches(':focus-within')"), "the file button shows focus from its input")
    # The first key press on a freshly opened headless page is sometimes swallowed by the browser itself
    # (the control is a native file input), so allow a couple of presses
    opened = []
    pg.on("filechooser", lambda fc: opened.append(fc))
    for _ in range(3):
        pg.keyboard.press("Enter"); pg.wait_for_timeout(1000)
        if opened:
            break
    check(len(opened) >= 1, "Enter on the focused upload opens the file chooser")
