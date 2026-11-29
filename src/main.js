// Analytics for things that are not plain clicks (clicks use data-track in the markup). Labels never carry user content.
function track(label) {
    try { if (window.OpenAnalytics && OpenAnalytics.track) OpenAnalytics.track('click', { label: 'app_asset_' + label }); } catch (e) { /* analytics unavailable */ }
}

// Global Variables
let cropper = null;
let cropperImageURL = null; // source currently loaded in the cropper
let currentMode = 'logo'; // 'logo', 'icon', 'favicon'

let sourceImage = null;
// Where each tab's crop sits in the source image (natural pixels) and which tabs were applied; both are saved
let cropNatural = { logo: null, icon: null, favicon: null };
let appliedModes = { logo: false, icon: false, favicon: false };
let sourceGenerated = false; // true for the text / emoji logo: it has its own background, nothing to remove
let sourceHasAlpha = false; // set while the uploaded image is processed
// White-area removal per crop mode: 'all' (every white area) | 'outer' (only white touching the border)
const bgRemoval = { logo: 'all', icon: 'all', favicon: 'all' };
let processedUrls = {}; // source image after removal, cached per removal mode

// Store cropped canvas elements or Data URLs
let croppedData = {
    logoCanvas: null,
    iconCanvas: null,
    faviconCanvas: null
};

// Raw (pre-squareify) cropped canvas per mode, kept so padding changes can be re-applied live
// without compounding on top of an already-squared/padded canvas
let rawCroppedCanvas = {
    icon: null,
    favicon: null
};

// Store per-mode Cropper state (crop box position/size, zoom, rotation) so switching tabs keeps each mode's own view
let cropState = {
    logo: null,
    icon: null,
    favicon: null
};

// Per-mode square options (only meaningful for icon/favicon): 'free' or 'square' crop aspect, plus padding % around content
let squareOptions = {
    icon: { aspect: 'square', padding: 0 },
    favicon: { aspect: 'square', padding: 0 }
};

// DOM Elements
const imageInput = document.getElementById('imageInput');
const cropperImage = document.getElementById('cropperImage');
const cropCard = document.getElementById('cropCard');
const dropZone = document.getElementById('dropZone');
const changeImageBtn = document.getElementById('changeImageBtn');
const squareOptionsPanel = document.getElementById('squareOptions');
const aspectFreeBtn = document.getElementById('aspectFreeBtn');
const aspectSquareBtn = document.getElementById('aspectSquareBtn');
const paddingSlider = document.getElementById('paddingSlider');
const paddingValueLabel = document.getElementById('paddingValueLabel');
const removeAllWhiteInput = document.getElementById('removeAllWhite');
const maskOptionsPanel = document.getElementById('maskOptions');
const iconBgInput = document.getElementById('iconBg');

// Inputs
const appNameInput = document.getElementById('appName');
const appShortNameInput = document.getElementById('appShortName');

// Keep the mockups and the web setup in step with the names
appNameInput.addEventListener('input', () => {
    syncContextNames();
    renderWebSetup();
});
appShortNameInput.addEventListener('input', () => {
    syncContextNames();
    renderWebSetup();
});

// App names shown in the in-context mockups
function syncContextNames() {
    document.querySelectorAll('.ctx-name').forEach(el => { el.textContent = appNameInput.value.trim() || 'App'; });
    document.querySelectorAll('.ctx-short').forEach(el => { el.textContent = appShortNameInput.value.trim() || 'App'; });
}
syncContextNames();

// Drag & Drop Handlers
dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('ag-border-primary', 'ag-bg-primary-faint');
});
dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('ag-border-primary', 'ag-bg-primary-faint');
});
dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('ag-border-primary', 'ag-bg-primary-faint');
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFileSelect(e.dataTransfer.files[0]);
    }
});

// Paste an image from the clipboard (Ctrl+V)
document.addEventListener('paste', (e) => {
    const items = e.clipboardData && e.clipboardData.items;
    if (!items) return;
    for (const item of items) {
        if (item.kind === 'file' && item.type.startsWith('image/')) {
            const file = item.getAsFile();
            if (file) {
                e.preventDefault();
                handleFileSelect(file);
                return;
            }
        }
    }
});

imageInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) {
        handleFileSelect(e.target.files[0]);
    }
});

// Facts and advice about the uploaded image. Returns { svg, w, h, ratio, transparent, notes: [{ level, key }] }
const SOURCE_MIN_PX = 512;
function analyzeSource({ width, height, svg, transparent }) {
    const notes = [];
    const square = Math.abs(width / height - 1) <= 0.02;
    const ratio = square ? '1:1' : (width / height).toFixed(2) + ':1';
    if (!svg) {
        const min = Math.min(width, height);
        if (min < SOURCE_MIN_PX) notes.push({ level: 'warn', key: 'a3.small' });
        if (!square) notes.push({ level: 'warn', key: 'a3.not_square' });
    } else if (!square) {
        notes.push({ level: 'warn', key: 'a3.not_square' });
    }
    return { svg, w: width, h: height, ratio, transparent, notes };
}

// Render the analysis under the drop zone
let sourceInfo = null;
function renderSourceCheck(info) {
    sourceInfo = info;
    const fill = (text) => text.replace('{w}', info.w).replace('{h}', info.h).replace('{ratio}', info.ratio)
        .replace('{alpha}', ToolUI.t(info.transparent ? 'a3.transparent' : 'a3.opaque'));
    document.getElementById('sourceFacts').textContent = fill(ToolUI.t(info.svg ? 'a3.facts_svg' : 'a3.facts'));
    const list = document.getElementById('sourceNotes');
    list.innerHTML = '';
    info.notes.forEach((n) => {
        const li = document.createElement('li');
        li.className = 'flex items-start gap-2 text-xs text-amber-700';
        const icon = document.createElement('i');
        icon.className = 'mt-0.5 fa-solid fa-triangle-exclamation';
        icon.setAttribute('aria-hidden', 'true');
        const text = document.createElement('span');
        text.textContent = fill(ToolUI.t(n.key));
        li.append(icon, text);
        list.appendChild(li);
    });
    document.getElementById('sourceCheck').classList.remove('hidden');
    info.notes.forEach(n => track(({ 'a3.small': 'source_low_resolution', 'a3.not_square': 'source_not_square' }[n.key] || 'source_note') + '_shown'));
}

