import base64
import tempfile
from pathlib import Path
from _helper import *

QUADS = """() => { const c = document.createElement('canvas'); c.width = c.height = 400; const x = c.getContext('2d');
  [['#ff0000', 0, 0], ['#00ff00', 200, 0], ['#0000ff', 0, 200], ['#ffff00', 200, 200]].forEach(([col, px, py]) => { x.fillStyle = col; x.fillRect(px, py, 200, 200); });
  return c.toDataURL('image/png').split(',')[1]; }"""

IDB_GET = """() => new Promise(res => { const r = indexedDB.open('ba_images', 1); r.onupgradeneeded = () => r.result.createObjectStore('source');
  r.onsuccess = () => { const g = r.result.transaction('source').objectStore('source').get('source'); g.onsuccess = () => { r.result.close(); res(g.result ? { size: g.result.blob.size, name: g.result.name, generated: g.result.generated } : null); }; g.onerror = () => res(null); };
  r.onerror = () => res(null); })"""


def boot(pg):
    pg.wait_for_function("typeof ToolUI !== 'undefined' && typeof Cropper !== 'undefined'")


def reload(pg):
    pg.reload(); boot(pg)


def settle(pg, ms=900):
    pg.wait_for_timeout(ms)   # debounced save + IndexedDB write


with open_page() as pg:
    f = Path(tempfile.mkdtemp()) / "quads.png"
    f.write_bytes(base64.b64decode(pg.evaluate(QUADS)))
    size = f.stat().st_size
    check(pg.evaluate(IDB_GET) is None, "nothing stored before an image is loaded")

    upload(pg, str(f)); pg.wait_for_function("cropper && cropper.ready")
    pg.evaluate("cropper.setData({ x: 20, y: 30, width: 300, height: 260 })"); pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(500)
    pg.click("#tabIcon"); pg.wait_for_function("cropper && cropper.ready")
    pg.evaluate("setPaddingValue(10)")
    pg.evaluate("cropper.setData({ x: 40, y: 50, width: 180, height: 180 })"); pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(400)
    pg.click("#tabFavicon"); pg.wait_for_function("cropper && cropper.ready")           # favicon: positioned but not applied
    pg.evaluate("cropper.setData({ x: 100, y: 100, width: 120, height: 120 })")
    pg.fill("#tp-hex-primary", "#2563eb")                                                 # a theme edit made after the crops
    pg.click("#tabIcon"); pg.wait_for_function("cropper && cropper.ready")
    settle(pg)

    rec = pg.evaluate(IDB_GET)
    check(rec and rec["size"] == size and rec["name"] == "quads.png" and rec["generated"] is False, f"the original file is stored as is ({rec})")

    reload(pg)
    pg.wait_for_function("typeof sourceImage !== 'undefined' && sourceImage !== null", timeout=10000); pg.wait_for_function("cropper && cropper.ready")
    pg.wait_for_timeout(800)
    check(pg.is_visible("#cropCard") and not pg.is_visible("#cropEmpty") and "400×400" in pg.text_content("#sourceFacts"), f"image is back after reload: {pg.text_content('#sourceFacts')}")
    check(pg.evaluate("currentMode") == "icon", "the tab that was open is open again")
    check(pg.evaluate("!!croppedData.logoCanvas && !!croppedData.iconCanvas"), "applied logo and app icon are applied again")
    check(pg.evaluate("!rawCroppedCanvas.favicon") and pg.evaluate("appliedModes.favicon") is False, "the unapplied favicon stays unapplied")
    check(pg.evaluate("squareOptions.icon.padding") == 10, "icon padding restored")
    d = pg.evaluate("cropNatural"); icon = pg.evaluate("cropper.getData(true)")
    check(all(abs(icon[k] - v) <= 1 for k, v in {"x": 40, "y": 50, "width": 180, "height": 180}.items()), f"app icon crop is where it was {icon}")
    pg.click("#tabLogo"); pg.wait_for_function("cropper && cropper.ready")
    logo = pg.evaluate("cropper.getData(true)")
    check(all(abs(logo[k] - v) <= 1 for k, v in {"x": 20, "y": 30, "width": 300, "height": 260}.items()), f"logo crop is where it was {logo}")
    pg.click("#tabFavicon"); pg.wait_for_function("cropper && cropper.ready")
    fav = pg.evaluate("cropper.getData(true)")
    check(all(abs(fav[k] - v) <= 1 for k, v in {"x": 100, "y": 100, "width": 120, "height": 120}.items()), f"favicon crop is where it was {fav}")
    check(pg.evaluate("themeValues.primary") == "#2563eb", "the saved theme survives the silent logo apply")
    check(pg.is_visible("#pinPicker") and pg.locator("#pinStage .pin").count() == 3, "palette and pins are back for the restored logo")
    check(pg.evaluate("dirty") is False and pg.evaluate("(() => { const e = new Event('beforeunload', { cancelable: true }); window.dispatchEvent(e); return e.defaultPrevented; })()") is False, "restoring is not an unsaved change")
    check(pg.evaluate("[...document.querySelectorAll('#stepper .step-item')].map(l => l.dataset.state)")[:2] == ["done", "done"], "stepper: image and crop done")
    check(not pg.is_disabled("#downloadBtn"), "download is ready straight away")

    # ---- clear everything
    pg.click("#clearSession"); pg.wait_for_function("typeof ToolUI !== 'undefined'"); pg.wait_for_timeout(1000)
    check(pg.evaluate(IDB_GET) is None and pg.evaluate("localStorage.getItem('ba_session')") is None, "Clear removes the stored image and the settings")
    check(pg.is_visible("#cropEmpty") and pg.evaluate("sourceImage") is None, "nothing is restored after clearing")
    check(not pg.errors or all("OpenAnalytics" in e for e in pg.errors), f"no page errors {pg.errors}")

