"""The written guides must match the product: images exist and are used, anchors resolve, numbers are real."""
import json
import re
from _helper import *

GUIDE_DIR = ROOT / "guide"
IMAGES = sorted(p.name for p in (GUIDE_DIR / "images").glob("*.png"))
HTML = (GUIDE_DIR / "index.html").read_text(encoding="utf8")
MD = (GUIDE_DIR / "HUONG-DAN.md").read_text(encoding="utf8")
SHORT = (ROOT / "GUIDE.md").read_text(encoding="utf8")
README = (ROOT / "README.md").read_text(encoding="utf8")
MAIN = (ROOT / "src" / "main.js").read_text(encoding="utf8")

# ---- images
check(len(IMAGES) == 13, f"13 screenshots in guide/images ({len(IMAGES)})")
missing_html = [i for i in IMAGES if f"images/{i}" not in HTML]
missing_md = [i for i in IMAGES if f"images/{i}" not in MD]
check(not missing_html, f"every screenshot is used in guide/index.html: {missing_html}")
check(not missing_md, f"every screenshot is used in HUONG-DAN.md: {missing_md}")
dead = [m for m in re.findall(r"(?<![/\w])images/(\d\d-[\w\-]+\.png)", HTML + MD) if m not in IMAGES]
check(not dead, f"no references to missing screenshots: {dead}")

# ---- structure
ids = set(re.findall(r'\bid="([^"]+)"', HTML))
toc = re.findall(r'href="#([^"]+)"', HTML)
check(not [t for t in toc if t not in ids], f"all in-page links resolve in guide/index.html: {[t for t in toc if t not in ids]}")
steps = re.findall(r'<h2 id="step-(\d+)"', HTML)
check(steps == [str(i) for i in range(1, len(steps) + 1)] and len(steps) == 8, f"steps are numbered 1..8 in order: {steps}")
check(len(re.findall(r"^## Bước \d+\.", MD, re.M)) == 8, "HUONG-DAN.md has the same 8 steps")
md_anchors = re.findall(r"\]\(#([^)]+)\)", MD)
headings = [re.sub(r"[^\w\- ]", "", h.lower()).strip().replace(" ", "-") for h in re.findall(r"^#{2,3} (.+)$", MD, re.M)]
check(all(a in headings for a in md_anchors), f"Markdown table of contents matches headings: {[a for a in md_anchors if a not in headings]}")

ld = re.search(r'<script type="application/ld\+json">(.*?)</script>', HTML, re.S)
data = json.loads(ld.group(1))
check(data["@type"] == "HowTo" and len(data["step"]) >= 8, f"JSON-LD HowTo is valid with {len(data['step'])} steps")

# ---- numbers and labels quoted in the text are the product's real ones
def const(name):
    return int(re.search(name + r"\s*=\s*(\d+)", MAIN).group(1))

base = const("ZIP_BASE_FILES")
sets = {k: int(v) for k, v in re.findall(r"(android|ios|web):\s*(\d+)", re.search(r"ZIP_PLATFORM_FILES = \{([^}]*)\}", MAIN).group(1))}
full = base + sum(sets.values())
for name, text in (("guide/index.html", HTML), ("HUONG-DAN.md", MD), ("GUIDE.md", SHORT)):
    check(str(full) in text, f"{name} states the real full ZIP size ({full} files)")
for k, v in sets.items():
    check(f"+{v}" in HTML and f"+{v}" in MD, f"per-set count +{v} ({k}) is documented")
check("README-head-snippet.txt" in HTML and "README-head-snippet.txt" in MD and "README-head-snippet.txt" in SHORT, "the snippet file shipped in the ZIP is documented")
check(json.loads((ROOT / "package.json").read_text())["version"] in SHORT, "GUIDE.md quotes the current version")
snippet = ['rel="manifest" href="/site.webmanifest"', 'sizes="180x180" href="/images/apple-touch-icon.png"', 'name="theme-color"']
check(all(s in HTML and s in MD for s in snippet), "the <head> snippet in the guides is the real one")