// Texts are language dependent: redraw when the language changes
document.addEventListener('ag:lang', () => { if (sourceInfo) renderSourceCheck(sourceInfo); });

// Built-in sample so the flow can be tried without a file
document.getElementById('sampleBtn').addEventListener('click', async () => {
    try {
        const blob = await (await fetch('assets/icons/icon-512.png')).blob();
        handleFileSelect(new File([blob], 'sample.png', { type: 'image/png' }));
    } catch (e) {
        ToolUI.alert(ToolUI.t('err.read_image'), { type: 'error' });
    }
});

// opts: { generated } for the text / emoji logo; { restoring, onLoaded } when the saved image is brought back
function handleFileSelect(file, opts = {}) {
    if (!file.type.startsWith('image/')) {
        ToolUI.alert(ToolUI.t('err.invalid_image'), { type: 'error' });
        return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            sourceImage = img;
            sourceGenerated = !!opts.generated;
            updateStepper();
            loadSourceIntoCropper();
            const isSvg = file.type === 'image/svg+xml';
            renderSourceCheck(analyzeSource({
                width: img.naturalWidth || 1024,
                height: img.naturalHeight || 1024,
                svg: isSvg,
                transparent: sourceHasAlpha
            }));
            cropCard.classList.remove('hidden');
            document.getElementById('cropEmpty').classList.add('hidden');
            document.getElementById('sampleRow').classList.add('hidden');
            dropZone.style.display = 'none';
            changeImageBtn.classList.remove('hidden');
            changeImageBtn.classList.add('inline-flex');
            if (!opts.restoring && typeof persistSource === 'function') persistSource(file, opts);
            if (opts.onLoaded) opts.onLoaded();
        };
        img.onerror = () => ToolUI.alert(ToolUI.t('err.read_image'), { type: 'error' });
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

// New source image: drop cached results and old crop positions, then reload the current tab
function loadSourceIntoCropper() {
    if (!sourceImage) return;
    processedUrls = {};
    cropState = { logo: null, icon: null, favicon: null };
    cropNatural = { logo: null, icon: null, favicon: null };
    appliedModes = { logo: false, icon: false, favicon: false };
    switchCropMode(currentMode, true);
}

// The source image as the given tab sees it: opaque images get their white areas removed per that tab's setting
function processedUrlFor(mode) {
    const removal = bgRemoval[mode];
    if (!processedUrls[removal]) processedUrls[removal] = prepareSourceImage(sourceImage, removal);
    return processedUrls[removal];
}

// The checkbox only affects the tab that is open; its crop box, zoom and rotation are kept
function setBgRemovalMode(removal) {
    bgRemoval[currentMode] = removal;
    if (sourceImage) switchCropMode(currentMode);
}

// Draw the uploaded image to a canvas; strip its white background when it has no transparency
function prepareSourceImage(img, removal) {
    const w = img.naturalWidth || 1024;
    const h = img.naturalHeight || 1024;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, w, h);

    const imageData = ctx.getImageData(0, 0, w, h);
    sourceHasAlpha = hasTransparency(imageData);
    if (!sourceHasAlpha && !sourceGenerated) {
        removeWhiteBackground(imageData, removal);
        ctx.putImageData(imageData, 0, 0);
    }
    return canvas.toDataURL('image/png');
}

function hasTransparency(imageData) {
    const d = imageData.data;
    for (let i = 3; i < d.length; i += 4) {
        if (d[i] < 250) return true;
    }
    return false;
}

// mode 'all': remove every near-white pixel, including white areas enclosed by the artwork (e.g. inside letters).
// mode 'outer': only remove white connected to the image border, keeping interior whites.
// Then feather the edge so anti-aliased pixels don't leave a white halo
function removeWhiteBackground(imageData, mode) {
    const { width: w, height: h, data: d } = imageData;
    const HARD = 240; // min channel value treated as pure background
    const SOFT = 200; // min channel value where feathering starts

    const removed = new Uint8Array(w * h);
    const isBg = (p) => Math.min(d[p * 4], d[p * 4 + 1], d[p * 4 + 2]) >= HARD;
    if (mode === 'outer') {
        const stack = [];
        const push = (p) => {
            if (!removed[p] && isBg(p)) {
                removed[p] = 1;
                stack.push(p);
            }
        };
        for (let x = 0; x < w; x++) { push(x); push((h - 1) * w + x); }
        for (let y = 0; y < h; y++) { push(y * w); push(y * w + w - 1); }
        while (stack.length) {
            const p = stack.pop();
            const x = p % w;
            if (x > 0) push(p - 1);
            if (x < w - 1) push(p + 1);
            if (p >= w) push(p - w);
            if (p < w * (h - 1)) push(p + w);
        }
    } else {
        for (let p = 0; p < w * h; p++) {
            if (isBg(p)) removed[p] = 1;
        }
    }

    const edge = [];
    for (let p = 0; p < w * h; p++) {
        if (removed[p]) {
            d[p * 4 + 3] = 0;
            continue;
        }
        const x = p % w;
        const nearRemoved = (x > 0 && removed[p - 1]) || (x < w - 1 && removed[p + 1]) ||
            (p >= w && removed[p - w]) || (p < w * (h - 1) && removed[p + w]);
        if (nearRemoved) edge.push(p);
    }

    for (const p of edge) {
        const i = p * 4;
        const m = Math.min(d[i], d[i + 1], d[i + 2]);
        if (m <= SOFT) continue;
        const a = Math.max(0.05, (255 - m) / (255 - SOFT));
        // Un-blend the white matte from the colour
        for (let c = 0; c < 3; c++) {
            d[i + c] = Math.max(0, Math.min(255, Math.round((d[i + c] - 255 * (1 - a)) / a)));
        }
        d[i + 3] = Math.round(a * 255);
    }
}

