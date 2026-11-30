from _helper import *

NAME_JS = r"""() => {
  const bad = [];
  const nameOf = (el) => {
    const lb = el.getAttribute('aria-labelledby');
    if (lb) return lb.split(' ').map(id => (document.getElementById(id) || {}).textContent || '').join(' ').trim();
    return (el.getAttribute('aria-label') || (el.labels && [...el.labels].map(l => l.textContent).join(' ')) || el.getAttribute('title') || el.textContent || el.getAttribute('alt') || ((el.querySelector('img[alt]') || {}).alt) || '').trim();
  };
  document.querySelectorAll('button, input:not([type=hidden]):not([type=file]), select, textarea, a[href]').forEach(el => {
    if (!nameOf(el)) bad.push(el.id || el.className.slice(0, 40) || el.tagName);
  });
  return bad;
}"""

with open_page() as pg:
    # ---- skip link
    pg.keyboard.press("Tab")
    first = pg.evaluate("document.activeElement.getAttribute('href')")
    check(first == "#main" and pg.evaluate("(() => { const r = document.activeElement.getBoundingClientRect(); return r.width > 10 && r.height > 10 && r.top >= 0; })()"), "skip link is the first stop and becomes visible on focus")
    pg.keyboard.press("Enter")
    check(pg.evaluate("document.activeElement.id") == "main", "skip link moves focus to the main content")

    # ---- labels
    check(pg.get_by_label("App Name", exact=True).get_attribute("id") == "appName" and pg.get_by_label("Short Name", exact=True).get_attribute("id") == "appShortName", "name inputs are reachable by their label")
    check(not pg.evaluate(NAME_JS), f"every control has an accessible name: {pg.evaluate(NAME_JS)}")
    check(pg.get_attribute("#tp-color-primary", "aria-label") == "Primary" and "hex" in pg.get_attribute("#tp-hex-primary", "aria-label"), "theme inputs are named")
    check(pg.get_attribute("#paddingSlider", "aria-labelledby") == "paddingLabel", "slider is labelled")

    # ---- drop zone with the keyboard
    chooser = []
    pg.on("filechooser", lambda fc: chooser.append(fc))
    pg.focus("#imageInput"); pg.keyboard.press("Enter"); pg.wait_for_timeout(800)
    check(len(chooser) == 1, "Enter on the focused file input opens the file chooser")
    pg.keyboard.press("Space"); pg.wait_for_timeout(800)
    check(len(chooser) == 2, "Space opens it too")
    check(pg.evaluate("getComputedStyle(document.getElementById('dropZone')).outlineStyle") != "none" and pg.evaluate("document.getElementById('dropZone').matches(':focus-within')"), "the drop zone shows focus while its input has it")

    # ---- sample image via keyboard, then tabs
    pg.focus("#sampleBtn"); pg.keyboard.press("Enter")
    pg.wait_for_function("cropper && cropper.ready")
    tabs = pg.locator("#cropTabs [role=tab]")
    check(pg.get_attribute("#cropTabs", "role") == "tablist" and tabs.count() == 3, "tablist with three tabs")
    sel = lambda: pg.evaluate("[...document.querySelectorAll('#cropTabs [role=tab]')].map(t => t.getAttribute('aria-selected'))")
    check(sel() == ["true", "false", "false"], "Logo selected first")
    check(pg.evaluate("[...document.querySelectorAll('#cropTabs [role=tab]')].map(t => t.tabIndex)") == [0, -1, -1], "roving tabindex")
    pg.focus("#tabLogo"); pg.keyboard.press("ArrowRight"); pg.wait_for_function("cropper && cropper.ready")
    check(sel() == ["false", "true", "false"] and pg.evaluate("document.activeElement.id") == "tabIcon" and pg.evaluate("currentMode") == "icon", "ArrowRight selects and focuses App Icon")
    check(pg.get_attribute("#cropPanel", "aria-labelledby") == "tabIcon", "panel follows the selected tab")
    pg.keyboard.press("ArrowRight"); pg.wait_for_function("cropper && cropper.ready")
    pg.keyboard.press("ArrowRight"); pg.wait_for_function("cropper && cropper.ready")
    check(pg.evaluate("currentMode") == "logo", "ArrowRight wraps to Logo")
    pg.keyboard.press("End"); pg.wait_for_function("cropper && cropper.ready")
    check(pg.evaluate("currentMode") == "favicon", "End goes to the last tab")
    pg.keyboard.press("Home"); pg.wait_for_function("cropper && cropper.ready")
    check(pg.evaluate("currentMode") == "logo", "Home goes to the first tab")
    pg.click("#tabIcon"); pg.wait_for_function("cropper && cropper.ready")
    check(sel() == ["false", "true", "false"], "mouse still works")

    # ---- crop area keyboard
    pg.evaluate("cropper.setCropBoxData({ left: 100, top: 80, width: 120, height: 120 })"); pg.wait_for_timeout(200)
    pg.focus("#cropPanel")
    box = lambda: pg.evaluate("cropper.getCropBoxData()")
    b0 = box()
    pg.keyboard.press("ArrowRight"); b1 = box()
    check(abs(b1["left"] - b0["left"] - 10) < 1.5, f"ArrowRight moves the crop box 10px ({b0['left']:.0f} -> {b1['left']:.0f})")
    pg.keyboard.press("ArrowDown"); b2 = box()
    check(abs(b2["top"] - b1["top"] - 10) < 1.5, "ArrowDown moves it down")
    pg.keyboard.press("Shift+ArrowLeft"); b3 = box()
    check(abs(b2["left"] - b3["left"] - 1) < 1.2, "Shift+Arrow moves by 1px")
    w0 = pg.evaluate("cropper.getCanvasData().width")
    pg.keyboard.press("+"); w1 = pg.evaluate("cropper.getCanvasData().width")
    check(w1 > w0, "+ zooms in")
    pg.keyboard.press("-"); pg.keyboard.press("-"); w2 = pg.evaluate("cropper.getCanvasData().width")
    check(w2 < w1, "- zooms out")
    r0 = pg.evaluate("cropper.getImageData().rotate || 0")
    pg.keyboard.press("r"); r1 = pg.evaluate("cropper.getImageData().rotate || 0")
    check((r1 - r0) % 360 == 90, "R rotates 90 degrees")
    pg.keyboard.press("Shift+R"); r2 = pg.evaluate("cropper.getImageData().rotate || 0")
    check((r2 - r1) % 360 == 270, "Shift+R rotates back")
    check("Arrow keys" in pg.get_attribute("#cropPanel", "title"), "shortcuts explained in a tooltip")

    # ---- keyboard-only apply and download
    pg.focus("button[onclick='applyCurrentCrop()']"); pg.keyboard.press("Enter"); pg.wait_for_timeout(300)
    check(pg.evaluate("!!croppedData.iconCanvas"), "Enter on Apply crop applies it")
    pg.evaluate("window.saveAs = (b, n) => { window.__done = n; }")
    pg.focus("#downloadBtn"); pg.keyboard.press("Enter"); pg.wait_for_function("window.__done", timeout=30000)
    check(True, "Enter on Download builds the ZIP")

    # ---- focus indicator exists on custom controls
    pg.focus("#tabIcon")
    check(pg.evaluate("getComputedStyle(document.activeElement).outlineStyle") != "none" and pg.evaluate("parseFloat(getComputedStyle(document.activeElement).outlineWidth)") >= 2, "focused tab has a visible outline")
    check(not pg.errors or all("OpenAnalytics" in e for e in pg.errors), f"no page errors {pg.errors}")

with open_page(lang="vi") as pg:
    check(pg.text_content("a[href='#main']").strip() == "Bỏ qua tới nội dung" and pg.get_attribute("#cropTabs", "aria-label") == "Đối tượng cần cắt", "VI skip link and tablist label")
    check(not pg.evaluate(NAME_JS), "every control named in Vietnamese too")
