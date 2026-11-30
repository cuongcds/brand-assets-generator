"""axe-core accessibility scan of the real UI in its main states (WCAG 2.0/2.1 A and AA)."""
import sys
from _helper import *

AXE_URL = "https://cdnjs.cloudflare.com/ajax/libs/axe-core/4.9.1/axe.min.js"
TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"]
# best-practice rules that are about page structure rather than this UI's own markup
SKIP = {"region", "landmark-one-main", "page-has-heading-one"}

RUN = """async (tags) => { const r = await axe.run(document, { runOnly: { type: 'tag', values: tags } });
  return r.violations.map(v => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.slice(0, 4).map(n => n.target.join(' ') + ' :: ' + (n.failureSummary || '').split('\\n').slice(1, 2).join(' ').trim().slice(0, 140)) })); }"""


FAILED = []


def scan(pg, name):
    # toasts fade in and out; scanning one mid-animation reports a blended color that nobody ever sees
    pg.evaluate("document.querySelectorAll('.ot-toast').forEach(t => t.remove())")
    found = [v for v in pg.evaluate(RUN, TAGS) if v["id"] not in SKIP]
    print(("PASS " if not found else "FAIL ") + f"{name}: no axe violations" + ("" if not found else " -> " + "; ".join(f"{v['id']} [{v['impact']}] {v['nodes']}" for v in found)))
    if found:
        FAILED.append(name)


def prepare(pg):
    pg.add_script_tag(url=AXE_URL)
    pg.wait_for_function("typeof axe !== 'undefined'")


def to_crop(pg):
    pg.click("#sampleBtn"); pg.wait_for_function("cropper && cropper.ready")
    pg.evaluate("applyCurrentCrop()")
    pg.click("#tabIcon"); pg.wait_for_function("cropper && cropper.ready")
    pg.evaluate("applyCurrentCrop()"); pg.wait_for_timeout(700)


for lang in ("en", "vi"):
    with open_page(lang=lang) as pg:
        prepare(pg)
        scan(pg, f"[{lang}] empty page")
        to_crop(pg)
        pg.click("button[data-mask=circle]")
        scan(pg, f"[{lang}] cropping with a mask preview")
        pg.evaluate("document.querySelectorAll('details').forEach(d => d.open = true)"); pg.wait_for_timeout(200)
        scan(pg, f"[{lang}] all sections expanded (contrast list, technical details, web setup)")
        pg.evaluate("openThemePreview()"); pg.wait_for_timeout(300)
        scan(pg, f"[{lang}] website preview")
        pg.click("#tpDarkBtn"); pg.wait_for_timeout(200)
        scan(pg, f"[{lang}] dark website preview")

with open_page(viewport=(375, 800)) as pg:
    prepare(pg)
    scan(pg, "[mobile] empty page")
    to_crop(pg)
    pg.evaluate("document.querySelectorAll('details').forEach(d => d.open = true)")
    scan(pg, "[mobile] cropping, everything expanded")

if FAILED:
    raise SystemExit(1)
