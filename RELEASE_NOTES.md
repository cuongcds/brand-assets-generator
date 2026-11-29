# Release Notes

## v1.1.2 — 2026-11-29

A usability and accessibility release. The version shown in the header now comes from `package.json` (`npm version`, then `npm run build`).

### Added
- **Mask preview** on the App Icon crop (square, iOS, circle, rounded) and an **app background** color for icons that must be opaque.
- **Previews in context**: website header, browser tab, iOS home screen, Android launcher and PWA splash.
- **Source image check** (size, ratio, transparency) with warnings before cropping.
- **WCAG contrast badges** with one-click fixes, a dark variant of the website preview and a **Preview website** button.
- **Text / Emoji logo**: no image needed. Type letters or pick an emoji, choose font, colors and shape, then continue as usual.
- **Color pins**: drag pins over the logo to pick exact Primary, Secondary and Accent colors, lock a color to keep it, click a hex to copy it.
- **Web setup**: copyable `<head>` snippet and `site.webmanifest` that match the ZIP, plus `README-head-snippet.txt` in the archive.
- **Icon set presets** (Minimal / Full) with file counts, a single download button with progress, and a progress stepper.
- **Sample image**, saved settings (never the image) and a warning before leaving with undownloaded changes.

### Improved
- White-area removal is now set per tab (Logo, App Icon, Favicon) and keeps the crop box when toggled.
- Keyboard and screen reader support: skip link, crop tabs with arrow keys, keyboard control of the crop area, labelled controls.
- 44px touch targets and larger crop handles on small screens (font sizes unchanged); remaining English texts are translated.
- Default theme colors now meet WCAG AA.

### Changed
- `apple-touch-icon.png` and the Android Chrome icons are now opaque and use the app background (white by default).
- `site.webmanifest` takes `theme_color` and `background_color` from the theme.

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
