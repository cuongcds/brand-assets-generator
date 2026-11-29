# Plan 01 — Tối ưu UI/UX Brand Assets Generator

- **Ngày tạo:** 2026-11-29
- **Trạng thái:** Nhóm A, B và C đã triển khai (kiểm thử bằng `tests/`); các nhóm D-E chưa làm
- **Phạm vi:** `index.html`, `css/style.css`, `src/*.js` (build lại `processor*.js` bằng `npm run build`)

## 1. Mục tiêu

Giúp người dùng đi từ "có 1 ảnh" đến "tải ZIP đúng chuẩn" nhanh hơn, ít sai hơn và tin tưởng hơn:

1. Nhìn thấy ngay kết quả trên ngữ cảnh thật (tab trình duyệt, home screen iOS/Android) khi đang chỉnh, không phải đoán.
2. Phát hiện lỗi sớm (ảnh nhỏ, icon bị cắt bởi mask, màu chữ khó đọc) thay vì lỗi lộ ra sau khi đã deploy.
3. Giao diện gọn, đồng nhất, dùng được trên điện thoại và bằng bàn phím.

## 2. Hiện trạng (đọc từ code)

Luồng hiện tại: 1 trang, cột trái 7/12 (1 Info + Upload → 2 Crop → 3 Theme), cột phải 5/12 (4 Preview + ZIP).

Điểm mạnh nên giữ: xử lý hoàn toàn client-side; theme token + `oklch` tự suy ra màu; i18n EN/VI; dán ảnh Ctrl+V; xóa nền trắng tự động; bộ icon Android adaptive đã giữ vùng an toàn 66% khi xuất (`src/platform-icons.js`).

Vấn đề UX quan sát được:

| # | Vấn đề | Bằng chứng | Mức |
|---|---|---|---|
| P1 | Không có overlay vùng an toàn/mask khi crop App Icon, dù lúc xuất đã áp dụng mask. Người dùng chỉ biết icon bị cắt sau khi tải. | Không có `safe/mask/squircle` trong UI; chỉ có trong `platform-icons.js` | Cao |
| P2 | Không kiểm tra chất lượng ảnh nguồn (độ phân giải, tỉ lệ, trong suốt). App Store 1024 có thể bị upscale mờ mà không cảnh báo. | Không có kiểm tra `naturalWidth` ngoài việc tính zoom (`main.js:139,321`) | Cao |
| P3 | Preview chỉ là các ô ảnh rời rạc; không thấy icon trong ngữ cảnh thật. | `index.html:266-357` | Cao |
| P4 | Bố cục dồn lên "bước 1-2-3-4" nhưng không có thanh tiến độ; Crop và Theme ẩn/hiện bất ngờ; preview ở cột phải nằm xa vùng đang chỉnh khi cuộn. | `cropCard` mặc định `hidden`; cột phải không sticky | Trung bình |
| P5 | Nút Tải ZIP lặp 2 lần trong cùng thẻ; trạng thái `disabled` không giải thích lý do. | `index.html:260, 383` | Trung bình |
| P6 | Chuỗi cứng tiếng Anh, lệch i18n: "5. Web Manifest File", "Transparent / White / White BG", nhãn tab "Logo/App Icon/Favicon", placeholder SVG trong preview. | `index.html:272, 362, 157-163` | Trung bình |
| P7 | Theme picker: không có chỉ báo tương phản (WCAG), chưa xem được light/dark; chỉ xem thử qua modal riêng. | Không có `contrast` ngoài tên style | Trung bình |
| P8 | Nút/vùng chạm nhỏ (`py-1.5`, `px-2.5`) → dưới 44px chạm trên mobile. (Cỡ chữ giữ nguyên, không đổi.) | nhiều chỗ trong `index.html` | Trung bình |
| P9 | Truy cập bàn phím/ARIA: tab Logo/Icon/Favicon là `button` thường, không `role="tablist"`; nhiều `onclick` inline; input thiếu `label for`; không skip-link. | `index.html:156-164`, `117-122` | Trung bình |
| P10 | Mất công sức khi tải lại trang (tên app, ảnh, crop, theme không lưu). | Chỉ lưu ngôn ngữ trong `localStorage` | Thấp-TB |
| P11 | Thông điệp riêng tư "không tải lên server" chỉ nằm trong README/hướng dẫn, không xuất hiện ở bước upload. | `s1.*` không có | Thấp (rẻ, giá trị tin cậy cao) |
| P12 | Header dùng màu primary đặc + badge "Web Utility Tool" ít thông tin; tab Crop và nút "Áp dụng vùng cắt" tách xa nhau; thiếu empty state hướng dẫn cho cột Preview. | `index.html:79-100` | Thấp |

