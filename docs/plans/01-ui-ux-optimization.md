# Plan 01 — Tối ưu UI/UX Brand Assets Generator
Ngày tạo: 2026-11-29 · Trạng thái: Hoàn thành · Tổng quan: `00-overview.md`

- **Phạm vi:** `index.html`, `css/style.css`, `src/*.js` (build lại `processor*.js` bằng `npm run build`)
- **Tiến độ:** 17/19 mục đang có trong sản phẩm. E5 không làm; D2 đã làm trong lúc phát triển rồi **gỡ lại theo quyết định của chủ dự án (2026-11-29)**; D3 đã làm. Phiên bản phát hành: v1.1.2 (một mục release note duy nhất).
- **Kiểm thử:** 24 file trong `tests/` (Playwright, gồm quét axe-core, kiểm tra tài liệu và đối chiếu ZIP thật cho D3); chạy bằng `python tests/run_all.py`. Lighthouse (đo ở v1.1.2): Accessibility 100. Bản deploy hiện tại trên Firebase vẫn là bản cũ có D2, cần deploy lại.

## Tiến độ

- [x] A1 Overlay mask cho tab App Icon
- [x] A2 Preview trong ngữ cảnh thật (mockup)
- [x] A3 Kiểm tra ảnh nguồn khi tải lên
- [x] A4 Màu nền cho icon cần opaque
- [x] A5 Badge tương phản WCAG + xem thử nền tối
- [x] B1 Thanh tiến độ + cột kết quả sticky
- [x] B2 Trạng thái rỗng + ảnh mẫu
- [x] B3 Một nút Tải ZIP + số tệp + tiến độ
- [x] B4 Lưu cài đặt + cảnh báo khi rời trang
- [x] C1 Snippet `<head>` + manifest thật
- [x] C2 Số tệp theo bộ icon + mẫu Tối thiểu/Đầy đủ
- [x] D1 Chọn màu bằng ghim kéo trên logo
- [ ] D2 Nguồn text/emoji — đã làm rồi gỡ (quyết định 2026-11-29)
- [x] D3 Lớp foreground/background + icon đơn sắc Android (v1.1.2)
- [x] E1 Dọn chuỗi i18n còn cứng
- [x] E2 Bàn phím và ARIA
- [x] E3 Vùng chạm và mobile
- [x] E4 Câu riêng tư ở bước upload
- [ ] E5 Header và feedback nhất quán — không làm (quyết định 2026-11-29)

### Điểm lệch và việc còn lại trong các mục đã đánh dấu xong

Các mục trên đã đạt phần cốt lõi; những điểm dưới đây khác với đề xuất ban đầu hoặc chưa kiểm chứng:

| Mục | Điểm lệch / còn lại | Mức |
|---|---|---|
| A1 | Overlay vẽ đúng vùng icon theo từng mask; **không có** vòng tròn "vùng an toàn 66%" như mô tả ban đầu | Chủ ý |
| B1 | Chưa có thanh xem trước thu gọn cố định phía trên cho mobile (thay bằng thanh Tải về cố định phía dưới) | Chủ ý |
| B3, C2 | Chỉ hiển thị số tệp; dung lượng chỉ hiện sau khi tạo ZIP (không ước lượng trước) | Chủ ý |
| B4 | Đã quyết định lưu ảnh nguồn bằng IndexedDB (≤ 25 MB, chỉ trên máy người dùng) cùng vùng cắt và tab đang mở; liên kết chân trang "Xóa dữ liệu đã lưu" xóa cả ảnh | ✅ Xong |
| E2 | Lighthouse Accessibility = 100 và axe-core sạch ở 14 trạng thái (EN, VI, mobile). Còn 16 `onclick` inline ở các nút chưa phải sửa (đúng phạm vi plan: chỉ chuyển khi chạm tới) | ✅ Đã đo |
| Mục 8 | Đã thêm analytics cho tính năng mới (mask, ảnh mẫu, logo chữ, sao chép snippet/manifest/hex, preset, ghim, khóa, sửa tương phản, cảnh báo ảnh nguồn, khôi phục phiên; không gửi nội dung người dùng). Chưa đo thời gian người dùng mới (cần thử nghiệm thủ công) | ◐ Một phần |
| Tài liệu | `GUIDE.md`, `guide/` (13 ảnh chụp, `HUONG-DAN.md`, `index.html`) và README đã cập nhật cho v1.1.2; script chụp ảnh đã chỉnh và chạy lại; có test `i_docs.py` giữ tài liệu khớp sản phẩm. Ảnh trong `guide/index.html` chỉ có alt tiếng Anh | ✅ Xong |

