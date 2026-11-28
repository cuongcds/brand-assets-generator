# Release Notes

## v1.0.0 — 2026-11-28

First stable release of **Brand Assets Generator**: turn one image into a complete brand asset kit, right in your browser.

### Highlights

- **One image, every asset.** Crop a single source image into a logo, an app icon and a favicon, then download everything as one ZIP.
- **Private by design.** All processing happens client-side. Your images are never uploaded.
- **Theme included.** Get a matching color theme extracted from your logo, ready to paste as CSS variables.

### Features

**Cropping**
- Separate crop modes for Logo (free crop, up to 480×480), App Icon and Favicon (always square).
- Free or 1:1 aspect ratio, adjustable padding (0–40%), zoom to cursor, rotate left/right and reset.
- Accepts PNG, JPG, WEBP and SVG sources.
- Automatic white-background removal, with an option to also clear enclosed white areas.

**Theme variable picker**
- Extracts Primary, Secondary and Accent colors from the logo.
- 8 palette styles for background, text and border; every token can be edited by color picker or hex.
- Live sample-page preview, **Copy CSS** and **Download `theme-variables.css`**.

**Preview**
- Logo on transparent, white, white-background and grayscale variants.
- App icon (320×320), favicon (16/32), Apple Touch, Android 512 and App Store 1024.

**Export (ZIP)**
- `images/` with logo and icon variants, favicons (16/32), `android-chrome` 192/512, `apple-touch-icon` and `appstore-1024x1024` (white background, as App Store requires).
- `favicon.ico` and `site.webmanifest` at the root, plus `css/theme-variables.css`.
- Sample pages: `index.html`, `preview.html`, `presentation.html`.
- Optional Android, iOS and Web icon sets under `icons/`.

**Interface**
- English and Vietnamese UI (`?lang=vi`).
- GitHub link in the header.

### SEO and hosting

- Complete metadata: title, description, canonical, Open Graph and Twitter cards, JSON-LD `WebApplication`.
- Self-hosted 1200×630 share image, favicon set and web manifest under `assets/`.
- `robots.txt` and `sitemap.xml`; deployed on Firebase Hosting at <https://brand-assets-generator.web.app>.
- Footer links to the shared [Terms of Use](https://opentools.web.app/terms) and [Privacy Policy](https://opentools.web.app/privacy).

### Project

- MIT licensed. See [README.md](README.md) and [GUIDE.md](GUIDE.md).
- Source in `src/`, built with `npm run build`.

### Known limitations

- At least one crop must be applied before the ZIP can be downloaded; tabs without a crop reuse another tab's image.
- The palette is re-extracted only when a crop is applied in the Logo tab (or on **Reset**), which overwrites manual edits.
- `favicon.ico` in the ZIP is a 32×32 PNG with an `.ico` extension.