## 3. Nghiên cứu tham chiếu

> **Lưu ý độ tin cậy:** phần này tổng hợp từ kiến thức nền về các công cụ, chưa mở lại từng trang để đối chiếu giao diện hiện tại (giao diện các tool có thể đã đổi). Cần rà nhanh các link dưới đây trước khi chốt thiết kế chi tiết.

| Công cụ | Pattern đáng học | Áp dụng cho ta |
|---|---|---|
| Icon Kitchen (icon.kitchen) | Bảng điều khiển trái + preview lớn trực tiếp; tab theo nền tảng; chọn hình mask; preview vùng an toàn; icon đơn sắc (themed) | Mask picker + safe zone (đề xuất A1), layout panel+preview (B1) |
| Maskable.app | Xem cùng 1 icon trong nhiều mask; vòng tròn safe zone; slider padding + màu nền | A1, A4 |
| RealFaviconGenerator | Mỗi nền tảng có preview + tùy chọn riêng; mock home screen iOS/Android, tab Safari; sinh đoạn `<head>` | A2, C1 |
| PWABuilder Image Generator | Form gọn: nền, padding, tick nền tảng, ZIP kèm `icons.json` | C1, C2 |
| Favicon.io | Đường tắt tối thiểu "upload → tải"; có chế độ text/emoji | Quick path (B3), nguồn text/emoji (tùy chọn D2) |
| AppIcon.co | Checkbox nền tảng ngay cạnh vùng thả; nhắc rõ tối thiểu 1024px | B2, A3 |
| Coolors (image picker) | Ghim lấy màu kéo thả trên ảnh, khóa màu, copy hex bằng click, kiểm tra contrast | D1 |
| Realtime Colors | Re-theme UI mẫu trực tiếp, badge contrast, toggle light/dark | A5 |
| Capacitor Assets / pwa-asset-generator | Tách foreground/background, nguồn tối thiểu 1024px, chuẩn snippet | D3 (về sau) |

Nguồn: realfavicongenerator.net, favicon.io, appicon.co, icon.kitchen, maskable.app/editor, pwabuilder.com/imageGenerator, coolors.co/image-picker, realtimecolors.com, github.com/ionic-team/capacitor-assets, github.com/elegantapp/pwa-asset-generator, web.dev/articles/maskable-icon, developer.android.com (adaptive icon design).

**Định vị khác biệt:** hầu hết đối thủ mạnh về icon nhưng yếu phần "theme CSS từ logo" và phần truy cập bàn phím. Giữ theme picker làm điểm riêng, đồng thời nâng chất lượng preview/kiểm tra ngang các tool trên.

## 4. Nguyên tắc thiết kế (theo ui-ux-pro-max)

Ưu tiên theo thứ tự skill: Accessibility → Touch → Performance → Style → Layout → Typography/Color → Animation → Forms/Feedback → Navigation.