## 1. Mục tiêu

Giúp người dùng đi từ "có 1 ảnh" đến "tải ZIP đúng chuẩn" nhanh hơn, ít sai hơn và tin tưởng hơn:

1. Nhìn thấy ngay kết quả trên ngữ cảnh thật (tab trình duyệt, home screen iOS/Android) khi đang chỉnh, không phải đoán.
2. Phát hiện lỗi sớm (ảnh nhỏ, icon bị cắt bởi mask, màu chữ khó đọc) thay vì lỗi lộ ra sau khi đã deploy.
3. Giao diện gọn, đồng nhất, dùng được trên điện thoại và bằng bàn phím.

## 2. Hiện trạng (đọc từ code)

Luồng hiện tại: 1 trang, cột trái 7/12 (1 Info + Upload → 2 Crop → 3 Theme), cột phải 5/12 (4 Preview + ZIP).

Điểm mạnh nên giữ: xử lý hoàn toàn client-side; theme token + `oklch` tự suy ra màu; i18n EN/VI; dán ảnh Ctrl+V; xóa nền trắng tự động; bộ icon Android adaptive đã giữ vùng an toàn 66% khi xuất (`src/platform-icons.js`).

Vấn đề UX quan sát được:

| # | Vấn đề | Bằng chứng | Mức | Trạng thái |
|---|---|---|---|---|
| P1 | Không có overlay vùng an toàn/mask khi crop App Icon, dù lúc xuất đã áp dụng mask. Người dùng chỉ biết icon bị cắt sau khi tải. | Không có `safe/mask/squircle` trong UI; chỉ có trong `platform-icons.js` | Cao | ✅ A1 |
| P2 | Không kiểm tra chất lượng ảnh nguồn (độ phân giải, tỉ lệ, trong suốt). App Store 1024 có thể bị upscale mờ mà không cảnh báo. | Không có kiểm tra `naturalWidth` ngoài việc tính zoom (`main.js:139,321`) | Cao | ✅ A3 |
| P3 | Preview chỉ là các ô ảnh rời rạc; không thấy icon trong ngữ cảnh thật. | `index.html:266-357` | Cao | ✅ A2 |
| P4 | Bố cục dồn lên "bước 1-2-3-4" nhưng không có thanh tiến độ; Crop và Theme ẩn/hiện bất ngờ; preview ở cột phải nằm xa vùng đang chỉnh khi cuộn. | `cropCard` mặc định `hidden`; cột phải không sticky | Trung bình | ✅ B1, B2 |
| P5 | Nút Tải ZIP lặp 2 lần trong cùng thẻ; trạng thái `disabled` không giải thích lý do. | `index.html:260, 383` | Trung bình | ✅ B3 |
| P6 | Chuỗi cứng tiếng Anh, lệch i18n: "5. Web Manifest File", "Transparent / White / White BG", nhãn tab "Logo/App Icon/Favicon", placeholder SVG trong preview. | `index.html:272, 362, 157-163` | Trung bình | ✅ C1, E1 |
| P7 | Theme picker: không có chỉ báo tương phản (WCAG), chưa xem được light/dark; chỉ xem thử qua modal riêng. | Không có `contrast` ngoài tên style | Trung bình | ✅ A5 |
| P8 | Nút/vùng chạm nhỏ (`py-1.5`, `px-2.5`) → dưới 44px chạm trên mobile. (Cỡ chữ giữ nguyên, không đổi.) | nhiều chỗ trong `index.html` | Trung bình | ✅ E3 |
| P9 | Truy cập bàn phím/ARIA: tab Logo/Icon/Favicon là `button` thường, không `role="tablist"`; nhiều `onclick` inline; input thiếu `label for`; không skip-link. | `index.html:156-164`, `117-122` | Trung bình | ✅ E2 (còn onclick inline ở nút khác, có chủ ý) |
| P10 | Mất công sức khi tải lại trang (tên app, ảnh, crop, theme không lưu). | Chỉ lưu ngôn ngữ trong `localStorage` | Thấp-TB | ◐ B4 lưu cài đặt, chưa lưu ảnh |
| P11 | Thông điệp riêng tư "không tải lên server" chỉ nằm trong README/hướng dẫn, không xuất hiện ở bước upload. | `s1.*` không có | Thấp (rẻ, giá trị tin cậy cao) | ✅ E4 |
| P12 | Header dùng màu primary đặc + badge "Web Utility Tool" ít thông tin; tab Crop và nút "Áp dụng vùng cắt" tách xa nhau; thiếu empty state hướng dẫn cho cột Preview. | `index.html:79-100` | Thấp | ◐ B2 xong; E5 không làm |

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

