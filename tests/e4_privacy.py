from _helper import *

with open_page() as pg:
    check(pg.is_visible("#privacyNote") and "never uploaded" in pg.inner_text("#privacyNote"), "privacy line visible under the drop zone")
    check(pg.locator("#privacyNote i.fa-lock").count() == 1, "has a lock icon")
    order = pg.evaluate("(() => { const d = document.getElementById('dropZone').getBoundingClientRect(); const n = document.getElementById('privacyNote').getBoundingClientRect(); return n.top >= d.bottom; })()")
    check(order, "sits below the drop zone")
    sizes = pg.evaluate("(() => { const n = getComputedStyle(document.querySelector('#privacyNote')).fontSize; const ref = getComputedStyle(document.querySelector('#dropZone .text-xs')).fontSize; return [n, ref]; })()")
    check(sizes[0] == sizes[1], f"uses an existing font size {sizes}")
    upload(pg)
    check(not pg.is_visible("#privacyNote"), "hides together with the drop zone after loading an image")
with open_page(lang="vi") as pg:
    check("không tải lên máy chủ" in pg.text_content("#privacyNote"), "VI text")
