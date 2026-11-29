from _helper import *


def src(pg, i):
    return pg.get_attribute("#" + i, "src")


with open_page() as pg:
    check(not pg.is_visible("#ctxPreview"), "nothing to preview before any crop")
    upload(pg)
    check(not pg.is_visible("#ctxPreview"), "uploading alone shows no preview")

    # logo only: just the website header, never favicon / app icon mockups
    pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(300)
    check(pg.is_visible("#ctxHeader") and pg.is_visible("#ctx_logo"), "logo crop shows the website header")
    check(src(pg, "ctx_logo").startswith("data:image/png"), "header uses the cropped logo")
    check(not pg.is_visible("#ctxTab") and not pg.is_visible("#ctxDevices"), "no favicon / app icon mockups for a logo-only state")
    check(pg.evaluate("document.getElementById('ctx_logo').getBoundingClientRect().height") > 20, "logo has a visible height in the header")

    # app icon applied: tab (favicon follows icon) and device mockups appear
    pg.click("#tabIcon"); pg.wait_for_function("cropper && cropper.ready"); pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(300)
    check(pg.is_visible("#ctxTab") and pg.is_visible("#ctxDevices"), "app icon crop shows tab and device mockups")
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
    check(pg.is_visible("#ctxTab") and not pg.is_visible("#ctxDevices") and not pg.is_visible("#ctxHeader"), "favicon-only: tab only")

with open_page(lang="vi") as pg:
    upload(pg); pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(300)
    check(pg.text_content("#ctxHeader [data-i18n='a2.header']").strip() == "Header website", "VI header caption")

with open_page(viewport=(375, 800)) as pg:
    upload(pg); pg.evaluate("applyCurrentCrop()"); pg.click("#tabIcon"); pg.wait_for_function("cropper && cropper.ready"); pg.evaluate("applyCurrentCrop()")
    check(pg.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), "no horizontal scroll at 375px")
