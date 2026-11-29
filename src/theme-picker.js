// Theme Variable Picker: edits --color-* tokens, applies them live to this page,
// previews them in a popup and exports theme-variables.css

const THEME_TOKENS = [
    { key: 'primary', def: '#4f46e5' },
    { key: 'secondary', def: '#6366f1' },
    { key: 'accent', def: '#059669' },
    { key: 'bg', def: '#f8fafc' },
    { key: 'surface', def: '#ffffff' },
    { key: 'text', def: '#1e293b' },
    { key: 'muted', def: '#f1f5f9' },
    { key: 'muted-foreground', def: '#606f85' },
    { key: 'border', def: '#e2e8f0' },
    { key: 'input', def: '#cbd5e1' }
];

const themeValues = {};
const PIN_ROLES = ['primary', 'secondary', 'accent'];
const themeLocks = { primary: false, secondary: false, accent: false }; // locked roles survive Reset and re-suggestions
let themeEdited = false; // the theme was suggested from the logo or changed by the user

function markThemeEdited() {
    themeEdited = true;
    markDirty();
}
const themeColorThief = typeof ColorThief !== 'undefined' ? new ColorThief() : null;

function themeToast(msg, type) {
    ToolUI.toast(msg, { type: type || 'success' });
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
    renderContrast();
    if (key === 'primary' || key === 'bg') renderWebSetup();
    if (key === 'primary' && typeof scheduleAdaptivePreview === 'function') scheduleAdaptivePreview();
    if (PIN_ROLES.includes(key)) schedulePinSync(key);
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

// Accessible names for the colour pickers and hex fields (also refreshed when the language changes)
function labelThemeInputs() {
    THEME_TOKENS.forEach(t => {
        const name = ToolUI.t('token.' + t.key);
        const color = document.getElementById('tp-color-' + t.key);
        const hex = document.getElementById('tp-hex-' + t.key);
        if (color) color.setAttribute('aria-label', name);
        if (hex) hex.setAttribute('aria-label', ToolUI.t('e2.token_hex', { token: name }));
    });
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
            '<div class="text-xs font-semibold text-slate-700 truncate">' + ToolUI.t('token.' + t.key) + '</div>' +
            '<div class="flex items-center gap-1">' +
            '<span class="text-[10px] ag-text-muted font-mono truncate">--color-' + t.key + '</span>' +
            '<span id="tp-src-' + t.key + '" class="text-[10px] ag-text-muted truncate"></span>' +
            '</div></div>' +
            '<input type="text" id="tp-hex-' + t.key + '" maxlength="7" spellcheck="false" class="w-[76px] px-1.5 py-1 text-xs font-mono border ag-border-input rounded-md focus:outline-none focus:ring-2 ag-focus-ring ag-focus-border-primary">';
        grid.appendChild(row);

        row.querySelector('input[type=color]').addEventListener('input', e => { setThemeValue(t.key, e.target.value); setThemeSource(t.key, ToolUI.t('src.manual')); markThemeEdited(); });
        row.querySelector('input[type=text]').addEventListener('input', e => {
            const v = e.target.value.trim();
            if (/^#[0-9a-fA-F]{6}$/.test(v)) { setThemeValue(t.key, v.toLowerCase(), true); setThemeSource(t.key, ToolUI.t('src.manual')); markThemeEdited(); }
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
        nameKey: 'style.primary',
        build: (p) => { const h = hexToHSL(p).h; return {
            bg: hslToHex(h, 25, 97), surface: '#ffffff', text: hslToHex(h, 30, 14),
            muted: hslToHex(h, 25, 95), 'muted-foreground': hslToHex(h, 12, 40),
            border: hslToHex(h, 20, 90), input: hslToHex(h, 16, 80) }; }
    },
    {
        nameKey: 'style.clean',
        build: () => ({
            bg: hslToHex(0, 0, 98), surface: '#ffffff', text: hslToHex(0, 0, 10),
            muted: hslToHex(0, 0, 95), 'muted-foreground': hslToHex(0, 0, 40),
            border: hslToHex(0, 0, 89), input: hslToHex(0, 0, 78) })
    },
    {
        nameKey: 'style.warm',
        build: () => ({
            bg: hslToHex(40, 30, 96), surface: hslToHex(40, 40, 99), text: hslToHex(30, 20, 13),
            muted: hslToHex(38, 25, 92), 'muted-foreground': hslToHex(30, 10, 40),
            border: hslToHex(36, 22, 86), input: hslToHex(34, 16, 76) })
    },
    {
        nameKey: 'style.cool',
        build: () => ({
            bg: hslToHex(215, 30, 97), surface: '#ffffff', text: hslToHex(222, 35, 13),
            muted: hslToHex(215, 28, 94), 'muted-foreground': hslToHex(215, 14, 42),
            border: hslToHex(214, 24, 89), input: hslToHex(214, 18, 79) })
    },
    {
        nameKey: 'style.accent',
        build: (p, s, a) => { const h = hexToHSL(a).h; return {
            bg: hslToHex(h, 25, 97), surface: '#ffffff', text: hslToHex(h, 30, 14),
            muted: hslToHex(h, 25, 95), 'muted-foreground': hslToHex(h, 12, 40),
            border: hslToHex(h, 20, 90), input: hslToHex(h, 16, 80) }; }
    },
    {
        nameKey: 'style.secondary',
        build: (p, s) => { const h = hexToHSL(s).h; return {
            bg: hslToHex(h, 25, 97), surface: '#ffffff', text: hslToHex(h, 30, 14),
            muted: hslToHex(h, 25, 95), 'muted-foreground': hslToHex(h, 12, 40),
            border: hslToHex(h, 20, 90), input: hslToHex(h, 16, 80) }; }
    },
    {
        nameKey: 'style.pastel',
        build: (p) => { const h = hexToHSL(p).h; return {
            bg: hslToHex(h, 45, 95), surface: hslToHex(h, 40, 99), text: hslToHex(h, 35, 15),
            muted: hslToHex(h, 38, 91), 'muted-foreground': hslToHex(h, 16, 40),
            border: hslToHex(h, 32, 84), input: hslToHex(h, 26, 72) }; }
    },
    {
        nameKey: 'style.contrast',
        build: () => ({
            bg: '#ffffff', surface: '#ffffff', text: hslToHex(0, 0, 4),
            muted: hslToHex(0, 0, 93), 'muted-foreground': hslToHex(0, 0, 28),
            border: hslToHex(0, 0, 70), input: hslToHex(0, 0, 45) })
    }
];
let themeStyleIndex = 0;

function applyThemeStyle(index) {
    markThemeEdited();
    themeStyleIndex = index;
    const style = THEME_STYLES[index];
    applyThemeSet(style.build(themeValues.primary, themeValues.secondary, themeValues.accent));
    themeToast(ToolUI.t('toast.style', { n: index + 1, total: THEME_STYLES.length, name: ToolUI.t(style.nameKey) }));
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
    THEME_TOKENS.forEach(t => { if (!themeLocks[t.key]) setThemeValue(t.key, t.initial); });
    PIN_ROLES.forEach(k => { if (!themeLocks[k]) setThemeSource(k, ''); });
    refreshThemePreview();
    themeToast(ToolUI.t('toast.reset'));
}

// ---------- Contrast checks (WCAG 2.x) ----------
const srgbToLinear = (v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
const hexChannels = (hex) => [1, 3, 5].map(i => srgbToLinear(parseInt(hex.slice(i, i + 2), 16) / 255));

function relLuminance(hex) {
    const [r, g, b] = hexChannels(hex);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(a, b) {
    const la = relLuminance(a), lb = relLuminance(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

function contrastLevel(ratio) {
    return ratio >= 7 ? 'aaa' : ratio >= 4.5 ? 'aa' : ratio >= 3 ? 'aa_large' : 'fail';
}

// Text color used on a filled color: same rule as css/style.css (--ag-on-*), white or black around OKLab L = 0.65
function inkOn(hex) {
    const [r, g, b] = hexChannels(hex);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s > 0.65 ? '#000000' : '#ffffff';
}

// `fix` is the token the Fix button adjusts; ink pairs read black/white text on the `fill` token
const CONTRAST_PAIRS = [
    { id: 'text_bg', fg: 'text', bg: 'bg', fix: 'text' },
    { id: 'text_surface', fg: 'text', bg: 'surface', fix: 'text' },
    { id: 'muted_surface', fg: 'muted-foreground', bg: 'surface', fix: 'muted-foreground' },
    { id: 'muted_muted', fg: 'muted-foreground', bg: 'muted', fix: 'muted-foreground' },
    { id: 'on_primary', fill: 'primary', fix: 'primary' },
    { id: 'on_secondary', fill: 'secondary', fix: 'secondary' },
    { id: 'on_accent', fill: 'accent', fix: 'accent' }
];

function resolvePair(pair) {
    const bg = pair.fill ? themeValues[pair.fill] : themeValues[pair.bg];
    const fg = pair.fill ? inkOn(bg) : themeValues[pair.fg];
    return { fg, bg, ratio: contrastRatio(fg, bg) };
}

const CONTRAST_BADGE = {
    aaa: { cls: 'text-emerald-800 bg-emerald-50 border-emerald-200', icon: 'fa-circle-check' },
    aa: { cls: 'text-emerald-800 bg-emerald-50 border-emerald-200', icon: 'fa-circle-check' },
    aa_large: { cls: 'text-amber-800 bg-amber-50 border-amber-200', icon: 'fa-triangle-exclamation' },
    fail: { cls: 'text-red-700 bg-red-50 border-red-200', icon: 'fa-circle-xmark' }
};

function renderContrast() {
    const list = document.getElementById('contrastList');
    if (!list || !themeValues.text) return;
    list.innerHTML = '';
    let issues = 0;
    CONTRAST_PAIRS.forEach(pair => {
        const { fg, bg, ratio } = resolvePair(pair);
        const level = contrastLevel(ratio);
        const badge = CONTRAST_BADGE[level];
        if (level === 'fail' || level === 'aa_large') issues++;
        const li = document.createElement('li');
        li.dataset.pair = pair.id;
        li.dataset.level = level;
        li.className = 'flex items-center gap-2 p-2 rounded-lg border ag-border ag-bg-muted-faint';
        li.innerHTML =
            '<span class="w-9 h-9 shrink-0 rounded-md border border-slate-300 flex items-center justify-center text-sm font-semibold" aria-hidden="true" style="background-color:' + bg + ';color:' + fg + '">Aa</span>' +
            '<div class="min-w-0 flex-1">' +
            '<div class="text-xs font-semibold text-slate-700 truncate">' + ToolUI.t('ct.' + pair.id) + '</div>' +
            '<div class="text-xs ag-text-muted font-mono">' + ratio.toFixed(2) + ':1</div></div>' +
            '<span class="inline-flex items-center gap-1 px-1.5 py-0.5 text-xs font-semibold border rounded-md ' + badge.cls + '"><i class="fa-solid ' + badge.icon + '" aria-hidden="true"></i>' + ToolUI.t('ct.' + level) + '</span>';
        if (level === 'fail' || level === 'aa_large') {
            const fix = document.createElement('button');
            fix.type = 'button';
            fix.dataset.track = 'app_asset_contrast_fix';
            fix.className = 'px-2 py-1 text-xs font-semibold ag-text-primary border ag-border-primary-soft ag-bg-primary-faint ag-hover-bg-primary-soft rounded-md transition';
            fix.textContent = ToolUI.t('ct.fix');
            fix.addEventListener('click', () => fixContrast(pair));
            li.appendChild(fix);
        }
        list.appendChild(li);
    });
    const status = document.getElementById('contrastBadge');
    const warn = issues > 0;
    const hadIssues = Number(status.dataset.issues) > 0;
    status.dataset.issues = issues;
    const details = document.getElementById('contrastDetails');
    if (hadIssues && !warn) details.open = false; // last issue fixed: fold the list away
    status.className = 'inline-flex items-center gap-1 px-1.5 py-0.5 text-xs font-semibold border rounded-md ' +
        (warn ? CONTRAST_BADGE.fail.cls.replace('red', 'amber') : CONTRAST_BADGE.aa.cls);
    status.innerHTML = '<i class="fa-solid ' + (warn ? 'fa-triangle-exclamation' : 'fa-circle-check') + '" aria-hidden="true"></i>' +
        (warn ? ToolUI.t('ct.warn', { n: issues }) : ToolUI.t('ct.ok'));
}

// Moves the pair's adjustable token in lightness (1% steps, hue kept) until it reaches AA (4.5:1)
function fixContrast(pair) {
    const key = pair.fix;
    if (themeLocks[key]) {
        themeToast(ToolUI.t('d1.locked_fix', { token: ToolUI.t('token.' + key) }), 'warning');
        return;
    }
    const start = hexToHSL(themeValues[key]);
    const dir = pair.fill
        ? (inkOn(themeValues[key]) === '#ffffff' ? -1 : 1)
        : (relLuminance(themeValues[key]) < relLuminance(themeValues[pair.bg]) ? -1 : 1);
    let l = start.l;
    let hex = themeValues[key];
    const ratioOf = (value) => {
        const bg = pair.fill ? value : themeValues[pair.bg];
        return contrastRatio(pair.fill ? inkOn(value) : value, bg);
    };
    while (ratioOf(hex) < 4.5 && l >= 0 && l <= 100) {
        l += dir;
        hex = hslToHex(start.h, start.s, Math.max(0, Math.min(100, l)));
        if (l <= 0 || l >= 100) break;
    }
    const token = ToolUI.t('token.' + key);
    const ratio = ratioOf(hex);
    if (ratio < 4.5) {
        themeToast(ToolUI.t('ct.cannot', { token }), 'warning');
        return;
    }
    setThemeValue(key, hex);
    setThemeSource(key, ToolUI.t('src.manual'));
    markThemeEdited();
    refreshThemePreview();
    themeToast(ToolUI.t('ct.fixed', { token, ratio: ratio.toFixed(2) }));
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
        secondarySrc = ToolUI.t('src.from_logo');
    } else if (neutral) {
        secondary = hslToHex(primary.hsl.h, primary.hsl.s, Math.min(primary.hsl.l + 20, 60));
        secondarySrc = ToolUI.t('src.sec_lighter');
    } else {
        secondary = hslToHex(primary.hsl.h + 30, Math.max(30, Math.min(primary.hsl.s, 90) - 10), 52);
        secondarySrc = ToolUI.t('src.sec_shift');
    }

    const secondaryHue = hexToHSL(secondary).h;
    const accentFromLogo = others.find(c =>
        c.hex !== secondary &&
        hueDistance(c.hsl.h, primary.hsl.h) >= 60 &&
        hueDistance(c.hsl.h, secondaryHue) >= 25);
    let accent, accentSrc;
    if (accentFromLogo) {
        accent = normalizeAccent(accentFromLogo.hex);
        accentSrc = ToolUI.t('src.acc_logo');
    } else if (neutral) {
        accent = hslToHex(210, 75, 45);
        accentSrc = ToolUI.t('src.acc_neutral');
    } else {
        accent = hslToHex(primary.hsl.h + 150, 65, 42);
        accentSrc = ToolUI.t('src.acc_split');
    }

    return {
        colors: { primary: primary.hex, secondary, accent },
        sources: {
            primary: forcedPrimary ? ToolUI.t('src.pri_picked') : ToolUI.t('src.pri_logo'),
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
    markThemeEdited();
    const { colors, sources } = pickRoleColors(hexes, forcedPrimary);
    PIN_ROLES.forEach(k => {
        if (themeLocks[k] && !(k === 'primary' && forcedPrimary)) colors[k] = themeValues[k];
    });
    themeStyleIndex = 0;
    applyThemeSet(suggestFromPrimary(colors.primary, colors.secondary, colors.accent));
    PIN_ROLES.forEach(k => { if (!(themeLocks[k] && !(k === 'primary' && forcedPrimary))) setThemeSource(k, sources[k]); });
    return colors;
}

function renderLogoSwatches(colors) {
    renderPinPicker();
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
        b.title = ToolUI.t('swatch.title', { hex: hex });
        b.setAttribute('aria-label', ToolUI.t('swatch.aria', { hex: hex }));
        b.setAttribute('aria-pressed', 'false');
        b.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i>';
        b.onclick = () => applyLogoRoles(colors, hex);
        list.appendChild(b);
    });
    updateSwatchSelection();
}

// ---------- Color pins over the logo ----------
const PIN_STAGE_MAX = { w: 240, h: 160 };
let pinCtx = null;
let pinDragging = false;
let pinSelfUpdate = false; // a pin move is itself changing the color, so no re-placing
const pinPending = new Set();
let pinSyncFrame = 0;
let pinNeutralFrame = 0;

// Sample the logo under (x, y); null where it is transparent
function pinSample(x, y) {
    if (!pinCtx) return null;
    const [r, g, b, a] = pinCtx.getImageData(Math.round(x), Math.round(y), 1, 1).data;
    return a >= 128 ? rgbToHex(r, g, b) : null;
}

function colorDistance(a, b) {
    const pa = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16));
    const pb = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16));
    return Math.hypot(pa[0] - pb[0], pa[1] - pb[1], pa[2] - pb[2]);
}

// Where `hex` lives on the logo: among the pixels closest to it, the one nearest their centre.
// null when nothing is close (the color did not come from the logo).
function pinFindColor(hex) {
    const { width: w, height: h } = pinCtx.canvas;
    const data = pinCtx.getImageData(0, 0, w, h).data;
    const t = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
    const dist = (i) => Math.hypot(data[i] - t[0], data[i + 1] - t[1], data[i + 2] - t[2]);
    let best = Infinity;
    for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
            const i = (y * w + x) * 4;
            if (data[i + 3] >= 128) best = Math.min(best, dist(i));
        }
    }
    if (best > 24) return null;
    const hits = [];
    let sx = 0, sy = 0;
    for (let y = 0; y < h; y += 2) {
        for (let x = 0; x < w; x += 2) {
            const i = (y * w + x) * 4;
            if (data[i + 3] >= 128 && dist(i) <= best + 8) { hits.push([x, y]); sx += x; sy += y; }
        }
    }
    const cx = sx / hits.length, cy = sy / hits.length;
    let pick = hits[0], bd = Infinity;
    hits.forEach(([x, y]) => { const d = Math.hypot(x - cx, y - cy); if (d < bd) { bd = d; pick = [x, y]; } });
    return { x: pick[0], y: pick[1] };
}

