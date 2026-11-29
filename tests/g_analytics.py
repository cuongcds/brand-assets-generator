"""New features report usage through data-track (clicks) and OpenAnalytics.track (other events). Labels never carry user content."""
from urllib.parse import parse_qs
from playwright.sync_api import sync_playwright
from _helper import ROOT, URL, IMAGE, check

LABELS_BY_ELEMENT = {
    "button[data-mask=none]": "app_asset_mask_none", "button[data-mask=ios]": "app_asset_mask_ios",
    "button[data-mask=circle]": "app_asset_mask_circle", "button[data-mask=rounded]": "app_asset_mask_rounded",
    "#sampleBtn": "app_asset_use_sample", 
    "[data-copy=headSnippet]": "app_asset_copy_head_snippet",
    "[data-copy=manifestJson]": "app_asset_copy_manifest", "[data-preset=min]": "app_asset_preset_min",
    "[data-preset=full]": "app_asset_preset_full", "#previewSiteBtn": "app_asset_preview_site", "#adMono": "app_asset_adaptive_mono",
    "#adFgReset": "app_asset_adaptive_fg_reset", "button[data-bg=color]": "app_asset_adaptive_bg_color", "button[data-bg=image]": "app_asset_adaptive_bg_image",
    "#clearSession": "app_asset_clear_data", "button[onclick='applyCurrentCrop()']": "app_asset_apply_crop",
    "button[onclick='changeThemeStyle()']": "app_asset_change_style", "#downloadBtn": "app_asset_download",
}

with sync_playwright() as p:
    browser = p.chromium.launch()
    ctx = browser.new_context(viewport={"width": 1400, "height": 900}, permissions=["clipboard-read", "clipboard-write"])
    pg = ctx.new_page()
    sent = []

    def capture(route):
        body = route.request.post_data or ""
        sent.append({k: v[0] for k, v in parse_qs(body).items()})
        route.fulfill(status=204, body="")

    pg.route("**/analytics/track", capture)
    pg.route("**/googletagmanager.com/**", lambda r: r.abort())
    pg.goto(URL)
    pg.wait_for_function("typeof OpenAnalytics !== 'undefined' && typeof ToolUI !== 'undefined' && typeof Cropper !== 'undefined'")
    labels = lambda: [e.get("label") for e in sent if e.get("event_type") == "click"]

    # ---- markup: every instrumented control carries its label
    missing = [sel for sel, lab in LABELS_BY_ELEMENT.items() if pg.get_attribute(sel, "data-track") != lab]
    check(not missing, f"all {len(LABELS_BY_ELEMENT)} instrumented controls have the expected data-track: {missing}")
    check(all(l.startswith("app_asset_") for l in LABELS_BY_ELEMENT.values()), "labels follow the app_asset_ naming used so far")

    # ---- real clicks reach the endpoint through the library
    pg.click("#sampleBtn"); pg.wait_for_function("cropper && cropper.ready")
    pg.click("#tabIcon"); pg.wait_for_function("cropper && cropper.ready")
    pg.click("button[data-mask=circle]"); pg.wait_for_timeout(300)
    check("app_asset_use_sample" in labels() and "app_asset_mask_circle" in labels(), f"clicks are reported: {labels()}")
    check(all(e.get("domain") == "127.0.0.1" for e in sent), "events carry the page domain")

    pg.click("button[onclick='applyCurrentCrop()']"); pg.click("#tabLogo"); pg.wait_for_function("cropper && cropper.ready"); pg.click("button[onclick='applyCurrentCrop()']"); pg.wait_for_timeout(700)
    pg.fill("#appName", "Secret Project Name")
    pg.evaluate("document.getElementById('webSetup').closest('details').open = true")
    pg.click("[data-copy=headSnippet]"); pg.wait_for_timeout(200)
    check("app_asset_copy_head_snippet" in labels(), "copying the snippet is reported")

    # ---- generated controls
    pg.evaluate("document.getElementById('pinRows').scrollIntoView({ block: 'center' })")
    pg.click("#pinRows [data-role=primary] .pin-lock"); pg.wait_for_timeout(200)
    pg.click("#pinRows [data-role=primary] .pin-hex"); pg.wait_for_timeout(200)
    check("app_asset_lock_color" in labels() and "app_asset_copy_hex" in labels(), "lock and copy-hex buttons made by the pin picker are reported")

    # pin drag end
    pg.evaluate("document.getElementById('pinStage').scrollIntoView({ block: 'center' })"); pg.wait_for_timeout(150)
    b = pg.locator("#pinStage .pin[data-role=accent]").bounding_box()
    pg.mouse.move(b["x"] + b["width"] / 2, b["y"] + b["height"] / 2); pg.mouse.down(); pg.mouse.move(b["x"] + 30, b["y"] + 10, steps=4); pg.mouse.up(); pg.wait_for_timeout(300)
    check("app_asset_pin_accent" in labels(), "finishing a pin drag is reported once")
    check(labels().count("app_asset_pin_accent") == 1, "one event per drag, not per mouse move")

    # contrast fix button
    pg.evaluate("document.getElementById('contrastDetails').open = true; setThemeValue('text', '#cccccc')")
    pg.click("#contrastList li button"); pg.wait_for_timeout(300)
    check("app_asset_contrast_fix" in labels(), "contrast Fix is reported")

    # download
    pg.evaluate("window.saveAs = () => {}")
    pg.click("#downloadBtn"); pg.wait_for_function("!zipBusy", timeout=30000); pg.wait_for_timeout(300)
    check("app_asset_download" in labels(), "download is reported")

    # ---- privacy: nothing the person typed or loaded ends up in an event
    flat = " ".join(str(v) for e in sent for v in e.values()).lower()
    check("secret project name" not in flat and "sample.png" not in flat and "icon-512" not in flat, "no user content in analytics events")
    check(all(set(e) <= {"event_type", "domain", "path", "referrer", "label"} for e in sent), "only the standard fields are sent")

    # ---- non-click events: source warnings and a restored session
    pg.evaluate("(() => { window.__sent = []; OpenAnalytics.track = (t, p) => window.__sent.push([t, p.label]); })()")
    pg.evaluate("renderSourceCheck(analyzeSource({ width: 300, height: 200, svg: false, transparent: true }))")
    got = pg.evaluate("window.__sent")
    check(["click", "app_asset_source_low_resolution_shown"] in got and ["click", "app_asset_source_not_square_shown"] in got, f"visible source warnings are reported: {got}")
    pg.evaluate("window.__sent = []; renderSourceCheck(analyzeSource({ width: 1024, height: 1024, svg: false, transparent: true }))")
    check(pg.evaluate("window.__sent") == [], "a clean image reports nothing")
    pg.evaluate("track('session_restored')")
    check(["click", "app_asset_session_restored"] in pg.evaluate("window.__sent"), "track() prefixes labels")

    # broken analytics must never break the app
    pg.evaluate("(() => { OpenAnalytics.track = () => { throw new Error('boom'); }; })()")
    pg.evaluate("track('anything')")
    pg.evaluate("(() => { window.OpenAnalytics = undefined; })()")
    pg.evaluate("track('anything')")
    check(True, "track() swallows analytics failures")
    browser.close()
