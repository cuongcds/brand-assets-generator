# Brand Assets Generator

Crop one image into a logo, app icon and favicon set, pick a matching theme from its colors, and download everything as a ZIP. It is a static, client-side tool: images are processed in the browser and never uploaded.

Live: <https://brand-assets-generator.web.app> · Part of [Open Tools](https://opentools.web.app)

![Brand Assets Generator](banner.png)

## Features

- Crop a source image into **logo**, **app icon** and **favicon** (free or 1:1 aspect, padding control, zoom and rotate).
- Automatic white-background removal, with an option to also clear enclosed white areas.
- **Theme variable picker**: extracts Primary / Secondary / Accent from the logo, offers 8 palette styles, edits by hand, copies or downloads `theme-variables.css`.
- Preview on transparent, white and grayscale backgrounds, plus Apple Touch, Android 512 and App Store 1024.
- One-click **ZIP**: `images/`, `favicon.ico`, `site.webmanifest`, `css/theme-variables.css`, sample pages, and optional Android / iOS / Web icon sets.
- English and Vietnamese UI (`?lang=vi`).

See the [online guide](https://brand-assets-generator.web.app/guide/) (EN/VI, source in [guide/](guide/)) or [guide/HUONG-DAN.md](guide/HUONG-DAN.md) (Vietnamese, Markdown), and [GUIDE.md](GUIDE.md) for the short usage notes.

## Project structure

```
index.html            Single-page app (Tailwind, Cropper.js, JSZip, FileSaver via CDN)
processor.min.js      Built bundle loaded by index.html
processor.js          Unminified bundle
src/                  Source modules (main, i18n, theme-picker, platform-icons, ...)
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
python tests/a1_mask.py         # also a2..a6_*, b1_stepper, b2_empty_state, b3_download, b4_session, b5_preview_button, c_web_setup, d1_pins, d2_text_logo, e1..e4, f_version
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