function pinElement(role) {
    return document.querySelector('#pinStage .pin[data-role="' + role + '"]');
}

function placePin(role, pos) {
    const pin = pinElement(role);
    if (!pin) return;
    const detached = !pos;
    const { width: w, height: h } = pinCtx.canvas;
    const at = pos || { x: w / 2, y: h / 2 };
    pin.style.left = at.x + 'px';
    pin.style.top = at.y + 'px';
    pin.classList.toggle('is-detached', detached);
    pin.classList.remove('is-empty');
}

function paintPin(role) {
    const pin = pinElement(role);
    if (!pin) return;
    const hex = themeValues[role];
    const dot = pin.firstElementChild;
    dot.style.backgroundColor = hex;
    dot.style.color = swatchCheckColor(hex);
    const row = document.querySelector('#pinRows [data-role="' + role + '"]');
    if (row) {
        row.querySelector('.pin-dot').style.backgroundColor = hex;
        const btn = row.querySelector('.pin-hex');
        btn.textContent = hex;
        btn.title = ToolUI.t('d1.copy', { hex });
    }
}

// Re-place a pin on the logo after its color changed somewhere else (no argument: all pins)
function schedulePinSync(role) {
    if (pinDragging || pinSelfUpdate || !pinCtx) return;
    (role ? [role] : PIN_ROLES).forEach(r => pinPending.add(r));
    cancelAnimationFrame(pinSyncFrame);
    pinSyncFrame = requestAnimationFrame(() => {
        pinPending.forEach(r => { placePin(r, pinFindColor(themeValues[r])); paintPin(r); });
        pinPending.clear();
    });
}

