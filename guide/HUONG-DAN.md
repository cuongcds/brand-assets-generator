# Hướng dẫn sử dụng Brand Assets Generator

Công cụ miễn phí tại **https://brand-assets-generator.web.app**: từ **một ảnh gốc**, tạo logo, app icon, favicon, bộ màu theme và tải về trọn bộ trong **một file ZIP**. Ảnh được xử lý ngay trong trình duyệt, không tải lên máy chủ.

> Các ảnh bên dưới được chụp tự động bằng Playwright trên bản live. Số trong vòng tròn xanh khớp với số bước.

## Mục lục

1. [Nhập thông tin và chọn ảnh gốc](#bước-1-nhập-thông-tin-và-chọn-ảnh-gốc)
2. [Cắt Logo](#bước-2-cắt-logo)
3. [Chọn bộ màu theme](#bước-3-chọn-bộ-màu-theme)
4. [Cắt App Icon](#bước-4-cắt-app-icon)
5. [Cắt Favicon](#bước-5-cắt-favicon)
6. [Xem trước trang web mẫu](#bước-6-xem-trước-trang-web-mẫu)
7. [Kiểm tra kết quả](#bước-7-kiểm-tra-kết-quả)
8. [Tải về file ZIP](#bước-8-tải-về-file-zip)
9. [Dùng file ZIP trong dự án](#dùng-file-zip-trong-dự-án)
10. [Mẹo và câu hỏi thường gặp](#mẹo-và-câu-hỏi-thường-gặp)

---

## Bước 1. Nhập thông tin và chọn ảnh gốc

Mở trang chủ. Bên trái là các bước làm việc, bên phải là phần **Result Preview** cập nhật theo từng thao tác.

![Trang chủ](images/01-home.png)

1. **App Name**: tên đầy đủ của ứng dụng, dùng cho `site.webmanifest` và tên file ZIP.
2. **Short Name**: tên viết tắt, hiển thị dưới icon trên màn hình điện thoại.
3. **Chọn ảnh gốc**: bấm vào khung, kéo thả file, hoặc dán ảnh bằng `Ctrl+V`. Hỗ trợ PNG, JPG, WEBP và SVG.

Sau khi tải ảnh lên, ảnh xuất hiện trong khung cắt. Muốn đổi ảnh thì bấm **Upload another image**.

![Đã nhập tên và tải ảnh](images/02-upload.png)

> **Ghi chú:** ảnh không trong suốt sẽ được tự động xóa nền trắng. Hộp **Remove all white areas** xóa cả vùng trắng khép kín bên trong hình. Tắt hộp này nếu bạn muốn giữ các mảng trắng trong logo.

## Bước 2. Cắt Logo

Chọn tab **Logo** rồi kéo khung cắt quanh phần logo.

![Cắt logo](images/03-crop-logo.png)

1. Tab **Logo**: cắt tự do, tự thu nhỏ để tối đa 480×480.
2. Kéo các cạnh khung để chọn vùng. Cuộn chuột để zoom quanh điểm đang trỏ. Dùng nút xoay trái/phải và **Reset** khi cần.
3. Bấm **Apply this crop** để áp dụng.

Ngay sau khi áp dụng, phần **Result Preview** bên phải hiển thị logo trên nền trong suốt, nền tối và nền trắng.

## Bước 3. Chọn bộ màu theme

Khi bạn áp dụng vùng cắt ở tab Logo, công cụ tự trích màu từ logo.

![Theme Variable Picker](images/04-theme-picker.png)

1. **Colors from logo**: bấm một ô màu để đặt làm màu **Primary**.
2. Bảng token (`--color-primary`, `--color-bg`, `--color-text`...): sửa tay bằng ô chọn màu hoặc nhập mã hex.
3. **Change style**: đổi lần lượt qua 8 cách phối nền, chữ và viền từ ba màu đã chọn. **Reset** trích lại bảng màu từ logo.

Cuối khối có ba nút: **Preview** (xem trang mẫu), **Copy CSS** và **Download theme-variables.css**.

> **Lưu ý:** bảng màu chỉ được trích lại khi bạn áp dụng vùng cắt ở tab Logo hoặc bấm **Reset**. Phần đã chỉnh tay sẽ bị ghi đè.

## Bước 4. Cắt App Icon

App Icon và Favicon luôn xuất ảnh **vuông**.

![Cắt App Icon](images/05-crop-icon.png)

1. Chọn tab **App Icon**.
2. **Crop ratio**: chọn **Free** (cắt tự do) hoặc **1:1**. Khi đổi từ Free sang 1:1, khung vuông giữ nguyên tâm của khung cũ.
3. **Padding**: khoảng cách viền quanh hình, từ 0 đến 40%.

Bấm **Apply this crop** để áp dụng.

## Bước 5. Cắt Favicon

Chọn tab **Favicon**, chỉnh khung rồi bấm **Apply this crop**. Nếu bạn chưa cắt favicon, công cụ dùng ảnh của tab App Icon (hoặc Logo) thay thế.

![Cắt Favicon](images/06-crop-favicon.png)

1. Tab **Favicon**.
2. **Apply this crop**.

## Bước 6. Xem trước trang web mẫu

Trong khối **Theme Variable Picker**, bấm **Preview** để xem bảng màu áp dụng lên một trang web mẫu (header, nút, thẻ, thống kê, lời nhận xét).

![Xem trước trang web mẫu](images/07-theme-preview.png)

Dùng cửa sổ này để kiểm tra độ tương phản, rồi đóng lại và chỉnh màu nếu chưa ưng.

## Bước 7. Kiểm tra kết quả

Phần **Result Preview** bên phải liệt kê mọi tài nguyên sẽ có trong ZIP.

![Kết quả xem trước](images/08-result-preview.png)

1. **Logo**: bản trong suốt, trắng (`logo_white.png`), nền trắng (`logo_white_bg.png`) và thang xám.
2. **App Icon**: kích thước 320×320, cùng các biến thể tương ứng.
3. **Favicon và icon di động**: 16×16, 32×32, Apple Touch, Android 512 và App Store 1024.

Bên dưới còn có **Web Manifest File** (tên và tên viết tắt bạn đã nhập) và phần **Additional icon sets**.

## Bước 8. Tải về file ZIP

![Tải file ZIP](images/09-download.png)

1. Bấm **Download (.ZIP)**. Nút nằm ở đầu và cuối phần Result Preview, chỉ bật sau khi bạn đã áp dụng ít nhất một vùng cắt.
2. **Additional icon sets**: bật hoặc tắt bộ icon thêm cho **Android**, **iOS**, **Web / PWA** (thư mục `icons/` trong ZIP).

File tải về có tên theo App Name, ví dụ `pixel_studio_assets.zip`.

## Dùng file ZIP trong dự án

Cấu trúc file ZIP (ví dụ với bộ icon thêm đã bật):

```
pixel_studio_assets.zip
├── favicon.ico            # PNG 32×32 đổi đuôi .ico, đặt ở thư mục gốc website
├── site.webmanifest       # tên ứng dụng, tên viết tắt và danh sách icon
├── css/
│   └── theme-variables.css
├── images/                # logo, icon và các biến thể; favicon 16/32;
│                          # android-chrome 192/512; apple-touch-icon; appstore-1024x1024
├── icons/                 # (tùy chọn) android/, ios/, web/
├── index.html             # trang mẫu
├── preview.html
└── presentation.html
```

Cách dùng nhanh cho website:

1. Sao chép `favicon.ico`, `site.webmanifest` và thư mục `images/` vào thư mục gốc của site.
2. Thêm vào `<head>`:

```html
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/images/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/images/favicon-16x16.png">
<link rel="apple-touch-icon" href="/images/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="stylesheet" href="/css/theme-variables.css">
```

3. Dùng biến màu trong CSS: `color: var(--color-primary);`.

## Mẹo và câu hỏi thường gặp

- **Ảnh gốc nên thế nào?** Ảnh vuông, nền trắng hoặc trong suốt, từ 1024 px trở lên cho App Icon sắc nét.
- **Vì sao icon App Store có nền trắng?** App Store không nhận ảnh trong suốt.
- **Muốn xem giao diện tiếng Việt?** Thêm `?lang=vi` vào URL: https://brand-assets-generator.web.app/?lang=vi

![Giao diện tiếng Việt](images/10-vietnamese.png)

- **Ảnh của tôi có bị gửi đi đâu không?** Không. Mọi xử lý diễn ra trong trình duyệt của bạn.
- **Chưa cắt Logo thì có tải được không?** Có, miễn là đã áp dụng ít nhất một vùng cắt. Tab nào chưa cắt sẽ dùng ảnh của tab khác.

---

Công cụ thuộc [Open Tools](https://opentools.web.app) · Mã nguồn: https://github.com/cuongcds/brand-assets-generator · [Điều khoản](https://opentools.web.app/terms) · [Quyền riêng tư](https://opentools.web.app/privacy)
