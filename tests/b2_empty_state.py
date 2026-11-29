from _helper import *

with open_page() as pg:
    check(pg.is_visible("#cropEmpty") and not pg.is_visible("#cropCard"), "empty crop placeholder before upload")
    check("Upload an image to start cropping" in pg.inner_text("#cropEmpty"), "placeholder text")
    check(pg.is_visible("#themeCard") and pg.is_visible("#ctxPreview"), "theme and previews are visible too")
    before = pg.evaluate("document.querySelector('main').getBoundingClientRect().height")
    pg.click("#sampleBtn")
    pg.wait_for_selector("#cropCard:not(.hidden) .cropper-crop-box", state="attached")
    pg.wait_for_function("cropper && cropper.ready")
    check(not pg.is_visible("#cropEmpty") and pg.is_visible("#cropCard"), "sample image swaps placeholder for the cropper")
    check(not pg.is_visible("#sampleRow") and not pg.is_visible("#dropZone"), "sample button and drop zone hide after loading")
    check("512×512" in pg.inner_text("#sourceFacts"), f"sample is analysed: {pg.inner_text('#sourceFacts')}")
    pg.evaluate("applyCurrentCrop()")
    check(pg.evaluate("!!croppedData.logoCanvas"), "sample can be cropped and applied")
    check(not pg.errors or all("OpenAnalytics" in e for e in pg.errors), f"no page errors {pg.errors}")

with open_page(lang="vi") as pg:
    check("Tải ảnh lên để bắt đầu cắt" in pg.inner_text("#cropEmpty") and pg.inner_text("#sampleBtn").strip() == "Dùng ảnh mẫu", "VI strings")

with open_page(viewport=(375, 800)) as pg:
    check(pg.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), "empty state fits at 375px")