// Neutral tokens follow the roles with the style that is currently chosen
function pinRebuildNeutrals() {
    cancelAnimationFrame(pinNeutralFrame);
    pinNeutralFrame = requestAnimationFrame(() => {
        const set = THEME_STYLES[themeStyleIndex].build(themeValues.primary, themeValues.secondary, themeValues.accent);
        THEME_TOKENS.forEach(t => { if (set[t.key] && !PIN_ROLES.includes(t.key)) setThemeValue(t.key, set[t.key]); });
        refreshThemePreview();
    });
}

function pinMoveTo(role, x, y) {
    const { width: w, height: h } = pinCtx.canvas;
    const cx = Math.max(0, Math.min(w - 1, x));
    const cy = Math.max(0, Math.min(h - 1, y));
    const pin = pinElement(role);
    pin.style.left = cx + 'px';
    pin.style.top = cy + 'px';
    pin.classList.remove('is-detached');
    const hex = pinSample(cx, cy);
    pin.classList.toggle('is-empty', !hex);
    if (!hex) return;
    pinSelfUpdate = true;
    setThemeValue(role, hex);
    pinSelfUpdate = false;
    setThemeSource(role, ToolUI.t('d1.pinned'));
    markThemeEdited();
    paintPin(role);
    pinRebuildNeutrals();
}

