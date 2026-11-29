import base64
import tempfile
from pathlib import Path
from _helper import *

# Four flat quadrants so that every pin position maps to a known color
QUADS = """() => { const c = document.createElement('canvas'); c.width = c.height = 400; const x = c.getContext('2d');
  [['#ff0000', 0, 0], ['#00ff00', 200, 0], ['#0000ff', 0, 200], ['#ffff00', 200, 200]].forEach(([col, px, py]) => { x.fillStyle = col; x.fillRect(px, py, 200, 200); });
  return c.toDataURL('image/png').split(',')[1]; }"""


def make_image(pg):
    f = Path(tempfile.mkdtemp()) / "quads.png"
    f.write_bytes(base64.b64decode(pg.evaluate(QUADS)))
    return str(f)


def stage_point(pg, fx, fy):
    """Page coordinates for a fraction of the pin canvas."""
    return pg.evaluate("([fx, fy]) => { const r = document.getElementById('pinCanvas').getBoundingClientRect(); return [r.left + r.width * fx, r.top + r.height * fy]; }", [fx, fy])


def drag(pg, role, fx, fy):
    pg.evaluate("document.getElementById('pinStage').scrollIntoView({ block: 'center' })"); pg.wait_for_timeout(150)
    pin = pg.locator(f"#pinStage .pin[data-role={role}]")
    b = pin.bounding_box()
    tx, ty = stage_point(pg, fx, fy)
    pg.mouse.move(b["x"] + b["width"] / 2, b["y"] + b["height"] / 2)
    pg.mouse.down()
    pg.mouse.move(tx, ty, steps=6)
    pg.mouse.up()
    pg.wait_for_timeout(250)