### Nhóm D và E: khác nhau thế nào?

| | Nhóm D | Nhóm E |
|---|---|---|
| Bản chất | **Tính năng mới**, người dùng sẽ thấy thêm chức năng | **Sửa nền tảng**: làm cho cái đã có đúng, dễ dùng, dễ tiếp cận hơn |
| Có bắt buộc không | Không, chỉ làm nếu thấy cần | Nên làm, vì lỗi ở đây ảnh hưởng mọi người dùng |
| Rủi ro | Cao hơn (đụng vào xử lý ảnh và xuất file) | Thấp (chủ yếu giao diện và chữ) |
| Cần bạn quyết định | Có (xem mục 9) | Không |

Mỗi mục dưới đây trả lời 4 câu: **hiện tại ra sao**, **làm xong thì thấy gì**, **làm những gì / không làm gì**, **khi nào coi là xong**.

### Nhóm D — Tính năng mới (tùy chọn, làm sau)

> **D1 và D3 đã triển khai; D2 đã làm rồi gỡ.** Ghi chú:
> - D1: ghim kéo được bằng chuột, cảm ứng và phím mũi tên (4px, Shift 1px); ghim tự về đúng vùng màu khi màu đổi ở nơi khác (màu không có trong logo hiện ghim nét đứt); khóa giữ màu qua Đặt lại, gợi ý tự động và nút Sửa, và được lưu cùng cài đặt.
> - D2: đã làm (tab Chữ / Emoji) rồi gỡ theo quyết định của chủ dự án; không còn trong code, test, tài liệu và release note. Lịch sử git còn commit `796b7e0`.
> - D3 (v1.1.2): thẻ "Android adaptive icon" tùy chọn: lớp trước (mặc định là vùng cắt App Icon hoặc tải lớp riêng), lớp nền (màu theo "App background" hoặc ảnh), lớp đơn sắc, xem thử qua mặt nạ tròn / bo mềm / vuông bo góc / theo giao diện (cửa sổ 72dp mà launcher hiển thị). Mặc định không đổi file xuất; chỉ khi tải lớp hoặc bật đơn sắc thì bộ Android thay đổi (icon cũ và icon Play Store cũng dựng từ các lớp). Số tệp Android: 19, 23 (nền ảnh), 24 (đơn sắc), 28 (cả hai), luôn khớp ZIP thật. Lớp đơn sắc cần lớp trước có vùng trong suốt. Lớp đã tải lên không được nhớ sau khi tải lại trang.

