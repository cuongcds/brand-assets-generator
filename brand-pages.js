// Builds preview.html (logo test sheet) and presentation.html (brand deck) for the ZIP.
// Both reuse images already in the ZIP (images/*) and derive variants with CSS filters.

const BP_IMG = {
    logo: 'images/logo.png',
    icon: 'images/icon.png',
    favicon: 'images/favicon-16x16.png',
    appIcon: 'images/appstore-1024x1024.png'
};

const BP_FILTER = { mono: 'filter:brightness(0)', white: 'filter:brightness(0) invert(1)', gray: 'filter:grayscale(1)' };

const BP_BASE_CSS = `
:root{--ink:#1b1b1b;--muted:#6d6d6d;--line:#e4e4e0;--paper:#fafaf8;--brand:var(--color-primary);--brand-dark:color-mix(in srgb,var(--color-primary) 30%,#0a0a0a)}
*{box-sizing:border-box}body{margin:0;font:14px/1.45 system-ui,-apple-system,Segoe UI,sans-serif;color:var(--ink)}
img{object-fit:contain}
`;

const BP_PREVIEW_CSS = BP_BASE_CSS + `
body{background:var(--paper)}
header{padding:20px 24px;border-bottom:1px solid var(--line);background:#fff}h1{margin:0 0 4px;font-size:20px}
h2{font-size:17px;margin:28px 0 10px}h3{font-size:13px;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);margin:18px 0 8px}
.wrap{padding:0 24px 40px;max-width:1400px}.row{display:flex;flex-wrap:wrap;gap:14px;align-items:flex-end}.row>.cell{flex:0 0 auto;max-width:100%}
.cell{display:flex;flex-direction:column;align-items:center;gap:6px}.cap{font-size:11px;color:var(--muted);text-align:center}
.tile{display:flex;align-items:center;justify-content:center;border-radius:10px;border:1px solid var(--line);overflow:hidden}
.concept{border-top:2px solid var(--ink);margin-top:34px}
.pix canvas{image-rendering:pixelated;image-rendering:crisp-edges;border:1px solid var(--line);background:#fff}
.tab{width:260px;height:38px;background:#dfe1e5;border-radius:10px 10px 0 0;display:flex;align-items:center;gap:8px;padding:0 12px;font-size:12px;color:#333}
.tab img{width:16px;height:16px}
.phone{width:250px;padding:18px;border-radius:28px;background:linear-gradient(160deg,#3a4a5e,#1d2733);display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.app{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:9px;color:#fff}
.app .ico{width:46px;height:46px;border-radius:11px;background:rgba(255,255,255,.18);overflow:hidden}
.app .ico img{width:100%;height:100%}
.nav{width:520px;max-width:100%;height:64px;background:#fff;border:1px solid var(--line);border-radius:8px;display:flex;align-items:center;padding:0 18px;gap:26px;font-size:13px;color:#444}
.nav .sp{flex:1}.nav .btn{background:var(--brand);color:#fff;padding:7px 12px;border-radius:6px}
.card{width:336px;height:192px;border-radius:6px;box-shadow:0 6px 24px rgba(0,0,0,.15);background:#fff;padding:22px;display:flex;flex-direction:column;justify-content:space-between}
.card .t{font-size:11px;color:#444;line-height:1.5}
.avatar{width:96px;height:96px;border-radius:50%;overflow:hidden;display:flex;align-items:center;justify-content:center;border:1px solid var(--line);background:#fff}
`;

const BP_PREVIEW_JS = `
document.querySelectorAll('canvas[data-src]').forEach(c=>{
  const img=new Image(); const n=+c.dataset.n, k=+c.dataset.k; c.width=n*k; c.height=n*k;
  img.onload=()=>{const t=document.createElement('canvas'); t.width=n; t.height=n; const x=t.getContext('2d');
    x.fillStyle=c.dataset.bg; x.fillRect(0,0,n,n);
    const r=Math.min(n/img.width,n/img.height)*0.9, w=img.width*r, h=img.height*r; x.drawImage(img,(n-w)/2,(n-h)/2,w,h);
    const g=c.getContext('2d'); g.imageSmoothingEnabled=false; g.drawImage(t,0,0,n*k,n*k);};
  img.src=c.dataset.src;});
`;