// Capture current Cropper position/zoom/rotation so it can be restored later
function captureCropState() {
    if (!cropper) return null;
    return {
        canvasData: cropper.getCanvasData(),
        cropBoxData: cropper.getCropBoxData(),
        imageData: cropper.getImageData()
    };
}

// Reapply a previously captured (or borrowed) Cropper state
function applyCropState(state) {
    if (!cropper || !state) return;
    cropper.rotateTo(state.imageData.rotate || 0);
    cropper.zoomTo(state.imageData.scale || 1);
    cropper.setCanvasData(state.canvasData);
    cropper.setCropBoxData(state.cropBoxData);
}

// Crop tabs: click, arrow keys, Home/End (roving tabindex, selection follows focus)
const cropTabs = document.getElementById('cropTabs');
cropTabs.addEventListener('click', (e) => {
    const tab = e.target.closest('[role="tab"]');
    if (tab) switchCropMode(tab.dataset.mode);
});
cropTabs.addEventListener('keydown', (e) => {
    const tabs = Array.from(cropTabs.querySelectorAll('[role="tab"]'));
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    const next = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    tabs[next].focus();
    switchCropMode(tabs[next].dataset.mode);
});

// Crop area keyboard control: arrows move the box (Shift = fine), +/- zoom, R rotates (Shift+R the other way)
document.getElementById('cropPanel').addEventListener('keydown', (e) => {
    if (!cropper || e.ctrlKey || e.metaKey || e.altKey) return;
    const step = e.shiftKey ? 1 : 10;
    const move = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (move) {
        e.preventDefault();
        const b = cropper.getCropBoxData();
        cropper.setCropBoxData({ left: b.left + move[0], top: b.top + move[1] });
    } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        cropper.zoom(0.1);
    } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        cropper.zoom(-0.1);
    } else if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        cropper.rotate(e.shiftKey ? -90 : 90);
    }
});

// The drop zone behaves like a button for keyboard users
dropZone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        imageInput.click();
    }
});

// The crop as a rectangle in source-image pixels (null while the cropper is not ready)
function naturalCropData() {
    try { return cropper && cropper.ready ? cropper.getData(true) : null; } catch (e) { return null; }
}

// Resolves once the current cropper has loaded its image
function whenCropperReady(timeout = 8000) {
    return new Promise((resolve) => {
        const t0 = Date.now();
        (function poll() {
            if (cropper && cropper.ready) return resolve(true);
            if (Date.now() - t0 > timeout) return resolve(false);
            setTimeout(poll, 40);
        })();
    });
}

// Switch Cropper Mode
function switchCropMode(mode, discardCurrent = false) {
    // Persist the outgoing mode's crop position/zoom/rotation before switching away
    if (cropper && currentMode && !discardCurrent) {
        cropState[currentMode] = captureCropState();
        cropNatural[currentMode] = naturalCropData();
    }
    if (discardCurrent) cropState[mode] = null;

    currentMode = mode;

    // Update UI Tab Styles
    const tabs = {
        logo: document.getElementById('tabLogo'),
        icon: document.getElementById('tabIcon'),
        favicon: document.getElementById('tabFavicon')
    };

    Object.keys(tabs).forEach(key => {
        tabs[key].setAttribute('aria-selected', key === mode);
        tabs[key].tabIndex = key === mode ? 0 : -1;
        if (key === mode) {
            tabs[key].className = "px-3 py-1.5 text-xs font-semibold rounded-md transition ag-bg-primary shadow-sm";
        } else {
            tabs[key].className = "px-3 py-1.5 text-xs font-semibold rounded-md transition text-slate-600 hover:text-slate-900";
        }
    });

    document.getElementById('cropPanel').setAttribute('aria-labelledby', tabs[mode].id);

    // Destroy previous Cropper instance
    if (cropper) {
        cropper.destroy();
    }

    // Each tab crops its own version of the source (white-area removal differs per tab)
    removeAllWhiteInput.checked = bgRemoval[mode] === 'all';
    removeAllWhiteInput.disabled = sourceGenerated;
    if (sourceImage) {
        const url = processedUrlFor(mode);
        if (url !== cropperImageURL) {
            cropperImageURL = url;
            cropperImage.src = url;
        }
    }

    // Show square-only options (aspect toggle + padding) for Icon/Favicon, and sync their controls
    const isSquareMode = mode === 'icon' || mode === 'favicon';

    // Favicon starts from Icon's own crop state AND square options (aspect + padding)
    // if Icon was already cropped and Favicon has no crop state of its own yet
    let restoreState = cropState[mode];
    if (mode === 'favicon' && !restoreState && cropState.icon) {
        restoreState = cropState.icon;
        squareOptions.favicon = { ...squareOptions.icon };
    }

    if (isSquareMode) {
        syncSquareOptionsUI(mode);
    }
    squareOptionsPanel.classList.toggle('hidden', !isSquareMode);
    squareOptionsPanel.classList.toggle('flex', isSquareMode);
    maskOptionsPanel.classList.toggle('hidden', mode !== 'icon');
    maskOptionsPanel.classList.toggle('flex', mode === 'icon');

    // Set Aspect Ratio based on mode
    let aspectRatio = NaN; // Free ratio for Logo
    if (isSquareMode) {
        aspectRatio = squareOptions[mode].aspect === 'square' ? 1 : NaN;
    }

    // Init Cropper
    cropper = new Cropper(cropperImage, {
        aspectRatio: aspectRatio,
        viewMode: 1,
        autoCropArea: 0.9,
        responsive: true,
        background: false,
        zoomOnWheel: false,
        crop: updateMaskOverlay,
        ready() {
            cropperImage.cropper.cropper.addEventListener('wheel', onCropperWheel, { passive: false });
            if (restoreState) {
                applyCropState(restoreState);
            }
        }
    });
}