**D1. Chọn màu theme bằng cách ghim trực tiếp lên logo** — TB · L · ✅ Đã xong
- **Hiện tại:** khi áp dụng vùng cắt Logo, tool tự lấy 8 màu từ logo và hiện thành các ô màu; bấm một ô để đặt làm Primary. Secondary và Accent do tool tự chọn, người dùng chỉ sửa được bằng ô màu hoặc gõ mã hex.
- **Làm xong thì thấy:** trong thẻ Theme có một ảnh logo nhỏ với 3 chấm ghim (Primary, Secondary, Accent). Kéo chấm tới điểm nào trên logo thì lấy đúng màu tại điểm đó. Mỗi màu có nút khóa: màu đã khóa không bị ghi đè khi bấm "Đổi phong cách" hoặc "Đặt lại". Bấm vào mã hex để sao chép.
- **Làm:** ảnh logo thu nhỏ + 3 ghim kéo được (chuột, cảm ứng và phím mũi tên); lấy màu theo pixel; nút khóa cho từng màu; sao chép hex bằng một cú bấm.
- **Không làm:** không thêm công cụ chỉnh ảnh, không đổi cách tự gợi ý ban đầu, không thêm màu ngoài 3 vai trò hiện có.
- **Xong khi:** kéo ghim thì màu và các cặp tương phản cập nhật ngay; màu đã khóa còn nguyên sau "Đổi phong cách" và "Đặt lại"; dùng được bằng bàn phím; có test tự động.
- **Giá trị:** giúp người dùng khó tính chọn đúng màu thương hiệu thay vì chấp nhận gợi ý.

**D2. Tạo logo từ chữ hoặc emoji khi chưa có ảnh** — Thấp-TB · M · ⛔ Đã làm rồi gỡ (quyết định 2026-11-29)
- **Hiện tại:** muốn dùng tool phải có sẵn một file ảnh (hoặc bấm "Dùng ảnh mẫu" để thử).
- **Làm xong thì thấy:** ở bước 1 có thêm tab "Chữ / Emoji" cạnh vùng thả ảnh. Gõ 1–3 chữ cái hoặc chọn một emoji, chọn màu chữ, màu nền và hình nền (vuông, bo góc, tròn). Tool vẽ ra một ảnh rồi đi tiếp **đúng luồng cũ** (cắt, theme, tải ZIP), nên phần phía sau không phải sửa.
- **Làm:** một ô nhập chữ, chọn từ vài font hệ thống an toàn, chọn màu và hình nền; xem trước tức thì; kết quả được nạp như một ảnh tải lên.
- **Không làm:** không làm trình soạn logo đầy đủ, không tải font từ internet, không bộ sưu tập clip art.
- **Cần biết:** emoji do hệ điều hành vẽ nên hình sẽ khác nhau giữa Windows, macOS, Android. Không đóng gói bộ emoji riêng, nên ảnh xuất ra đúng với máy của người tạo chứ không đồng nhất trên mọi máy.
- **Xong khi:** từ lúc gõ chữ đến lúc tải ZIP không cần tệp ảnh nào; ảnh sinh ra qua đủ các bước kiểm tra ảnh nguồn; có test tự động.
- **Giá trị:** mở rộng người dùng sang người chưa có logo (dự án nháp, thử nghiệm). **Cần bạn quyết định có làm không** (mục 9, câu 2).

**D3. Lớp foreground/background tách riêng và icon đơn sắc Android 13** — Thấp · L · ✅ Đã xong (v1.1.2)
- **Hiện tại:** icon adaptive của Android được tạo từ chính một ảnh: ảnh được thu còn 66% làm lớp trước, lớp nền là một màu phẳng (màu "Nền ứng dụng"). Chưa có lớp riêng và chưa có icon đơn sắc.
- **Làm xong thì thấy:** ở tab App Icon, người dùng có thể nạp riêng lớp trước (logo trong suốt) và lớp nền (màu hoặc ảnh), xem thử với các hình mask Android; có thêm xem thử icon đơn sắc (kiểu "themed icon" của Android 13) và file `ic_launcher_monochrome` trong ZIP.
- **Làm:** hai ô nạp lớp trước/lớp nền; xem thử lớp trước đè lên lớp nền qua mask; sinh lớp đơn sắc; thêm vào bộ icon Android trong ZIP.
- **Không làm:** không đụng iOS, web, favicon; không chỉnh sửa ảnh trong tool.
- **Xong khi:** ZIP Android mở được trong Android Studio và hiển thị đúng; số tệp ước lượng ở nút Tải về vẫn khớp (có test đối chiếu); có test tự động.
- **Giá trị:** chỉ đáng làm với người làm ứng dụng Android chuyên sâu. Đây là mục tốn công nhất, nên để cuối cùng. **Cần bạn quyết định có làm không** (mục 9, câu 2).

