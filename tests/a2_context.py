from _helper import *


def src(pg, i):
    return pg.get_attribute("#" + i, "src")


with open_page() as pg:
    ids = ["ctx_logo", "ctx_fav", "ctx_ios", "ctx_and_circle", "ctx_and_round", "ctx_splash"]
    check(all(pg.is_visible("#" + i) for i in ["ctxPreview", "ctxHeader", "ctxTab", "ctxDevices"]), "preview in context is visible before any crop")
    check(all(src(pg, i).startswith("data:image/svg") for i in ids), "everything is a placeholder before any crop")
    upload(pg)
    check(all(src(pg, i).startswith("data:image/svg") for i in ids), "uploading alone changes nothing")

    # logo only: the header gets the logo, the icon / favicon mockups keep their placeholders
    pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(300)
    check(src(pg, "ctx_logo").startswith("data:image/png"), "header uses the cropped logo")
    check(all(src(pg, i).startswith("data:image/svg") for i in ids[1:]), "logo is NOT applied to favicon / app icon mockups")
    check(pg.evaluate("document.getElementById('ctx_logo').getBoundingClientRect().height") > 20, "logo has a visible height in the header")

    # app icon applied: tab (favicon follows icon) and device mockups appear
    pg.click("#tabIcon"); pg.wait_for_function("cropper && cropper.ready"); pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(300)
    for i in ["ctx_ios", "ctx_and_circle", "ctx_and_round", "ctx_splash", "ctx_fav"]:
        check(src(pg, i).startswith("data:image/png"), f"{i} filled after icon crop")
    sz = pg.evaluate("""() => { const i=new Image(); i.src=document.getElementById('ctx_ios').src; return new Promise(r=>i.onload=()=>r([i.width,i.height])); }""")
    check(sz == [192, 192], f"iOS mock source 192x192 {sz}")

    pg.fill("#appName", "Pixel Studio"); pg.fill("#appShortName", "Pixel")
    names = pg.evaluate("[...document.querySelectorAll('.ctx-name')].map(e=>e.textContent)")
    shorts = pg.evaluate("[...document.querySelectorAll('.ctx-short')].map(e=>e.textContent)")
    check(set(names) == {"Pixel Studio"} and set(shorts) == {"Pixel"}, f"names sync {names} {shorts}")

    before = src(pg, "ctx_ios")
    pg.evaluate("setPaddingValue(25)")
    pg.wait_for_function("(b) => document.getElementById('ctx_ios').src !== b", arg=before, timeout=5000)
    check(True, "mock updates live with padding")

    pg.click("#tabFavicon"); pg.wait_for_function("cropper && cropper.ready"); pg.evaluate("applyCurrentCrop()")
    check(src(pg, "ctx_fav").startswith("data:image/png"), "favicon crop updates tab icon")
    check(src(pg, "preview_icon").startswith("data:image/png"), "file previews still populated")

    # technical details: collapsed, chevron icon, rotates when opened
    det = pg.locator("details", has=pg.locator("summary .ag-chev")).filter(has_text="Technical").first
    check(not det.evaluate("e => e.open"), "technical details collapsed")
    chev = det.locator("summary .ag-chev")
    check(chev.is_visible(), "technical details has a chevron icon")
    det.locator("summary").click(); pg.wait_for_timeout(250)
    check(chev.evaluate("e => getComputedStyle(e).transform") != "none", "chevron rotates when expanded")
    check(not pg.errors or all("OpenAnalytics" in e for e in pg.errors), f"no page errors {pg.errors}")

with open_page() as pg:
    # favicon-only crop still gets its tab, but no device mockups
    upload(pg); pg.click("#tabFavicon"); pg.wait_for_function("cropper && cropper.ready"); pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(300)
    check(src(pg, "ctx_fav").startswith("data:image/png") and all(src(pg, i).startswith("data:image/svg") for i in ["ctx_logo", "ctx_ios", "ctx_splash"]), "favicon-only: only the tab icon is filled")

with open_page(lang="vi") as pg:
    upload(pg); pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(300)
    check(pg.text_content("#ctxHeader [data-i18n='a2.header']").strip() == "Header website", "VI header caption")

with open_page(viewport=(375, 800)) as pg:
    upload(pg); pg.evaluate("applyCurrentCrop()"); pg.click("#tabIcon"); pg.wait_for_function("cropper && cropper.ready"); pg.evaluate("applyCurrentCrop()")
    check(pg.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), "no horizontal scroll at 375px")
