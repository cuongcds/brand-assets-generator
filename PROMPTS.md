# Brand Assets Generator

## 1. Metadata

- **Tên tool**: Brand Assets Generator
- **Slug**: `app-asset-generator`
- **Category**: `image` (Ảnh)
- **Mô tả ngắn**: Cắt một ảnh thành logo, app icon, favicon, gợi ý bộ màu theme từ logo và tải trọn bộ ZIP ngay trên trình duyệt.
- **Tags**: brand assets, logo, app icon, favicon, apple touch icon, web manifest, theme variables, color palette, remove white background
- **User group**: Designer, Developer
- **Processing type dự kiến**: FE (xử lý client-side)
- **Màu chủ đạo**: `#dd4814` (`--color-primary` mặc định Open Tools)

## 2. Prompt tạo tool (Gemini / ChatGPT)

```
Bạn là một Frontend Developer/Designer chuyên tạo micro-tool dạng static web (HTML + JS, không build step).

Hãy tạo bộ file tĩnh hoàn chỉnh cho tool sau (dùng Tailwind CSS qua CDN, không cần build step, không phụ thuộc backend). Cấu trúc file bắt buộc: `index.html` (chỉ markup, KHÔNG có thẻ <style> hay thuộc tính style="..." riêng), `css/style.css` (LUÔN có, chứa toàn bộ style của tool), và `processor.js` (TOÀN BỘ phần xử lý/logic JavaScript, nạp bằng <script src="processor.js"> cuối <body>, không viết logic trong <script> inline):

- Tên tool: Brand Assets Generator
- Chức năng: người dùng tải 1 ảnh gốc (PNG/JPG/WEBP/SVG, kéo thả hoặc chọn file; có nút "Tải ảnh khác" sau khi đã chọn). Nếu ảnh không trong suốt thì tự xóa nền trắng trước khi cắt, có checkbox "Xóa mọi vùng trắng" (bật: xóa cả vùng trắng khép kín bên trong hình; tắt: chỉ xóa nền trắng nối với viền ảnh). Dùng Cropper.js để cắt ảnh với 3 chế độ: Logo (cắt tự do, tối đa 480x480, giữ tỉ lệ), App Icon và Favicon (xuất ảnh vuông; chọn tỉ lệ cắt Tự do hoặc 1:1; thanh "Khoảng cách viền" 0-40%). Khi đổi từ cắt tự do sang 1:1 thì khung vuông mới giữ nguyên tâm của khung cũ; khi đổi từ 1:1 sang tự do thì không làm đổi vùng chọn. Cuộn chuột để zoom quanh đúng điểm trỏ chuột (điểm ảnh dưới con trỏ không đổi vị trí), vùng chọn zoom theo ảnh; có nút xoay trái/phải và Reset. Bấm "Áp dụng vùng cắt này" để áp dụng vùng cắt của chế độ hiện tại. Hỗ trợ cả ảnh chữ nhật đứng và hiển thị đủ ảnh.
  Xem trước kết quả (cập nhật ngay sau khi áp dụng): Logo (trong suốt, white scale, nền trắng, grayscale), App Icon 320x320 (cùng 4 biến thể), Favicon 16x16 và 32x32, Apple Touch 180, Android 512, App Store 1024 (nền trắng đặc), Web Manifest. Có thêm tùy chọn bộ icon cho Android (mipmap, adaptive icon, playstore), iOS (AppIcon.appiconset + Contents.json) và Web (nhiều kích thước, maskable, mstile, manifest-icons.json).
  Theme Variable Picker: chỉ khi áp dụng vùng cắt ở tab Logo thì trích bảng màu từ logo (ColorThief) để chọn Primary, Secondary, Accent (mô tả nguồn của từng màu: từ logo hay phối màu; Accent ưu tiên màu logo lệch tông >= 60° so với Primary, nếu không thì màu bổ trợ +150°) và tạo các token còn lại (bg, surface, text, muted, muted-foreground, border, input). Các ô màu trích từ logo bấm để đặt làm Primary, ô đang chọn có trạng thái selected. Nút "Đổi phong cách" xoay vòng 8 bộ quy tắc phối màu sáng (Primary tint, Clean, Warm paper, Cool blue, Accent tint, Secondary tint, Pastel, High contrast) giữ nguyên Primary/Secondary/Accent; nút Reset trích lại bảng màu từ logo. Cho phép chỉnh từng token bằng color picker + ô hex, Live Web Preview (popup landing page mẫu dùng bảng màu), Copy CSS và tải theme-variables.css.
  Tải ZIP gồm: images/ (logo*, icon*, favicon, android-chrome 192/512, apple-touch-icon, appstore-1024x1024), favicon.ico ở gốc, site.webmanifest, css/theme-variables.css, index.html/preview.html/presentation.html mẫu, và icons/android|ios|web nếu được chọn. Tên file ZIP lấy từ tên app đã bỏ dấu tiếng Việt.
- Xử lý: hoàn toàn phía client (JavaScript trong trình duyệt), dùng thêm Cropper.js, JSZip, FileSaver, ColorThief qua CDN.

Yêu cầu bố cục & phong cách (bắt buộc tuân thủ để đồng bộ với các tool khác cùng nền tảng Open Tools):

1. Header sticky trên cùng (`position: sticky; top: 0`), nền hơi mờ/blur, gồm:
   - Icon/logo tool (dùng icon Font Awesome Free dạng outline): 1 khối vuông nhỏ bo góc (rounded-lg/rounded-xl), nền màu var(--color-primary) (hoặc gradient nhẹ từ màu này), chữ/icon bên trong dùng var(--color-primary-foreground), đại diện cho tool.
   - Tên tool ngay cạnh icon, font đậm.
2. Phần thân là khu vực xử lý chính của tool — chiếm phần lớn màn hình, responsive tốt trên mobile, có trạng thái rõ ràng khi loading/lỗi/thành công.
3. Footer ở cuối trang (dùng flex `min-h-screen flex flex-col` + `mt-auto` cho footer để luôn dính đáy dù nội dung ngắn), căn giữa, cỡ chữ nhỏ (text-xs/text-sm), màu chữ nhạt, nội dung đúng nguyên văn:
   `© 2025-2026 Open Tools. All rights reserved.`
   (không ghi tên tool trong footer)
   trong đó "Open Tools" là link trỏ tới https://tools.shplinks.com (mở tab mới).
4. Bảng màu theo color token (bắt buộc): trong css/style.css khai báo `:root` với các biến --color-primary (mặc định #dd4814), --color-secondary (#161d26), --color-accent (#f1f5f9), --color-bg (#ffffff), --color-surface (#ffffff), --color-text (#09090b), --color-primary-foreground (#f8fafc), --color-muted (#f1f5f9), --color-muted-foreground (#64748b), --color-border (#e2e8f0), --color-input (#e2e8f0), --color-destructive (#ef4444) (thêm biến khác nếu tool cần). Toàn bộ màu của tool (nền, chữ, nút, viền, icon, hover) phải dùng var(--color-*) hoặc color-mix() từ các biến này — không hard-code mã màu cho các vai trò đó, màu hover/nền nhạt sinh bằng color-mix(in srgb, var(--color-primary) ...). Trong <head> link theo đúng thứ tự: <link rel="stylesheet" href="css/style.css"> rồi <link rel="stylesheet" href="https://tools.shplinks.com/assets/css/theme-variables.css"> (theme nạp sau để ghi đè giá trị mặc định). Style riêng của tool/theme bổ sung ngay trong css/style.css. Selector tự viết cần đủ specificity (vd. tiền tố `html`) để thắng class Tailwind CDN.
5. Thông báo & xác nhận: TUYỆT ĐỐI không dùng alert()/confirm()/prompt() của trình duyệt. Nạp <script src="https://tools.shplinks.com/assets/js/common-tool.js"></script> (đặt trước processor.js) rồi dùng: thông báo thành công thông thường → `ToolUI.toast(message)` (toast góc trên bên phải, tự ẩn, không chặn thao tác); lỗi/cảnh báo/nội dung quan trọng → `await ToolUI.alert(message, { title, type: 'info'|'success'|'warning'|'error' })` và `const ok = await ToolUI.confirm(message, { title, okText, cancelText, danger })` (trả true/false; danger:true cho hành động xoá/ghi đè). Thư viện chỉ dựng DOM với các class `.ot-overlay .ot-dialog .ot-dialog-main .ot-dialog-content .ot-dialog-icon .ot-dialog-title .ot-dialog-body .ot-dialog-actions .ot-btn .ot-btn-primary .ot-btn-secondary .ot-btn-danger .ot-toast-host .ot-toast .ot-toast-message .ot-toast-close`; hãy định nghĩa style cho các class này trong css/style.css bằng color token (không inline style, không tự viết modal riêng).
6. Đa ngôn ngữ: mặc định tiếng Anh. Trong index.html ghi sẵn text tiếng Anh + thuộc tính data-i18n="key" (hoặc data-i18n-placeholder / data-i18n-title / data-i18n-aria-label / data-i18n-alt), <html lang="en">, không hard-code chữ hiển thị ở chỗ khác. Trong processor.js khai báo `const MESSAGES = { en: {...}, vi: {...} }` (en bắt buộc, vi là bản dịch tiếng Việt) và gọi `ToolUI.i18n.init(MESSAGES)` ngay đầu file; chuỗi tạo bằng JS (thông báo, lỗi, nhãn động) dùng `ToolUI.t('key', { n: 3 })` với `{n}` là biến chèn. Thư viện tự chọn ngôn ngữ theo trình duyệt (ngôn ngữ không có trong MESSAGES thì dùng tiếng Anh).
7. Icon: chỉ dùng Font Awesome Free, nạp trong <head> (trước css/style.css) bằng <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">. Ưu tiên dạng outline `<i class="fa-regular fa-xxx" aria-hidden="true"></i>`; chỉ dùng `fa-solid` cho trường hợp đặc biệt (icon không có bản regular trong gói Free như download/upload/gear/search/plus/xmark, trạng thái đặc/được chọn, icon quá nhỏ khó đọc), `fa-brands` cho logo thương hiệu. Không dùng style Pro (light/thin/duotone/sharp), không dùng emoji hay SVG tự vẽ cho icon giao diện, không hard-code màu icon (kế thừa màu chữ). Nút chỉ có icon phải có aria-label.
8. Font chữ: ưu tiên font hỗ trợ tiếng Việt có dấu, nét nhẹ. Mặc định Noto Sans (KHÔNG dùng Inter — nét đậm/cao ở 14px), chỉ nạp weight 400/500/600, nạp từ Google Fonts trong <head> (có preconnect, display=swap): <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap">. Khai báo trong css/style.css: `--font-sans: 'Noto Sans', 'Be Vietnam Pro', 'Segoe UI', Roboto, system-ui, -apple-system, sans-serif;` và `--font-mono: 'JetBrains Mono', 'Roboto Mono', ui-monospace, monospace;`, rồi `body { font-family: var(--font-sans); }` (code/pre dùng var(--font-mono)). Không dùng font thiếu subset Vietnamese (vd. Poppins) và không hard-code font-family ở nơi khác.
9. Spacing gọn: layout compact, khoảng cách nhỏ, nhất là theo chiều dọc. Dùng padding trang px-3 py-3, card p-3 (tối đa p-4), gap/space-y 2–3 (tối đa 4), margin nhãn/tiêu đề mb-1–mb-2, header/footer py-2, nút và ô nhập px-3 py-1.5; tránh p-6/p-8/py-8/gap-6/gap-8/space-y-6/mb-6 trở lên và các vùng trống lớn trên/dưới.
10. SEO & ảnh preview: trong <head> index.html thêm đủ: <title> 50-60 ký tự, meta description 120-160 ký tự, meta keywords, meta robots "index, follow, max-image-preview:large", meta theme-color, link canonical; Open Graph (og:type website, og:site_name "Open Tools", og:title, og:description, og:url, og:image, og:image:alt, og:locale) và Twitter Card (summary_large_image + title/description/image); 1 khối JSON-LD schema.org WebApplication (name, description, url, image, applicationCategory, operatingSystem "Any", inLanguage, isAccessibleForFree true, offers price 0, publisher Open Tools). Ảnh preview (og:image/twitter:image/JSON-LD image) là banner của tool: URL tuyệt đối https://tools.shplinks.com/assets/tools/image/app-asset-generator/banner.png. URL canonical/og:url: https://tools.shplinks.com/tools/image/app-asset-generator/. Dùng đúng 1 <h1>, thẻ ngữ nghĩa header/main/footer, <img> có alt, link ngoài có rel="noopener".
11. Typography nhẹ và cân đối: body 14px (text-sm) weight 400; nhãn/nút/tab weight 500 cỡ 13-14px; tiêu đề weight 600 (h1 18px/text-lg, tiêu đề section 16px/text-base); chữ phụ/gợi ý/footer 12px (text-xs) màu muted. Chỉ dùng weight 400/500/600 — CẤM font-bold/font-extrabold/font-black và weight 700+; không dùng text-2xl trở lên; phân cấp bằng cỡ chữ + màu chứ không bằng chữ đậm. line-height body 1.5, tiêu đề 1.3, tiêu đề letter-spacing -0.01em; ô nhập 16px trên mobile; thêm font-synthesis: none. Khai báo token --text-xs/sm/md/lg/xl, --fw-normal/medium/semibold, --lh-body/heading trong css/style.css và dùng chúng thay vì hard-code.
12. Không thêm branding/logo nào khác ngoài Open Tools ở footer.

Trả về từng file trong 1 khối code riêng, ghi rõ tên file (index.html, css/style.css, processor.js), sẵn sàng đặt chung 1 thư mục rồi mở index.html bằng trình duyệt.
```

## 3. Prompt tạo banner

```
A modern, minimalist banner design for a web tool called "Brand Assets Generator", aspect ratio 23:9, flat design, plenty of negative space.

Composition:
- A simple, iconic pictogram representing "turning one logo image into a complete set of app icons, favicons and brand color themes" on one side (for example one square logo tile fanning out into several smaller icon tiles of different sizes).
- The tool's name "Brand Assets Generator" in bold, stylized modern typography, incorporating a subtle visual motif related to the tool's function (e.g. a small cropping corner mark or a color swatch integrated into the wordmark).
- A short, simple tagline below the name: "One image, every brand asset".

Style: clean, modern, flat vector illustration, no photorealism, no clutter, generous whitespace, subtle soft shadow or gradient accents only.

Color palette: primary accent color #DD4814 (burnt orange/terracotta, the Open Tools primary token) combined with a clean neutral background (white or very light gray), matching a modern SaaS/product tool aesthetic.

Keep the name and pictogram inside the central safe area (about 70% of the width) so the image still reads well when cropped to 1.91:1 for social previews.

No extra text, no watermark, no additional logos.
```

---
*Cập nhật lần cuối: 2026-10-18*