### Nhóm E — Nền tảng giao diện (nên làm)

> **Đã triển khai E1–E4; E5 không làm.** Ghi chú: E2 gồm skip link, tab có phím mũi tên, khung cắt điều khiển bằng bàn phím, vùng thả ảnh thao tác được bằng Enter/Space. E3 chỉ đổi kích thước và khoảng cách (≥ 44px / 8px) trên màn nhỏ, có test kiểm cỡ chữ không đổi. Chưa đo bằng Lighthouse nên tiêu chí "Accessibility ≥ 95" chưa được xác nhận; hiện chỉ có test tự viết.

**E1. Dọn các chuỗi tiếng Anh còn cứng, không dịch được** — TB · S · ✅ Đã xong
- **Hiện tại:** khi chuyển sang tiếng Việt, một số chữ vẫn là tiếng Anh vì được viết thẳng trong HTML: "Transparent / White / White BG" (2 chỗ ở Chi tiết kỹ thuật), "4. Grayscale", "Logo + Icon", tên 3 tab "Logo / App Icon / Favicon" và vài tiêu đề phần xem trước từng file.
- **Làm xong thì thấy:** mở `?lang=vi` thì không còn chữ tiếng Anh lẫn trong giao diện (trừ tên riêng và thuật ngữ nên giữ như "Favicon", "App Icon", tên file).
- **Làm:** đưa các chuỗi trên vào `src/i18n.js` cả EN và VI; quét toàn trang bằng test để phát hiện chuỗi sót.
- **Không làm:** không đổi nội dung câu chữ, không dịch tên file hay mã CSS.
- **Xong khi:** test quét `?lang=vi` không tìm thấy chuỗi tiếng Anh nào ngoài danh sách ngoại lệ đã định.

**E2. Dùng được bằng bàn phím và trình đọc màn hình** — Cao · M · ✅ Đã xong
- **Hiện tại:** 19 nút dùng `onclick` viết thẳng trong HTML; 3 tab Logo / App Icon / Favicon là nút thường, trình đọc màn hình không biết đây là một nhóm tab; ô "App Name" và "Short Name" có nhãn nhưng chưa gắn `for` vào ô nhập; chưa có liên kết "Bỏ qua tới nội dung"; khung cắt ảnh chỉ thao tác được bằng chuột.
- **Làm xong thì thấy:** dùng phím Tab đi hết trang theo thứ tự hợp lý, thấy rõ ô đang chọn; 3 tab chuyển bằng phím mũi tên; trong khung cắt, mũi tên di chuyển vùng cắt, `+` `-` phóng to thu nhỏ, `R` xoay; trình đọc màn hình đọc đúng tên từng nút và ô nhập.
- **Làm:** `role="tablist"/"tab"/"tabpanel"` + `aria-selected` cho 3 tab; gắn `for`/`aria-label` cho mọi ô nhập; thêm liên kết bỏ qua tới nội dung; phím tắt cho khung cắt kèm gợi ý trong tooltip; chuyển `onclick` sang `addEventListener` **chỉ ở những chỗ phải sửa** (không viết lại cả file).
- **Không làm:** không đổi giao diện nhìn thấy được, không đổi cỡ chữ.
- **Xong khi:** thao tác trọn luồng (tải ảnh mẫu, cắt, tải ZIP) chỉ bằng bàn phím; kiểm tra Lighthouse Accessibility đạt từ 95; có test tự động cho tab và phím tắt.

