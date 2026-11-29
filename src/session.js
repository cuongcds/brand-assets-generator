// Remembers the user's settings (never the image) in localStorage and restores them on the next visit.
// Also warns before leaving the page while there are changes that were not downloaded.

const SESSION_KEY = 'ba_session';
let sessionSaving = true;
let sessionTimer = 0;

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
        theme: { values: themeValuesCopy, styleIndex: themeStyleIndex, locks: { ...themeLocks } }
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
    if (!data || data.v !== 1) return;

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

    // Restoring is not a user change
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
    location.reload();
});

window.addEventListener('beforeunload', (e) => {
    if (!dirty) return;
    e.preventDefault();
    e.returnValue = '';
});

document.addEventListener('DOMContentLoaded', restoreSession);
