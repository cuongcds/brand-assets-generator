from _helper import *

def hexes(pg):
    return pg.evaluate("Object.fromEntries(THEME_TOKENS.map(t => [t.key, themeValues[t.key]]))")

with open_page() as pg:
    check(pg.evaluate("localStorage.getItem('ba_session')") is None, "nothing saved before any interaction")
    pg.fill("#appName", "Pixel Studio"); pg.fill("#appShortName", "Pixel")
    pg.uncheck("#platform-ios")
    pg.fill("#tp-hex-primary", "#2563eb")
    pg.evaluate("setIconBg('#123456')")
    pg.evaluate("setMaskShape('circle'); squareOptions.icon.padding = 12; squareOptions.icon.aspect = 'free'; bgRemoval.favicon = 'outer'")
    pg.click("#appName")  # any interaction triggers the debounced save
    pg.wait_for_timeout(800)
    saved = pg.evaluate("JSON.parse(localStorage.getItem('ba_session'))")
    check(saved["appName"] == "Pixel Studio" and saved["platforms"]["ios"] is False and saved["theme"]["values"]["primary"] == "#2563eb", "settings saved")
    check("image" not in str(saved).lower() and "data:" not in str(saved), "the image is never stored")

    pg.reload(); pg.wait_for_function("typeof ToolUI !== 'undefined' && typeof Cropper !== 'undefined'"); pg.wait_for_timeout(500)
    check(pg.input_value("#appName") == "Pixel Studio" and pg.input_value("#appShortName") == "Pixel", "names restored")
    check(pg.text_content("#manifest_name") == "Pixel Studio", "manifest preview follows restored name")
    check(not pg.is_checked("#platform-ios") and pg.is_checked("#platform-android") and pg.is_checked("#platform-web"), "platform ticks restored")
    check(pg.evaluate("zipFileCount()") == 21 + 19 + 15, "file count reflects restored ticks")
    check(hexes(pg)["primary"] == "#2563eb" and pg.input_value("#tp-hex-primary") == "#2563eb", "theme restored")
    check(pg.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--color-primary').trim()") == "#2563eb", "theme applied to the page")
    check(pg.evaluate("iconBg") == "#123456" and pg.input_value("#iconBg") == "#123456", "app background restored")
    check(pg.evaluate("maskShape") == "circle" and pg.get_attribute("button[data-mask=circle]", "aria-pressed") == "true", "mask choice restored")
    check(pg.evaluate("squareOptions.icon.padding") == 12 and pg.evaluate("squareOptions.icon.aspect") == "free", "icon crop options restored")
    check(pg.evaluate("bgRemoval.favicon") == "outer" and pg.evaluate("bgRemoval.logo") == "all", "white removal per tab restored")
    check(pg.evaluate("dirty") is False and pg.evaluate("[...document.querySelectorAll('#stepper .step-item')].map(l => l.dataset.state)") == ["current", "todo", "todo", "todo"], "restoring is not an unsaved change; stepper starts fresh")

    # leaving the page: only warn while there is undownloaded work
    prevented = lambda: pg.evaluate("(() => { const e = new Event('beforeunload', { cancelable: true }); window.dispatchEvent(e); return e.defaultPrevented; })()")
    check(prevented() is False, "no leave warning with nothing to lose")
    upload(pg); pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(200)
    check(prevented() is True, "leave warning after cropping")
    pg.evaluate("window.saveAs = () => {}"); pg.evaluate("generateAndDownloadZip()"); pg.wait_for_function("!zipBusy")
    check(prevented() is False, "leave warning cleared after the ZIP is downloaded")

    # clear
    pg.wait_for_timeout(500)
    check(pg.evaluate("localStorage.getItem('ba_session')") is not None, "settings still stored")
    pg.click("#clearSession"); pg.wait_for_function("typeof ToolUI !== 'undefined'"); pg.wait_for_timeout(800)
    check(pg.evaluate("localStorage.getItem('ba_session')") is None, "clear removes the stored settings")
    check(pg.input_value("#appName") == "My App" and pg.is_checked("#platform-ios"), "defaults after clearing")
    check(not pg.errors or all("OpenAnalytics" in e for e in pg.errors), f"no page errors {pg.errors}")

# corrupt data and broken storage must never break the page
with open_page(init_script="localStorage.setItem('ba_session', '{not json')") as pg:
    check(pg.input_value("#appName") == "My App", "corrupt data ignored")
    check(not pg.errors or all("OpenAnalytics" in e for e in pg.errors), f"no page errors with corrupt data {pg.errors}")
with open_page(init_script="localStorage.setItem('ba_session', JSON.stringify({v:1, appName:'X', iconBg:'javascript:alert(1)', maskShape:'<x>', theme:{values:{primary:'red'}}, bgRemoval:{logo:'zzz'}, squareOptions:{icon:{padding:999, aspect:'diag'}}}))") as pg:
    check(pg.input_value("#appName") == "X" and pg.evaluate("iconBg") == "#ffffff" and pg.evaluate("maskShape") == "none", "invalid values fall back to defaults")
    check(pg.evaluate("themeValues.primary") != "red" and pg.evaluate("bgRemoval.logo") == "all" and pg.evaluate("squareOptions.icon.padding") == 0, "invalid theme, removal and padding ignored")
with open_page(init_script="Storage.prototype.setItem = function () { throw new Error('quota'); }; Storage.prototype.getItem = function () { throw new Error('denied'); };") as pg:
    pg.fill("#appName", "No Storage"); pg.wait_for_timeout(700)
    check(pg.input_value("#appName") == "No Storage", "page works without storage")
    check(not pg.errors or all("OpenAnalytics" in e for e in pg.errors), f"no page errors without storage {pg.errors}")

with open_page(lang="vi") as pg:
    check(pg.inner_text("#clearSession").strip() == "Xóa cài đặt đã lưu", "VI footer link")
