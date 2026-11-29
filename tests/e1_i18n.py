import re
from _helper import *

SCAN = r"""() => {
  const out = [];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) {
    const n = w.currentNode; const t = n.textContent.trim();
    if (!t) continue;
    const el = n.parentElement;
    if (el.closest('script,style,noscript,svg,pre')) continue;
    if (el.closest('[data-i18n]')) continue;
    out.push(t.slice(0, 80));
  }
  document.querySelectorAll('[title],[aria-label],[alt],[placeholder]').forEach(e => {
    ['title', 'aria-label', 'alt', 'placeholder'].forEach(a => {
      const v = e.getAttribute(a);
      if (v && !e.hasAttribute('data-i18n-' + a)) out.push('[' + a + '] ' + v.slice(0, 80));
    });
  });
  return [...new Set(out)];
}"""

# Product names, file names, tokens and technical terms that stay as they are in every language
ALLOW = [
    r"^(English|Tiếng Việt|Logo|App Icon|Favicon|Apple Touch|Android( 512)?|iOS|Web / PWA|App Store 1024|Open Tools|Brand Assets Generator|GitHub|Facebook|X / Twitter|LinkedIn|YouTube|Aa|AA|AAA|My App|example\.com|site\.webmanifest|Android Chrome|W|M|NA)$",
    r"^\[(title|aria-label)\] (Brand Assets Generator|GitHub( repository)?|Facebook|X / Twitter|LinkedIn|YouTube)$",
    r"\.(png|ico|webmanifest|css)\b", r"^--color-", r"^[\d\s·×:%.,+\-/()#A-Fa-f]+$", r"^©",
]
HAS_VI = re.compile(r"[ăâđêôơưáàảãạấầẩẫậắằẳẵặéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]", re.I)

def english_left(texts):
    bad = []
    for t in texts:
        if HAS_VI.search(t) or not re.search(r"[A-Za-z]{3,}", t):
            continue
        if any(re.search(p, t) for p in ALLOW):
            continue
        bad.append(t)
    return bad

with open_page(lang="vi") as pg:
    upload(pg); pg.evaluate("applyCurrentCrop()")
    pg.click("#tabIcon"); pg.wait_for_function("cropper && cropper.ready"); pg.evaluate("applyCurrentCrop()")
    pg.wait_for_timeout(400)
    pg.evaluate("document.querySelectorAll('details').forEach(d => d.open = true)")
    bad = english_left(pg.evaluate(SCAN))
    check(not bad, f"no untranslated English on the page: {bad}")
    pg.evaluate("openThemePreview()"); pg.wait_for_timeout(300)
    bad = english_left(pg.evaluate(SCAN))
    check(not bad, f"none in the website preview either: {bad}")
    check(pg.evaluate("[...document.querySelectorAll('img[src^=\"data:image/svg\"]')].every(i => !decodeURIComponent(i.src).includes('<text'))"), "preview placeholders carry no embedded words")
    check(pg.text_content("[data-i18n='e1.variants']").strip() == "Trong suốt / Trắng / Nền trắng", "variant legend is Vietnamese")

# the same elements still read correctly in English
with open_page(lang="en") as pg:
    check(pg.text_content("[data-i18n='s3.title']").strip() == "Theme Variable Picker" and pg.text_content("[data-i18n='tab.icon']").strip() == "App Icon", "English unchanged")
    check(pg.locator("#tabLogo i.fa-vector-square").count() == 1, "tab icons survive translation")
    check(not pg.errors or all("OpenAnalytics" in e for e in pg.errors), f"no page errors {pg.errors}")