// Fill for every output that must be opaque: App Store, iOS set, Apple Touch, Android round / Play Store, maskable
const DEFAULT_ICON_BG = '#ffffff';
let iconBg = DEFAULT_ICON_BG;
let iconBgFrame = 0;

function setIconBg(hex) {
    iconBg = hex;
    markDirty();
    iconBgInput.value = hex;
    document.getElementById('iconBgHex').textContent = hex.toUpperCase();
    cancelAnimationFrame(iconBgFrame);
    iconBgFrame = requestAnimationFrame(() => {
        if (croppedData.iconCanvas) updateIconPreviews(croppedData.iconCanvas);
        updateContextPreviews();
    });
}
iconBgInput.addEventListener('input', () => setIconBg(iconBgInput.value));
document.getElementById('iconBgReset').addEventListener('click', () => setIconBg(DEFAULT_ICON_BG));

// Platform mask preview: border-radius of each mask, relative to the icon canvas
const MASK_RADIUS = { none: null, ios: '22.37%', circle: '50%', rounded: '30%' };
let maskShape = 'none';

function setMaskShape(shape) {
    if (!(shape in MASK_RADIUS)) return;
    maskShape = shape;
    maskOptionsPanel.querySelectorAll('button[data-mask]').forEach((btn) => {
        const on = btn.dataset.mask === shape;
        btn.setAttribute('aria-pressed', on);
        btn.className = 'px-2.5 py-1 text-xs font-semibold rounded transition ' +
            (on ? 'ag-bg-primary shadow-sm' : 'text-slate-600 hover:text-slate-900');
    });
    updateMaskOverlay();
}
maskOptionsPanel.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-mask]');
    if (btn) setMaskShape(btn.dataset.mask);
});

// Draw the mask over the final icon canvas: the crop box plus padding, squared on its longest side
function updateMaskOverlay() {
    if (!cropper || !cropper.cropper) return;
    let layer = cropper.cropper.querySelector('.ag-mask-layer');
    if (!layer) {
        layer = document.createElement('div');
        layer.className = 'ag-mask-layer';
        layer.innerHTML = '<div class="ag-mask-shape"></div>';
        cropper.cropper.appendChild(layer);
    }
    const radius = MASK_RADIUS[maskShape];
    const box = cropper.getCropBoxData();
    layer.hidden = !(currentMode === 'icon' && radius && box.width);
    if (layer.hidden) return;
    const pad = squareOptions.icon.padding / 100;
    const side = Math.max(box.width, box.height) / (1 - 2 * pad);
    const shape = layer.firstChild;
    shape.style.width = shape.style.height = side + 'px';
    shape.style.left = (box.left + box.width / 2 - side / 2) + 'px';
    shape.style.top = (box.top + box.height / 2 - side / 2) + 'px';
    shape.style.borderRadius = radius;
}

// Mouse-wheel zoom anchored on the pointer: the image pixel under the cursor stays put.
// The crop box scales with the image (same image region); parts outside the visible container are collapsed.
const MAX_ZOOM_PX_PER_NATURAL = 8;
function onCropperWheel(e) {
    if (!cropper) return;
    e.preventDefault();

    const delta = Math.max(-200, Math.min(200, e.deltaY * (e.deltaMode === 1 ? 16 : 1)));
    let factor = Math.exp(-delta * 0.002);

    const c = cropper.getCanvasData();
    const maxWidth = c.naturalWidth * MAX_ZOOM_PX_PER_NATURAL;
    factor = Math.min(factor, maxWidth / c.width);
    if (factor === 1) return;

    const rect = cropper.cropper.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    const b = cropper.getCropBoxData();
    const rel = {
        l: (b.left - c.left) / c.width,
        t: (b.top - c.top) / c.height,
        r: (b.left + b.width - c.left) / c.width,
        b: (b.top + b.height - c.top) / c.height
    };

    cropper.setCanvasData({
        left: px - (px - c.left) * factor,
        top: py - (py - c.top) * factor,
        width: c.width * factor,
        height: c.height * factor
    });

    const c2 = cropper.getCanvasData();
    const v = cropper.getContainerData();
    const left = Math.max(0, c2.left + rel.l * c2.width);
    const top = Math.max(0, c2.top + rel.t * c2.height);
    const right = Math.min(v.width, c2.left + rel.r * c2.width);
    const bottom = Math.min(v.height, c2.top + rel.b * c2.height);
    if (right - left < 10 || bottom - top < 10) return;
    cropper.setCropBoxData({ left, top, width: right - left, height: bottom - top });
}

// Sync the aspect-toggle / padding slider UI to the given mode's saved square options
function syncSquareOptionsUI(mode) {
    const opts = squareOptions[mode];
    const activeClass = "px-2.5 py-1 text-xs font-semibold rounded transition ag-bg-primary shadow-sm";
    const inactiveClass = "px-2.5 py-1 text-xs font-semibold rounded transition text-slate-600 hover:text-slate-900";
    aspectFreeBtn.className = opts.aspect === 'free' ? activeClass : inactiveClass;
    aspectSquareBtn.className = opts.aspect === 'square' ? activeClass : inactiveClass;
    paddingSlider.value = opts.padding;
    paddingValueLabel.textContent = opts.padding + '%';
}

