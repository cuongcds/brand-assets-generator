// Theme Variable Picker: edits --color-* tokens, applies them live to this page,
// previews them in a popup and exports theme-variables.css

const THEME_TOKENS = [
    { key: 'primary', label: 'Primary (Chính)', def: '#4f46e5' },
    { key: 'secondary', label: 'Secondary (Phụ)', def: '#6366f1' },
    { key: 'accent', label: 'Accent (Nhấn)', def: '#059669' },
    { key: 'bg', label: 'Background (Nền)', def: '#f8fafc' },
    { key: 'surface', label: 'Surface / Card', def: '#ffffff' },
    { key: 'text', label: 'Text (Chữ)', def: '#1e293b' },
    { key: 'muted', label: 'Muted (Nền nhạt)', def: '#f1f5f9' },
    { key: 'muted-foreground', label: 'Muted Foreground', def: '#64748b' },
    { key: 'border', label: 'Border (Viền)', def: '#e2e8f0' },
    { key: 'input', label: 'Input (Viền input)', def: '#cbd5e1' }
];

const themeValues = {};
const themeColorThief = typeof ColorThief !== 'undefined' ? new ColorThief() : null;

function themeToast(msg) {
    const el = document.getElementById('themeStatus');
    if (!el) return;
    el.textContent = msg;
    clearTimeout(themeToast.t);
    themeToast.t = setTimeout(() => { el.textContent = ''; }, 3000);
}

function rgbToHex(r, g, b) {
    return '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('');
}

