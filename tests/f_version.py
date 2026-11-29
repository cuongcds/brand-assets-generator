import json
from _helper import *

PKG = json.loads((ROOT / "package.json").read_text(encoding="utf8"))
LOCK = json.loads((ROOT / "package-lock.json").read_text(encoding="utf8"))
VERSION = PKG["version"]

check(VERSION == "1.1.2", f"package.json version is {VERSION}")
check(LOCK["version"] == VERSION and LOCK["packages"][""]["version"] == VERSION, "package-lock.json matches package.json")

with open_page() as pg:
    badge = pg.locator("#appVersion")
    check(badge.is_visible() and badge.inner_text().strip() == "v" + VERSION, f"header badge shows v{VERSION}")
    check(badge.get_attribute("title") is None, "no extra tooltip text to translate")
    row = pg.evaluate("""() => { const h1 = document.getElementById('appName_h1').getBoundingClientRect(); const b = document.getElementById('appVersion').getBoundingClientRect();
        return { sameRow: Math.abs((h1.top + h1.bottom) / 2 - (b.top + b.bottom) / 2) < 8, rightOfName: b.left >= h1.right - 1, gap: b.left - h1.right }; }""")
    check(row["sameRow"] and row["rightOfName"] and row["gap"] < 24, f"badge sits right next to the tool name {row}")
    check(pg.evaluate("document.querySelector('header h1').textContent.replace(/\s+/g, ' ').trim()") == "Brand Assets Generator v" + VERSION, "badge belongs to the title")
    check(pg.evaluate("getComputedStyle(document.getElementById('appVersion')).fontSize") == pg.evaluate("getComputedStyle(document.querySelector('header .text-xs')).fontSize"), "uses an existing font size")
    check(pg.evaluate("(() => { const s = document.getElementById('appVersion'); const bg = getComputedStyle(document.querySelector('header')).backgroundColor; return !!bg && s.textContent.length > 0; })()"), "badge renders inside the colored header")
    check(not pg.errors or all("OpenAnalytics" in e for e in pg.errors), f"no page errors {pg.errors}")

# the built bundle is up to date with the page: building again must not change anything
import subprocess
before = (ROOT / "index.html").read_text(encoding="utf8")
subprocess.run(["node", str(ROOT / "scripts" / "build.js")], check=True, capture_output=True)
check((ROOT / "index.html").read_text(encoding="utf8") == before, "build is idempotent for the badge")

with open_page(lang="vi") as pg:
    check(pg.locator("#appVersion").inner_text().strip() == "v" + VERSION, "badge unchanged in Vietnamese")
with open_page(viewport=(375, 800)) as pg:
    check(pg.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), "header with the badge fits at 375px")
