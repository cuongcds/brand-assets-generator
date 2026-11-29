from _helper import *

PIXEL = """async ([name]) => {
  const blob = await window.__zip.file(name).async('blob');
  const bmp = await createImageBitmap(blob);
  const c = document.createElement('canvas'); c.width = bmp.width; c.height = bmp.height;
  const x = c.getContext('2d'); x.drawImage(bmp, 0, 0);
  const at = (px, py) => Array.from(x.getImageData(px, py, 1, 1).data);
  return { w: bmp.width, h: bmp.height, corner: at(1, 1), center: at(bmp.width >> 1, bmp.height >> 1) };
}"""

FACTS = "document.getElementById('sourceFacts').textContent"

with open_page() as pg:
    # ---- tabs
    tabs = pg.locator("#srcTabs [role=tab]")
    check(pg.get_attribute("#srcTabs", "role") == "tablist" and tabs.count() == 2, "source tablist with two tabs")
    check(pg.is_visible("#srcImagePane") and not pg.is_visible("#srcTextPane"), "image pane first")
    pg.focus("#srcTabImage"); pg.keyboard.press("ArrowRight")
    check(pg.is_visible("#srcTextPane") and not pg.is_visible("#srcImagePane") and pg.evaluate("document.activeElement.id") == "srcTabText", "ArrowRight opens the text pane")
    check(pg.get_attribute("#srcTabText", "aria-selected") == "true" and pg.evaluate("document.getElementById('srcTabImage').tabIndex") == -1, "aria-selected and roving tabindex")

    # ---- defaults and live preview
    check(pg.input_value("#textInput") == "MA", "default text is the initials of the app name")
    pg.fill("#appName", "Pixel Studio")
    check(pg.input_value("#textInput") == "PS", "text follows the app name until it is edited")
    pg.fill("#textInput", "Zed")
    pg.fill("#appName", "Another Name")
    check(pg.input_value("#textInput") == "Zed", "typed text is no longer overwritten")
    check(pg.input_value("#textBg") == pg.evaluate("themeValues.primary") and pg.input_value("#textColor") in ("#ffffff", "#000000"), "colors default from the theme")

    def prev():
        return pg.evaluate("""() => { const c = document.getElementById('textPreview'); const x = c.getContext('2d'); const d = x.getImageData(0, 0, c.width, c.height).data;
            let ink = 0, minx = c.width, maxx = 0; for (let i = 0; i < d.length; i += 4) { if (d[i + 3] > 0) ink++; }
            return { corner: Array.from(x.getImageData(1, 1, 1, 1).data), center: Array.from(x.getImageData(72, 72, 1, 1).data), ink }; }""")

    p_round = prev()
    check(p_round["corner"][3] == 0, "rounded shape leaves the corners transparent")
    pg.click("button[data-shape=square]"); p_sq = prev()
    check(p_sq["corner"][3] == 255 and p_sq["ink"] > p_round["ink"], "square shape fills the corners")
    pg.click("button[data-shape=circle]"); p_c = prev()
    check(p_c["corner"][3] == 0 and p_c["ink"] < p_sq["ink"], "circle shape")
    check(pg.get_attribute("button[data-shape=circle]", "aria-pressed") == "true" and pg.get_attribute("button[data-shape=rounded]", "aria-pressed") == "false", "shape buttons report their state")
    pg.check("#textBgNone"); p_t = prev()
    check(p_t["ink"] < p_c["ink"] and p_t["corner"][3] == 0, "transparent background removes the fill")
    pg.uncheck("#textBgNone")

    # text is centred and sized to fit
    box = pg.evaluate("""() => { const c = document.getElementById('textPreview'); const x = c.getContext('2d');
        document.getElementById('textBgNone').checked = true; document.getElementById('textBgNone').dispatchEvent(new Event('input', { bubbles: true }));
        const d = x.getImageData(0, 0, c.width, c.height).data; let a = c.width, b = 0, t = c.height, u = 0;
        for (let y = 0; y < c.height; y++) for (let xx = 0; xx < c.width; xx++) if (d[(y * c.width + xx) * 4 + 3] > 0) { a = Math.min(a, xx); b = Math.max(b, xx); t = Math.min(t, y); u = Math.max(u, y); }
        document.getElementById('textBgNone').checked = false; document.getElementById('textBgNone').dispatchEvent(new Event('input', { bubbles: true }));
        return { cx: (a + b) / 2, cy: (t + u) / 2, w: b - a, h: u - t, size: c.width }; }""")
    check(abs(box["cx"] - 72) <= 3 and abs(box["cy"] - 72) <= 3 and box["w"] < 144 * 0.75, f"glyphs are centred and fit inside the shape {box}")

    # long text still fits, emoji and empty text are fine
    for t in ["WWWWWWWWWWWW", "🚀", "😀🎉", "Ǣ", ""]:
        pg.fill("#textInput", t)
        check(pg.evaluate("document.getElementById('textPreview').width") == 144, f"renders {t!r} without errors")
    pg.fill("#textInput", "Zed")

    # ---- use it: goes through the normal pipeline
    pg.click("button[data-shape=square]")
    pg.click("#textUseBtn")
    pg.wait_for_selector("#cropCard:not(.hidden) .cropper-crop-box", state="attached"); pg.wait_for_function("cropper && cropper.ready")
    check("1024×1024" in pg.evaluate(FACTS) and "1:1" in pg.evaluate(FACTS), f"checked like any source image: {pg.evaluate(FACTS)}")
    check(pg.inner_text("#sourceNotes").strip() == "", "no warnings for a 1024px square")
    check(pg.evaluate("sourceGenerated") is True and pg.is_disabled("#removeAllWhite"), "white-area removal is switched off for generated logos")
    check(pg.is_visible("#cropCard") and not pg.is_visible("#cropEmpty"), "crop step is open")

    # white text on a colored square must survive (not be treated as a white background)
    pg.fill("#textInput", "W"); pg.evaluate("document.getElementById('textColor').value = '#ffffff'; document.getElementById('textBg').value = '#2563eb'")
    pg.click("#textUseBtn"); pg.wait_for_function("cropper && cropper.ready"); pg.wait_for_timeout(300)
    inner_alpha = pg.evaluate("""async () => { const img = new Image(); img.src = processedUrlFor('logo'); await img.decode(); const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
        const x = c.getContext('2d'); x.drawImage(img, 0, 0); const d = x.getImageData(0, 0, c.width, c.height).data; let white = 0, solid = 0;
        for (let i = 0; i < d.length; i += 4) { if (d[i + 3] > 200) { solid++; if (d[i] > 240 && d[i + 1] > 240 && d[i + 2] > 240) white++; } } return { white, solid }; }""")
    check(inner_alpha["white"] > 1000, f"white lettering is kept ({inner_alpha['white']} white pixels)")

    # apply and export: no image file was ever involved
    pg.evaluate("applyCurrentCrop()"); pg.click("#tabIcon"); pg.wait_for_function("cropper && cropper.ready"); pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(300)
    pg.evaluate("window.__blob = null; window.saveAs = (b) => { window.__blob = b; }")
    pg.evaluate("generateAndDownloadZip()"); pg.wait_for_function("window.__blob !== null", timeout=30000)
    pg.evaluate("window.__zip = null; JSZip.loadAsync(window.__blob).then(z => { window.__zip = z; })"); pg.wait_for_function("!!window.__zip")
    logo = pg.evaluate(PIXEL, ["images/logo.png"])
    check(logo["w"] > 0 and logo["center"][3] == 255, f"logo.png comes from the generated image {logo['w']}x{logo['h']}")
    ico = pg.evaluate(PIXEL, ["images/appstore-1024x1024.png"])
    check(ico["w"] == 1024 and ico["corner"][3] == 255, "App Store icon exported at 1024x1024")

    # a real image after a text logo turns removal back on
    pg.click("#srcTabImage"); pg.click("#sampleBtn") if pg.is_visible("#sampleBtn") else None
    pg.set_input_files("#imageInput", IMAGE); pg.wait_for_function("sourceGenerated === false", timeout=5000); pg.wait_for_function("cropper && cropper.ready")
    check(not pg.is_disabled("#removeAllWhite"), "uploading an image re-enables white-area removal")
    check(not pg.errors or all("OpenAnalytics" in e for e in pg.errors), f"no page errors {pg.errors}")

with open_page(lang="vi") as pg:
    pg.click("#srcTabText")
    check(pg.text_content("[data-i18n='d2.use']").strip() == "Dùng làm logo" and pg.get_attribute("#srcTabs", "aria-label") == "Nguồn" and pg.get_attribute("label[for=textFont]", "data-i18n") == "d2.font", "VI strings")
    check(pg.inner_text("#textFont option[value=serif]").strip() == "Có chân", "VI font names")

with open_page(viewport=(375, 800)) as pg:
    pg.click("#srcTabText")
    check(pg.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), "no horizontal scroll at 375px")
    small = pg.evaluate("""() => [...document.querySelectorAll('#srcTextPane button, #srcTextPane input:not([type=checkbox]), #srcTextPane select, #srcTextPane label:has(> input[type=checkbox]), #srcTabs button')].map(e => { const r = e.getBoundingClientRect(); return [e.id || e.dataset.shape || e.tagName, Math.round(r.width), Math.round(r.height)]; }).filter(([, w, h]) => w < 43.5 || h < 43.5)""")
    check(not small, f"controls in the text pane are 44px on mobile: {small}")
