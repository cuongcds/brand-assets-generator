// Bundles the tool's source scripts into processor.js and processor.min.js.
// Usage: npm install && npm run build

const fs = require('fs');
const path = require('path');
const { minify } = require('terser');

const ROOT = path.join(__dirname, '..');
const SRC_DIR = path.join(ROOT, 'src');
const OUT_DIR = path.join(__dirname, '..');

// Order matters: later files rely on globals declared by earlier ones at load time
const SOURCES = ['i18n.js', 'main.js', 'platform-icons.js', 'adaptive-icon.js', 'theme-picker.js', 'preview-export.js', 'brand-pages.js', 'session.js'];

// The header badge shows the version from package.json, so a release only needs `npm version` and a build
function syncVersionBadge() {
    const { version } = require(path.join(ROOT, 'package.json'));
    const file = path.join(ROOT, 'index.html');
    const html = fs.readFileSync(file, 'utf8');
    const next = html.replace(/(<span id="appVersion"[^>]*>)v[^<]*(<\/span>)/, `$1v${version}$2`);
    if (next === html && !html.includes(`>v${version}</span>`)) throw new Error('Version badge (#appVersion) not found in index.html');
    if (next !== html) fs.writeFileSync(file, next);
    console.log(`version           ${version}`);
}

async function build() {
    syncVersionBadge();
    const parts = SOURCES.map(file => {
        const code = fs.readFileSync(path.join(SRC_DIR, file), 'utf8').trimEnd();
        return `// ---- ${file} ----\n${code}\n`;
    });
    const bundle = parts.join('\n');
    fs.writeFileSync(path.join(OUT_DIR, 'processor.js'), bundle);

    const result = await minify(bundle, { compress: true, mangle: true });
    fs.writeFileSync(path.join(OUT_DIR, 'processor.min.js'), result.code);

    console.log(`processor.js      ${bundle.length} bytes`);
    console.log(`processor.min.js  ${result.code.length} bytes`);
}

build().catch(err => {
    console.error(err);
    process.exit(1);
});
