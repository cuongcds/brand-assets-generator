"""Remove-all-white-areas is a per-tab option (logo / app icon / favicon), checked by default."""
import base64
import tempfile
from pathlib import Path
from _helper import *

# center pixel of a processed source: alpha 0 = the enclosed white hole was removed, 255 = kept
CENTER_ALPHA = """async (mode) => {
  const img = new Image(); img.src = processedUrlFor(mode); await img.decode();
  const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
  const x = c.getContext('2d'); x.drawImage(img, 0, 0);
  return x.getImageData(img.width >> 1, img.height >> 1, 1, 1).data[3];
}"""

with open_page() as pg:
    data = pg.evaluate("""() => { const c = document.createElement('canvas'); c.width = c.height = 200;
        const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 200, 200);
        x.fillStyle = '#e11d48'; x.beginPath(); x.arc(100, 100, 80, 0, 7); x.fill();
        x.fillStyle = '#fff'; x.beginPath(); x.arc(100, 100, 35, 0, 7); x.fill();
        return c.toDataURL('image/png').split(',')[1]; }""")
    ring = Path(tempfile.mkdtemp()) / "ring.png"
    ring.write_bytes(base64.b64decode(data))
    upload(pg, str(ring))

    # --- placement: in the action row, right after Reset
    row = pg.locator("#removeAllWhite").evaluate("""e => { const l = e.closest('label'); const prev = l.previousElementSibling;
        return { prev: prev.textContent.trim(), inActions: !!l.closest('.border-t'), inHeader: !!l.closest('h2, .ml-auto') }; }""")
    check(row["prev"] == "Reset" and row["inActions"] and not row["inHeader"], f"checkbox sits next to Reset in the action row {row}")

    # --- default: checked on every tab, nothing removed differently
    for tab, mode in (("#tabLogo", "logo"), ("#tabIcon", "icon"), ("#tabFavicon", "favicon")):
        pg.click(tab); pg.wait_for_function("cropper && cropper.ready")
        check(pg.is_checked("#removeAllWhite"), f"{mode}: checked by default")
        check(pg.evaluate(CENTER_ALPHA, mode) == 0, f"{mode}: enclosed white removed by default")

    # --- toggling keeps the crop box, zoom and rotation
    pg.click("#tabIcon"); pg.wait_for_function("cropper && cropper.ready")
    pg.evaluate("cropper.setCropBoxData({ left: 120, top: 90, width: 110, height: 110 })")
    pg.evaluate("cropper.zoomTo(1.3)"); pg.evaluate("cropper.rotate(90)"); pg.wait_for_timeout(200)
    snap = "(() => ({ box: cropper.getCropBoxData(), img: cropper.getImageData().rotate, canvas: cropper.getCanvasData().width, nat: cropper.getData() }))()"
    before = pg.evaluate(snap)
    pg.uncheck("#removeAllWhite"); pg.wait_for_function("cropper && cropper.ready"); pg.wait_for_timeout(400)
    after = pg.evaluate(snap)
    same = lambda a, b: abs(a - b) < 1.5
    check(all(same(before["box"][k], after["box"][k]) for k in ("left", "top", "width", "height")), f"crop box unchanged {before['box']} -> {after['box']}")
    check(before["img"] == after["img"] and same(before["canvas"], after["canvas"]), "rotation and zoom unchanged")
    check(all(same(before["nat"][k], after["nat"][k]) for k in ("x", "y", "width", "height")), "crop area in image pixels unchanged")
    pg.check("#removeAllWhite"); pg.wait_for_function("cropper && cropper.ready"); pg.wait_for_timeout(400)
    again = pg.evaluate(snap)
    check(all(same(before["box"][k], again["box"][k]) for k in ("left", "top", "width", "height")), "still unchanged after checking again")
    pg.evaluate("cropper.rotate(-90)")

    # --- uncheck on App Icon only
    pg.click("#tabIcon"); pg.wait_for_function("cropper && cropper.ready")
    pg.uncheck("#removeAllWhite"); pg.wait_for_function("cropper && cropper.ready"); pg.wait_for_timeout(300)
    check(pg.evaluate("bgRemoval.icon") == "outer" and pg.evaluate("bgRemoval.logo") == "all" and pg.evaluate("bgRemoval.favicon") == "all", "only the icon tab switched to outer-only")
    check(pg.evaluate(CENTER_ALPHA, "icon") == 255, "icon: enclosed white kept")
    check(pg.evaluate(CENTER_ALPHA, "logo") == 0 and pg.evaluate(CENTER_ALPHA, "favicon") == 0, "logo and favicon still remove it")

    # --- the cropper really shows each tab's own version, and the checkbox follows the tab
    icon_src = pg.evaluate("cropperImageURL")
    pg.click("#tabLogo"); pg.wait_for_function("cropper && cropper.ready")
    check(pg.is_checked("#removeAllWhite"), "logo tab shows checked again")
    check(pg.evaluate("cropperImageURL") != icon_src and pg.evaluate("cropperImageURL") == pg.evaluate("processedUrlFor('logo')"), "logo tab loads its own processed image")
    pg.click("#tabIcon"); pg.wait_for_function("cropper && cropper.ready")
    check(not pg.is_checked("#removeAllWhite") and pg.evaluate("cropperImageURL") == icon_src, "icon tab keeps its unchecked state and image")

    # --- applied crops follow their own tab
    pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(200)
    def center_alpha_of(canvas_expr):
        return pg.evaluate("(() => { const c = %s; return c.getContext('2d').getImageData(c.width >> 1, c.height >> 1, 1, 1).data[3]; })()" % canvas_expr)
    check(center_alpha_of("croppedData.iconCanvas") == 255, "applied app icon keeps the white hole")
    pg.click("#tabLogo"); pg.wait_for_function("cropper && cropper.ready"); pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(200)
    check(center_alpha_of("croppedData.logoCanvas") == 0, "applied logo has the hole removed")

    # --- a new upload keeps the per-tab choices
    pg.set_input_files("#imageInput", str(ring)); pg.wait_for_timeout(1000)
    pg.click("#tabIcon"); pg.wait_for_function("cropper && cropper.ready")
    check(not pg.is_checked("#removeAllWhite") and pg.evaluate("bgRemoval.icon") == "outer", "choices survive a new upload")
    check(not pg.errors or all("OpenAnalytics" in e for e in pg.errors), f"no page errors {pg.errors}")