function hexToHSL(hex) {
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
        else if (max === g) h = (b - r) / d + 2;
        else h = (r - g) / d + 4;
        h /= 6;
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

function hslToHex(h, s, l) {
    h = ((h % 360) + 360) % 360;
    s /= 100;
    l /= 100;
    const a = s * Math.min(l, 1 - l);
    const f = (n, k = (n + h / 30) % 12) => l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return rgbToHex(255 * f(0), 255 * f(8), 255 * f(4));
}

// Resolve any CSS color (hex, rgb, oklch...) to #rrggbb via a 1px canvas
function cssColorToHex(value) {
    const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = '#000';
    ctx.fillStyle = value;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
    return rgbToHex(r, g, b);
}

function setThemeValue(key, hex, fromHexInput) {
    themeValues[key] = hex;
    document.documentElement.style.setProperty('--color-' + key, hex);
    const picker = document.getElementById('tp-color-' + key);
    const text = document.getElementById('tp-hex-' + key);
    if (picker) picker.value = hex;
    if (text && !fromHexInput) text.value = hex;
    if (key === 'primary') updateSwatchSelection();
}

function updateSwatchSelection() {
    const current = (themeValues.primary || '').toLowerCase();
    document.querySelectorAll('#themeSwatchList .tp-swatch').forEach(b => {
        const selected = b.dataset.hex === current;
        b.classList.toggle('is-selected', selected);
        b.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
}

// Readable check-mark color on top of a swatch
function swatchCheckColor(hex) {
    const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6 ? '#111111' : '#ffffff';
}

function buildThemeRows() {
    const grid = document.getElementById('themeGrid');
    grid.innerHTML = '';
    THEME_TOKENS.forEach(t => {
        const row = document.createElement('div');
        row.className = 'flex items-center gap-2 p-2 rounded-lg border ag-border ag-bg-muted-faint';
        row.innerHTML =
            '<input type="color" id="tp-color-' + t.key + '" class="w-8 h-8 p-0 border-0 bg-transparent cursor-pointer shrink-0">' +
            '<div class="min-w-0 flex-1">' +
            '<div class="text-xs font-semibold text-slate-700 truncate">' + t.label + '</div>' +
            '<div class="flex items-center gap-1">' +
            '<span class="text-[10px] ag-text-muted font-mono truncate">--color-' + t.key + '</span>' +
            '<span id="tp-src-' + t.key + '" class="text-[10px] ag-text-muted truncate"></span>' +
            '</div></div>' +
            '<input type="text" id="tp-hex-' + t.key + '" maxlength="7" spellcheck="false" class="w-[76px] px-1.5 py-1 text-xs font-mono border ag-border-input rounded-md focus:outline-none focus:ring-2 ag-focus-ring ag-focus-border-primary">';
        grid.appendChild(row);

        row.querySelector('input[type=color]').addEventListener('input', e => { setThemeValue(t.key, e.target.value); setThemeSource(t.key, 'thủ công'); });
        row.querySelector('input[type=text]').addEventListener('input', e => {
            const v = e.target.value.trim();
            if (/^#[0-9a-fA-F]{6}$/.test(v)) { setThemeValue(t.key, v.toLowerCase(), true); setThemeSource(t.key, 'thủ công'); }
        });
    });
}

function initThemeValues() {
    const cs = getComputedStyle(document.documentElement);
    THEME_TOKENS.forEach(t => {
        const raw = cs.getPropertyValue('--color-' + t.key).trim();
        let hex = t.def;
        try { if (raw) hex = cssColorToHex(raw); } catch (e) { /* keep default */ }
        themeValues[t.key] = hex;
        t.initial = hex;
        document.getElementById('tp-color-' + t.key).value = hex;
        document.getElementById('tp-hex-' + t.key).value = hex;
    });
}

// Full palette derived from a single primary color
function suggestFromPrimary(primary, secondaryHint, accentHint) {
    const { h, s } = hexToHSL(primary);
    const sat = Math.max(30, Math.min(s, 90));
    return {
        primary,
        secondary: secondaryHint || hslToHex(h + 40, Math.max(30, sat - 10), 52),
        accent: accentHint || hslToHex(h + 150, 65, 42),
        bg: hslToHex(h, 25, 97),
        surface: '#ffffff',
        text: hslToHex(h, 30, 14),
        muted: hslToHex(h, 25, 95),
        'muted-foreground': hslToHex(h, 12, 40),
        border: hslToHex(h, 20, 90),
        input: hslToHex(h, 16, 80)
    };
}

// Style rules: each one rebuilds the neutral tokens (bg, surface, text, muted, muted-foreground, border, input)
// from the chosen Primary / Secondary / Accent colors, which themselves stay untouched.
// All rules are light-based on purpose: this page (and the cropper UI) uses fixed slate text colors.
const THEME_STYLES = [
    {
        name: 'Phủ Primary',
        build: (p) => { const h = hexToHSL(p).h; return {
            bg: hslToHex(h, 25, 97), surface: '#ffffff', text: hslToHex(h, 30, 14),
            muted: hslToHex(h, 25, 95), 'muted-foreground': hslToHex(h, 12, 40),
            border: hslToHex(h, 20, 90), input: hslToHex(h, 16, 80) }; }
    },
    {
        name: 'Sạch (trung tính)',
        build: () => ({
            bg: hslToHex(0, 0, 98), surface: '#ffffff', text: hslToHex(0, 0, 10),
            muted: hslToHex(0, 0, 95), 'muted-foreground': hslToHex(0, 0, 40),
            border: hslToHex(0, 0, 89), input: hslToHex(0, 0, 78) })
    },
    {
        name: 'Giấy ấm',
        build: () => ({
            bg: hslToHex(40, 30, 96), surface: hslToHex(40, 40, 99), text: hslToHex(30, 20, 13),
            muted: hslToHex(38, 25, 92), 'muted-foreground': hslToHex(30, 10, 40),
            border: hslToHex(36, 22, 86), input: hslToHex(34, 16, 76) })
    },
    {
        name: 'Xanh lạnh',
        build: () => ({
            bg: hslToHex(215, 30, 97), surface: '#ffffff', text: hslToHex(222, 35, 13),
            muted: hslToHex(215, 28, 94), 'muted-foreground': hslToHex(215, 14, 42),
            border: hslToHex(214, 24, 89), input: hslToHex(214, 18, 79) })
    },
    {
        name: 'Phủ Accent',
        build: (p, s, a) => { const h = hexToHSL(a).h; return {
            bg: hslToHex(h, 25, 97), surface: '#ffffff', text: hslToHex(h, 30, 14),
            muted: hslToHex(h, 25, 95), 'muted-foreground': hslToHex(h, 12, 40),
            border: hslToHex(h, 20, 90), input: hslToHex(h, 16, 80) }; }
    },
    {
        name: 'Phủ Secondary',
        build: (p, s) => { const h = hexToHSL(s).h; return {
            bg: hslToHex(h, 25, 97), surface: '#ffffff', text: hslToHex(h, 30, 14),
            muted: hslToHex(h, 25, 95), 'muted-foreground': hslToHex(h, 12, 40),
            border: hslToHex(h, 20, 90), input: hslToHex(h, 16, 80) }; }
    },
    {
        name: 'Pastel',
        build: (p) => { const h = hexToHSL(p).h; return {
            bg: hslToHex(h, 45, 95), surface: hslToHex(h, 40, 99), text: hslToHex(h, 35, 15),
            muted: hslToHex(h, 38, 91), 'muted-foreground': hslToHex(h, 16, 40),
            border: hslToHex(h, 32, 84), input: hslToHex(h, 26, 72) }; }
    },
    {
        name: 'Tương phản cao',
        build: () => ({
            bg: '#ffffff', surface: '#ffffff', text: hslToHex(0, 0, 4),
            muted: hslToHex(0, 0, 93), 'muted-foreground': hslToHex(0, 0, 28),
            border: hslToHex(0, 0, 70), input: hslToHex(0, 0, 45) })
    }
];
let themeStyleIndex = 0;

function applyThemeStyle(index) {
    themeStyleIndex = index;
    const style = THEME_STYLES[index];
    applyThemeSet(style.build(themeValues.primary, themeValues.secondary, themeValues.accent));
    themeToast('Phong cách ' + (index + 1) + '/' + THEME_STYLES.length + ': ' + style.name);
}

// Cycle to the next style rule using the Primary / Secondary / Accent currently selected
function changeThemeStyle() {
    applyThemeStyle((themeStyleIndex + 1) % THEME_STYLES.length);
}

function applyThemeSet(set) {
    THEME_TOKENS.forEach(t => { if (set[t.key]) setThemeValue(t.key, set[t.key]); });
    refreshThemePreview();
}

function resetTheme() {
    if (themeLogoSource()) {
        suggestThemeFromLogo();
        return;
    }
    themeStyleIndex = 0;
    THEME_TOKENS.forEach(t => setThemeValue(t.key, t.initial));
    ['primary', 'secondary', 'accent'].forEach(k => setThemeSource(k, ''));
    refreshThemePreview();
    themeToast('Đã đặt lại bộ màu ban đầu.');
}

// ---------- Choosing Primary / Secondary / Accent from the logo palette ----------
// Primary   = the most vivid, mid-lightness logo color (or the swatch the user clicked).
// Secondary = a logo color close to Primary in hue (analogous, <= 75deg); otherwise Primary shifted +30deg.
// Accent    = a logo color clearly different from Primary and Secondary (hue distance >= 60deg),
//             lightness/saturation normalized so it works as a button color; otherwise the
//             split-complement of Primary (+150deg). Near-gray logos get a blue accent.
function hueDistance(a, b) {
    const d = Math.abs(a - b) % 360;
    return d > 180 ? 360 - d : d;
}

function vividScore(c) {
    return c.hsl.s * (50 - Math.abs(c.hsl.l - 50));
}

function normalizeAccent(hex) {
    const { h, s, l } = hexToHSL(hex);
    return hslToHex(h, Math.max(s, 55), Math.min(Math.max(l, 36), 52));
}

function pickRoleColors(hexes, forcedPrimary) {
    const items = hexes.map(hex => ({ hex, hsl: hexToHSL(hex) }));
    const vivid = items
        .filter(c => c.hsl.s >= 25 && c.hsl.l > 15 && c.hsl.l < 85)
        .sort((a, b) => vividScore(b) - vividScore(a));

    const primary = forcedPrimary
        ? { hex: forcedPrimary, hsl: hexToHSL(forcedPrimary) }
        : (vivid[0] || items.slice().sort((a, b) => vividScore(b) - vividScore(a))[0]);
    const neutral = primary.hsl.s < 20;
    const others = vivid.filter(c => c.hex !== primary.hex);

    const secondaryFromLogo = others.find(c => hueDistance(c.hsl.h, primary.hsl.h) <= 75);
    let secondary, secondarySrc;
    if (secondaryFromLogo) {
        secondary = secondaryFromLogo.hex;
        secondarySrc = 'từ logo';
    } else if (neutral) {
        secondary = hslToHex(primary.hsl.h, primary.hsl.s, Math.min(primary.hsl.l + 20, 60));
        secondarySrc = 'phối từ Primary (sáng hơn)';
    } else {
        secondary = hslToHex(primary.hsl.h + 30, Math.max(30, Math.min(primary.hsl.s, 90) - 10), 52);
        secondarySrc = 'phối từ Primary (+30°)';
    }

    const secondaryHue = hexToHSL(secondary).h;
    const accentFromLogo = others.find(c =>
        c.hex !== secondary &&
        hueDistance(c.hsl.h, primary.hsl.h) >= 60 &&
        hueDistance(c.hsl.h, secondaryHue) >= 25);
    let accent, accentSrc;
    if (accentFromLogo) {
        accent = normalizeAccent(accentFromLogo.hex);
        accentSrc = 'từ logo (lệch tông ≥ 60° so với Primary)';
    } else if (neutral) {
        accent = hslToHex(210, 75, 45);
        accentSrc = 'logo gần như trung tính → xanh dương mặc định';
    } else {
        accent = hslToHex(primary.hsl.h + 150, 65, 42);
        accentSrc = 'phối bổ trợ Primary (+150°)';
    }

    return {
        colors: { primary: primary.hex, secondary, accent },
        sources: {
            primary: forcedPrimary ? 'chọn từ bảng màu logo' : 'từ logo (màu nổi nhất)',
            secondary: secondarySrc,
            accent: accentSrc
        }
    };
}

function setThemeSource(key, text) {
    const el = document.getElementById('tp-src-' + key);
    if (!el) return;
    el.textContent = text ? '· ' + text.split(' (')[0] : '';
    el.title = text || '';
}

// Applies the picked roles on top of the neutral tokens derived from Primary
function applyLogoRoles(hexes, forcedPrimary) {
    const { colors, sources } = pickRoleColors(hexes, forcedPrimary);
    themeStyleIndex = 0;
    applyThemeSet(suggestFromPrimary(colors.primary, colors.secondary, colors.accent));
    ['primary', 'secondary', 'accent'].forEach(k => setThemeSource(k, sources[k]));
    return colors;
}

function renderLogoSwatches(colors) {
    const wrap = document.getElementById('themeSwatches');
    const list = document.getElementById('themeSwatchList');
    list.innerHTML = '';
    wrap.classList.toggle('hidden', !colors.length);
    colors.forEach(hex => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'tp-swatch w-7 h-7 rounded-lg border ag-border-input shadow-sm';
        b.dataset.hex = hex.toLowerCase();
        b.style.backgroundColor = hex;
        b.style.color = swatchCheckColor(hex);
        b.title = 'Đặt làm Primary và chọn lại Secondary / Accent: ' + hex;
        b.setAttribute('aria-label', 'Màu ' + hex);
        b.setAttribute('aria-pressed', 'false');
        b.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i>';
        b.onclick = () => applyLogoRoles(colors, hex);
        list.appendChild(b);
    });
    updateSwatchSelection();
}

function themeLogoSource() {
    return croppedData.logoCanvas || croppedData.iconCanvas || croppedData.faviconCanvas;
}

// Extracts the palette from the current logo and rebuilds the full theme (style rule #1). Runs on
// "Áp dụng vùng cắt này" and on "Đặt lại".
function suggestThemeFromLogo() {
    const src = themeLogoSource();
    if (!src) {
        themeToast('Hãy cắt và áp dụng ít nhất một vùng ảnh trước.');
        return;
    }
    if (!themeColorThief) {
        themeToast('Không tải được thư viện ColorThief.');
        return;
    }
    const img = new Image();
    img.onload = () => {
        try {
            const palette = themeColorThief.getPalette(img, 8) || [];
            const hexes = palette.map(c => rgbToHex(c[0], c[1], c[2]));
            if (!hexes.length) throw new Error('empty palette');
            applyLogoRoles(hexes);
            renderLogoSwatches(hexes);
            themeToast('Đã gợi ý bộ màu từ logo.');
        } catch (e) {
            themeToast('Không trích xuất được màu từ ảnh này.');
        }
    };
    img.src = src.toDataURL('image/png');
}

function buildThemeCSS() {
    const lines = THEME_TOKENS.map(t => '  --color-' + t.key + ': ' + themeValues[t.key] + ';');
    return '/* Generated by Brand Assets Generator */\n:root {\n' + lines.join('\n') + '\n}\n';
}

function copyThemeCSS() {
    navigator.clipboard.writeText(buildThemeCSS()).then(
        () => themeToast('Đã sao chép CSS Variables.'),
        () => themeToast('Không thể sao chép vào clipboard.')
    );
}

function downloadThemeCSS() {
    saveAs(new Blob([buildThemeCSS()], { type: 'text/css' }), 'theme-variables.css');
    themeToast('Đã tải theme-variables.css.');
}

// ---------- Preview popup ----------
function refreshThemePreview() {
    const src = croppedData.logoCanvas || croppedData.iconCanvas || croppedData.faviconCanvas;
    const name = (document.getElementById('appName').value || 'My App').trim();
    const dataUrl = src ? src.toDataURL('image/png') : null;
    document.querySelectorAll('.tp-app-name').forEach(el => { el.textContent = name; });
    document.querySelectorAll('.tp-logo').forEach(logo => {
        if (dataUrl) {
            logo.innerHTML = '';
            const img = document.createElement('img');
            img.src = dataUrl;
            logo.appendChild(img);
            logo.classList.remove('ag-bg-primary', 'tp-fallback');
        } else {
            logo.textContent = name.charAt(0).toUpperCase();
            logo.classList.add('ag-bg-primary', 'tp-fallback');
        }
    });
}

function openThemePreview() {
    refreshThemePreview();
    document.getElementById('themePreviewModal').classList.replace('hidden', 'flex');
    document.body.classList.add('overflow-hidden');
    tpScroll.scrollTop = 0;
    updateTpActive();
}

function closeThemePreview() {
    document.getElementById('themePreviewModal').classList.replace('flex', 'hidden');
    document.body.classList.remove('overflow-hidden');
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeThemePreview(); });
document.getElementById('themePreviewModal').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeThemePreview();
});
document.getElementById('appName').addEventListener('input', refreshThemePreview);
// Preview menu: scroll to the matching section and highlight the one in view
const tpScroll = document.getElementById('tpScroll');
const tpNavLinks = Array.from(document.querySelectorAll('#tpNav a'));
const tpSectionIds = tpNavLinks.map(a => a.dataset.tpTarget);