**E3. Nút dễ bấm hơn trên điện thoại** — TB · M · ✅ Đã xong
- **Hiện tại:** nhiều nút nhỏ (cao khoảng 26–32px), trên màn hình cảm ứng dễ bấm nhầm; khung cắt chưa hỗ trợ chụm hai ngón để phóng to.
- **Làm xong thì thấy:** ở màn hình rộng dưới 640px, các nút thao tác (tab, tỉ lệ, mask, đặt lại, xem thử, sao chép) cao tối thiểu 44px, cách nhau ít nhất 8px; chụm hai ngón để phóng to trong khung cắt. Trên máy tính để bàn **không đổi gì**.
- **Làm:** tăng chiều cao và khoảng cách bằng padding, chỉ áp dụng qua media query cho màn hình nhỏ; bật pinch-zoom cho khung cắt; kiểm tra ở 375 / 768 / 1024 / 1440px.
- **Không làm:** **không đổi cỡ chữ** ở bất kỳ phần tử nào (kể cả chữ nhỏ hiện có), không đổi bố cục máy tính.
- **Xong khi:** mọi nút bấm được đo cao ít nhất 44px ở 375px; không cuộn ngang ở cả 4 độ rộng; có test tự động đo kích thước.

**E4. Câu cam kết riêng tư ngay bước tải ảnh** — Thấp · S · ✅ Đã xong (làm ngay được, rất nhanh)
- **Hiện tại:** việc ảnh "xử lý trong trình duyệt, không gửi lên máy chủ" chỉ nằm trong README và trang hướng dẫn, người dùng đang tải ảnh không thấy.
- **Làm xong thì thấy:** một dòng chữ nhỏ có biểu tượng khóa dưới vùng thả ảnh: "Ảnh được xử lý ngay trong trình duyệt, không tải lên máy chủ."
- **Làm:** thêm đúng một dòng (EN và VI), dùng cỡ chữ đã có.
- **Không làm:** không thêm cửa sổ hay thông báo bật lên.
- **Xong khi:** dòng chữ hiện ở cả hai ngôn ngữ và biến mất cùng vùng thả ảnh sau khi tải ảnh.
- **Giá trị:** tăng độ tin cậy với chi phí gần như bằng không.

**E5. Header gọn hơn và phản hồi nhất quán khi tool đang bận** — Thấp · S · ⛔ Không làm (quyết định 2026-11-29)
- **Hiện tại:** header có nhãn "Web Utility Tool" ít thông tin. Thao tác nặng như xóa nền trắng của ảnh lớn hoặc trích màu từ logo chạy mà không có dấu hiệu gì, người dùng có thể tưởng tool bị treo. (Tạo ZIP đã có tiến độ từ mục B3.)
- **Làm xong thì thấy:** nhãn đổi thành thông tin có ích, ví dụ "Chạy trong trình duyệt · Miễn phí"; khi xóa nền hoặc trích màu thì có biểu tượng đang xử lý và thông báo khi xong, cùng kiểu với phần tạo ZIP.
- **Làm:** đổi nhãn header (EN và VI); thêm trạng thái đang xử lý cho xóa nền và trích màu; dùng chung cách báo như toast hiện có.
- **Không làm:** không đổi logo hay màu header.
- **Xong khi:** ảnh lớn (khoảng 4000px) có hiển thị trạng thái đang xử lý và tự tắt khi xong; có test tự động.

### Gợi ý thứ tự làm tiếp

1. **E4 → E1 → E2 → E3 → E5** (nhỏ, rủi ro thấp, ai cũng hưởng lợi; E2 quan trọng nhất).
2. **D1** nếu muốn nâng chất lượng phần theme (điểm khác biệt của tool).
3. D2 đã gỡ, D3 đã xong.

## 6. Thứ tự triển khai đề xuất

