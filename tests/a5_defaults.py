from _helper import *

with open_page() as pg:
    rows = pg.evaluate("""() => CONTRAST_PAIRS.map(p => { const r = resolvePair(p); return [p.id, +r.ratio.toFixed(2), contrastLevel(r.ratio)]; })""")
    for pid, ratio, level in rows:
        check(level in ("aa", "aaa"), f"default theme {pid}: {ratio}:1 {level}")
    check(pg.get_attribute("#contrastBadge", "data-issues") == "0", "default theme has nothing to fix")

    # built-in styles applied on top of the default Primary/Secondary/Accent
    bad = pg.evaluate("""() => { const out = [];
        THEME_STYLES.forEach((s, i) => { applyThemeStyle(i);
            CONTRAST_PAIRS.filter(p => !p.fill).forEach(p => { const r = resolvePair(p).ratio; if (r < 4.5) out.push([i, p.id, +r.toFixed(2)]); }); });
        return out; }""")
    check(not bad, f"every style keeps text pairs at AA: {bad}")