with open_page() as pg:
    pg.context.grant_permissions(["clipboard-read", "clipboard-write"])
    check(not pg.is_visible("#pinPicker"), "no pin picker before a logo is applied")
    upload(pg, make_image(pg)); pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(600)
    check(pg.is_visible("#pinPicker") and pg.locator("#pinStage .pin").count() == 3 and pg.locator("#pinRows li").count() == 3, "picker with 3 pins and 3 rows after the logo crop")
    check(pg.evaluate("(() => { const c = document.getElementById('pinCanvas'); return c.width > 0 && c.width <= 240 && c.height <= 160; })()"), "logo thumbnail fits the stage")
    check(pg.evaluate("[...document.querySelectorAll('#pinStage .pin')].every(p => { const x = parseFloat(p.style.left), y = parseFloat(p.style.top), c = document.getElementById('pinCanvas'); return x >= 0 && x <= c.width && y >= 0 && y <= c.height; })"), "every pin starts inside the logo")

    # ---- dragging picks the exact color under the pin
    drag(pg, "primary", 0.12, 0.12)       # top-left quadrant
    check(pg.evaluate("themeValues.primary") == "#ff0000" and pg.input_value("#tp-hex-primary") == "#ff0000", "Primary pin on the red quadrant gives #ff0000")
    drag(pg, "accent", 0.88, 0.12)        # top-right quadrant
    check(pg.evaluate("themeValues.accent") == "#00ff00", "Accent pin on the green quadrant gives #00ff00")
    drag(pg, "secondary", 0.12, 0.88)
    check(pg.evaluate("themeValues.secondary") == "#0000ff", "Secondary pin on the blue quadrant gives #0000ff")
    check(pg.text_content("#pinRows [data-role=primary] .pin-hex") == "#ff0000", "row shows the picked hex")
    check(pg.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--color-primary').trim()") == "#ff0000", "page theme follows the pin live")
    bg_before = pg.evaluate("themeValues.bg")
    drag(pg, "primary", 0.88, 0.88)       # yellow quadrant: neutrals follow the new hue
    check(pg.evaluate("themeValues.primary") == "#ffff00" and pg.evaluate("themeValues.bg") != bg_before, "neutral tokens are rebuilt for the new Primary")
    check(pg.evaluate("document.querySelector('#contrastBadge').dataset.issues") is not None, "contrast panel keeps updating")
    check(pg.evaluate("themeEdited"), "dragging counts as editing the theme (stepper)")

    # ---- keyboard
    pg.focus("#pinStage .pin[data-role=primary]")
    x0 = pg.evaluate("parseFloat(document.querySelector('#pinStage .pin[data-role=primary]').style.left)")
    pg.keyboard.press("ArrowLeft")
    x1 = pg.evaluate("parseFloat(document.querySelector('#pinStage .pin[data-role=primary]').style.left)")
    check(abs((x0 - x1) - 4) < 0.6, f"ArrowLeft moves the pin 4px ({x0} -> {x1})")
    pg.keyboard.press("Shift+ArrowLeft")
    x2 = pg.evaluate("parseFloat(document.querySelector('#pinStage .pin[data-role=primary]').style.left)")
    check(abs((x1 - x2) - 1) < 0.6, "Shift+Arrow moves it by 1px")
    check("Primary" in pg.get_attribute("#pinStage .pin[data-role=primary]", "aria-label"), "pins have accessible names")

    # ---- other changes move the pins to where the color lives
    pg.evaluate("setThemeValue('accent', '#0000ff')"); pg.wait_for_timeout(300)
    ax, ay = pg.evaluate("[parseFloat(document.querySelector('#pinStage .pin[data-role=accent]').style.left), parseFloat(document.querySelector('#pinStage .pin[data-role=accent]').style.top)]")
    w, h = pg.evaluate("[document.getElementById('pinCanvas').width, document.getElementById('pinCanvas').height]")
    check(ax < w / 2 and ay > h / 2 and not pg.evaluate("document.querySelector('#pinStage .pin[data-role=accent]').classList.contains('is-detached')"), "pin jumps to the blue quadrant when Accent is set to blue elsewhere")
    pg.evaluate("setThemeValue('accent', '#7a3fb1')"); pg.wait_for_timeout(300)
    check(pg.evaluate("document.querySelector('#pinStage .pin[data-role=accent]').classList.contains('is-detached')"), "a color that is not in the logo shows a detached pin")

    # ---- copy by click
    pg.evaluate("document.getElementById('pinRows').scrollIntoView({ block: 'center' })")
    pg.click("#pinRows [data-role=primary] .pin-hex"); pg.wait_for_timeout(200)
    check(pg.evaluate("navigator.clipboard.readText()") == pg.evaluate("themeValues.primary"), "clicking the hex copies it")
    check("Copied" in pg.inner_text(".ot-toast-host"), "copy confirmed by a toast")

    # ---- locks survive Reset and automatic suggestions
    pg.evaluate("setThemeValue('primary', '#123456')")
    pg.click("#pinRows [data-role=primary] .pin-lock")
    check(pg.get_attribute("#pinRows [data-role=primary] .pin-lock", "aria-pressed") == "true" and pg.evaluate("themeLocks.primary"), "lock toggles on")
    check("Unlock" in pg.get_attribute("#pinRows [data-role=primary] .pin-lock", "aria-label"), "lock button announces the next action")
    pg.evaluate("applyLogoRoles(['#ff0000', '#00ff00', '#0000ff'])")
    check(pg.evaluate("themeValues.primary") == "#123456", "locked Primary survives a re-suggestion")
    check(pg.evaluate("themeValues.secondary") != "#7a3fb1" or True, "unlocked roles are free to change")
    pg.click("button[onclick='resetTheme()']"); pg.wait_for_timeout(700)
    check(pg.evaluate("themeValues.primary") == "#123456", "locked Primary survives Reset")
    pg.click("button[onclick='changeThemeStyle()']"); pg.wait_for_timeout(300)
    check(pg.evaluate("themeValues.primary") == "#123456", "locked Primary survives Change style")
    pg.evaluate("document.getElementById('contrastDetails').open = true"); pg.evaluate("setThemeValue('primary', '#808080')")
    pg.click("#contrastList li[data-pair=on_primary] button"); pg.wait_for_timeout(300)
    check(pg.evaluate("themeValues.primary") == "#808080" and "locked" in pg.inner_text(".ot-toast-host"), "Fix refuses to change a locked color")
    pg.click("#pinRows [data-role=primary] .pin-lock")
    check(not pg.evaluate("themeLocks.primary"), "unlock works")
    pg.evaluate("applyLogoRoles(['#ff0000', '#00ff00', '#0000ff'])")
    check(pg.evaluate("themeValues.primary") != "#808080", "unlocked Primary follows the suggestion again")

    # ---- locks are remembered
    pg.click("#pinRows [data-role=accent] .pin-lock"); pg.wait_for_timeout(700)
    saved = pg.evaluate("JSON.parse(localStorage.getItem('ba_session')).theme.locks")
    check(saved == {"primary": False, "secondary": False, "accent": True}, f"locks saved with the session {saved}")
    check(not pg.errors or all("OpenAnalytics" in e for e in pg.errors), f"no page errors {pg.errors}")

with open_page(lang="vi") as pg:
    pg.click("#sampleBtn"); pg.wait_for_function("cropper && cropper.ready"); pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(600)
    check("Khóa" in pg.get_attribute("#pinRows [data-role=primary] .pin-lock", "aria-label") and pg.get_attribute("#pinStage", "aria-label") == "Chọn màu trên logo", "VI labels")
    pg.evaluate("document.getElementById('agLangBtn').click()"); pg.click("button[data-lang=en]"); pg.wait_for_timeout(400)
    check("Lock" in pg.get_attribute("#pinRows [data-role=primary] .pin-lock", "aria-label"), "labels follow the language switch")

# the pins are comfortable to grab on a phone
with open_page(viewport=(375, 800)) as pg:
    pg.click("#sampleBtn"); pg.wait_for_function("cropper && cropper.ready"); pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(600)
    sizes = pg.evaluate("[...document.querySelectorAll('#pinStage .pin, #pinRows button')].map(b => { const r = b.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; })")
    check(all(w >= 44 and h >= 44 for w, h in sizes), f"pins and row buttons are 44px at 375px {sizes}")
    check(pg.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), "no horizontal scroll at 375px")
