// Extra icon sets for Android, iOS and web projects, rendered from the App Icon crop.
// Files are added to the ZIP under icons/android, icons/ios and icons/web.

const PLATFORM_SETS = ['android', 'ios', 'web'];

function selectedPlatformSets() {
    return PLATFORM_SETS.filter(key => {
        const box = document.getElementById('platform-' + key);
        return box && box.checked;
    });
}

// Draws src centered at `scale` of the canvas; optional white background and circular mask
function renderIcon(src, size, opts) {
    const { scale = 1, bg = null, circle = false } = opts || {};
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    if (circle) {
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
        ctx.clip();
    }
    if (bg) {
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, size, size);
    }
    const drawn = size * scale;
    ctx.drawImage(src, (size - drawn) / 2, (size - drawn) / 2, drawn, drawn);
    return canvas;
}

function iconBlob(src, size, opts) {
    return new Promise(resolve => renderIcon(src, size, opts).toBlob(resolve, 'image/png'));
}

async function addAndroidIcons(root, src) {
    const res = root.folder('android/res');
    const densities = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
    for (const [name, px] of Object.entries(densities)) {
        const dir = res.folder('mipmap-' + name);
        dir.file('ic_launcher.png', await iconBlob(src, px));
        dir.file('ic_launcher_round.png', await iconBlob(src, px, { circle: true, bg: iconBg }));
        // Adaptive icon layer: 108dp canvas, artwork kept inside the 66% safe zone
        dir.file('ic_launcher_foreground.png', await iconBlob(src, Math.round(px * 108 / 48), { scale: 0.66 }));
    }
    res.file('mipmap-anydpi-v26/ic_launcher.xml',
        '<?xml version="1.0" encoding="utf-8"?>\n' +
        '<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n' +
        '    <background android:drawable="@color/ic_launcher_background"/>\n' +
        '    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>\n' +
        '</adaptive-icon>\n');
    res.file('mipmap-anydpi-v26/ic_launcher_round.xml',
        '<?xml version="1.0" encoding="utf-8"?>\n' +
        '<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n' +
        '    <background android:drawable="@color/ic_launcher_background"/>\n' +
        '    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>\n' +
        '</adaptive-icon>\n');
    res.file('values/ic_launcher_background.xml',
        '<?xml version="1.0" encoding="utf-8"?>\n' +
        '<resources>\n' +
        '    <color name="ic_launcher_background">' + iconBg.toUpperCase() + '</color>\n' +
        '</resources>\n');
    root.file('android/ic_launcher-playstore.png', await iconBlob(src, 512, { bg: iconBg }));
}

async function addIosIcons(root, src) {
    // [point size, scale, idiom]; App Store icon is 1024 and must be opaque
    const specs = [
        [20, 2, 'iphone'], [20, 3, 'iphone'], [29, 2, 'iphone'], [29, 3, 'iphone'],
        [40, 2, 'iphone'], [40, 3, 'iphone'], [60, 2, 'iphone'], [60, 3, 'iphone'],
        [20, 1, 'ipad'], [20, 2, 'ipad'], [29, 1, 'ipad'], [29, 2, 'ipad'],
        [40, 1, 'ipad'], [40, 2, 'ipad'], [76, 1, 'ipad'], [76, 2, 'ipad'], [83.5, 2, 'ipad'],
        [1024, 1, 'ios-marketing']
    ];
    const dir = root.folder('ios/AppIcon.appiconset');
    const images = [];
    for (const [pt, scale, idiom] of specs) {
        const filename = 'Icon-App-' + pt + 'x' + pt + '@' + scale + 'x.png';
        dir.file(filename, await iconBlob(src, Math.round(pt * scale), { bg: iconBg }));
        images.push({ filename, idiom, scale: scale + 'x', size: pt + 'x' + pt });
    }
    dir.file('Contents.json', JSON.stringify({ images, info: { author: 'xcode', version: 1 } }, null, 2));
}

async function addWebIcons(root, src) {
    const dir = root.folder('web');
    const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
    const manifestIcons = [];
    for (const px of sizes) {
        dir.file('icon-' + px + 'x' + px + '.png', await iconBlob(src, px));
        manifestIcons.push({ src: '/icons/icon-' + px + 'x' + px + '.png', sizes: px + 'x' + px, type: 'image/png', purpose: 'any' });
    }
    dir.file('icon-maskable-512x512.png', await iconBlob(src, 512, { scale: 0.8, bg: iconBg }));
    manifestIcons.push({ src: '/icons/icon-maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' });
    for (const px of [16, 32, 48]) dir.file('favicon-' + px + 'x' + px + '.png', await iconBlob(src, px));
    dir.file('apple-touch-icon-180x180.png', await iconBlob(src, 180, { bg: iconBg }));
    dir.file('mstile-150x150.png', await iconBlob(src, 150));
    dir.file('manifest-icons.json', JSON.stringify({ icons: manifestIcons }, null, 2));
}

async function addPlatformIcons(zip, src, sets) {
    if (!sets.length) return;
    const root = zip.folder('icons');
    if (sets.includes('android')) await addAndroidIcons(root, src);
    if (sets.includes('ios')) await addIosIcons(root, src);
    if (sets.includes('web')) await addWebIcons(root, src);
}