function renderPinPicker() {
    const src = themeLogoSource();
    const canvas = document.getElementById('pinCanvas');
    const stage = document.getElementById('pinStage');
    const picker = document.getElementById('pinPicker');
    picker.classList.toggle('hidden', !src);
    if (!src) return;
    const scale = Math.min(PIN_STAGE_MAX.w / src.width, PIN_STAGE_MAX.h / src.height, 1);
    canvas.width = Math.max(1, Math.round(src.width * scale));
    canvas.height = Math.max(1, Math.round(src.height * scale));
    pinCtx = canvas.getContext('2d', { willReadFrequently: true });
    pinCtx.clearRect(0, 0, canvas.width, canvas.height);
    pinCtx.drawImage(src, 0, 0, canvas.width, canvas.height);

    stage.querySelectorAll('.pin').forEach(el => el.remove());
    const rows = document.getElementById('pinRows');
    rows.innerHTML = '';
    PIN_ROLES.forEach(role => {
        const name = ToolUI.t('token.' + role);
        const pin = document.createElement('button');
        pin.type = 'button';
        pin.className = 'pin';
        pin.dataset.role = role;
        pin.setAttribute('aria-label', ToolUI.t('d1.pin', { token: name }));
        pin.innerHTML = '<span>' + role.charAt(0).toUpperCase() + '</span>';
        stage.appendChild(pin);

        pin.addEventListener('pointerdown', (e) => {
            e.preventDefault();
            pin.setPointerCapture(e.pointerId);
            pin.focus();
            pinDragging = true;
        });
        pin.addEventListener('pointermove', (e) => {
            if (!pinDragging || !pin.hasPointerCapture(e.pointerId)) return;
            const r = canvas.getBoundingClientRect();
            pinMoveTo(role, e.clientX - r.left, e.clientY - r.top);
        });
        const end = (e) => {
            if (pin.hasPointerCapture(e.pointerId)) { pin.releasePointerCapture(e.pointerId); track('pin_' + role); }
            pinDragging = false;
        };
        pin.addEventListener('pointerup', end);
        pin.addEventListener('pointercancel', end);
        pin.addEventListener('keydown', (e) => {
            const step = e.shiftKey ? 1 : 4;
            const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
            if (!d) return;
            e.preventDefault();
            pinMoveTo(role, parseFloat(pin.style.left) + d[0], parseFloat(pin.style.top) + d[1]);
        });

        const li = document.createElement('li');
        li.dataset.role = role;
        li.className = 'flex items-center gap-2 p-2 rounded-lg border ag-border ag-bg-muted-faint';
        li.innerHTML =
            '<span class="pin-dot w-6 h-6 shrink-0 rounded-full border border-slate-300" aria-hidden="true"></span>' +
            '<div class="min-w-0 flex-1"><div class="text-xs font-semibold text-slate-700 truncate">' + name + '</div>' +
            '<button type="button" class="pin-hex font-mono text-xs ag-text-muted hover:underline" data-track="app_asset_copy_hex"></button></div>' +
            '<button type="button" class="pin-lock px-2 py-1 text-xs font-semibold text-slate-600 border ag-border-input rounded-md hover:bg-slate-50 transition" aria-pressed="false" data-track="app_asset_lock_color"><i class="fa-solid fa-lock-open" aria-hidden="true"></i></button>';
        rows.appendChild(li);
        li.querySelector('.pin-hex').addEventListener('click', () => {
            navigator.clipboard.writeText(themeValues[role]).then(
                () => themeToast(ToolUI.t('c1.copied')),
                () => themeToast(ToolUI.t('toast.copy_failed'), 'error')
            );
        });
        li.querySelector('.pin-lock').addEventListener('click', () => setThemeLock(role, !themeLocks[role]));
        updateLockButton(role);
    });
    schedulePinSync();
}

