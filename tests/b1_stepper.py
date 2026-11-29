from _helper import *

def states(pg):
    return pg.evaluate("[...document.querySelectorAll('#stepper .step-item')].map(li => li.dataset.state)")

def zip_now(pg):
    pg.evaluate("window.__blob = null; window.saveAs = (b, n) => { window.__blob = b; }")
    pg.evaluate("generateAndDownloadZip()")
    pg.wait_for_function("window.__blob !== null", timeout=30000)
    pg.wait_for_function("!zipBusy")

with open_page() as pg:
    check(states(pg) == ["current", "todo", "todo", "todo"], f"initial: image is current {states(pg)}")
    check(pg.locator("#stepper [aria-current=step]").count() == 1, "exactly one aria-current step")
    check(pg.locator("#stepper .step-btn").evaluate_all("els => els.every(e => e.getBoundingClientRect().height >= 44)"), "steps have a 44px touch height")

    upload(pg)
    check(states(pg) == ["done", "current", "todo", "todo"], f"after upload: crop is current {states(pg)}")
    check(pg.locator("#stepper [data-step=image] .step-dot i.fa-check").count() == 1, "done step shows a check icon")

    pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(300)   # logo crop also suggests the theme
    check(states(pg) == ["done", "done", "done", "current"], f"after logo crop: download is current {states(pg)}")

    zip_now(pg)
    check(states(pg) == ["done", "done", "done", "done"], f"after download all done {states(pg)}")

    pg.click("#tabIcon"); pg.wait_for_function("cropper && cropper.ready"); pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(200)
    check(states(pg)[3] == "current", "a new change makes download current again")
    zip_now(pg)
    pg.evaluate("setIconBg('#123456')"); pg.wait_for_timeout(100)
    check(states(pg)[3] == "current", "changing the app background also re-opens download")

    # clicking a step scrolls to its section
    pg.evaluate("window.scrollTo(0, 0)")
    pg.click("#stepper [data-step=theme] .step-btn")
    SCROLLED = "(() => { const t = document.getElementById('themeCard').getBoundingClientRect().top; const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2; return Math.abs(t) < 40 || (atEnd && t > 0 && t < innerHeight); })()"
    try:
        pg.wait_for_function(SCROLLED, timeout=5000)   # smooth scrolling can be slow on a busy machine
    except Exception:
        pass
    check(pg.evaluate(SCROLLED), "theme step scrolls to the theme card (or as far as the page allows)")
    pg.click("#stepper [data-step=image] .step-btn"); pg.wait_for_timeout(900)
    check(pg.evaluate("document.getElementById('step1Card').getBoundingClientRect().top < 120"), "image step scrolls back up")

    # sticky result column on large screens
    pg.evaluate("window.scrollTo(0, 700)"); pg.wait_for_timeout(300)
    top = pg.evaluate("document.querySelector('main > section:last-child').getBoundingClientRect().top")
    check(0 <= top <= 20, f"result column stays pinned while scrolling ({top:.0f}px from top)")
    check(pg.evaluate("(() => { const r = document.getElementById('downloadBtn').getBoundingClientRect(); return r.bottom <= innerHeight && r.top >= 0; })()"), "download button stays in view while scrolling")
    check(not pg.errors or all("OpenAnalytics" in e for e in pg.errors), f"no page errors {pg.errors}")

with open_page() as pg:
    # manual theme edit alone completes the theme step
    upload(pg)
    pg.fill("#tp-hex-primary", "#2563eb"); pg.wait_for_timeout(100)
    check(states(pg)[2] == "done", "editing the theme marks it done")

with open_page(lang="vi") as pg:
    check(pg.inner_text("#stepper [data-step=image] .step-label").strip() == "Ảnh" and pg.text_content("#stepper [data-step=download] .step-label").strip() == "Tải về", "VI labels")
    check(pg.get_attribute("#stepper [data-step=download] .step-btn", "aria-label") is None, "the button is named by its visible text")

with open_page(viewport=(375, 800)) as pg:
    check(pg.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), "stepper fits at 375px")
    vis = pg.evaluate("[...document.querySelectorAll('#stepper .step-label')].map(e => e.getBoundingClientRect().width > 4)")
    check(vis == [True, False, False, False], f"only the current label shows on mobile {vis}")
    check(pg.evaluate("[...document.querySelectorAll('#stepper .step-label')].every(e => e.textContent.trim().length > 0)"), "hidden labels stay in the DOM for screen readers")
    check(pg.evaluate("getComputedStyle(document.querySelector('main > section:last-child')).position") != "sticky", "result column is not sticky on mobile")