function tpOffsetTop(el) {
    return el.getBoundingClientRect().top - tpScroll.getBoundingClientRect().top + tpScroll.scrollTop;
}

function setTpActive(id) {
    tpNavLinks.forEach(a => {
        const on = a.dataset.tpTarget === id;
        a.classList.toggle('active', on);
        if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
}

function updateTpActive() {
    const probe = tpScroll.scrollTop + document.getElementById('tpHeader').offsetHeight + 40;
    let current = tpSectionIds[0];
    tpSectionIds.forEach(id => { if (tpOffsetTop(document.getElementById(id)) <= probe) current = id; });
    if (tpScroll.scrollTop + tpScroll.clientHeight >= tpScroll.scrollHeight - 4) current = tpSectionIds[tpSectionIds.length - 1];
    setTpActive(current);
}

tpScroll.addEventListener('scroll', updateTpActive, { passive: true });
document.getElementById('themePreviewModal').addEventListener('click', e => {
    const trigger = e.target.closest('[data-tp-target]');
    if (!trigger) return;
    e.preventDefault();
    const target = document.getElementById(trigger.dataset.tpTarget);
    const top = tpOffsetTop(target) - document.getElementById('tpHeader').offsetHeight - 12;
    tpScroll.scrollTo({ top, behavior: 'smooth' });
});

buildThemeRows();
initThemeValues();