- Contrast chữ ≥ 4.5:1; focus ring thấy rõ; không xóa `outline` mà không thay thế.
- Mục tiêu chạm ≥ 44×44px, khoảng cách ≥ 8px trên mobile (chỉ tăng vùng chạm/padding, **không thay đổi font size** ở bất kỳ phần tử nào, kể cả chữ nhỏ hiện có).
- Phần tử mới thêm (badge, cảnh báo, mockup label...) dùng lại đúng các cỡ chữ đã có trong trang (`text-xs`, `text-sm`...), không đưa cỡ chữ mới vào.
- Phản hồi cho mọi hành động (toast/trạng thái loading khi tạo ZIP; không im lặng).
- Giữ nguyên phong cách hiện tại (light, card + token màu, Tailwind + `--color-*`); **không** áp dụng gợi ý "Dark Mode OLED" mà công cụ search trả về vì không hợp với một tool tiện ích sáng, dùng cho cả designer lẫn dev.
- Chỉ dùng token đã có (`--color-primary/accent/...`, `ag-*`) để theme của Open Tools vẫn override được; không thêm hex cứng.
- Animation 150-300ms, tôn trọng `prefers-reduced-motion`.
- Mọi chuỗi mới thêm vào `i18n.js` cả EN và VI.

## 5. Đề xuất

Ký hiệu: **Tác động** (Cao/TB/Thấp) · **Công sức** (S ≤ ½ ngày, M ~1-2 ngày, L > 2 ngày).

### Nhóm A — Giảm lỗi và tăng độ tin cậy kết quả (ưu tiên cao nhất)

> **Đã triển khai.** Ghi chú khác với đề xuất ban đầu:
> - A1: overlay vẽ đúng vùng canvas icon (crop + padding); 3 mask: iOS 22.37%, tròn, bo góc 30%. Không đổi file xuất.
> - A4: padding đã có sẵn nên chỉ thêm màu nền; màu chỉ áp dụng cho file bắt buộc opaque (App Store, iOS, Apple Touch, Android tròn/Play Store, maskable). Apple Touch gốc trước đây trong suốt, nay opaque theo chuẩn iOS.
> - A5: 7 cặp màu có badge AA/AAA/Fail kèm nút Sửa (chỉnh độ sáng, giữ hue); chế độ tối chỉ áp dụng cho popup xem thử, không đổi theme xuất.
> - Kiểm thử: `python -m http.server 8765` rồi `python tests/a1_mask.py` ... `a5_contrast.py` (Playwright). Chưa deploy.

**A1. Overlay vùng an toàn + chọn mask cho tab App Icon** — ✅ Đã xong — Cao · M
- Lớp phủ bật/tắt trên cropper: vòng tròn an toàn 66% (Android adaptive) và đường viền squircle iOS.
- Dải chọn hình mask xem thử (vuông, bo góc, tròn, squircle) dưới khung crop.
- Giải quyết P1; dùng cùng hằng số 66% với `platform-icons.js` để UI và xuất khớp nhau.
- Tiêu chí xong: bật overlay không đổi file xuất; phần ngoài vùng an toàn có làm mờ nhẹ; có `aria-pressed` cho nút bật/tắt.

**A2. Preview theo ngữ cảnh thật (mockup)** — ✅ Đã xong — Cao · M
- Thay lưới ô rời bằng các mockup nhỏ cập nhật trực tiếp: tab trình duyệt (16/32), thanh địa chỉ/bookmark, home screen iOS (squircle), launcher Android (tròn/squircle), splash PWA.
- Giữ các ô kỹ thuật (Transparent/White/Gray) trong phần "Chi tiết kỹ thuật" thu gọn.
- Giải quyết P3.

**A3. Kiểm tra ảnh nguồn ngay khi tải lên** — ✅ Đã xong — Cao · S
- Hiển thị thẻ trạng thái dưới dropzone: kích thước, tỉ lệ, có trong suốt hay không.
- Cảnh báo: < 512px ("icon App Store 1024 sẽ bị mờ"), không vuông (gợi ý dùng crop 1:1), ảnh có trong suốt (cảnh báo icon iOS/App Store sẽ được đặt nền trắng).
- Cảnh báo dạng inline có gợi ý khắc phục, không chặn người dùng.
- Giải quyết P2.

