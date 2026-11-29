// Text / emoji logo: drawn on a canvas and then fed through the same pipeline as an uploaded image.

const TEXT_FONTS = {
    sans: 'system-ui, "Segoe UI", Roboto, Arial, sans-serif',
    serif: 'Georgia, "Times New Roman", serif',
    mono: 'ui-monospace, Consolas, "Courier New", monospace'
};
const TEXT_LOGO_SIZE = 1024;
let textShape = 'rounded';
let textTouched = false; // once the user types, the app name no longer drives the default text

const textInput = document.getElementById('textInput');
const textPreview = document.getElementById('textPreview');

// "My App" -> "MA", "Pixel" -> "PI"
function initialsOf(name) {
    const words = Array.from((name || '').trim().split(/\s+/).filter(Boolean));
    if (!words.length) return 'A';
    const letters = words.length > 1 ? words.slice(0, 2).map(w => Array.from(w)[0]) : Array.from(words[0]).slice(0, 2);
    return letters.join('').toUpperCase();
}

function roundedRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
}

function drawTextLogo(canvas, size) {
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, size, size);

    if (!document.getElementById('textBgNone').checked) {
        ctx.fillStyle = document.getElementById('textBg').value;
        if (textShape === 'circle') {
            ctx.beginPath();
            ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
            ctx.closePath();
        } else if (textShape === 'rounded') {
            roundedRectPath(ctx, 0, 0, size, size, size * 0.2237);
        } else {
            ctx.beginPath();
            ctx.rect(0, 0, size, size);
        }
        ctx.fill();
    }

    const text = textInput.value.trim();
    if (!text) return;
    const stack = TEXT_FONTS[document.getElementById('textFont').value] || TEXT_FONTS.sans;
    // Fit the text into the safe part of the shape (a circle leaves less room than a square)
    const room = size * (textShape === 'circle' ? 0.56 : 0.68);
    ctx.font = '700 100px ' + stack;
    const widthAt100 = ctx.measureText(text).width || 1;
    const px = Math.min(100 * room / widthAt100, size * 0.62);
    ctx.font = '700 ' + px + 'px ' + stack;
    const m = ctx.measureText(text);
    ctx.fillStyle = document.getElementById('textColor').value;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    // Center on the glyphs' real bounding box, not on the font's line box
    ctx.fillText(text, size / 2, size / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
}

function renderTextPreview() {
    drawTextLogo(textPreview, 144);
}

function setTextShape(shape) {
    textShape = shape;
    document.querySelectorAll('#srcTextPane button[data-shape]').forEach(btn => {
        const on = btn.dataset.shape === shape;
        btn.setAttribute('aria-pressed', on);
        btn.className = 'px-2.5 py-1 rounded transition ' + (on ? 'ag-bg-primary shadow-sm' : 'text-slate-600 hover:text-slate-900');
    });
    renderTextPreview();
}

function useTextLogo() {
    const big = document.createElement('canvas');
    drawTextLogo(big, TEXT_LOGO_SIZE);
    big.toBlob((blob) => {
        if (blob) handleFileSelect(new File([blob], 'text-logo.png', { type: 'image/png' }), { generated: true });
    }, 'image/png');
}

// Source tabs: Image | Text / Emoji (same keyboard behaviour as the crop tabs)
const srcTabs = document.getElementById('srcTabs');
function selectSourceTab(tab) {
    srcTabs.querySelectorAll('[role="tab"]').forEach(t => {
        const on = t === tab;
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        t.className = 'px-3 py-1.5 text-xs font-semibold rounded-md transition ' + (on ? 'ag-bg-primary shadow-sm' : 'text-slate-600 hover:text-slate-900');
        document.getElementById(t.dataset.pane).classList.toggle('hidden', !on);
    });
    if (tab.dataset.pane === 'srcTextPane') renderTextPreview();
}
srcTabs.addEventListener('click', (e) => {
    const tab = e.target.closest('[role="tab"]');
    if (tab) selectSourceTab(tab);
});
srcTabs.addEventListener('keydown', (e) => {
    const tabs = Array.from(srcTabs.querySelectorAll('[role="tab"]'));
    const i = tabs.indexOf(document.activeElement);
    const next = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key];
    if (i < 0 || next === undefined) return;
    e.preventDefault();
    tabs[next].focus();
    selectSourceTab(tabs[next]);
});

['textInput', 'textFont', 'textColor', 'textBg', 'textBgNone'].forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener('input', () => {
        if (id === 'textInput') textTouched = true;
        renderTextPreview();
    });
    el.addEventListener('change', renderTextPreview);
});
document.querySelectorAll('#srcTextPane button[data-shape]').forEach(btn => btn.addEventListener('click', () => setTextShape(btn.dataset.shape)));
document.getElementById('textUseBtn').addEventListener('click', useTextLogo);
document.getElementById('appName').addEventListener('input', () => {
    if (textTouched) return;
    textInput.value = initialsOf(document.getElementById('appName').value);
    renderTextPreview();
});

// Defaults from the theme and the app name once every file has loaded
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('textBg').value = themeValues.primary;
    document.getElementById('textColor').value = inkOn(themeValues.primary);
    textInput.value = initialsOf(document.getElementById('appName').value);
    renderTextPreview();
});
