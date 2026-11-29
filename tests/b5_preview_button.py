from _helper import *

with open_page() as pg:
    row = pg.evaluate("""() => { const b = document.getElementById('previewSiteBtn').getBoundingClientRect();
        const h = document.querySelector('#resultCard h2').getBoundingClientRect();
        const card = document.getElementById('resultCard').getBoundingClientRect();
        return { sameRow: Math.abs((b.top + b.bottom) / 2 - (h.top + h.bottom) / 2) < 6, rightGap: card.right - b.right, leftOfH2: b.left > h.right }; }""")
    check(row["sameRow"] and row["leftOfH2"], f"button sits on the Result Preview row {row}")
    check(row["rightGap"] < 16, f"button is right aligned ({row['rightGap']:.0f}px from the card edge)")
    check(pg.inner_text("#previewSiteBtn").strip() == "Preview website", "label")
    check(not pg.is_visible("#themePreviewModal"), "modal closed before click")
    pg.click("#previewSiteBtn"); pg.wait_for_timeout(300)
    check(pg.is_visible("#themePreviewModal") and pg.evaluate("document.body.classList.contains('overflow-hidden')"), "click opens the live website preview")
    pg.keyboard.press("Escape"); pg.wait_for_timeout(200)
    check(not pg.is_visible("#themePreviewModal"), "Escape closes it")
    check(not pg.errors or all("OpenAnalytics" in e for e in pg.errors), f"no page errors {pg.errors}")
with open_page(lang="vi") as pg:
    check(pg.inner_text("#previewSiteBtn").strip() == "Xem thử website", "VI label")
with open_page(viewport=(375, 800)) as pg:
    check(pg.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), "no horizontal scroll at 375px")
    check(pg.evaluate("(() => { const b = document.getElementById('previewSiteBtn').getBoundingClientRect(); return b.right <= innerWidth && b.height >= 28; })()"), "button fits on mobile")