**A4. Màu nền và padding riêng cho icon xuất** — ✅ Đã xong — TB · S-M
- Thêm chọn màu nền (mặc định trong suốt/trắng như hiện tại) cạnh slider padding đã có; áp dụng cho App Store/Apple Touch/maskable.
- Hiện giá trị đang dùng ở preview để tránh bất ngờ ở file xuất.

**A5. Contrast badge và light/dark trong Theme picker** — ✅ Đã xong — TB · M
- Badge AA/AAA/Fail cho các cặp chính (chữ/nền, chữ trên primary, chữ trên accent) trong mỗi style.
- Nút xem thử Sáng/Tối trong modal preview; gợi ý sửa tự động (đổi màu chữ theo `--ag-on-*`) khi Fail.
- Giải quyết P7.

### Nhóm B — Luồng và bố cục

> **Đã triển khai.** Ghi chú khác với đề xuất ban đầu:
> - B1: giữ bố cục 2 cột, cột kết quả sticky ở màn hình lớn (tự cuộn nội bộ, thanh Tải về luôn thấy). Trạng thái các bước lấy từ dữ liệu thật (đã tải ảnh, đã cắt, đã chỉnh theme, đã tải ZIP mà chưa có thay đổi mới). Chưa làm thanh preview thu gọn cố định phía trên cho mobile; thay vào đó thanh Tải về cố định phía dưới.
> - B2: thẻ Crop hiện khung rỗng thay vì ẩn; thêm nút "Dùng ảnh mẫu" (`assets/icons/icon-512.png`, có trong bản deploy).
> - B3: chỉ hiển thị số tệp (ước lượng khớp với ZIP thật, có test đối chiếu); dung lượng chỉ biết sau khi tạo nên hiện trong toast thay vì ước lượng trước.
> - B4: chỉ lưu cài đặt (tên, nền tảng, mask, nền ứng dụng, xóa trắng từng tab, padding/tỉ lệ, theme) trong localStorage; **không lưu ảnh nguồn** (chưa có quyết định về IndexedDB — câu hỏi 3 mục 9). Có cảnh báo khi rời trang nếu còn thay đổi chưa tải và liên kết "Xóa cài đặt đã lưu" ở chân trang.

**B1. Thanh tiến độ + panel preview dính (sticky)** — ✅ Đã xong — Cao · M
- Stepper nhẹ ở đầu trang: Ảnh → Cắt → Theme → Tải, có trạng thái hoàn thành/đang làm, bấm để nhảy tới mục.
- Cột Preview `sticky top-4` trên màn hình lớn để luôn thấy kết quả khi chỉnh.
- Mobile: preview thu gọn thành thanh cố định phía trên (hoặc ngăn kéo), controls bên dưới.
- Giải quyết P4.

**B2. Trạng thái rỗng thay vì ẩn đột ngột** — ✅ Đã xong — TB · S
- Hiển thị Crop/Theme/Preview dưới dạng thẻ mờ (skeleton + mô tả "Tải ảnh để bắt đầu") thay vì `hidden`; tránh layout nhảy (CLS) khi ảnh được nạp.
- Thêm ảnh mẫu bấm 1 lần để thử ("Dùng ảnh mẫu") giúp người mới hiểu luồng.

**B3. Một nút Tải ZIP rõ ràng + tóm tắt nội dung** — ✅ Đã xong — TB · S
- Giữ 1 nút chính ở thanh hành động cố định cuối cột/đáy mobile; bỏ nút lặp.
- Bên cạnh hiển thị "N tệp · ~X MB" và các mục đã chọn; khi `disabled` hiện lý do ("Áp dụng ít nhất 1 vùng cắt").
- Hiển thị tiến độ khi tạo ZIP và toast thành công sau khi tải.
- Giải quyết P5.