# a text logo is restored as a generated logo
with open_page() as pg:
    pg.click("#srcTabText"); pg.fill("#textInput", "Zed"); pg.click("#textUseBtn")
    pg.wait_for_function("cropper && cropper.ready"); pg.evaluate("applyCurrentCrop()"); settle(pg)
    check(pg.evaluate(IDB_GET)["generated"] is True, "generated flag stored")
    reload(pg); pg.wait_for_function("typeof sourceImage !== 'undefined' && sourceImage !== null", timeout=10000); pg.wait_for_function("cropper && cropper.ready")
    check(pg.evaluate("sourceGenerated") is True and pg.is_disabled("#removeAllWhite"), "restored text logo keeps white lettering protected")

# bad or missing storage must never break the page
with open_page(init_script="Object.defineProperty(window, 'indexedDB', { get() { throw new Error('blocked'); } });") as pg:
    pg.click("#sampleBtn"); pg.wait_for_function("cropper && cropper.ready"); pg.evaluate("applyCurrentCrop()"); settle(pg)
    check(pg.evaluate("!!croppedData.logoCanvas"), "works without IndexedDB")
    check(not pg.errors or all("OpenAnalytics" in e for e in pg.errors), f"no page errors without IndexedDB {pg.errors}")
with open_page() as pg:
    pg.evaluate("""() => new Promise(res => { const r = indexedDB.open('ba_images', 1); r.onupgradeneeded = () => r.result.createObjectStore('source');
        r.onsuccess = () => { const tx = r.result.transaction('source', 'readwrite'); tx.objectStore('source').put({ blob: 'not a blob' }, 'source'); tx.oncomplete = () => { r.result.close(); res(); }; }; })""")
    pg.evaluate("localStorage.setItem('ba_session', JSON.stringify({ v: 1, hasSource: true, mode: 'icon', crops: { icon: { data: { x: 'a' }, applied: true } } }))")
    reload(pg); pg.wait_for_timeout(1200)
    check(pg.evaluate("sourceImage") is None and pg.is_visible("#cropEmpty"), "a corrupt stored image is ignored")
    big = pg.evaluate("persistSource({ size: 30 * 1024 * 1024 }, {})")
    check(big is None, "files above 25 MB are not stored")
    check(not pg.errors or all("OpenAnalytics" in e for e in pg.errors), f"no page errors with corrupt data {pg.errors}")

with open_page(lang="vi") as pg:
    check(pg.inner_text("#clearSession").strip() == "Xóa dữ liệu đã lưu", "VI footer link")
