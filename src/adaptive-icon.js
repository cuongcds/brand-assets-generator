// Android adaptive icon: separate foreground / background layers, a preview through common launcher masks,
// and an optional monochrome layer for Android 13 themed icons. Feeds the Android set in platform-icons.js.
// Nothing changes in the exported files until a layer is uploaded or the monochrome layer is switched on.

const adaptive = {
    fg: null,            // uploaded foreground canvas; null = use the App Icon crop
    fgName: '',
    bgMode: 'color',     // 'color' | 'image'
    bgColor: '#ffffff',
    bgTouched: false,    // until the user picks a color, the background follows "App background"
    bgImage: null,       // uploaded background canvas
    bgName: '',
    mono: false
};

const ADAPTIVE_FG_SCALE = 0.66;       // artwork size inside the 108dp layer (same as the exported foreground)
const ADAPTIVE_PREVIEW = 216;         // working resolution of the previews
const ADAPTIVE_MAX_SIDE = 1024;       // uploaded layers are scaled down to this
const ADAPTIVE_BASE_FILES = 19;       // the Android set without custom layers or monochrome
const ADAPTIVE_DENSITIES = 5;
const ADAPTIVE_MASKS = { circle: '50%', squircle: '30%', rounded: '14%' };

function adaptiveForegroundSource() {
    return adaptive.fg || croppedData.iconCanvas || croppedData.logoCanvas || croppedData.faviconCanvas || null;
}

// True when a noticeable part of the image is transparent (a monochrome layer needs a shape to work with)
function canvasHasAlpha(canvas) {
    const c = document.createElement('canvas');
    c.width = c.height = 48;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(canvas, 0, 0, 48, 48);
    const d = ctx.getImageData(0, 0, 48, 48).data;
    let clear = 0;
    for (let i = 3; i < d.length; i += 4) if (d[i] < 200) clear++;
    return clear >= 48 * 48 * 0.01;
}

function adaptiveMonoActive() {
    const fg = adaptiveForegroundSource();
    return adaptive.mono && !!fg && canvasHasAlpha(fg);
}

function adaptiveBgIsImage() {
    return adaptive.bgMode === 'image' && !!adaptive.bgImage;
}

// Custom layers mean the legacy (pre-Android 8) icons must be built from them too
function adaptiveIsCustom() {
    return !!adaptive.fg || adaptiveBgIsImage();
}

// Files in icons/android: 19 by default; an image background replaces values/ic_launcher_background.xml with
// five PNGs (+4); the monochrome layer adds five PNGs
function androidFileCount() {
    return ADAPTIVE_BASE_FILES + (adaptiveBgIsImage() ? ADAPTIVE_DENSITIES - 1 : 0) + (adaptiveMonoActive() ? ADAPTIVE_DENSITIES : 0);
}

// ---------- drawing ----------
function newSquare(size) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    return [c, ctx];
}

// Draw `img` inside a box of `box` px centered on the canvas, keeping its aspect ratio
function drawFitted(ctx, img, size, box) {
    const k = Math.min(box / img.width, box / img.height);
    const w = img.width * k, h = img.height * k;
    ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
}

function drawBackgroundLayer(ctx, size, cfg) {
    if (cfg.bgImage) {
        const k = Math.max(size / cfg.bgImage.width, size / cfg.bgImage.height);
        const w = cfg.bgImage.width * k, h = cfg.bgImage.height * k;
        ctx.drawImage(cfg.bgImage, (size - w) / 2, (size - h) / 2, w, h);
    } else {
        ctx.fillStyle = cfg.bgColor;
        ctx.fillRect(0, 0, size, size);
    }
}

function renderBackgroundLayer(cfg, size) {
    const [c, ctx] = newSquare(size);
    drawBackgroundLayer(ctx, size, cfg);
    return c;
}

function renderForegroundLayer(cfg, size) {
    const [c, ctx] = newSquare(size);
    drawFitted(ctx, cfg.fg, size, size * ADAPTIVE_FG_SCALE);
    return c;
}

