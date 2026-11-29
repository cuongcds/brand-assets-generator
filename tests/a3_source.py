import tempfile
from pathlib import Path
from _helper import *

tmp = Path(tempfile.mkdtemp())


def analyze(pg, **kw):
    return pg.evaluate("(k) => analyzeSource(k)", kw)

def keys(r):
    return [n["key"] for n in r["notes"]]

with open_page() as pg:
    r = analyze(pg, width=300, height=300, svg=False, transparent=True)
    check("a3.small" in keys(r) and "a3.medium" not in keys(r), "300px -> small warning only")
    check(next(n for n in r["notes"] if n["key"] == "a3.small")["level"] == "warn", "small is a warning")
    r = analyze(pg, width=800, height=800, svg=False, transparent=True)
    check(keys(r) == ["a3.medium", "a3.has_alpha"], f"800px -> hint {keys(r)}")
    r = analyze(pg, width=1024, height=1024, svg=False, transparent=False)
    check(keys(r) == ["a3.no_alpha"] and r["ratio"] == "1:1", f"1024 opaque {keys(r)}")
    r = analyze(pg, width=1600, height=900, svg=False, transparent=True)
    check("a3.not_square" in keys(r) and r["ratio"] == "1.78:1", f"wide image {r['ratio']}")
    r = analyze(pg, width=1000, height=990, svg=False, transparent=True)
    check(r["ratio"] == "1:1", "within 2% counts as square")
    r = analyze(pg, width=100, height=100, svg=True, transparent=True)
    check("a3.small" not in keys(r), "SVG never gets a resolution warning")

    # End to end with real files generated in the page
    def png_file(name, w, h, alpha):
        data = pg.evaluate("""([w,h,alpha]) => { const c=document.createElement('canvas'); c.width=w; c.height=h;
            const x=c.getContext('2d'); if(!alpha){x.fillStyle='#fff';x.fillRect(0,0,w,h);}
            x.fillStyle='#e11d48'; x.beginPath(); x.arc(w/2,h/2,Math.min(w,h)/3,0,7); x.fill(); return c.toDataURL('image/png').split(',')[1]; }""", [w, h, alpha])
        import base64
        f = tmp / name; f.write_bytes(base64.b64decode(data)); return str(f)

    check(not pg.is_visible("#sourceCheck"), "card hidden before upload")
    upload(pg, png_file("small.png", 300, 200, True))
    facts = pg.inner_text("#sourceFacts")
    check("300×200" in facts and "1.50:1" in facts and "Transparent" in facts, f"facts line: {facts}")
    notes = pg.inner_text("#sourceNotes")
    check("Only 300×200" in notes and "Not square" in notes and "white background" in notes, "notes rendered")
    check(pg.locator("#sourceNotes li.text-amber-700").count() == 2, "two warnings highlighted")

    pg.set_input_files("#imageInput", png_file("big.png", 1200, 1200, False)); pg.wait_for_timeout(1200)
    facts = pg.inner_text("#sourceFacts")
    check("1200×1200" in facts and "Opaque" in facts, f"second upload replaces card: {facts}")
    check(pg.locator("#sourceNotes li").count() == 1 and "removed automatically" in pg.inner_text("#sourceNotes"), "opaque note only")

    svg = tmp / "logo.svg"
    svg.write_text("<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64'><circle cx='32' cy='32' r='20' fill='#2563eb'/></svg>")
    pg.set_input_files("#imageInput", str(svg)); pg.wait_for_timeout(1200)
    check("SVG (vector)" in pg.inner_text("#sourceFacts") and "Only" not in pg.inner_text("#sourceNotes"), "SVG shows vector, no size warning")

    # language switch redraws the card
    pg.click("#agLangBtn"); pg.click("button[data-lang=vi]"); pg.wait_for_timeout(300)
    check("Ảnh gốc" in pg.inner_text("#sourceFacts") and "Trong suốt" in pg.inner_text("#sourceFacts"), "card re-translated on language change")
    pg.locator("#sourceCheck").screenshot(path=str(ROOT / "tests" / "_a3.png"))
    check(not pg.errors or all("OpenAnalytics" in e for e in pg.errors), f"no page errors {pg.errors}")