| Giai đoạn | Nội dung | Lý do | Trạng thái |
|---|---|---|---|
| 1 — Quick wins (≈ 1-2 ngày) | E4, E1, A3, B3, C1 | Công sức nhỏ, hiệu quả ngay, ít rủi ro | ✅ Xong cả 5 |
| 2 — Chất lượng kết quả (≈ 3-5 ngày) | A1, A2, A4, E2 | Giảm lỗi sau khi tải; truy cập | ✅ Xong cả 4 |
| 3 — Luồng và bố cục (≈ 3-4 ngày) | B1, B2, B4, E3, E5 | Cần hoàn thiện sau khi có preview mới | ✅ Xong 4/5 · E5 không làm |
| 4 — Theme nâng cao | A5, C2 | Phụ thuộc layout mới | ✅ Xong cả 2 |
| 5 — Tùy chọn | D1, D2, D3 | Chỉ làm nếu có nhu cầu thực tế | ✅ D1, D3 xong · D2 đã gỡ |

Mỗi giai đoạn: cập nhật `src/*.js`, `npm run build`, kiểm tra `?lang=vi`, cập nhật ảnh chụp trong `guide/` nếu giao diện đổi (ảnh trong `guide/images/` sẽ cũ sau giai đoạn 2-3), ghi `RELEASE_NOTES.md`.

## 7. Rủi ro và lưu ý

- `processor.js`/`processor.min.js` là bản build; chỉ sửa trong `src/`. Mỗi thay đổi phải build lại, nếu không UI không đổi.
- Theme của Open Tools ghi đè `--color-*` từ `tools.shplinks.com/assets/css/theme-variables.css`; component mới chỉ dùng token, không hex cứng, để không vỡ khi đổi theme.
- Overlay safe zone phải dùng cùng hằng số với bộ xuất, nếu không sẽ "hứa" sai với kết quả.
- Lưu ảnh vào IndexedDB là dữ liệu người dùng cục bộ; cần nút xóa và không gửi đi đâu (giữ đúng cam kết riêng tư).
- Tailwind đang tải qua CDN runtime (`cdn.tailwindcss.com`); các lớp động mới vẫn hoạt động nhưng nên cân nhắc build CSS tĩnh để giảm thời gian tải (ngoài phạm vi plan này).

## 8. Cách đo hiệu quả

> **Hiện trạng đo:** kiểm tra tự động đã có (không còn chuỗi tiếng Anh ở `?lang=vi`, không cuộn ngang, đo vùng chạm, cỡ chữ không đổi, axe-core, tài liệu khớp sản phẩm); Lighthouse Accessibility 100; sự kiện analytics mới đã gắn. Chưa có: đo thời gian người dùng mới.

- Thời gian từ vào trang đến tải ZIP đầu tiên (kiểm thử thủ công 3 người dùng mới, trước/sau).
- Số lần người dùng quay lại bước crop sau khi xem preview (giảm là tốt).
- Sự kiện analytics hiện có (`data-track`): thêm sự kiện cho "bật overlay", "xem cảnh báo ảnh nguồn", "copy snippet".
- Kiểm tra tự động: Lighthouse Accessibility ≥ 95, không còn chuỗi tiếng Anh khi `?lang=vi`, không cuộn ngang ở 375px.

## 9. Câu hỏi cần chốt trước khi làm

> Câu 1 đã chốt tạm: giữ 2 cột + sticky (B1). Câu 2 đã quyết định: ban đầu làm D2 và bỏ D3, sau đó đảo lại: gỡ D2, làm D3 (2026-11-29). Câu 3 đã quyết định: lưu ảnh nguồn bằng IndexedDB (B4).

1. Có muốn giữ bố cục 2 cột hiện tại (thêm sticky) hay chuyển hẳn sang kiểu "controls trái + preview lớn" như Icon Kitchen?
2. Có đưa nguồn text/emoji (D2) và lớp foreground/background (D3) vào phạm vi không, hay để backlog?
3. Có chấp nhận lưu ảnh nguồn trong IndexedDB (B4) hay chỉ lưu cài đặt, không lưu ảnh?
