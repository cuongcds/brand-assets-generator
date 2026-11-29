from _helper import *

with open_page() as pg:
    # --- math
    r = pg.evaluate("contrastRatio('#000000', '#ffffff')")
    check(abs(r - 21) < 0.01, f"black/white = 21 ({r})")
    check(abs(pg.evaluate("contrastRatio('#777777', '#ffffff')") - 4.48) < 0.02, "#777 on white ~4.48")
    check([pg.evaluate(f"contrastLevel({v})") for v in (7, 4.5, 3, 2.9)] == ["aaa", "aa", "aa_large", "fail"], "level thresholds")
    check(pg.evaluate("inkOn('#4f46e5')") == "#ffffff" and pg.evaluate("inkOn('#fde047')") == "#000000", "ink rule matches css (dark fill -> white, light fill -> black)")

    # --- collapsed by default, badge reports status
    check(not pg.evaluate("document.getElementById('contrastDetails').open"), "contrast collapsed by default")
    check(not pg.is_visible("#contrastList"), "list hidden while collapsed")
    check(pg.get_attribute("#contrastBadge", "data-issues") == "0" and "Passing" in pg.inner_text("#contrastBadge"), "default theme: badge says Passing")
    pg.evaluate("setThemeValue('primary', '#dd4814'); setThemeValue('muted-foreground', '#64748b')")  # the previous defaults
    check(pg.get_attribute("#contrastBadge", "data-issues") == "2", f"badge counts issues: {pg.inner_text('#contrastBadge')}")
    check("2 to fix" in pg.inner_text("#contrastBadge"), "warning text shown")
    check(pg.locator("#contrastDetails summary .ag-chev").is_visible(), "summary has a chevron icon")
    pg.click("#contrastDetails summary"); pg.wait_for_timeout(250)
    check(pg.is_visible("#contrastList"), "expands on click")
    check(pg.locator("#contrastDetails summary .ag-chev").evaluate("e => getComputedStyle(e).transform") != "none", "chevron rotates when open")

    # --- the list folds away once the last issue is fixed
    pg.evaluate("setThemeValue('text', '#bbbbbb')"); pg.wait_for_timeout(100)
    n = int(pg.get_attribute("#contrastBadge", "data-issues"))
    check(n >= 3 and pg.evaluate("document.getElementById('contrastDetails').open"), f"still open while {n} issues remain")
    for _ in range(12):
        btns = pg.locator("#contrastList li button")
        if btns.count() == 0:
            break
        btns.first.click(); pg.wait_for_timeout(120)
        if int(pg.get_attribute("#contrastBadge", "data-issues")) > 0:
            check(pg.evaluate("document.getElementById('contrastDetails').open"), "stays open while issues remain")
    check(pg.get_attribute("#contrastBadge", "data-issues") == "0", "all issues fixed one by one")
    check(not pg.evaluate("document.getElementById('contrastDetails').open"), "list collapsed after the last fix")
    pg.evaluate("document.getElementById('contrastDetails').open = true")

    # --- list renders with a badge per pair
    n = pg.locator("#contrastList li").count()
    check(n == 7, f"7 pairs rendered ({n})")
    check(pg.locator("#contrastList li i.fa-solid").count() >= 7, "badges carry an icon (not color only)")

    # --- failing pair gets a Fix button and Fix reaches AA
    pg.evaluate("setThemeValue('text', '#bbbbbb')"); pg.wait_for_timeout(100)
    li = pg.locator("#contrastList li[data-pair=text_surface]")
    check(li.get_attribute("data-level") == "fail", "light gray text on white fails")
    check(li.locator("button").count() == 1, "Fix button shown for failing pair")
    li.locator("button").click(); pg.wait_for_timeout(200)
    check(pg.evaluate("contrastRatio(themeValues.text, themeValues.surface)") >= 4.5, "Fix reaches >= 4.5:1")
    check(pg.locator("#contrastList li[data-pair=text_surface] button").count() == 0, "no Fix button once passing")
    check(pg.input_value("#tp-hex-text") == pg.evaluate("themeValues.text"), "hex input follows the fix")

    # --- fill pair: mid-tone primary fails with white ink, Fix darkens it
    pg.evaluate("setThemeValue('primary', '#808080')"); pg.wait_for_timeout(100)
    lv = pg.locator("#contrastList li[data-pair=on_primary]").get_attribute("data-level")
    check(lv in ("fail", "aa_large"), f"mid gray primary fails with auto ink ({lv})")
    pg.evaluate("document.getElementById('contrastDetails').open = true")  # the earlier fix folded it away
    pg.locator("#contrastList li[data-pair=on_primary] button").click(); pg.wait_for_timeout(200)
    check(pg.evaluate("contrastRatio(inkOn(themeValues.primary), themeValues.primary)") >= 4.5, f"primary pair reaches AA (was {lv})")

    # --- every built-in style: report, 'High contrast' style must pass text pairs
    pg.evaluate("applyThemeStyle(7)"); pg.wait_for_timeout(200)
    check(pg.get_attribute("#contrastBadge", "data-issues") == "0" and "Passing" in pg.inner_text("#contrastBadge"), "badge turns OK when everything passes")
    for pid in ("text_bg", "text_surface", "muted_surface"):
        check(pg.locator(f"#contrastList li[data-pair={pid}]").get_attribute("data-level") in ("aa", "aaa"), f"High contrast style passes {pid}")

    # --- dark preview
    pg.evaluate("openThemePreview()"); pg.wait_for_timeout(200)
    light_bg = pg.evaluate("getComputedStyle(document.querySelector('#tpScroll > div:nth-child(2)')).backgroundColor")
    pg.click("#tpDarkBtn"); pg.wait_for_timeout(200)
    check(pg.get_attribute("#tpDarkBtn", "aria-pressed") == "true", "dark button pressed")
    dark_bg = pg.evaluate("getComputedStyle(document.querySelector('#tpScroll > div:nth-child(2)')).backgroundColor")
    check(light_bg != dark_bg, f"preview background changes {light_bg} -> {dark_bg}")
    lum = pg.evaluate(r"""() => { const [r,g,b] = getComputedStyle(document.querySelector('#tpScroll > div:nth-child(2)')).backgroundColor.match(/\d+/g).map(Number); return (r+g+b)/3; }""")
    check(lum < 60, f"dark background is dark ({lum:.0f})")
    check(pg.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--color-bg').trim() === themeValues.bg"), "page tokens untouched by dark preview")
    pg.locator("#tpScroll").screenshot(path=str(ROOT / "tests" / "_a5_dark.png"))
    pg.click("#tpDarkBtn"); pg.wait_for_timeout(100)
    check(pg.evaluate("document.getElementById('tpScroll').style.getPropertyValue('--color-bg')") == "", "light restores tokens")
    check(not pg.errors or all("OpenAnalytics" in e for e in pg.errors), f"no page errors {pg.errors}")

    pg.evaluate("closeThemePreview()")
    pg.locator("#themeCard").screenshot(path=str(ROOT / "tests" / "_a5_card.png"))

with open_page(lang="vi") as pg:
    check(pg.text_content("#contrastList li >> nth=0").find("Chữ trên nền trang") >= 0, "VI pair label")