// Toggle Free vs 1:1 crop aspect for the current (Icon/Favicon) mode
function setAspectMode(aspect) {
    if (currentMode !== 'icon' && currentMode !== 'favicon') return;
    squareOptions[currentMode].aspect = aspect;
    syncSquareOptionsUI(currentMode);

    if (cropper) {
        // Cropper re-initialises the crop box when the ratio changes; keep the user's selection when going free
        const boxData = cropper.getCropBoxData();
        cropper.setAspectRatio(aspect === 'square' ? 1 : NaN);
        if (aspect === 'free') {
            cropper.setCropBoxData(boxData);
        } else {
            // Square box centered on the previous box's center (side = its shorter edge, so it stays inside it)
            const side = Math.min(boxData.width, boxData.height);
            cropper.setCropBoxData({
                left: boxData.left + boxData.width / 2 - side / 2,
                top: boxData.top + boxData.height / 2 - side / 2,
                width: side,
                height: side
            });
        }
    }
}

// Update padding % (spacing between cropped content and the square canvas edge) for the current mode.
// If this mode was already applied, immediately re-render its square output with the new padding.
function setPaddingValue(value) {
    if (currentMode !== 'icon' && currentMode !== 'favicon') return;
    const padding = parseInt(value, 10) || 0;
    squareOptions[currentMode].padding = padding;
    paddingValueLabel.textContent = padding + '%';
    updateMaskOverlay();

    const raw = rawCroppedCanvas[currentMode];
    if (raw) {
        markDirty();
        applySquareResult(currentMode, squareifyCanvas(raw, padding));
    }
}

// Store the squared canvas for a mode, refresh its previews, and cascade to Favicon
// when it is still borrowing Icon's raw crop (kept in sync live as Icon's padding changes)
function applySquareResult(mode, squareCanvas) {
    if (mode === 'icon') {
        croppedData.iconCanvas = squareCanvas;
        updateIconPreviews(squareCanvas);

        if (!rawCroppedCanvas.favicon) {
            croppedData.faviconCanvas = squareCanvas;
            updateFaviconPreviews(squareCanvas);
        }
    } else if (mode === 'favicon') {
        croppedData.faviconCanvas = squareCanvas;
        updateFaviconPreviews(squareCanvas);
    }

    updateContextPreviews();
    checkStatusAndUpdateDownload();
}

function rotateCropper(degree) {
    if (cropper) cropper.rotate(degree);
}

function resetCropper() {
    if (cropper) cropper.reset();
}

// Apply Crop for current mode
// opts.silent: bringing a saved crop back, so it is not a new change and leaves the theme alone
function applyCurrentCrop(opts = {}) {
    if (!cropper) return;

    const croppedCanvas = cropper.getCroppedCanvas({
        imageSmoothingEnabled: true,
        imageSmoothingQuality: 'high'
    });
    if (!croppedCanvas) return; // cropper not ready yet (just switched tab)

    if (currentMode === 'logo') {
        croppedData.logoCanvas = fitWithin(croppedCanvas, LOGO_MAX_SIZE);
        updateLogoPreviews(croppedData.logoCanvas);
    } else if (currentMode === 'icon' || currentMode === 'favicon') {
        // Icon/Favicon always output a square: a free-form crop gets centered onto a square canvas,
        // and padding adds transparent spacing between the content and the square's edge either way.
        rawCroppedCanvas[currentMode] = croppedCanvas;
        applySquareResult(currentMode, squareifyCanvas(croppedCanvas, squareOptions[currentMode].padding));
    }

    appliedModes[currentMode] = true;
    cropNatural[currentMode] = naturalCropData();
    updateContextPreviews();
    if (!opts.silent) markDirty();
    checkStatusAndUpdateDownload();

    // Re-derive the theme palette only when the Logo crop was applied (not App Icon / Favicon)
    if (currentMode === 'logo' && typeof suggestThemeFromLogo === 'function') suggestThemeFromLogo({ keepTheme: !!opts.silent });
}

// Center the (possibly non-square) cropped content onto a transparent square canvas,
// with extra padding percent reserved as empty spacing around it on every side.
function squareifyCanvas(srcCanvas, paddingPercent) {
    // Canvas size = content's longest side scaled back up so the padding on each side fits outside it
    const contentSize = Math.max(srcCanvas.width, srcCanvas.height);
    const canvasSize = Math.round(contentSize / (1 - (paddingPercent || 0) / 100 * 2));

    const destCanvas = document.createElement('canvas');
    destCanvas.width = canvasSize;
    destCanvas.height = canvasSize;
    const ctx = destCanvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Content keeps its original size/aspect ratio, centered within the square
    const dx = (canvasSize - srcCanvas.width) / 2;
    const dy = (canvasSize - srcCanvas.height) / 2;

    ctx.drawImage(srcCanvas, dx, dy, srcCanvas.width, srcCanvas.height);
    return destCanvas;
}

const LOGO_MAX_SIZE = 480;

// Scale down to fit inside maxSize x maxSize (aspect kept, never upscaled)
function fitWithin(srcCanvas, maxSize) {
    const scale = Math.min(1, maxSize / srcCanvas.width, maxSize / srcCanvas.height);
    if (scale === 1) return srcCanvas;
    const dest = document.createElement('canvas');
    dest.width = Math.max(1, Math.round(srcCanvas.width * scale));
    dest.height = Math.max(1, Math.round(srcCanvas.height * scale));
    const ctx = dest.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(srcCanvas, 0, 0, dest.width, dest.height);
    return dest;
}