function updateLockButton(role) {
    const btn = document.querySelector('#pinRows [data-role="' + role + '"] .pin-lock');
    if (!btn) return;
    const name = ToolUI.t('token.' + role);
    const locked = themeLocks[role];
    btn.setAttribute('aria-pressed', locked);
    btn.setAttribute('aria-label', ToolUI.t(locked ? 'd1.unlock' : 'd1.lock', { token: name }));
    btn.title = btn.getAttribute('aria-label');
    btn.firstElementChild.className = 'fa-solid ' + (locked ? 'fa-lock' : 'fa-lock-open');
}

function setThemeLock(role, locked) {
    themeLocks[role] = !!locked;
    updateLockButton(role);
}

document.addEventListener('ag:lang', () => { if (document.getElementById('pinCanvas').width > 0 && themeLogoSource()) renderPinPicker(); });

function themeLogoSource() {
    return croppedData.logoCanvas || croppedData.iconCanvas || croppedData.faviconCanvas;
}

// Extracts the palette from the current logo and rebuilds the full theme (style rule #1). Runs on
// "Apply this crop" and on "Reset".
// opts.keepTheme: only show the logo's palette and pins, leave the current theme as it is (restoring a session)
function suggestThemeFromLogo(opts = {}) {
    const src = themeLogoSource();
    if (!src) {
        themeToast(ToolUI.t('toast.need_crop'), 'warning');
        return;
    }
    if (!themeColorThief) {
        themeToast(ToolUI.t('toast.no_colorthief'), 'error');
        return;
    }
    const img = new Image();
    img.onload = () => {
        try {
            const palette = themeColorThief.getPalette(img, 8) || [];
            const hexes = palette.map(c => rgbToHex(c[0], c[1], c[2]));
            if (!hexes.length) throw new Error('empty palette');
            if (!opts.keepTheme) applyLogoRoles(hexes);
            renderLogoSwatches(hexes);
            if (!opts.keepTheme) themeToast(ToolUI.t('toast.suggested'));
        } catch (e) {
            themeToast(ToolUI.t('toast.extract_failed'), 'error');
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
        () => themeToast(ToolUI.t('toast.copied')),
        () => themeToast(ToolUI.t('toast.copy_failed'), 'error')
    );
}

function downloadThemeCSS() {
    saveAs(new Blob([buildThemeCSS()], { type: 'text/css' }), 'theme-variables.css');
    themeToast(ToolUI.t('toast.downloaded'));
}

// ---------- Preview popup ----------
function refreshThemePreview() {
    const src = croppedData.logoCanvas || croppedData.iconCanvas || croppedData.faviconCanvas;
    const name = (document.getElementById('appName').value || 'My App').trim();
    const dataUrl = src ? src.toDataURL('image/png') : null;
    document.querySelectorAll('.tp-app-name').forEach(el => { el.textContent = name; });
    if (typeof applyTpDark === 'function' && tpDark) applyTpDark();
    document.querySelectorAll('.tp-logo').forEach(logo => {
        if (dataUrl) {
            logo.innerHTML = '';
            const img = document.createElement('img');
            img.alt = '';
            img.src = dataUrl;
            logo.appendChild(img);
            logo.classList.remove('ag-bg-primary', 'tp-fallback');
        } else {
            logo.textContent = name.charAt(0).toUpperCase();
            logo.classList.add('ag-bg-primary', 'tp-fallback');
        }
    });
}

// Dark variant of the preview popup only: neutral tokens are derived from the Primary hue
const TP_DARK_TOKENS = {
    bg: [18, 9], surface: [16, 13], text: [20, 92], muted: [14, 18],
    'muted-foreground': [10, 68], border: [12, 24], input: [10, 32]
};
let tpDark = false;

function applyTpDark() {
    const box = document.getElementById('tpScroll');
    box.classList.toggle('tp-dark', tpDark);
    const hue = hexToHSL(themeValues.primary).h;
    Object.entries(TP_DARK_TOKENS).forEach(([key, [s, l]]) => {
        if (tpDark) box.style.setProperty('--color-' + key, hslToHex(hue, s, l));
        else box.style.removeProperty('--color-' + key);
    });
    document.getElementById('tpDarkBtn').setAttribute('aria-pressed', tpDark ? 'true' : 'false');
}

function toggleTpDark() {
    tpDark = !tpDark;
    applyTpDark();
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
labelThemeInputs();
document.addEventListener('ag:lang', labelThemeInputs);
initThemeValues();
renderContrast();
document.addEventListener('ag:lang', renderContrast);
