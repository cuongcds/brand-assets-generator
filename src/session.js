// Remembers the user's settings (never the image) in localStorage and restores them on the next visit.
// Also warns before leaving the page while there are changes that were not downloaded.

const SESSION_KEY = 'ba_session';
const IDB_NAME = 'ba_images';
const IDB_STORE = 'source';
const IDB_MAX_BYTES = 25 * 1024 * 1024;
let sessionSaving = true;
let sessionTimer = 0;

// ---------- Source image in IndexedDB (stays on this device; cleared with "Clear saved data") ----------
function idbOpen() {
    return new Promise((resolve) => {
        try {
            const req = indexedDB.open(IDB_NAME, 1);
            req.onupgradeneeded = () => req.result.createObjectStore(IDB_STORE);
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => resolve(null);
            req.onblocked = () => resolve(null);
        } catch (e) { resolve(null); }
    });
}

async function idbRun(mode, fn) {
    const db = await idbOpen();
    if (!db) return null;
    return new Promise((resolve) => {
        try {
            const tx = db.transaction(IDB_STORE, mode);
            const req = fn(tx.objectStore(IDB_STORE));
            tx.oncomplete = () => { db.close(); resolve(req && 'result' in req ? req.result : true); };
            tx.onerror = tx.onabort = () => { db.close(); resolve(null); };
        } catch (e) { db.close(); resolve(null); }
    });
}

function persistSource(file, opts = {}) {
    if (!sessionSaving || file.size > IDB_MAX_BYTES) return Promise.resolve(null);
    return idbRun('readwrite', store => store.put({ blob: file, name: file.name, type: file.type }, 'source'));
}

function clearStoredSource() {
    return idbRun('readwrite', store => store.clear());
}

function collectSession() {
    const themeValuesCopy = {};
    THEME_TOKENS.forEach(t => { themeValuesCopy[t.key] = themeValues[t.key]; });
    return {
        v: 1,
        appName: appNameInput.value,
        appShortName: appShortNameInput.value,
        platforms: Object.fromEntries(PLATFORM_SETS.map(key => [key, document.getElementById('platform-' + key).checked])),
        maskShape,
        iconBg,
        bgRemoval: { ...bgRemoval },
        squareOptions: JSON.parse(JSON.stringify(squareOptions)),
        theme: { values: themeValuesCopy, styleIndex: themeStyleIndex, locks: { ...themeLocks } },
        adaptive: { bgColor: adaptive.bgColor, bgTouched: adaptive.bgTouched, mono: adaptive.mono },
        hasSource: !!sourceImage,
        mode: currentMode,
        crops: Object.fromEntries(['logo', 'icon', 'favicon'].map(m => [m, {
            data: (m === currentMode && sourceImage ? naturalCropData() : null) || cropNatural[m],
            applied: !!appliedModes[m]
        }]))
    };
}

function saveSession() {
    if (!sessionSaving) return;
    try { localStorage.setItem(SESSION_KEY, JSON.stringify(collectSession())); } catch (e) { /* storage unavailable */ }
}

function scheduleSessionSave() {
    clearTimeout(sessionTimer);
    sessionTimer = setTimeout(saveSession, 400);
}

const isHex = (v) => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);

