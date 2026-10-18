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
            '</div></div>' +
            '<input type="text" id="tp-hex-' + t.key + '" maxlength="7" spellcheck="false" class="w-[76px] px-1.5 py-1 text-xs font-mono border ag-border-input rounded-md focus:outline-none focus:ring-2 ag-focus-ring ag-focus-border-primary">';
        grid.appendChild(row);

        row.querySelector('input[type=color]').addEventListener('input', e => setThemeValue(t.key, e.target.value));
        row.querySelector('input[type=text]').addEventListener('input', e => {
            const v = e.target.value.trim();
            if (/^#[0-9a-fA-F]{6}$/.test(v)) setThemeValue(t.key, v.toLowerCase(), true);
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
        accent: accentHint || hslToHex(h + 120, 70, 38),
        bg: hslToHex(h, 25, 97),
        surface: '#ffffff',
        text: hslToHex(h, 30, 14),
        muted: hslToHex(h, 25, 95),
        'muted-foreground': hslToHex(h, 12, 42),
        border: hslToHex(h, 20, 90),
        input: hslToHex(h, 16, 80)
    };
}

function applyThemeSet(set) {
    THEME_TOKENS.forEach(t => { if (set[t.key]) setThemeValue(t.key, set[t.key]); });
    refreshThemePreview();
}

function suggestThemeFromPrimary() {
    applyThemeSet(suggestFromPrimary(themeValues.primary));
    themeToast('Đã phối màu theo Primary hiện tại.');
}

function resetTheme() {
    THEME_TOKENS.forEach(t => setThemeValue(t.key, t.initial));
    refreshThemePreview();
    themeToast('Đã đặt lại bộ màu ban đầu.');
}

function renderLogoSwatches(colors) {
    const wrap = document.getElementById('themeSwatches');
    const list = document.getElementById('themeSwatchList');
    list.innerHTML = '';
    wrap.classList.toggle('hidden', !colors.length);
    colors.forEach(hex => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'w-7 h-7 rounded-lg border ag-border-input shadow-sm hover:scale-110 transition';
        b.style.backgroundColor = hex;
        b.title = 'Đặt làm Primary và phối màu: ' + hex;
        b.onclick = () => applyThemeSet(suggestFromPrimary(hex));
        list.appendChild(b);
    });
}

function suggestThemeFromLogo() {
    const src = croppedData.logoCanvas || croppedData.iconCanvas || croppedData.faviconCanvas;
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
            const palette = themeColorThief.getPalette(img, 6) || [];
            const hexes = palette.map(c => rgbToHex(c[0], c[1], c[2]));
            if (!hexes.length) throw new Error('empty palette');
            // Prefer the most saturated non-neutral color as primary
            const scored = hexes
                .map(hex => ({ hex, hsl: hexToHSL(hex) }))
                .sort((a, b) => (b.hsl.s * (50 - Math.abs(b.hsl.l - 50))) - (a.hsl.s * (50 - Math.abs(a.hsl.l - 50))));
            const primary = scored[0].hex;
            const other = scored.slice(1).find(c => c.hsl.s >= 25 && c.hsl.l > 15 && c.hsl.l < 85);
            applyThemeSet(suggestFromPrimary(primary, other && other.hex));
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
    return '/* Generated by App Assets Generator */\n:root {\n' + lines.join('\n') + '\n}\n';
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
    const logo = document.getElementById('tpPreviewLogo');
    if (!logo) return;
    const src = croppedData.logoCanvas || croppedData.iconCanvas || croppedData.faviconCanvas;
    const name = (document.getElementById('appName').value || 'My App').trim();
    document.querySelectorAll('.tp-app-name').forEach(el => { el.textContent = name; });
    if (src) {
        logo.innerHTML = '';
        const img = document.createElement('img');
        img.src = src.toDataURL('image/png');
        img.className = 'w-full h-full object-contain';
        logo.appendChild(img);
        logo.classList.remove('ag-bg-primary');
    } else {
        logo.textContent = name.charAt(0).toUpperCase();
        logo.classList.add('ag-bg-primary');
    }
}

function openThemePreview() {
    refreshThemePreview();
    document.getElementById('themePreviewModal').classList.replace('hidden', 'flex');
    document.body.classList.add('overflow-hidden');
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

buildThemeRows();
initThemeValues();