// Copy a canvas, mapping each pixel's RGB through fn(r, g, b) -> [r, g, b]; alpha is preserved
function mapPixels(srcCanvas, fn) {
    const dest = document.createElement('canvas');
    dest.width = srcCanvas.width;
    dest.height = srcCanvas.height;
    const ctx = dest.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(srcCanvas, 0, 0);
    const imageData = ctx.getImageData(0, 0, dest.width, dest.height);
    const d = imageData.data;
    for (let i = 0; i < d.length; i += 4) {
        const [r, g, b] = fn(d[i], d[i + 1], d[i + 2]);
        d[i] = r;
        d[i + 1] = g;
        d[i + 2] = b;
    }
    ctx.putImageData(imageData, 0, 0);
    return dest;
}

function toWhiteScale(canvas) {
    return mapPixels(canvas, () => [255, 255, 255]);
}

function toGrayscale(canvas) {
    return mapPixels(canvas, (r, g, b) => {
        const y = Math.round(0.299 * r + 0.587 * g + 0.114 * b);
        return [y, y, y];
    });
}

function withWhiteBackground(canvas) {
    const dest = document.createElement('canvas');
    dest.width = canvas.width;
    dest.height = canvas.height;
    const ctx = dest.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, dest.width, dest.height);
    ctx.drawImage(canvas, 0, 0);
    return dest;
}

// Show a canvas in a preview <img> and append its pixel size to the file-name tag next to it
function setPreview(imgId, canvas) {
    const img = document.getElementById(imgId);
    img.src = canvas.toDataURL('image/png');
    const tag = img.parentElement.querySelector('span');
    if (tag) {
        tag.dataset.file = tag.dataset.file || tag.textContent;
        tag.textContent = `${tag.dataset.file} · ${canvas.width}×${canvas.height}`;
    }
}

function updateLogoPreviews(canvas) {
    setPreview('preview_logo', canvas);
    setPreview('preview_logo_whitescale', toWhiteScale(canvas));
    setPreview('preview_logo_white', withWhiteBackground(canvas));
    setPreview('preview_logo_gray', toGrayscale(canvas));
}

const ICON_SIZE = 320;
const APPSTORE_SIZE = 1024;

function resizeCanvas(srcCanvas, width, height) {
    const dest = document.createElement('canvas');
    dest.width = width;
    dest.height = height;
    const ctx = dest.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(srcCanvas, 0, 0, width, height);
    return dest;
}

function updateIconPreviews(sourceCanvas) {
    let canvas = resizeCanvas(sourceCanvas, ICON_SIZE, ICON_SIZE);
    setPreview('preview_icon', canvas);
    setPreview('preview_icon_whitescale', toWhiteScale(canvas));
    setPreview('preview_icon_white', withWhiteBackground(canvas));
    setPreview('preview_icon_gray', toGrayscale(canvas));
    canvas = sourceCanvas;

    // Also resize previews for mobile
    document.getElementById('preview_apple').src = resizeCanvasToDataURL(canvas, 180, 180, true);
    document.getElementById('preview_android').src = resizeCanvasToDataURL(canvas, 512, 512, true);
    document.getElementById('preview_appstore').src = resizeCanvasToDataURL(canvas, APPSTORE_SIZE, APPSTORE_SIZE, true);
}

function updateFaviconPreviews(canvas) {
    document.getElementById('preview_favicon16').src = resizeCanvasToDataURL(canvas, 16, 16);
    document.getElementById('preview_favicon').src = resizeCanvasToDataURL(canvas, 32, 32);
}

// Fill the in-context mockups. Each one uses only its own crop (the logo never stands in for the App Icon or
// Favicon); until then it keeps its placeholder. The Favicon follows the App Icon until it gets its own crop.
function updateContextPreviews() {
    const squared = (c) => (c.width === c.height ? c : squareifyCanvas(c, 0));
    const logo = croppedData.logoCanvas;
    const icon = croppedData.iconCanvas;
    const fav = croppedData.faviconCanvas || icon;
    if (logo) document.getElementById('ctx_logo').src = logo.toDataURL('image/png');
    if (fav) document.getElementById('ctx_fav').src = resizeCanvasToDataURL(squared(fav), 32, 32);
    if (!icon) return;
    const sq = squared(icon);
    const opaque = resizeCanvasToDataURL(sq, 192, 192, true);
    ['ctx_ios', 'ctx_and_circle', 'ctx_and_round'].forEach(id => { document.getElementById(id).src = opaque; });
    document.getElementById('ctx_splash').src = resizeCanvasToDataURL(sq, 192, 192);
}

function resizeCanvasToDataURL(srcCanvas, width, height, opaque = false) {
    const destCanvas = document.createElement('canvas');
    destCanvas.width = width;
    destCanvas.height = height;
    const ctx = destCanvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    if (opaque) {
        ctx.fillStyle = iconBg;
        ctx.fillRect(0, 0, width, height);
    }

    ctx.drawImage(srcCanvas, 0, 0, width, height);
    return destCanvas.toDataURL('image/png');
}

function resizeCanvasToBlob(srcCanvas, width, height, opaque = false) {
    return new Promise((resolve) => {
        const destCanvas = document.createElement('canvas');
        destCanvas.width = width;
        destCanvas.height = height;
        const ctx = destCanvas.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';

        if (opaque) {
            ctx.fillStyle = iconBg;
            ctx.fillRect(0, 0, width, height);
        }

        ctx.drawImage(srcCanvas, 0, 0, width, height);
        destCanvas.toBlob((blob) => resolve(blob), 'image/png');
    });
}

// ---------- Web setup: the snippet and manifest that ship in the ZIP ----------
function buildManifest(appName, appShortName) {
    return {
        "name": appName,
        "short_name": appShortName,
        "icons": [
            { "src": "/images/android-chrome-192x192.png", "sizes": "192x192", "type": "image/png" },
            { "src": "/images/android-chrome-512x512.png", "sizes": "512x512", "type": "image/png" }
        ],
        "theme_color": themeValues.primary,
        "background_color": themeValues.bg,
        "display": "standalone"
    };
}

