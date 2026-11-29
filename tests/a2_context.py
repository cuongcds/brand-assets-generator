from _helper import *

PH_MARK = "svg+xml"

with open_page() as pg:
    check(pg.is_visible("#ctxPreview"), "context preview visible before upload (placeholders)")
    check(pg.get_attribute("#ctx_ios", "src").startswith("data:image/svg"), "placeholder before crop")
    check(not pg.locator("details summary").first.evaluate("e=>e.parentElement.open"), "technical details collapsed")
    upload(pg)
    pg.click("#tabIcon"); pg.wait_for_function("cropper && cropper.ready"); pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(300)
    for i in ["ctx_ios", "ctx_and_circle", "ctx_and_round", "ctx_splash", "ctx_fav"]:
        check(pg.get_attribute("#" + i, "src").startswith("data:image/png"), f"{i} filled after icon crop")
    sz = pg.evaluate("""() => { const i=new Image(); i.src=document.getElementById('ctx_ios').src; return new Promise(r=>i.onload=()=>r([i.width,i.height])); }""")
    check(sz == [192, 192], f"iOS mock source 192x192 {sz}")

    pg.fill("#appName", "Pixel Studio"); pg.fill("#appShortName", "Pixel")
    names = pg.evaluate("[...document.querySelectorAll('.ctx-name')].map(e=>e.textContent)")
    shorts = pg.evaluate("[...document.querySelectorAll('.ctx-short')].map(e=>e.textContent)")
    check(set(names) == {"Pixel Studio"} and set(shorts) == {"Pixel"}, f"names sync {names} {shorts}")

    # live: padding change re-renders the mocks
    before = pg.get_attribute("#ctx_ios", "src")
    pg.evaluate("setPaddingValue(25)")
    pg.wait_for_function("(b) => document.getElementById('ctx_ios').src !== b", arg=before, timeout=5000)
    check(pg.get_attribute("#ctx_ios", "src") != before, "mock updates live with padding")

    # favicon crop drives the tab icon independently
    pg.click("#tabFavicon"); pg.wait_for_function("cropper && cropper.ready"); pg.evaluate("applyCurrentCrop()")
    check(pg.get_attribute("#ctx_fav", "src").startswith("data:image/png"), "favicon crop updates tab icon")

    # technical previews still work while collapsed
    check(pg.get_attribute("#preview_icon", "src").startswith("data:image/png"), "file previews still populated")
    pg.locator("#ctxPreview").screenshot(path=str(ROOT / "tests" / "_a2.png"))
    check(not pg.errors or all("OpenAnalytics" in e for e in pg.errors), f"no page errors {pg.errors}")

with open_page(lang="vi") as pg:
    check(pg.text_content("#ctxPreview > div:first-child").strip() == "Xem trước trong ngữ cảnh thật", "VI title")
with open_page(viewport=(375, 800)) as pg:
    upload(pg)
    check(pg.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), "no horizontal scroll at 375px")
