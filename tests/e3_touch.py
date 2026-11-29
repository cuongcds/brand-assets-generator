from _helper import *

CONTROLS = r"""() => {
  const out = [];
  const sel = 'button, [role=tab], summary, a[href], select, input:not([type=hidden]):not([type=file]), label:has(> input[type=checkbox])';
  document.querySelectorAll(sel).forEach(el => {
    if (el.closest('#themePreviewModal, .ot-toast-host, .ot-overlay, .sr-only')) return;
    if (el.matches('input[type=checkbox]') && el.closest('label')) return;   // the label is the target
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0 || getComputedStyle(el).visibility === 'hidden') return;
    out.push({ id: el.id || (el.getAttribute('aria-label') || el.textContent || el.className).trim().slice(0, 28), w: Math.round(r.width), h: Math.round(r.height) });
  });
  return out;
}"""

FONTS = r"""() => ['appName', 'tabLogo', 'tabIcon', 'downloadBtn', 'previewSiteBtn', 'aspectFreeBtn', 'iconBgReset', 'paddingValueLabel', 'sampleBtn', 'zipSummary', 'agLangBtn', 'clearSession']
  .map(id => { const e = document.getElementById(id); return e ? [id, getComputedStyle(e).fontSize] : null; }).filter(Boolean)"""

# separate controls sharing a row or column must be at least 8px apart (segmented groups count as one control)
SPACING = r"""() => {
  const sel = 'button, [role=tab], summary, input:not([type=hidden]):not([type=file]), label:has(> input[type=checkbox])';
  const els = [...document.querySelectorAll(sel)].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !e.closest('#themePreviewModal, .ot-toast-host, .sr-only') && !(e.matches('input[type=checkbox]') && e.closest('label')); });
  const group = (e) => e.closest('[role=group], [role=tablist], .step-item, #platformPresets, .cropper-container');
  const bad = [];
  for (let i = 0; i < els.length; i++) for (let j = i + 1; j < els.length; j++) {
    if (els[i].contains(els[j]) || els[j].contains(els[i])) continue;
    if (group(els[i]) && group(els[i]) === group(els[j])) continue;
    const a = els[i].getBoundingClientRect(), b = els[j].getBoundingClientRect();
    const gx = Math.max(a.left - b.right, b.left - a.right), gy = Math.max(a.top - b.bottom, b.top - a.bottom);
    if ((gx < 8 && gx > -1 && gy < 0) || (gy < 8 && gy > -1 && gx < 0)) bad.push([els[i].id || els[i].textContent.trim().slice(0, 14), els[j].id || els[j].textContent.trim().slice(0, 14), Math.round(Math.max(gx, gy))]);
  }
  return bad;
}"""


def ready(pg):
    pg.click("#sampleBtn"); pg.wait_for_function("cropper && cropper.ready")
    pg.click("#tabIcon"); pg.wait_for_function("cropper && cropper.ready")
    pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(300)
    pg.evaluate("document.querySelectorAll('details').forEach(d => d.open = true)")


with open_page(viewport=(375, 800)) as pg:
    ready(pg)
    ctl = pg.evaluate(CONTROLS)
    small = [c for c in ctl if c["h"] < 43.5 or c["w"] < 43.5]
    check(not small, f"all {len(ctl)} controls are at least 44x44 at 375px; too small: {small[:8]}")
    check(pg.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), "no horizontal scroll at 375px")
    mobile_fonts = pg.evaluate(FONTS)
    tight = pg.evaluate(SPACING)
    check(not tight, f"separate controls are at least 8px apart: {tight[:8]}")

with open_page(viewport=(1400, 900)) as pg:
    ready(pg)
    desk_fonts = pg.evaluate(FONTS)
    check(any(c["h"] < 40 for c in pg.evaluate(CONTROLS)), "desktop keeps its compact controls (nothing changed there)")

check(mobile_fonts == desk_fonts, f"font sizes identical on mobile and desktop: {mobile_fonts}")

for width in (768, 1024):
    with open_page(viewport=(width, 900)) as pg:
        ready(pg)
        check(pg.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), f"no horizontal scroll at {width}px")

# pinch zoom on the crop area
with open_page(viewport=(390, 800), touch=True) as pg:
    ready(pg)
    check(pg.evaluate("cropper.options.zoomable && cropper.options.zoomOnTouch"), "cropper accepts touch zoom")
    check(pg.evaluate("getComputedStyle(document.querySelector('.cropper-container')).touchAction") == "none", "touch-action none so the page does not scroll while gesturing")
    pg.evaluate("document.querySelector('.cropper-container').scrollIntoView({ block: 'center' })"); pg.wait_for_timeout(300)
    cx, cy = pg.evaluate("(() => { const r = document.querySelector('.cropper-container').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()")
    w0 = pg.evaluate("cropper.getCanvasData().width")
    cdp = pg.context.new_cdp_session(pg)
    cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [{"x": cx - 20, "y": cy, "id": 1}, {"x": cx + 20, "y": cy, "id": 2}]})
    for k in range(1, 9):
        cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": [{"x": cx - 20 - k * 8, "y": cy, "id": 1}, {"x": cx + 20 + k * 8, "y": cy, "id": 2}]})
    cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
    pg.wait_for_timeout(300)
    w1 = pg.evaluate("cropper.getCanvasData().width")
    check(w1 > w0 * 1.1, f"two-finger pinch zooms the image in ({w0:.0f} -> {w1:.0f})")
    h = pg.evaluate("(() => { const p = document.querySelector('.cropper-point.point-se').getBoundingClientRect(); return [p.width, p.height]; })()")
    check(h[0] >= 24 and h[1] >= 24, f"crop handles are easy to grab ({h})")