function buildHeadSnippet() {
    return [
        '<link rel="icon" href="/favicon.ico" sizes="any">',
        '<link rel="icon" type="image/png" sizes="32x32" href="/images/favicon-32x32.png">',
        '<link rel="icon" type="image/png" sizes="16x16" href="/images/favicon-16x16.png">',
        '<link rel="apple-touch-icon" sizes="180x180" href="/images/apple-touch-icon.png">',
        '<link rel="manifest" href="/site.webmanifest">',
        '<meta name="theme-color" content="' + themeValues.primary + '">',
        '<link rel="stylesheet" href="/css/theme-variables.css">'
    ].join('\n');
}

function currentAppNames() {
    return { name: appNameInput.value.trim() || 'My App', short: appShortNameInput.value.trim() || 'App' };
}

function renderWebSetup() {
    const head = document.getElementById('headSnippet');
    if (!head || !themeValues.primary) return;
    const { name, short } = currentAppNames();
    head.textContent = buildHeadSnippet();
    document.getElementById('manifestJson').textContent = JSON.stringify(buildManifest(name, short), null, 2);
}

document.getElementById('webSetup').addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    try {
        await navigator.clipboard.writeText(document.getElementById(btn.dataset.copy).textContent);
        ToolUI.toast(ToolUI.t('c1.copied'));
    } catch (err) {
        ToolUI.toast(ToolUI.t('toast.copy_failed'), { type: 'error' });
    }
});
document.addEventListener('DOMContentLoaded', renderWebSetup);

// ---------- Icon set presets ----------
const PLATFORM_PRESETS = { min: [], full: ['android', 'ios', 'web'] };

function applyPlatformPreset(name) {
    const on = PLATFORM_PRESETS[name];
    PLATFORM_SETS.forEach(key => {
        const box = document.getElementById('platform-' + key);
        box.checked = on.includes(key);
        box.dispatchEvent(new Event('change', { bubbles: true }));
    });
}

function updatePlatformPresets() {
    const chosen = selectedPlatformSets().slice().sort().join(',');
    document.querySelectorAll('#platformPresets button[data-preset]').forEach(btn => {
        const match = PLATFORM_PRESETS[btn.dataset.preset].slice().sort().join(',') === chosen;
        btn.setAttribute('aria-pressed', match);
        btn.className = 'px-2.5 py-1 text-xs font-semibold rounded transition ' + (match ? 'ag-bg-primary shadow-sm' : 'text-slate-600 hover:text-slate-900');
    });
    document.querySelectorAll('[data-count]').forEach(el => { el.textContent = '+' + ZIP_PLATFORM_FILES[el.dataset.count]; });
}

document.getElementById('platformPresets').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-preset]');
    if (btn) applyPlatformPreset(btn.dataset.preset);
});
// PLATFORM_SETS lives in a later file, so wire these up once everything has loaded
document.addEventListener('DOMContentLoaded', () => {
    PLATFORM_SETS.forEach(key => document.getElementById('platform-' + key).addEventListener('change', updatePlatformPresets));
    updatePlatformPresets();
});

// Files in the ZIP: the base set plus each extra icon set that is ticked
const ZIP_BASE_FILES = 22;
const ZIP_PLATFORM_FILES = { android: 19, ios: 16, web: 15 };
let zipBusy = false;
let zipPercent = 0;

// Progress stepper and the "changes not yet downloaded" flag
let dirty = false;
let exportedOnce = false;
function markDirty() {
    dirty = true;
    updateStepper();
}

function updateStepper() {
    const done = {
        image: !!sourceImage,
        crop: !!(croppedData.logoCanvas || croppedData.iconCanvas || croppedData.faviconCanvas),
        theme: typeof themeEdited !== 'undefined' && themeEdited,
        download: exportedOnce && !dirty
    };
    const steps = Array.from(document.querySelectorAll('#stepper .step-item'));
    const current = steps.find(li => !done[li.dataset.step]);
    steps.forEach((li) => {
        const state = done[li.dataset.step] ? 'done' : (li === current ? 'current' : 'todo');
        li.dataset.state = state;
        const btn = li.querySelector('.step-btn');
        if (li === current) btn.setAttribute('aria-current', 'step'); else btn.removeAttribute('aria-current');
        const dot = li.querySelector('.step-dot');
        dot.innerHTML = state === 'done' ? '<i class="fa-solid fa-check" aria-hidden="true"></i>' : String(steps.indexOf(li) + 1);
    });
}

