// Global Variables
let cropper = null;
let originalImageURL = null;
let currentMode = 'logo'; // 'logo', 'icon', 'favicon'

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
const downloadBtn = document.getElementById('downloadBtn');
const cropStatus = document.getElementById('cropStatus');
const squareOptionsPanel = document.getElementById('squareOptions');
const aspectFreeBtn = document.getElementById('aspectFreeBtn');
const aspectSquareBtn = document.getElementById('aspectSquareBtn');
const paddingSlider = document.getElementById('paddingSlider');
const paddingValueLabel = document.getElementById('paddingValueLabel');

// Inputs
const appNameInput = document.getElementById('appName');
const appShortNameInput = document.getElementById('appShortName');

// Update Manifest Preview on text change
appNameInput.addEventListener('input', (e) => {
    document.getElementById('manifest_name').innerText = e.target.value || 'App';
});
appShortNameInput.addEventListener('input', (e) => {
    document.getElementById('manifest_short').innerText = e.target.value || 'App';
});

// Drag & Drop Handlers
dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('border-indigo-500', 'bg-indigo-50/50');
});
dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('border-indigo-500', 'bg-indigo-50/50');
});
dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('border-indigo-500', 'bg-indigo-50/50');
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFileSelect(e.dataTransfer.files[0]);
    }
});

imageInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) {
        handleFileSelect(e.target.files[0]);
    }
});

function handleFileSelect(file) {
    if (!file.type.startsWith('image/')) {
        alert('Vui lòng chọn một file hình ảnh hợp lệ!');
        return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
        originalImageURL = e.target.result;
        cropperImage.src = originalImageURL;
        cropCard.classList.remove('hidden');

        // Initialize Cropper for Logo by default
        switchCropMode('logo');
    };
    reader.readAsDataURL(file);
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

// Switch Cropper Mode
function switchCropMode(mode) {
    // Persist the outgoing mode's crop position/zoom/rotation before switching away
    if (cropper && currentMode) {
        cropState[currentMode] = captureCropState();
    }

    currentMode = mode;

    // Update UI Tab Styles
    const tabs = {
        logo: document.getElementById('tabLogo'),
        icon: document.getElementById('tabIcon'),
        favicon: document.getElementById('tabFavicon')
    };

    Object.keys(tabs).forEach(key => {
        if (key === mode) {
            tabs[key].className = "px-3 py-1.5 text-xs font-semibold rounded-md transition bg-indigo-600 text-white shadow-sm";
        } else {
            tabs[key].className = "px-3 py-1.5 text-xs font-semibold rounded-md transition text-slate-600 hover:text-slate-900";
        }
    });

    // Destroy previous Cropper instance
    if (cropper) {
        cropper.destroy();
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
        ready() {
            if (restoreState) {
                applyCropState(restoreState);
            }
        }
    });
}

// Sync the aspect-toggle / padding slider UI to the given mode's saved square options
function syncSquareOptionsUI(mode) {
    const opts = squareOptions[mode];
    const activeClass = "px-2.5 py-1 text-xs font-semibold rounded transition bg-indigo-600 text-white shadow-sm";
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
        cropper.setAspectRatio(aspect === 'square' ? 1 : NaN);
    }
}

// Update padding % (spacing between cropped content and the square canvas edge) for the current mode.
// If this mode was already applied, immediately re-render its square output with the new padding.
function setPaddingValue(value) {
    if (currentMode !== 'icon' && currentMode !== 'favicon') return;
    const padding = parseInt(value, 10) || 0;
    squareOptions[currentMode].padding = padding;
    paddingValueLabel.textContent = padding + '%';

    const raw = rawCroppedCanvas[currentMode];
    if (raw) {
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

    checkStatusAndUpdateDownload();
}

function rotateCropper(degree) {
    if (cropper) cropper.rotate(degree);
}

function resetCropper() {
    if (cropper) cropper.reset();
}

// Apply Crop for current mode
function applyCurrentCrop() {
    if (!cropper) return;

    const croppedCanvas = cropper.getCroppedCanvas({
        imageSmoothingEnabled: true,
        imageSmoothingQuality: 'high'
    });

    if (currentMode === 'logo') {
        croppedData.logoCanvas = croppedCanvas;
        updateLogoPreviews(croppedCanvas);
    } else if (currentMode === 'icon' || currentMode === 'favicon') {
        // Icon/Favicon always output a square: a free-form crop gets centered onto a square canvas,
        // and padding adds transparent spacing between the content and the square's edge either way.
        rawCroppedCanvas[currentMode] = croppedCanvas;
        applySquareResult(currentMode, squareifyCanvas(croppedCanvas, squareOptions[currentMode].padding));
    }

    checkStatusAndUpdateDownload();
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

function updateLogoPreviews(canvas) {
    // Transparent Logo
    const logoPng = canvas.toDataURL('image/png');
    document.getElementById('preview_logo').src = logoPng;

    // White BG Logo
    const whiteCanvas = document.createElement('canvas');
    whiteCanvas.width = canvas.width;
    whiteCanvas.height = canvas.height;
    const ctx = whiteCanvas.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(canvas, 0, 0);
    document.getElementById('preview_logo_white').src = whiteCanvas.toDataURL('image/png');
}

function updateIconPreviews(canvas) {
    // Transparent Icon
    const iconPng = canvas.toDataURL('image/png');
    document.getElementById('preview_icon').src = iconPng;

    // White BG Icon
    const whiteCanvas = document.createElement('canvas');
    whiteCanvas.width = canvas.width;
    whiteCanvas.height = canvas.height;
    const ctx = whiteCanvas.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(canvas, 0, 0);
    document.getElementById('preview_icon_white').src = whiteCanvas.toDataURL('image/png');

    // Also resize previews for mobile
    document.getElementById('preview_apple').src = resizeCanvasToDataURL(canvas, 180, 180);
    document.getElementById('preview_android').src = resizeCanvasToDataURL(canvas, 512, 512);
}

function updateFaviconPreviews(canvas) {
    document.getElementById('preview_favicon').src = resizeCanvasToDataURL(canvas, 32, 32);
}

function resizeCanvasToDataURL(srcCanvas, width, height, fillWhite = false) {
    const destCanvas = document.createElement('canvas');
    destCanvas.width = width;
    destCanvas.height = height;
    const ctx = destCanvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    if (fillWhite) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
    }

    ctx.drawImage(srcCanvas, 0, 0, width, height);
    return destCanvas.toDataURL('image/png');
}

function resizeCanvasToBlob(srcCanvas, width, height, fillWhite = false) {
    return new Promise((resolve) => {
        const destCanvas = document.createElement('canvas');
        destCanvas.width = width;
        destCanvas.height = height;
        const ctx = destCanvas.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';

        if (fillWhite) {
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, width, height);
        }

        ctx.drawImage(srcCanvas, 0, 0, width, height);
        destCanvas.toBlob((blob) => resolve(blob), 'image/png');
    });
}