function bpImg(src, h, filter, extra) {
    return `<img src="${src}" alt="" style="height:${h}px;${extra || ''}${filter || ''}">`;
}

// Tile sized to its content: width follows the asset's aspect ratio
function bpTile(src, ratio, h, bg, filter, cap, opts) {
    const o = opts || {};
    const pad = o.pad == null ? 15 : o.pad;
    const w = Math.round(h * ratio) + pad * 2;
    const img = bpImg(src, h, filter, o.imgStyle);
    return `<div class="cell"><div class="tile" style="width:${w}px;height:${h + pad * 2}px;background:${bg};">${img}</div><div class="cap">${cap}</div></div>`;
}

function bpFixedTile(src, h, bg, filter, cap, tileH) {
    return `<div class="cell"><div class="tile" style="width:220px;height:${tileH || 120}px;background:${bg};">${bpImg(src, h, filter, 'max-width:200px;')}</div><div class="cap">${cap}</div></div>`;
}

function bpAssetSection(title, src, ratio, contexts) {
    const ladder = [16, 20, 24, 32, 48, 64, 96, 128, 256]
        .map(h => bpTile(src, ratio, h, '#fff', '', h + 'px', { pad: 8 })).join('\n');
    const pixel = [[16, 8], [32, 4], [48, 3]]
        .map(([n, k]) => ['#ffffff', '#111111']
            .map(bg => `<div class="cell"><canvas data-src="${src}" data-n="${n}" data-k="${k}" data-bg="${bg}"></canvas><div class="cap">${n}px on ${bg}</div></div>`).join('\n')).join('\n');
    const backgrounds = [
        ['#ffffff', '', 'white'],
        ['#f1f1ee', '', 'light grey'],
        ['#111111', BP_FILTER.white, 'black'],
        ['#111111', '', 'black (original colours)'],
        ['var(--brand)', '', 'brand colour'],
        ['var(--brand)', BP_FILTER.white, 'brand (white)'],
        ['radial-gradient(circle at 30% 30%,#e7b889,#8a5a3c 45%,#2d3b2f 80%)', '', 'photo-like'],
        ['repeating-linear-gradient(45deg,#e9e4da 0 10px,#d4cbbd 10px 20px)', '', 'pattern']
    ].map(([bg, f, cap]) => bpFixedTile(src, 72, bg, f, cap)).join('\n');
    const treatments = [
        ['#fff', '', 'original', 96],
        ['#fff', BP_FILTER.gray, 'greyscale', 96],
        ['#fff', BP_FILTER.mono, 'one-colour black', 96],
        ['#111', BP_FILTER.white, 'one-colour white', 96],
        ['#fff', 'filter:blur(2px)', 'squint (blur 2px)', 96],
        ['#fff', 'filter:blur(1px)', 'squint small (blur 1px @48)', 48],
        ['#fff', 'transform:scaleX(-1)', 'mirrored', 96],
        ['#fff', 'transform:rotate(180deg)', 'rotated 180°', 96]
    ].map(([bg, f, cap, h]) => bpFixedTile(src, h, bg, f, cap, 140)).join('\n');

    return `<section class="concept"><h2>${title}</h2>
<h3>Scale ladder (height in px)</h3><div class="row">${ladder}</div>
<h3>Pixel test — rendered at 16 / 32 / 48 px, enlarged</h3><div class="row pix">${pixel}</div>
<h3>Backgrounds</h3><div class="row">${backgrounds}</div>
<h3>Treatments</h3><div class="row">${treatments}</div>
<h3>Contexts</h3><div class="row">${contexts}</div></section>`;
}

