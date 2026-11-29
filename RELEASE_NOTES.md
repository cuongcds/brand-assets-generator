# Release Notes

## v1.1.3 — 2026-11-29

Android adaptive icons: use your own layers, see how launchers mask them, and add a monochrome layer for Android 13 themed icons. The text / emoji logo introduced in v1.1.2 is removed.

![Android adaptive icon card: foreground, background, monochrome layer and launcher previews](docs/releases/v1.1.3/01-android-adaptive-icon.png)

*Foreground and background layers, previewed as a circle, squircle, rounded square and themed icon.*

### Added

- **Android adaptive icon** (optional card in the Result Preview, collapsed by default):
  - **Foreground**: use the App Icon crop (default) or upload your own transparent layer.
  - **Background**: a color (it follows "App background" until you pick one) or an uploaded image.
  - **Monochrome layer** for Android 13 themed icons, a black silhouette of the foreground.
  - **Launcher previews**: circle, squircle, rounded square and themed. They show the central 72dp window that launchers display of the 108dp layers, so you see exactly what a mask crops.
- **What goes into the ZIP** (`icons/android` only; iOS, Web and favicons are unchanged): nothing changes until you upload a layer or tick monochrome. With custom layers, the legacy icons and the 512 px Play Store icon are built from them. An image background adds `ic_launcher_background.png` at every density and replaces `values/ic_launcher_background.xml`; monochrome adds `ic_launcher_monochrome.png` at every density and a `<monochrome>` element in both adaptive XML files.
- **Exact file counts**: Android +19 by default, +23 with an image background, +24 with monochrome, +28 with both. The total in the download bar follows (72 by default).

### Changed

- The text / emoji logo source (tab, preview and "Use as logo") is removed. The source is an image again: upload, drop, paste or try the sample.

### Known limits

- The monochrome layer needs a foreground with transparency. With an opaque foreground the layer is skipped and the card says so.
- Uploaded layers are not remembered after a reload (the monochrome choice and the background color are). Layers are scaled down to 1024 px.

## v1.1.2 — 2026-11-29

A usability, accessibility and quality release: you now see how your icons look before downloading, get warned about problems early, and can start without any image.

![Crop an App Icon with a mask preview and see it on a website header, browser tab, iOS, Android and PWA splash](docs/releases/v1.1.2/01-icon-mask-and-previews.png)

*Mask preview on the crop, with the result shown in context on the right.*

![Pick theme colors with pins on the logo, lock a color and fix contrast problems](docs/releases/v1.1.2/02-theme-pins-and-contrast.png)

*Color pins, locks and the WCAG contrast list.*

### Highlights

- **See it before you download.** A mask preview on the App Icon crop and in-context previews (website header, browser tab, iOS home screen, Android launcher, PWA splash).
- **Catch problems early.** Source image check, WCAG contrast badges with one-click fixes, and a warning before leaving with unsaved work.
- **No image? No problem.** Create a logo from text or an emoji.
- **Pick colors by hand.** Drag pins over the logo to choose exact theme colors and lock the ones you like.
- **Paste-ready output.** A real `<head>` snippet and `site.webmanifest`, included in the ZIP.

### Added

**Icons and previews**
- **Mask preview** on the App Icon crop: square, iOS, circle and rounded. Dimmed areas are cut by the mask. Preview only; exported files do not change.
- **Previews in context** that fill in as you apply each crop: website header (logo), browser tab (favicon), iOS home screen, Android launcher and PWA splash. The logo never stands in for the App Icon or Favicon.
- **App background**: the color used for icons that must be opaque (App Store, iOS set, Apple Touch, Android Chrome, Android round and Play Store, maskable). White by default.
- **Source image check** on upload: size, aspect ratio and transparency, with warnings for images under 512 px or not square.

**Theme**
- **Color pins** on a thumbnail of your logo for Primary, Secondary and Accent. Move them with mouse, touch or arrow keys (Shift for 1 px). A pin jumps to where a color lives in the logo when you change it elsewhere.
- **Color locks**: a locked color survives Reset, Change style, automatic suggestions and the contrast Fix button. Click a hex to copy it.
- **WCAG contrast** section (collapsed, with a warning badge such as "2 to fix"): AA / AAA / Fail for seven key color pairs, a Fix button, and it folds away after the last fix.
- **Dark preview** toggle and a **Preview website** button in the Result Preview header.

**Source and output**
- **Text / Emoji logo**: type letters or an emoji, choose font, text color, background (or transparent) and shape, then continue as usual. Emoji are drawn by your operating system, so they look different on Windows, macOS and Android.
- **Web setup**: a copyable `<head>` snippet and `site.webmanifest` that always match the ZIP, plus `README-head-snippet.txt` in the archive.
- **Icon set presets** (Minimal / Full) with file counts per set (Android +19, iOS +16, Web/PWA +15). The full ZIP has 72 files.
- **Single download button** with progress, a clear reason when disabled, and a toast when done.

**Flow**
- **Progress stepper** (Image, Crop, Theme, Download) that scrolls to each section, and a result column that stays in view on large screens.
- **Sample image** and an empty crop step, so the flow can be tried without a file.
- **Remembers your work**: names, icon sets, mask, app background, crops, theme (with locks) and the source image survive a reload. The image is stored only in this browser (up to 25 MB) and never uploaded. A footer link, "Clear saved data", removes everything. A warning appears when leaving with undownloaded changes.
- **Version badge** next to the tool name, taken from `package.json`.

### Improved

- **White-area removal** is set per tab (Logo, App Icon, Favicon), sits next to Reset, is on by default and keeps the crop box when toggled.
- **Accessibility**: Lighthouse Accessibility 100 and a clean axe-core scan in English, Vietnamese and mobile layouts. Skip link, crop tabs with arrow keys, crop-area shortcuts (arrows, `+`, `-`, `R`), a keyboard-operable file picker, labelled controls and visible focus.
- **Touch**: 44 px targets with 8 px spacing and larger crop handles on small screens; pinch to zoom the crop. Font sizes are unchanged.
- **Translations**: every remaining English text now follows the language switcher.
- **Colors**: the default theme meets WCAG AA; the language button and version badge stay readable on any header color.
- **Guide**: the illustrated guide and README were rewritten for the new interface, with 13 refreshed screenshots.
- Usage analytics cover the new features. They never include your text, names or images.

### Changed

- `apple-touch-icon.png` and the Android Chrome icons (`android-chrome-192x192.png`, `android-chrome-512x512.png`) are now opaque and use the app background (white by default). They were transparent before.
- `site.webmanifest` takes `theme_color` and `background_color` from your theme (they were fixed to `#ffffff`).
- The ZIP contains one more file, `README-head-snippet.txt`.
- The footer link now reads "Clear saved data" (it also removes the stored image).

### Known limits

- Mask preview shows how an icon will be cropped; it does not change the exported files.
- The ZIP size is only known after it is built, so the button shows a file count, not megabytes.
- `favicon.ico` is still a 32x32 PNG with an `.ico` extension.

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