**B4. Lưu phiên làm việc** — ✅ Đã xong — TB · M
- Lưu tên app, lựa chọn nền tảng, theme đã chỉnh vào `localStorage` (bọc try/catch như phần i18n); ảnh nguồn lưu IndexedDB (tùy chọn, có nút "Xóa dữ liệu").
- Cảnh báo `beforeunload` khi có thay đổi chưa tải.
- Giải quyết P10.

### Nhóm C — Đầu ra có giá trị thêm

> **Đã triển khai.** Ghi chú khác với đề xuất ban đầu:
> - C1: khối "Thiết lập web" (trong Chi tiết kỹ thuật) hiển thị `site.webmanifest` và đoạn `<head>` thật, cập nhật theo tên app và màu Primary/Background, có nút Sao chép. ZIP có thêm `README-head-snippet.txt`. `theme_color` và `background_color` trong manifest nay lấy từ theme (trước đây cố định `#ffffff`).
> - C2: mỗi bộ icon hiện số tệp (+19 / +16 / +15), thêm mẫu "Tối thiểu" (chỉ favicon, Apple Touch, manifest) và "Đầy đủ". Chỉ hiển thị số tệp, không ước lượng dung lượng (chỉ biết sau khi tạo ZIP).

**C1. Khối "Dán vào `<head>`" và manifest hiển thị thật** — ✅ Đã xong — TB · S
- Thay khối "5. Web Manifest File" (đang là chuỗi giả) bằng bản xem trước JSON thật và đoạn `<link>`/`<meta>` có nút Copy.
- Đưa cùng nội dung vào ZIP (`README-head-snippet.txt`) nếu chưa có.

**C2. Tùy chọn xuất theo nền tảng với ước tính dung lượng** — ✅ Đã xong — Thấp-TB · S
- Hiện tại 3 checkbox Android/iOS/Web; thêm mô tả số tệp mỗi mục và preset "Tối thiểu cho web" (favicon + apple-touch + manifest) / "Đầy đủ".

### Nhóm D — Tùy chọn / làm sau

**D1. Chọn màu bằng ghim kéo trên logo, khóa màu** (kiểu Coolors) — TB · L
**D2. Nguồn từ text/emoji khi chưa có ảnh** (kiểu Favicon.io) — Thấp-TB · M
**D3. Lớp foreground/background tách riêng và preview icon đơn sắc Android (themed)** — Thấp · L

### Nhóm E — Nền tảng giao diện (làm xen kẽ với A-C)

**E1. Dọn chuỗi i18n còn cứng** — TB · S
- Đưa "Transparent / White / White BG", "5. Web Manifest File", nhãn tab Logo/App Icon/Favicon, placeholder preview vào `i18n.js` (EN + VI). Giải quyết P6.

**E2. Truy cập bàn phím và ARIA** — Cao · M
- Tab Logo/Icon/Favicon: `role="tablist"`/`tab`/`tabpanel`, `aria-selected`, điều hướng mũi tên.
- `label for`/`aria-label` cho mọi input; skip-link "Bỏ qua tới nội dung".
- Cropper: phím mũi tên di chuyển, `+`/`-` zoom, `R` xoay; hướng dẫn phím tắt trong tooltip.
- Chuyển `onclick` inline sang `addEventListener` khi sửa tới từng khu vực (không refactor cả file một lượt).
- Giải quyết P9.

**E3. Vùng chạm và mobile (không đổi font size)** — TB · M
- Nâng nút thao tác chính lên `min-h-[44px]` trên màn nhỏ bằng padding/chiều cao; khoảng cách ≥ 8px. Giữ nguyên mọi cỡ chữ hiện có.
- Kiểm tra ở 375/768/1024/1440px; không cuộn ngang; cropper hỗ trợ pinch-zoom.
- Giải quyết P8.