function checkStatusAndUpdateDownload() {
    if (croppedData.logoCanvas || croppedData.iconCanvas || croppedData.faviconCanvas) {
        downloadBtn.disabled = false;
        cropStatus.className = "text-xs text-emerald-600 bg-emerald-50 px-2 py-1 rounded border border-emerald-200";
        cropStatus.innerHTML = '<i class="fa-solid fa-circle-check mr-1"></i>Đã sẵn sàng tải';
    }
}

// ZIP Export Function
async function generateAndDownloadZip() {
    const zip = new JSZip();
    const appName = appNameInput.value.trim() || "My App";
    const appShortName = appShortNameInput.value.trim() || "App";

    // Fallbacks if user missed cropping certain options
    const logoCanvas = croppedData.logoCanvas || croppedData.iconCanvas || croppedData.faviconCanvas;
    const iconCanvas = croppedData.iconCanvas || croppedData.logoCanvas || croppedData.faviconCanvas;
    const faviconCanvas = croppedData.faviconCanvas || croppedData.iconCanvas || croppedData.logoCanvas;

    if (!logoCanvas || !iconCanvas || !faviconCanvas) {
        alert("Vui lòng thực hiện cắt ít nhất một vùng ảnh!");
        return;
    }

    // 1. logo.png (transparent)
    const logoBlob = await new Promise(r => logoCanvas.toBlob(r, 'image/png'));
    zip.file("logo.png", logoBlob);

    // 2. logo_white.png (White background)
    const logoWhiteBlob = await resizeCanvasToBlob(logoCanvas, logoCanvas.width, logoCanvas.height, true);
    zip.file("logo_white.png", logoWhiteBlob);

    // 3. icon.png (transparent)
    const iconBlob = await new Promise(r => iconCanvas.toBlob(r, 'image/png'));
    zip.file("icon.png", iconBlob);

    // 4. icon_white.png (White background)
    const iconWhiteBlob = await resizeCanvasToBlob(iconCanvas, iconCanvas.width, iconCanvas.height, true);
    zip.file("icon_white.png", iconWhiteBlob);

    // 5. favicon.png (32x32)
    const favicon32Blob = await resizeCanvasToBlob(faviconCanvas, 32, 32);
    zip.file("favicon.png", favicon32Blob);
    zip.file("favicon-32x32.png", favicon32Blob);

    // 6. favicon-16x16.png
    const favicon16Blob = await resizeCanvasToBlob(faviconCanvas, 16, 16);
    zip.file("favicon-16x16.png", favicon16Blob);

    // 7. favicon.ico (Standard PNG wrapped as ICO extension for basic web compatibility)
    zip.file("favicon.ico", favicon32Blob);

    // 8. android-chrome-192x192.png (resize from app icon)
    const android192Blob = await resizeCanvasToBlob(iconCanvas, 192, 192);
    zip.file("android-chrome-192x192.png", android192Blob);

    // 9. android-chrome-512x512.png (resize from app icon)
    const android512Blob = await resizeCanvasToBlob(iconCanvas, 512, 512);
    zip.file("android-chrome-512x512.png", android512Blob);

    // 10. apple-touch-icon.png (resize from app icon, standard 180x180)
    const appleBlob = await resizeCanvasToBlob(iconCanvas, 180, 180);
    zip.file("apple-touch-icon.png", appleBlob);

    // 11. site.webmanifest
    const manifestContent = {
        "name": appName,
        "short_name": appShortName,
        "icons": [
            {
                "src": "/android-chrome-192x192.png",
                "sizes": "192x192",
                "type": "image/png"
            },
            {
                "src": "/android-chrome-512x512.png",
                "sizes": "512x512",
                "type": "image/png"
            }
        ],
        "theme_color": "#ffffff",
        "background_color": "#ffffff",
        "display": "standalone"
    };
    zip.file("site.webmanifest", JSON.stringify(manifestContent, null, 2));

    // Generate ZIP and trigger save
    zip.generateAsync({ type: "blob" }).then((content) => {
        const fileName = appName.toLowerCase().replace(/[^a-z0-9]/g, '_') + '_assets.zip';
        saveAs(content, fileName);
    });
}
