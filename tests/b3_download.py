from _helper import *

def zip_files(pg):
    pg.evaluate("window.__blob = null; window.saveAs = (b, n) => { window.__blob = b; window.__name = n; }")
    pg.evaluate("generateAndDownloadZip()")
    pg.wait_for_function("window.__blob !== null", timeout=30000)
    return pg.evaluate("""async () => { const z = await JSZip.loadAsync(window.__blob); return Object.values(z.files).filter(f => !f.dir).length; }""")

with open_page() as pg:
    check(pg.locator(".js-download-zip").count() == 1, "exactly one download button")
    check(pg.is_disabled("#downloadBtn"), "disabled before any crop")
    check(pg.is_visible("#zipReason") and "Apply at least one crop" in pg.inner_text("#zipReason"), "reason explains why it is disabled")
    check(pg.inner_text("#zipSummary").strip() == "71 files in the ZIP", f"summary counts all sets: {pg.inner_text('#zipSummary')}")
    pg.uncheck("#platform-android"); pg.uncheck("#platform-ios")
    check(pg.inner_text("#zipSummary").strip() == "36 files in the ZIP", f"summary follows platform ticks: {pg.inner_text('#zipSummary')}")
    pg.uncheck("#platform-web")
    check(pg.inner_text("#zipSummary").strip() == "21 files in the ZIP", "base set only")

    upload(pg); pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(200)
    check(not pg.is_disabled("#downloadBtn") and not pg.is_visible("#zipReason"), "enabled after a crop, reason hidden")

    # the estimate must match the real archive for every combination of sets
    for combo in [(False, False, False), (True, False, False), (False, True, False), (False, False, True), (True, True, True)]:
        for key, on in zip(("android", "ios", "web"), combo):
            pg.set_checked("#platform-" + key, on)
        est = int(pg.inner_text("#zipSummary").split()[0])
        real = zip_files(pg)
        check(est == real, f"estimate {est} == real {real} for sets {combo}")
        pg.wait_for_function("!zipBusy")

    # progress state + toast
    pg.evaluate("window.__blob = null; window.saveAs = (b, n) => { window.__blob = b; window.__name = n; }")
    pg.evaluate("(() => { generateAndDownloadZip(); })()")  # do not await the promise
    check(pg.evaluate("zipBusy") and pg.is_disabled("#downloadBtn") and pg.get_attribute("#downloadBtn", "aria-busy") == "true", "button is busy and disabled while generating")
    check("Preparing" in pg.inner_text("#downloadLabel"), f"busy label: {pg.inner_text('#downloadLabel')}")
    pg.evaluate("(() => { generateAndDownloadZip(); })()")  # second click while busy is ignored
    pg.wait_for_function("!zipBusy", timeout=30000)
    check(pg.inner_text("#downloadLabel").strip() == "Download (.ZIP)" and not pg.is_disabled("#downloadBtn"), "button restored")
    toast = pg.inner_text(".ot-toast-host")
    check("Downloaded my_app_assets.zip" in toast and "files" in toast and ("KB" in toast or "MB" in toast), f"success toast: {toast!r}")
    check(pg.evaluate("window.__name") == "my_app_assets.zip", "file name unchanged")
    check(not pg.errors or all("OpenAnalytics" in e for e in pg.errors), f"no page errors {pg.errors}")

with open_page(lang="vi") as pg:
    check("tệp trong file ZIP" in pg.inner_text("#zipSummary") and "Áp dụng ít nhất" in pg.inner_text("#zipReason"), "VI summary and reason")

with open_page(viewport=(375, 800)) as pg:
    check(pg.evaluate("getComputedStyle(document.getElementById('actionBar')).position") == "fixed", "action bar is fixed on small screens")
    r = pg.evaluate("(() => { const r = document.getElementById('actionBar').getBoundingClientRect(); return [Math.round(r.bottom), innerHeight, Math.round(r.width), innerWidth]; })()")
    check(r[0] == r[1] and r[2] == r[3], f"bar docked to the bottom edge, full width {r}")
    check(pg.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), "no horizontal scroll at 375px")
    # the footer must stay reachable above the bar
    pg.evaluate("window.scrollTo(0, document.body.scrollHeight)")
    foot = pg.evaluate("(() => { const f = document.querySelector('body > footer').getBoundingClientRect(); const b = document.getElementById('actionBar').getBoundingClientRect(); return f.bottom <= innerHeight + 1 && f.top < b.top; })()")
    check(foot, "footer is not hidden behind the bar")

with open_page(viewport=(1400, 900)) as pg:
    check(pg.evaluate("getComputedStyle(document.getElementById('actionBar')).position") == "sticky", "action bar sticks to the bottom of the result column on large screens")