function buildLogoTestHTML(appName, logoRatio) {
    const name = escapeHtml(appName);
    const L = BP_IMG.logo, I = BP_IMG.icon;

    const side = (h, filter, bg, cap, pad) => bpTile(I, 1, h, bg, filter, 'icon', { pad }) + bpTile(L, logoRatio, h, bg, filter, 'logo', { pad });
    const sideBySide = `<section><h2>Side by side</h2>
<h3>96 px</h3><div class="row">${side(96, '', '#fff', '', 15)}</div>
<h3>32 px</h3><div class="row">${side(32, '', '#fff', '', 15)}</div>
<h3>one-colour</h3><div class="row">${side(64, BP_FILTER.mono, '#fff', '', 15)}</div>
<h3>reversed</h3><div class="row">${side(64, BP_FILTER.white, '#111', '', 15)}</div></section>`;

    const iconContexts = `
<div class="cell"><div class="tab"><img src="${BP_IMG.favicon}" alt=""><span>${name} — Home</span><span style="margin-left:auto">✕</span></div><div class="cap">browser tab (16 px favicon)</div></div>
<div class="cell"><div class="phone">${'<div class="app"><div class="ico"></div>app</div>'.repeat(6)}<div class="app"><div class="ico"><img src="${BP_IMG.appIcon}" alt=""></div>${name}</div>${'<div class="app"><div class="ico"></div>app</div>'.repeat(5)}</div><div class="cap">app icon on home screen</div></div>
<div class="cell"><div class="avatar"><img src="${I}" alt="" style="height:58px;max-width:70px"></div><div class="cap">avatar circle crop</div></div>`;

    const logoContexts = `
<div class="cell"><div class="nav"><img src="${L}" alt="" style="height:30px;max-width:180px"><span class="sp"></span><span>Product</span><span>Pricing</span><span>About</span><span class="btn">Sign up</span></div><div class="cap">website header</div></div>
<div class="cell"><div class="card"><img src="${L}" alt="" style="height:40px;max-width:160px;align-self:flex-start"><div class="t"><b>Alex Morgan</b><br>Founder<br>alex@example.com · +00 000 000 000</div></div><div class="cap">business card (3.5 × 2 in)</div></div>`;

    return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Logo test — ${name}</title><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="css/theme-variables.css">
<style>${BP_PREVIEW_CSS}</style></head><body><header><h1>Logo test sheet — ${name}</h1><div class="cap" style="text-align:left">icon + logo · brand colour from css/theme-variables.css</div></header><div class="wrap">
${sideBySide}
${bpAssetSection('icon', I, 1, iconContexts)}
${bpAssetSection('logo', L, logoRatio, logoContexts)}
</div><script>${BP_PREVIEW_JS}<\/script></body></html>
`;
}

const BP_DECK_CSS = BP_BASE_CSS + `
body{background:#dcdcd6;font-size:15px;line-height:1.5}
.slide{width:1280px;min-height:720px;margin:28px auto;background:#fff;box-shadow:0 8px 30px rgba(0,0,0,.12);padding:56px 64px 70px;position:relative;overflow:hidden}
.slide h1{font-size:44px;margin:0 0 8px;letter-spacing:-.02em}.slide h2{font-size:30px;margin:0 0 6px;letter-spacing:-.01em}
.kicker{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-bottom:14px}
.idea{font-size:22px;max-width:900px;margin:6px 0 18px}.muted{color:var(--muted)}
.foot{position:absolute;left:64px;right:64px;bottom:24px;display:flex;justify-content:space-between;font-size:12px;color:var(--muted)}
.hero{display:grid;grid-template-columns:1.3fr 1fr;gap:40px;align-items:center}
.stage{height:420px;background:var(--paper);border-radius:14px;display:flex;align-items:center;justify-content:center}
.stage img{max-width:70%;max-height:62%}
.sizes{display:flex;gap:18px;align-items:flex-end;margin-top:18px}.sizes div{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11px;color:var(--muted)}
.rev{background:#161616;border-radius:10px;padding:18px 22px;display:inline-flex;margin-top:14px}
.mock{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:10px}
.m{height:270px;border-radius:12px;overflow:hidden;position:relative;display:flex;align-items:center;justify-content:center}
.m .lbl{position:absolute;left:12px;bottom:10px;font-size:11px;color:rgba(0,0,0,.6);background:rgba(255,255,255,.75);padding:2px 8px;border-radius:20px}
.bc{width:250px;height:143px;background:#fff;border-radius:5px;box-shadow:0 10px 26px rgba(0,0,0,.22);padding:16px;display:flex;flex-direction:column;justify-content:space-between;transform:translate(-50px,-38px) rotate(-4deg)}
.bc2{position:absolute;width:250px;height:143px;border-radius:5px;transform:translate(70px,52px) rotate(6deg);box-shadow:0 10px 26px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;background:var(--brand-dark)}
.bc .t{font-size:9px;line-height:1.5;color:#333}
.phone{width:150px;height:224px;margin-bottom:14px;border-radius:24px;background:#10151c;padding:9px;box-shadow:0 10px 30px rgba(0,0,0,.3)}
.screen{width:100%;height:100%;border-radius:16px;background:linear-gradient(170deg,#e9edf1,#cfd7df);display:grid;grid-template-columns:repeat(3,1fr);gap:9px;padding:16px 10px;align-content:start}
.ai{width:32px;height:32px;border-radius:8px;background:rgba(0,0,0,.08);justify-self:center;overflow:hidden}.ai img{width:100%;height:100%}
.bigapp{display:flex;flex-direction:column;align-items:center;gap:10px;font-size:12px;font-weight:600;color:#333;margin-left:30px}
.bigapp .bi{width:108px;height:108px;border-radius:25px;overflow:hidden;box-shadow:0 12px 26px rgba(0,0,0,.2)}.bigapp .bi img{width:100%;height:100%}
.web{width:340px;height:210px;background:#fff;border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,.15);overflow:hidden}
.web .bar{height:22px;background:#eceff2;display:flex;gap:5px;align-items:center;padding:0 8px}.web .bar i{width:7px;height:7px;border-radius:50%;background:#c9ced4}
.web .nav{height:44px;display:flex;align-items:center;padding:0 16px;gap:14px;font-size:9px;color:#666;border-bottom:1px solid #eee}
.web .hero2{padding:18px 16px}.web .hero2 b{display:block;font-size:17px;line-height:1.2;margin-bottom:8px}.web .hero2 span{display:block;height:6px;background:#eee;border-radius:3px;margin:5px 0;width:80%}
.social{width:300px;background:#fff;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.14);overflow:hidden}
.social .cover{height:70px;background:var(--brand-dark)}.social .av{width:74px;height:74px;border-radius:50%;background:#fff;border:4px solid #fff;margin:-38px 0 0 16px;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,.12);overflow:hidden}
.social .meta{padding:8px 16px 16px;font-size:11px;color:#555}.social .meta b{font-size:14px;color:#111;display:block}
.sticker{width:250px;height:170px;background:linear-gradient(135deg,#9aa0a6,#6b7177);border-radius:12px;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 24px rgba(0,0,0,.25)}
.sticker .s{width:100px;height:100px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.25)}
.tabbar{width:340px;background:#dfe1e5;border-radius:10px;padding:8px 8px 0}
.tab{width:230px;height:36px;background:#fff;border-radius:10px 10px 0 0;display:flex;align-items:center;gap:8px;padding:0 12px;font-size:11px;color:#333}
.addr{height:40px;background:#fff;display:flex;align-items:center;padding:0 12px;font-size:10px;color:#777;border-top:1px solid #eee}
.cmp{display:grid;grid-template-columns:repeat(4,1fr);gap:22px;margin-top:20px}.cmp .c{background:var(--paper);border-radius:12px;padding:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;font-size:12px;color:var(--muted)}
.cmp .c.dark{background:#161616}.cmp .c.dark span{color:#aaa}
.cmp img{max-height:90px;max-width:80%}
`;

function buildPresentationHTML(appName, dateStr) {
    const name = escapeHtml(appName);
    const L = BP_IMG.logo, I = BP_IMG.icon;
    const foot = n => `<div class="foot"><span>${name} — brand assets</span><span>${n}</span></div>`;

    const sizes = [16, 24, 32, 64].map(h => `<div><img src="${I}" alt="" style="height:${h}px">${h}px</div>`).join('');

    const cmpCell = (src, filter, cap, dark) =>
        `<div class="c${dark ? ' dark' : ''}"><img src="${src}" alt="" style="${filter || ''}"><span>${cap}</span></div>`;
    const variants = (src) =>
        cmpCell(src, '', 'original') +
        cmpCell(src, BP_FILTER.gray, 'greyscale') +
        cmpCell(src, BP_FILTER.mono, 'one-colour black') +
        cmpCell(src, BP_FILTER.white, 'reversed', true);

    const mock = `<div class="mock">
<div class="m" style="background:#e4e8ec"><div class="web"><div class="bar"><i></i><i></i><i></i></div><div class="nav"><img src="${L}" alt="" style="max-height:20px;max-width:110px"><span style="flex:1"></span><span>Product</span><span>Pricing</span><span>About</span></div><div class="hero2"><b>One headline. Every message.</b><span></span><span style="width:60%"></span></div></div><span class="lbl">Website</span></div>
<div class="m" style="background:#eceff1"><div class="tabbar"><div class="tab"><img src="${BP_IMG.favicon}" alt="" style="width:16px;height:16px">${name} — Home<span style="margin-left:auto">✕</span></div><div class="addr">https://example.com</div></div><span class="lbl">Browser tab</span></div>
<div class="m" style="background:#eef0f2"><div class="phone"><div class="screen">${'<div class="ai"></div>'.repeat(4)}<div class="ai"><img src="${BP_IMG.appIcon}" alt=""></div>${'<div class="ai"></div>'.repeat(7)}</div></div><div class="bigapp"><div class="bi"><img src="${BP_IMG.appIcon}" alt=""></div>${name}</div><span class="lbl">App icon</span></div>
<div class="m" style="background:#e9e9ef"><div class="social"><div class="cover"></div><div class="av"><img src="${I}" alt="" style="max-height:42px;max-width:50px"></div><div class="meta"><b>${name}</b>@brand · Short tagline goes here.</div></div><span class="lbl">Social profile</span></div>
<div class="m" style="background:#e1e3e6"><div class="sticker"><div class="s"><img src="${I}" alt="" style="max-height:58px;max-width:66px"></div></div><span class="lbl">Laptop sticker</span></div>
<div class="m" style="background:#d9d4cb"><div class="bc"><img src="${L}" alt="" style="max-height:34px;max-width:170px;align-self:flex-start"><div class="t"><b>Alex Morgan</b><br>Founder<br>alex@example.com</div></div><div class="bc2"><img src="${I}" alt="" style="max-height:60px;max-width:120px;${BP_FILTER.white}"></div><span class="lbl">Business cards</span></div>
</div>`;

    return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${name} — brand assets</title>
<link rel="stylesheet" href="css/theme-variables.css">
<style>${BP_DECK_CSS}</style></head><body>
<section class="slide"><div class="kicker">Brand assets</div><h1>${name}</h1><p class="idea muted">Brand identity overview · ${escapeHtml(dateStr)}</p>
<img src="${L}" alt="" style="max-height:120px;max-width:520px;margin-top:110px;display:block">${foot(1)}</section>
<section class="slide"><div class="kicker">Logo</div><h2>${name}</h2>
<div class="hero"><div class="stage"><img src="${L}" alt=""></div>
<div><div class="sizes">${sizes}</div><div class="rev"><img src="${L}" alt="" style="max-height:44px;max-width:300px;${BP_FILTER.white}"></div></div></div>${foot(2)}</section>
<section class="slide"><div class="kicker">Variations</div><h2>Logo and icon treatments</h2>
<div class="cmp">${variants(L)}${variants(I)}</div>${foot(3)}</section>
<section class="slide"><div class="kicker">In use</div><h2>${name}</h2>${mock}${foot(4)}</section>
</body></html>
`;
}