# ---- release notes: one v1.1.2 entry in English and Vietnamese, same screenshots, all of them present
RN_EN = (ROOT / "RELEASE_NOTES.md").read_text(encoding="utf8")
RN_VI = (ROOT / "RELEASE_NOTES.vi.md").read_text(encoding="utf8")
for name, text in (("RELEASE_NOTES.md", RN_EN), ("RELEASE_NOTES.vi.md", RN_VI)):
    versions = re.findall(r"^## v([\d.]+)", text, re.M)
    check(versions == ["1.1.2", "1.0.0"], f"{name} has a single v1.1.2 entry above v1.0.0: {versions}")
    shots = re.findall(r"\]\((docs/releases/v1\.1\.2/[\w\-]+\.png)\)", text)
    check(len(shots) == 3 and all((ROOT / s).exists() for s in shots), f"{name} embeds 3 existing screenshots")
    check("Text / Emoji" not in text and "emoji" not in text.lower() and "Chữ / Emoji" not in text, f"{name} does not mention the removed text / emoji logo")
check(re.findall(r"\]\((docs/releases[^)]+)\)", RN_EN) == re.findall(r"\]\((docs/releases[^)]+)\)", RN_VI), "both languages show the same screenshots in the same order")
check("RELEASE_NOTES.vi.md" in RN_EN and "RELEASE_NOTES.md" in RN_VI, "the two files link to each other")
pkg = json.loads((ROOT / "package.json").read_text())["version"]
check(pkg == "1.1.2", f"package.json is {pkg}, the version the notes describe")
for n in ("+19", "+23", "+24", "+28", "72"):
    check(n in RN_EN and n in RN_VI, f"both notes state {n}")

# README structure block lists real things
block = re.search(r"## Project structure\s+```\n(.*?)```", README, re.S).group(1)
paths = [l.split()[0].rstrip("/") for l in block.splitlines() if l and not l.startswith(" ")]
check(all((ROOT / p).exists() for p in paths), f"README project structure lists real paths: {[p for p in paths if not (ROOT / p).exists()]}")
check(all((ROOT / "src" / f"{m}.js").exists() for m in ("main", "i18n", "theme-picker", "platform-icons", "preview-export", "session", "brand-pages")), "src modules named in README exist")

# ---- the guide page itself
with open_page() as pg:
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto("http://127.0.0.1:8765/guide/index.html"); pg.wait_for_timeout(800)
    pg.evaluate("document.querySelectorAll('img[loading=lazy]').forEach(i => { i.loading = 'eager'; })"); pg.wait_for_timeout(1500)
    broken = pg.evaluate("[...document.images].filter(i => i.getAttribute('src') && (!i.complete || i.naturalWidth === 0)).map(i => i.getAttribute('src'))")
    check(not broken, f"every image on the guide page loads: {broken}")
    check(pg.evaluate("document.querySelectorAll('figure img').length") >= 13, "13 figures on the page")
    check(all(pg.evaluate("(s) => !!document.getElementById(s)", s) for s in ("contrast", "adaptive")), "new sub-sections exist")

    def visible_lang():
        return pg.evaluate("(() => { const en = [...document.querySelectorAll('[data-l=en]')].filter(e => e.offsetParent), vi = [...document.querySelectorAll('[data-l=vi]')].filter(e => e.offsetParent); return [en.length, vi.length]; })()")

    en, vi = visible_lang()
    check(en > 30 and vi == 0, f"English view shows only English text ({en} / {vi})")
    pg.goto("http://127.0.0.1:8765/guide/index.html?lang=vi"); pg.wait_for_timeout(800)
    en, vi = visible_lang()
    check(vi > 30 and en == 0, f"Vietnamese view shows only Vietnamese text ({en} / {vi})")
    check("Nhập thông tin" in pg.inner_text("#step-1"), "step 1 heading in Vietnamese")
    check(pg.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), "no horizontal scroll at 1400px")
    check(not errs, f"no page errors on the guide: {errs}")

with open_page(viewport=(375, 800)) as pg:
    pg.goto("http://127.0.0.1:8765/guide/index.html"); pg.wait_for_timeout(600)
    check(pg.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), "guide fits at 375px")