// Black silhouette of the foreground: Android tints it with the user's wallpaper colors
function renderMonochromeLayer(cfg, size, color = '#000000') {
    const [c, ctx] = newSquare(size);
    drawFitted(ctx, cfg.fg, size, size * ADAPTIVE_FG_SCALE);
    ctx.globalCompositeOperation = 'source-in';
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, size, size);
    return c;
}

// Background plus foreground on the 108dp canvas
function renderComposite(cfg, size) {
    const [c, ctx] = newSquare(size);
    drawBackgroundLayer(ctx, size, cfg);
    drawFitted(ctx, cfg.fg, size, size * ADAPTIVE_FG_SCALE);
    return c;
}

// The 72dp window of a 108dp layer that a launcher actually shows (the rest is for parallax)
function visibleWindow(layer, out) {
    const [c, ctx] = newSquare(out);
    const s = layer.width;
    ctx.drawImage(layer, s / 6, s / 6, s * 2 / 3, s * 2 / 3, 0, 0, out, out);
    return c;
}

// Everything the exporter needs, captured at one moment
function adaptiveSnapshot() {
    const fg = adaptiveForegroundSource();
    return {
        fg,
        bgImage: adaptiveBgIsImage() ? adaptive.bgImage : null,
        bgColor: adaptive.bgColor,
        mono: adaptiveMonoActive(),
        custom: adaptiveIsCustom()
    };
}

// ---------- preview ----------
let adaptiveFrame = 0;
function scheduleAdaptivePreview() {
    cancelAnimationFrame(adaptiveFrame);
    adaptiveFrame = requestAnimationFrame(renderAdaptivePreview);
}

function paintPreviewCanvas(id, source) {
    const out = document.getElementById(id);
    if (!out) return;
    const ctx = out.getContext('2d');
    ctx.clearRect(0, 0, out.width, out.height);
    if (source) ctx.drawImage(source, 0, 0, out.width, out.height);
    out.classList.toggle('opacity-40', !source);
}

function renderAdaptivePreview() {
    const cfg = adaptiveSnapshot();
    const empty = document.getElementById('adEmpty');
    if (!document.getElementById('adPrev_circle')) return;
    empty.classList.toggle('hidden', !!cfg.fg);
    const note = document.getElementById('adNote');
    let noteKey = '';
    if (cfg.fg && adaptive.mono && !cfg.mono) noteKey = 'd3.mono_need';
    note.classList.toggle('hidden', !noteKey);
    if (noteKey) note.textContent = ToolUI.t(noteKey);

    if (!cfg.fg) {
        Object.keys(ADAPTIVE_MASKS).forEach(k => paintPreviewCanvas('adPrev_' + k, null));
        paintPreviewCanvas('adPrev_mono', null);
        return;
    }
    const window72 = visibleWindow(renderComposite(cfg, ADAPTIVE_PREVIEW), 96);
    Object.keys(ADAPTIVE_MASKS).forEach(k => paintPreviewCanvas('adPrev_' + k, window72));
    if (canvasHasAlpha(cfg.fg)) {
        const hue = hexToHSL(themeValues.primary || '#4f46e5').h;
        const [tile, ctx] = newSquare(ADAPTIVE_PREVIEW);
        ctx.fillStyle = hslToHex(hue, 35, 88);
        ctx.fillRect(0, 0, ADAPTIVE_PREVIEW, ADAPTIVE_PREVIEW);
        ctx.drawImage(renderMonochromeLayer(cfg, ADAPTIVE_PREVIEW, hslToHex(hue, 50, 24)), 0, 0);
        paintPreviewCanvas('adPrev_mono', visibleWindow(tile, 96));
    } else {
        paintPreviewCanvas('adPrev_mono', null);
    }
}

// Counts and the download summary depend on this card
function refreshAdaptive() {
    scheduleAdaptivePreview();
    if (typeof updatePlatformPresets === 'function') updatePlatformPresets();
    if (typeof updateDownloadState === 'function') updateDownloadState();
}

