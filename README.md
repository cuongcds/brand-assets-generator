# Brand Assets Generator

Crop one image into a logo, app icon and favicon set, pick a matching theme from its colors, and download everything as a ZIP. It is a static, client-side tool: images are processed in the browser and never uploaded.

Live: <https://brand-assets-generator.web.app> · Part of [Open Tools](https://opentools.web.app)

![Brand Assets Generator](banner.png)

<a href="https://unikorn.vn/p/brand-assets-generator?ref=embed-brand-assets-generator" target="_blank"><img src="https://unikorn.vn/api/widgets/badge/brand-assets-generator?theme=light" alt="Brand Assets Generator trên Unikorn.vn" style="width: 256px; height: 64px;" width="256" height="64" /></a>
<a href="https://unikorn.vn/p/brand-assets-generator?ref=embed-brand-assets-generator" target="_blank"><img src="https://unikorn.vn/api/widgets/badge/brand-assets-generator/rank?theme=light&type=daily" alt="Brand Assets Generator - Hàng ngày" style="width: 250px; height: 64px;" width="250" height="64" /></a>

## Features

- **Source**: upload, drop or paste an image, or try a sample. A source image check warns about low resolution and non-square images.
- Crop into **logo**, **app icon** and **favicon** (free or 1:1 aspect, padding, zoom, rotate, keyboard and touch support). **Remove all white areas** is set per tab; the app icon crop has a **mask preview** (square, iOS, circle, rounded).
- **Theme variable picker**: extracts Primary / Secondary / Accent from the logo, draggable color pins with locks, 8 palette styles, hand editing, WCAG contrast badges with one-click **Fix**, website preview with a dark variant, copy or download `theme-variables.css`.
- **Previews in context**: website header, browser tab, iOS home screen, Android launcher and PWA splash, plus an **app background** color for icons that must be opaque.
- **Android adaptive icon** (optional card): custom foreground layer, color or image background and a monochrome layer for themed icons (Android 13), with Circle, Squircle, Rounded square and Themed launcher previews. Only `icons/android` in the ZIP changes.
- **Web setup**: copyable `<head>` snippet and `site.webmanifest` that match the ZIP.
- One-click **ZIP** with a single download button and progress: `images/`, `favicon.ico`, `site.webmanifest`, `css/theme-variables.css`, `README-head-snippet.txt`, sample pages, and Minimal / Full presets for the optional Android / iOS / Web icon sets (72 files in the full ZIP).
- Source image, crops and open tab are remembered in the browser only (never uploaded; "Clear saved data" removes them). Keyboard and screen reader friendly.
- English and Vietnamese UI (`?lang=vi`).

See the [online guide](https://brand-assets-generator.web.app/guide/) (EN/VI, source in [guide/](guide/)) or [guide/HUONG-DAN.md](guide/HUONG-DAN.md) (Vietnamese, Markdown), and [GUIDE.md](GUIDE.md) for the short usage notes.

## Project structure

```
index.html            Single-page app (Tailwind, Cropper.js, JSZip, FileSaver via CDN)
processor.min.js      Built bundle loaded by index.html
processor.js          Unminified bundle
src/                  Source modules: main, i18n, theme-picker, platform-icons,
                      preview-export, session, brand-pages
tests/                Playwright end-to-end checks (Python), run_all.py runs them all
scripts/build.js      Concatenates and minifies src/ into processor*.js
css/                  Styles and theme variables
assets/               Media: og-image.png, app_icon.png, icons/ (favicons, manifest)
guide/                Illustrated EN/VI guide page (served at /guide/) with screenshots
docs/promo/           Intro video and YouTube upload info (not deployed)
banner.png            Tool banner (referenced by info.json for Open Tools import)
favicon.ico           Served from the site root
firebase.json         Firebase Hosting config
```

## Development

```bash
npm install
npm run build        # rebuilds processor.js and processor.min.js from src/
```

The version badge in the header is read from `package.json`: bump it with `npm version <x.y.z> --no-git-tag-version`, then rebuild.

Edit files under `src/`, rebuild, then open `index.html` in a browser (any static server works).

End-to-end checks (Playwright, Python) live in `tests/`:

```bash
python -m http.server 8765      # in the repo root
python tests/a1_mask.py         # also a2..a6_*, b1_stepper, b2_empty_state, b3_download, b4_session, b5_preview_button, c_web_setup, d1_pins, e1..e4, f_version
python tests/run_all.py         # run everything
```

## Deploy

Hosted on Firebase Hosting (target `brand-assets-generator`):

```bash
firebase deploy --only hosting
```

`firebase.json` excludes sources, docs and build files (`src/`, `scripts/`, `*.md`, `package*.json`, `processor.js`, `info.json`, `assets/app_icon.png`, ...) so only the files the page needs are published.

## License

[MIT](LICENSE) © 2026 Open Tools
