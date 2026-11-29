from _helper import *

with open_page() as pg:
    upload(pg)
    check(not pg.is_visible("#maskOptions"), "mask icons hidden on Logo tab")
    pg.click("#tabIcon"); pg.wait_for_timeout(500)
    check(pg.is_visible("#maskOptions"), "mask icons visible on App Icon tab")
    check(pg.locator("#maskOptions").evaluate("e => e.previousElementSibling.contains(document.getElementById('aspectSquareBtn'))"), "mask icons sit right after the ratio group")
    check(all(pg.inner_text(f"button[data-mask={m}]").strip() == "" for m in ("none", "ios", "circle", "rounded")), "mask buttons are icon only (no text)")
    check(pg.locator("#maskOptions svg").count() == 4, "four shape icons")
    check(pg.locator(".ag-mask-layer").count() == 0 or pg.locator(".ag-mask-layer").first.is_hidden(), "overlay off by default")

    pg.click("button[data-mask=circle]"); pg.wait_for_timeout(200)
    check(pg.locator("button[data-mask=circle]").get_attribute("aria-pressed") == "true", "circle button aria-pressed")
    shape = pg.locator(".ag-mask-shape")
    check(shape.is_visible(), "overlay visible with circle")
    m = pg.evaluate("""() => { const s=document.querySelector('.ag-mask-shape').getBoundingClientRect();
        const b=document.querySelector('.cropper-crop-box').getBoundingClientRect();
        return {sw:s.width, bw:b.width, cx:s.left+s.width/2, bx:b.left+b.width/2, r:getComputedStyle(document.querySelector('.ag-mask-shape')).borderRadius}; }""")
    check(abs(m["sw"] - m["bw"]) < 2 and abs(m["cx"] - m["bx"]) < 2, f"padding 0: overlay matches crop box {m}")

    pg.evaluate("setPaddingValue(20)"); pg.wait_for_timeout(200)
    w = pg.evaluate("document.querySelector('.ag-mask-shape').getBoundingClientRect().width")
    check(abs(w - m["bw"] / 0.6) < 2, f"padding 20%: overlay grows to crop/0.6 ({w:.1f})")

    pg.click("button[data-mask=ios]"); pg.wait_for_timeout(100)
    r = pg.evaluate("document.querySelector('.ag-mask-shape').style.borderRadius")
    check(r == "22.37%", f"iOS radius {r}")

    pg.click("button[data-mask=none]"); pg.wait_for_timeout(100)
    check(pg.locator(".ag-mask-layer").first.is_hidden(), "Off hides overlay")
    pg.click("button[data-mask=circle]")
    pg.click("#tabFavicon"); pg.wait_for_timeout(500)
    check(not pg.is_visible("#maskOptions") and (pg.locator(".ag-mask-layer").count() == 0 or pg.locator(".ag-mask-layer").first.is_hidden()), "hidden on Favicon tab")
    pg.click("#tabIcon"); pg.wait_for_timeout(500)
    check(pg.locator(".ag-mask-shape").is_visible(), "overlay restored when returning to App Icon")

    # export must be unaffected: applying the crop still yields the full square icon
    pg.evaluate("applyCurrentCrop()")
    check(pg.evaluate("croppedData.iconCanvas.width === croppedData.iconCanvas.height"), "icon canvas still square after apply")
    check(not pg.errors or all("OpenAnalytics" in e for e in pg.errors), f"no page errors {pg.errors}")

with open_page(lang="vi") as pg:
    upload(pg); pg.click("#tabIcon")
    check(pg.get_attribute("#maskOptions [role=group]", "aria-label") == "Xem thử mask" and pg.get_attribute("button[data-mask=circle]", "title") == "Bo tròn", "VI aria-label and tooltips")