**E4. Câu riêng tư tại bước upload** — Thấp · S (làm ngay)
- Dòng nhỏ dưới dropzone, có biểu tượng khóa: "Ảnh được xử lý ngay trong trình duyệt, không tải lên máy chủ." Giải quyết P11.

**E5. Chỉnh header và feedback** — Thấp · S
- Thay badge "Web Utility Tool" bằng mô tả ngắn có giá trị (vd. "Chạy trong trình duyệt · Miễn phí"); thêm trạng thái loading/toast nhất quán cho thao tác nặng (xóa nền, trích màu, tạo ZIP). Giải quyết P12.

## 6. Thứ tự triển khai đề xuất

| Giai đoạn | Nội dung | Lý do |
|---|---|---|
| 1 — Quick wins (≈ 1-2 ngày) | E4, E1, A3, B3, C1 | Công sức nhỏ, hiệu quả ngay, ít rủi ro |
| 2 — Chất lượng kết quả (≈ 3-5 ngày) | A1, A2, A4, E2 | Giảm lỗi sau khi tải; truy cập |
| 3 — Luồng và bố cục (≈ 3-4 ngày) | B1, B2, B4, E3, E5 | Cần hoàn thiện sau khi có preview mới |
| 4 — Theme nâng cao | A5, C2 | Phụ thuộc layout mới |
| 5 — Tùy chọn | D1, D2, D3 | Chỉ làm nếu có nhu cầu thực tế |

Mỗi giai đoạn: cập nhật `src/*.js`, `npm run build`, kiểm tra `?lang=vi`, cập nhật ảnh chụp trong `guide/` nếu giao diện đổi (ảnh trong `guide/images/` sẽ cũ sau giai đoạn 2-3), ghi `RELEASE_NOTES.md`.

## 7. Rủi ro và lưu ý

- `processor.js`/`processor.min.js` là bản build; chỉ sửa trong `src/`. Mỗi thay đổi phải build lại, nếu không UI không đổi.
- Theme của Open Tools ghi đè `--color-*` từ `tools.shplinks.com/assets/css/theme-variables.css`; component mới chỉ dùng token, không hex cứng, để không vỡ khi đổi theme.
- Overlay safe zone phải dùng cùng hằng số với bộ xuất, nếu không sẽ "hứa" sai với kết quả.
- Lưu ảnh vào IndexedDB là dữ liệu người dùng cục bộ; cần nút xóa và không gửi đi đâu (giữ đúng cam kết riêng tư).
- Tailwind đang tải qua CDN runtime (`cdn.tailwindcss.com`); các lớp động mới vẫn hoạt động nhưng nên cân nhắc build CSS tĩnh để giảm thời gian tải (ngoài phạm vi plan này).

## 8. Cách đo hiệu quả

- Thời gian từ vào trang đến tải ZIP đầu tiên (kiểm thử thủ công 3 người dùng mới, trước/sau).
- Số lần người dùng quay lại bước crop sau khi xem preview (giảm là tốt).
- Sự kiện analytics hiện có (`data-track`): thêm sự kiện cho "bật overlay", "xem cảnh báo ảnh nguồn", "copy snippet".
- Kiểm tra tự động: Lighthouse Accessibility ≥ 95, không còn chuỗi tiếng Anh khi `?lang=vi`, không cuộn ngang ở 375px.

## 9. Câu hỏi cần chốt trước khi làm

1. Có muốn giữ bố cục 2 cột hiện tại (thêm sticky) hay chuyển hẳn sang kiểu "controls trái + preview lớn" như Icon Kitchen?
2. Có đưa nguồn text/emoji (D2) và lớp foreground/background (D3) vào phạm vi không, hay để backlog?
3. Có chấp nhận lưu ảnh nguồn trong IndexedDB (B4) hay chỉ lưu cài đặt, không lưu ảnh?