function restoreSession() {
    let data = null;
    try { data = JSON.parse(localStorage.getItem(SESSION_KEY)); } catch (e) { /* unavailable or corrupt */ }
    if (!data || data.v !== 1) return null;

    const setText = (input, value) => {
        if (typeof value !== 'string') return;
        input.value = value;
        input.dispatchEvent(new Event('input', { bubbles: true }));
    };
    setText(appNameInput, data.appName);
    setText(appShortNameInput, data.appShortName);

    PLATFORM_SETS.forEach(key => {
        if (data.platforms && typeof data.platforms[key] === 'boolean') {
            const box = document.getElementById('platform-' + key);
            box.checked = data.platforms[key];
            box.dispatchEvent(new Event('change', { bubbles: true }));
        }
    });

    if (data.maskShape in MASK_RADIUS) setMaskShape(data.maskShape);
    if (isHex(data.iconBg)) setIconBg(data.iconBg.toLowerCase());

    ['logo', 'icon', 'favicon'].forEach(mode => {
        const v = data.bgRemoval && data.bgRemoval[mode];
        if (v === 'all' || v === 'outer') bgRemoval[mode] = v;
    });
    removeAllWhiteInput.checked = bgRemoval[currentMode] === 'all';

    ['icon', 'favicon'].forEach(mode => {
        const o = data.squareOptions && data.squareOptions[mode];
        if (!o) return;
        if (o.aspect === 'free' || o.aspect === 'square') squareOptions[mode].aspect = o.aspect;
        const pad = parseInt(o.padding, 10);
        if (pad >= 0 && pad <= 40) squareOptions[mode].padding = pad;
    });

    if (data.theme && data.theme.values) {
        THEME_TOKENS.forEach(t => { if (isHex(data.theme.values[t.key])) setThemeValue(t.key, data.theme.values[t.key].toLowerCase()); });
        PIN_ROLES.forEach(role => { if (data.theme.locks && data.theme.locks[role] === true) themeLocks[role] = true; });
        const idx = parseInt(data.theme.styleIndex, 10);
        if (idx >= 0 && idx < THEME_STYLES.length) themeStyleIndex = idx;
        refreshThemePreview();
    }

    if (data.adaptive) {
        if (isHex(data.adaptive.bgColor) && data.adaptive.bgTouched === true) { adaptive.bgColor = data.adaptive.bgColor.toLowerCase(); adaptive.bgTouched = true; }
        if (data.adaptive.mono === true) adaptive.mono = true;
        updateAdaptiveControls();
        refreshAdaptive();
    }

    // Restoring is not a user change
    dirty = false;
    exportedOnce = false;
    updateStepper();
    updateDownloadState();
    return data;
}

const validCrop = (c) => c && c.data && ['x', 'y', 'width', 'height'].every(k => Number.isFinite(c.data[k]));

// Bring back the saved image, each tab's crop and the tabs that had been applied
async function restoreSource(data) {
    if (!data || !data.hasSource) return;
    const rec = await idbRun('readonly', store => store.get('source'));
    if (!rec || !(rec.blob instanceof Blob)) return;
    const file = new File([rec.blob], rec.name || 'image', { type: rec.type || rec.blob.type });
    await new Promise(resolve => handleFileSelect(file, { restoring: true, onLoaded: resolve }));

    const goTo = async (mode, crop) => {
        if (currentMode !== mode) switchCropMode(mode);
        if (!(await whenCropperReady())) return false;
        if (validCrop(crop)) cropper.setData(crop.data);
        return true;
    };
    for (const mode of ['logo', 'icon', 'favicon']) {
        const crop = data.crops && data.crops[mode];
        if (!validCrop(crop)) continue;
        if (await goTo(mode, crop) && crop.applied) applyCurrentCrop({ silent: true });
    }
    const last = ['logo', 'icon', 'favicon'].includes(data.mode) ? data.mode : 'logo';
    await goTo(last, data.crops && data.crops[last]);
    track('session_restored');

    dirty = false;
    exportedOnce = false;
    updateStepper();
    updateDownloadState();
}

['input', 'change', 'click'].forEach(type => document.addEventListener(type, scheduleSessionSave, true));

document.getElementById('clearSession').addEventListener('click', (e) => {
    e.preventDefault();
    sessionSaving = false;
    dirty = false;
    try { localStorage.removeItem(SESSION_KEY); } catch (err) { /* storage unavailable */ }
    clearStoredSource().then(() => location.reload());
});

window.addEventListener('beforeunload', (e) => {
    if (!dirty) return;
    e.preventDefault();
    e.returnValue = '';
});

document.addEventListener('DOMContentLoaded', () => { restoreSource(restoreSession()); });