document.getElementById('stepper').addEventListener('click', (e) => {
    const btn = e.target.closest('.step-btn');
    if (!btn) return;
    let id = btn.dataset.target;
    if (id === 'crop') id = cropCard.classList.contains('hidden') ? 'cropEmpty' : 'cropCard';
    document.getElementById(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
});

function zipFileCount() {
    return ZIP_BASE_FILES + selectedPlatformSets().reduce((n, key) => n + ZIP_PLATFORM_FILES[key], 0);
}

function updateDownloadState() {
    updateStepper();
    const ready = !!(croppedData.logoCanvas || croppedData.iconCanvas || croppedData.faviconCanvas);
    const btn = document.getElementById('downloadBtn');
    btn.disabled = !ready || zipBusy;
    btn.setAttribute('aria-busy', zipBusy);
    document.getElementById('downloadIcon').className = 'fa-solid ' + (zipBusy ? 'fa-spinner fa-spin' : 'fa-file-zipper');
    document.getElementById('downloadLabel').textContent = zipBusy ? ToolUI.t('b3.busy', { p: zipPercent }) : ToolUI.t('s4.download');
    document.getElementById('zipSummary').textContent = ToolUI.t('b3.summary', { n: zipFileCount() });
    document.getElementById('zipReason').classList.toggle('hidden', ready);
}

function checkStatusAndUpdateDownload() {
    updateDownloadState();
}

document.addEventListener('ag:lang', updateDownloadState);
['android', 'ios', 'web'].forEach(key => {
    document.getElementById('platform-' + key).addEventListener('change', updateDownloadState);
});
// Runs after the whole bundle has loaded (it uses helpers defined in later files)
document.addEventListener('DOMContentLoaded', updateDownloadState);

function formatBytes(bytes) {
    return bytes >= 1048576 ? (bytes / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(bytes / 1024)) + ' KB';
}

// ZIP Export: one run at a time, with progress on the button and a toast when done
async function generateAndDownloadZip() {
    if (zipBusy) return;
    zipBusy = true;
    zipPercent = 0;
    updateDownloadState();
    try {
        await buildZip();
    } catch (e) {
        console.error(e);
        ToolUI.toast(ToolUI.t('b3.fail'), { type: 'error' });
    } finally {
        zipBusy = false;
        updateDownloadState();
    }
}

async function buildZip() {
    const zip = new JSZip();
    const appName = appNameInput.value.trim() || "My App";
    const appShortName = appShortNameInput.value.trim() || "App";

    // Fallbacks if user missed cropping certain options
    const logoSource = croppedData.logoCanvas || croppedData.iconCanvas || croppedData.faviconCanvas;
    const logoCanvas = logoSource && fitWithin(logoSource, LOGO_MAX_SIZE);
    const iconCanvas = croppedData.iconCanvas || croppedData.logoCanvas || croppedData.faviconCanvas;
    const faviconCanvas = croppedData.faviconCanvas || croppedData.iconCanvas || croppedData.logoCanvas;

    if (!logoCanvas || !iconCanvas || !faviconCanvas) {
        await ToolUI.alert(ToolUI.t('err.no_crop'), { type: 'warning' });
        return;
    }

    const toBlob = (canvas) => new Promise(r => canvas.toBlob(r, 'image/png'));
    const images = zip.folder('images');

    // Logo (max 480x480) and its variants
    images.file("logo.png", await toBlob(logoCanvas));
    images.file("logo_white.png", await toBlob(toWhiteScale(logoCanvas)));
    images.file("logo_white_bg.png", await toBlob(withWhiteBackground(logoCanvas)));
    images.file("logo_grayscale.png", await toBlob(toGrayscale(logoCanvas)));

    // App icon (320x320) and its variants
    const icon320 = resizeCanvas(iconCanvas, ICON_SIZE, ICON_SIZE);
    images.file("icon.png", await toBlob(icon320));
    images.file("icon_white.png", await toBlob(toWhiteScale(icon320)));
    images.file("icon_white_bg.png", await toBlob(withWhiteBackground(icon320)));
    images.file("icon_grayscale.png", await toBlob(toGrayscale(icon320)));

    // Favicons (favicon.ico stays at the zip root)
    const favicon32Blob = await resizeCanvasToBlob(faviconCanvas, 32, 32);
    images.file("favicon.png", favicon32Blob);
    images.file("favicon-32x32.png", favicon32Blob);
    images.file("favicon-16x16.png", await resizeCanvasToBlob(faviconCanvas, 16, 16));
    zip.file("favicon.ico", favicon32Blob); // PNG payload with an .ico extension

    // Mobile / store icons (rendered from the full-size app icon)
    images.file("android-chrome-192x192.png", await resizeCanvasToBlob(iconCanvas, 192, 192, true));
    images.file("android-chrome-512x512.png", await resizeCanvasToBlob(iconCanvas, 512, 512, true));
    images.file("apple-touch-icon.png", await resizeCanvasToBlob(iconCanvas, 180, 180, true));
    // App Store, Apple Touch and Android Chrome icons are opaque, so they get the app background
    images.file("appstore-1024x1024.png", await resizeCanvasToBlob(iconCanvas, APPSTORE_SIZE, APPSTORE_SIZE, true));

    // site.webmanifest and a paste-ready <head> snippet
    zip.file("site.webmanifest", JSON.stringify(buildManifest(appName, appShortName), null, 2));
    zip.file("README-head-snippet.txt", '<!-- Paste inside <head> -->\n' + buildHeadSnippet() + '\n');

    // css/theme-variables.css (from the Theme Variable Picker)
    zip.file("css/theme-variables.css", buildThemeCSS());

    // index.html (standalone preview of the theme, same content as the live preview popup)
    zip.file("index.html", buildPreviewHTML(appName));

    // preview.html (logo test sheet) and presentation.html (brand deck), built from the images above
    zip.file("preview.html", buildLogoTestHTML(appName, logoCanvas.width / logoCanvas.height));
    zip.file("presentation.html", buildPresentationHTML(appName, new Date().toISOString().slice(0, 10)));

    // icons/android, icons/ios, icons/web (optional extra sets)
    await addPlatformIcons(zip, iconCanvas, selectedPlatformSets());

    // Generate ZIP and trigger save
    const content = await zip.generateAsync({ type: "blob" }, (meta) => {
        zipPercent = Math.round(meta.percent);
        updateDownloadState();
    });
    const slug = appName
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/đ/g, 'd')
        .replace(/Đ/g, 'D')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '') || 'app';
    const fileName = slug + '_assets.zip';
    saveAs(content, fileName);
    exportedOnce = true;
    dirty = false;
    const files = Object.values(zip.files).filter(f => !f.dir).length;
    ToolUI.toast(ToolUI.t('b3.done', { name: fileName, n: files, size: formatBytes(content.size) }));
}