// ---------- controls ----------
function layerFromFile(file) {
    return new Promise((resolve) => {
        if (!file || !file.type.startsWith('image/')) {
            ToolUI.alert(ToolUI.t('err.invalid_image'), { type: 'error' });
            return resolve(null);
        }
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
            const k = Math.min(1, ADAPTIVE_MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
            const c = document.createElement('canvas');
            c.width = Math.max(1, Math.round(img.naturalWidth * k));
            c.height = Math.max(1, Math.round(img.naturalHeight * k));
            c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
            URL.revokeObjectURL(url);
            resolve(c);
        };
        img.onerror = () => {
            URL.revokeObjectURL(url);
            ToolUI.alert(ToolUI.t('err.read_image'), { type: 'error' });
            resolve(null);
        };
        img.src = url;
    });
}

function updateAdaptiveControls() {
    document.getElementById('adFgName').textContent = adaptive.fg ? adaptive.fgName : ToolUI.t('d3.from_crop');
    document.getElementById('adFgReset').classList.toggle('hidden', !adaptive.fg);
    const image = adaptive.bgMode === 'image';
    document.querySelectorAll('#adBgMode button[data-bg]').forEach(btn => {
        const on = btn.dataset.bg === adaptive.bgMode;
        btn.setAttribute('aria-pressed', on);
        btn.className = 'px-2.5 py-1 text-xs font-semibold rounded transition ' + (on ? 'ag-bg-primary shadow-sm' : 'text-slate-600 hover:text-slate-900');
    });
    document.getElementById('adBgColorRow').classList.toggle('hidden', image);
    document.getElementById('adBgImageRow').classList.toggle('hidden', !image);
    document.getElementById('adBgName').textContent = adaptive.bgImage ? adaptive.bgName : '';
    document.getElementById('adBgColor').value = adaptive.bgColor;
    document.getElementById('adMono').checked = adaptive.mono;
}

// The background color follows "App background" until the user chooses one here
function syncAdaptiveBg() {
    if (!adaptive.bgTouched) adaptive.bgColor = iconBg;
    updateAdaptiveControls();
    refreshAdaptive();
}

document.getElementById('adFgInput').addEventListener('change', async (e) => {
    const layer = await layerFromFile(e.target.files && e.target.files[0]);
    if (layer) {
        adaptive.fg = layer;
        adaptive.fgName = e.target.files[0].name;
        markDirty();
        updateAdaptiveControls();
        refreshAdaptive();
    }
    e.target.value = '';
});
document.getElementById('adFgReset').addEventListener('click', () => {
    adaptive.fg = null;
    adaptive.fgName = '';
    markDirty();
    updateAdaptiveControls();
    refreshAdaptive();
});
document.getElementById('adBgMode').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-bg]');
    if (!btn) return;
    adaptive.bgMode = btn.dataset.bg;
    markDirty();
    updateAdaptiveControls();
    refreshAdaptive();
});
document.getElementById('adBgColor').addEventListener('input', (e) => {
    adaptive.bgColor = e.target.value;
    adaptive.bgTouched = true;
    markDirty();
    refreshAdaptive();
});
document.getElementById('adBgInput').addEventListener('change', async (e) => {
    const layer = await layerFromFile(e.target.files && e.target.files[0]);
    if (layer) {
        adaptive.bgImage = layer;
        adaptive.bgName = e.target.files[0].name;
        markDirty();
        updateAdaptiveControls();
        refreshAdaptive();
    }
    e.target.value = '';
});
document.getElementById('adMono').addEventListener('change', (e) => {
    adaptive.mono = e.target.checked;
    markDirty();
    refreshAdaptive();
});
document.addEventListener('ag:lang', () => { updateAdaptiveControls(); scheduleAdaptivePreview(); });
document.addEventListener('DOMContentLoaded', () => {
    adaptive.bgColor = iconBg;
    updateAdaptiveControls();
    refreshAdaptive();
});
