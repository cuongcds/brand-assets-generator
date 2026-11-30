"""Unikorn badges: in the README header and under the Result Preview card of the tool."""
import re
from _helper import *

README = (ROOT / "README.md").read_text(encoding="utf8")
HREF = "https://unikorn.vn/p/brand-assets-generator?ref=embed-brand-assets-generator"
IMG_MAIN = "https://unikorn.vn/api/widgets/badge/brand-assets-generator?theme=light"
IMG_RANK = "https://unikorn.vn/api/widgets/badge/brand-assets-generator/rank?theme=light&type=daily"

# ---- README: right below the banner, before the first section, exactly the embed code given by Unikorn
head = README.split("\n## ", 1)[0]
check(head.index("banner.png") < head.index(IMG_MAIN) < head.index(IMG_RANK), "README header: banner, then the two badges in order")
check(head.count(HREF) == 2 and 'alt="Brand Assets Generator trên Unikorn.vn"' in head and 'alt="Brand Assets Generator - Hàng ngày"' in head, "README header: both badges link to the product page and keep their alt text")
check('width="256" height="64"' in head and 'width="250" height="64"' in head, "README header: original sizes kept")
check(len(re.findall(r"unikorn\.vn/api/widgets", README)) == 2, "badges appear once each in the README")

# ---- the tool
with open_page() as pg:
    box = pg.locator("#unikornBadges")
    check(box.is_visible(), "badges are visible in the tool")
    order = pg.evaluate("""() => { const card = document.getElementById('resultCard').getBoundingClientRect(); const box = document.getElementById('unikornBadges').getBoundingClientRect();
        return { below: box.top >= card.bottom - 1, gap: box.top - card.bottom, sameColumn: Math.abs(box.left - card.left) < 4, sameSection: document.getElementById('resultCard').closest('section') === document.getElementById('unikornBadges').closest('section') }; }""")
    check(order["below"] and order["sameColumn"] and order["sameSection"] and order["gap"] < 40, f"badges sit right under the Result Preview card {order}")
    links = pg.evaluate("[...document.querySelectorAll('#unikornBadges a')].map(a => ({ href: a.href, target: a.target, rel: a.rel, track: a.dataset.track, src: a.querySelector('img').getAttribute('src'), alt: a.querySelector('img').alt, w: a.querySelector('img').width, h: a.querySelector('img').height }))")
    check(len(links) == 2 and all(l["href"] == HREF and l["target"] == "_blank" and "noopener" in l["rel"] for l in links), "both open the Unikorn page in a new tab, safely")
    check(links[0]["src"] == IMG_MAIN and links[1]["src"] == IMG_RANK, "badge images are the ones Unikorn provides")
    check(all(l["alt"] and l["h"] == 64 for l in links) and (links[0]["w"], links[1]["w"]) == (256, 250), "alt text and sizes are set (no layout shift)")
    check([l["track"] for l in links] == ["app_asset_unikorn_badge", "app_asset_unikorn_rank"], "clicks are reported through data-track")
    pg.wait_for_timeout(2500)
    loaded = pg.evaluate("[...document.querySelectorAll('#unikornBadges img')].map(i => i.complete && i.naturalWidth > 0)")
    check(all(loaded), f"badge images load from unikorn.vn {loaded}")
    check(pg.evaluate("document.querySelector('#unikornBadges').getBoundingClientRect().bottom") > 0, "rendered")
    check(not pg.errors or all("OpenAnalytics" in e for e in pg.errors), f"no page errors {pg.errors}")

# ---- narrow screens: the two badges wrap instead of overflowing
with open_page(viewport=(375, 800)) as pg:
    pg.wait_for_timeout(1500)
    check(pg.evaluate("document.documentElement.scrollWidth <= window.innerWidth"), "no horizontal scroll at 375px")
    r = pg.evaluate("[...document.querySelectorAll('#unikornBadges a')].map(a => { const b = a.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.right), Math.round(b.top), Math.round(b.height)]; })")
    check(all(x[1] <= 375 for x in r) and r[1][2] > r[0][2], f"badges stack on a phone {r}")
    check(all(x[3] >= 44 for x in r), "each badge is a comfortable tap target")

with open_page(lang="vi") as pg:
    check(pg.get_attribute("#unikornBadges img >> nth=0", "alt") == "Brand Assets Generator trên Unikorn.vn", "alt text is Vietnamese in both languages")
