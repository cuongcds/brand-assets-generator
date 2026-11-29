# Hướng dẫn sử dụng Brand Assets Generator

Công cụ miễn phí tại **https://brand-assets-generator.web.app**: từ **một ảnh gốc**, tạo logo, app icon, favicon, bộ màu theme và tải về trọn bộ trong **một file ZIP**. Ảnh được xử lý ngay trong trình duyệt, không tải lên máy chủ. Hướng dẫn này ứng dụng cho phiên bản 1.1.2 (số phiên bản hiện ở huy hiệu trên header).

> Các ảnh bên dưới được chụp tự động bằng Playwright. Số trong vòng tròn xanh khớp với số thứ tự trong danh sách của mỗi bước.

## Mục lục

1. [Nhập thông tin và chọn ảnh gốc](#bước-1-nhập-thông-tin-và-chọn-ảnh-gốc)
2. [Cắt Logo](#bước-2-cắt-logo)
3. [Chọn bộ màu theme](#bước-3-chọn-bộ-màu-theme)
4. [Cắt App Icon](#bước-4-cắt-app-icon)
5. [Cắt Favicon](#bước-5-cắt-favicon)
6. [Xem trước trang web mẫu](#bước-6-xem-trước-trang-web-mẫu)
7. [Kiểm tra kết quả](#bước-7-kiểm-tra-kết-quả) (gồm [Icon thích ứng Android](#icon-thích-ứng-android))
8. [Tải về file ZIP](#bước-8-tải-về-file-zip)
9. [Dùng file ZIP trong dự án](#dùng-file-zip-trong-dự-án)
10. [Mẹo và câu hỏi thường gặp](#mẹo-và-câu-hỏi-thường-gặp)

---

## Bước 1. Nhập thông tin và chọn ảnh gốc

Mở trang chủ. Bên trái là các bước làm việc (thanh tiến độ Ảnh, Cắt, Theme, Tải về), bên phải là phần **Xem Trước Kết Quả** cập nhật theo từng thao tác.

![Trang chủ: tên ứng dụng, tên viết tắt, tab nguồn và khung thả ảnh](images/01-home.png)

1. **Tên ứng dụng** (App Name): tên đầy đủ, dùng cho `site.webmanifest` và tên file ZIP.
2. **Tên viết tắt** (Short Name): hiển thị dưới icon trên màn hình điện thoại.
3. **Khung thả ảnh**: bấm vào khung (hoặc focus rồi nhấn Enter/Space), kéo thả file, hoặc dán ảnh bằng `Ctrl+V`. Hỗ trợ PNG, JPG, WEBP và SVG. Chưa có ảnh thì bấm **Dùng ảnh mẫu** (Try a sample image).

Sau khi tải ảnh lên, ảnh xuất hiện trong khung cắt. Muốn đổi ảnh thì bấm **Tải ảnh khác** (Upload another image).

![Đã nhập tên, tải ảnh và kiểm tra ảnh gốc](images/02-upload.png)

- Vòng 1 và 2: **Tên ứng dụng** và **Tên viết tắt** vẫn ở đầu trang.
- Vòng 3, **Tải ảnh khác**: thay ảnh gốc.
- Vòng 4, **Kiểm tra ảnh gốc**: hiện kích thước, tỉ lệ và ảnh có trong suốt hay không. Có cảnh báo khi ảnh dưới 512 px (icon App Store sẽ không sắc nét; nên dùng 1024 px) hoặc không vuông (dùng tỉ lệ cắt 1:1 để tránh viền trống).

> **Ghi chú:** ảnh không trong suốt được tự động xóa nền trắng nối với viền ảnh. Tùy chọn **Xóa mọi vùng trắng** (xem Bước 2) xử lý thêm các vùng trắng khép kín bên trong hình.

## Bước 2. Cắt Logo

Chọn tab **Logo** rồi kéo khung cắt quanh phần logo.

![Cắt logo: tab cắt, vùng cắt, Xóa mọi vùng trắng và Áp dụng vùng cắt này](images/03-crop-logo.png)

1. **Tab cắt** (Logo / App Icon / Favicon): chuyển bằng chuột hoặc phím mũi tên. Logo cắt tự do, tự thu nhỏ để tối đa 480×480.
2. **Vùng cắt**: kéo các cạnh khung để chọn vùng. Cuộn chuột để zoom quanh điểm đang trỏ (chụm hai ngón trên màn hình cảm ứng). Dùng nút xoay trái/phải và **Đặt lại** khi cần.
3. **Xóa mọi vùng trắng** (Remove all white areas): nằm cạnh **Đặt lại**, được đặt riêng cho từng tab và mặc định bật. Bật để xóa cả vùng trắng khép kín bên trong hình; tắt nếu muốn giữ các mảng trắng trong logo. Bật/tắt không làm mất khung cắt hiện tại.
4. **Áp dụng vùng cắt này** (Apply this crop).

Phím tắt khi đang focus vào vùng cắt: phím mũi tên di chuyển khung (giữ Shift để dịch 1 px), `+` / `-` zoom, `R` xoay phải (Shift+R xoay ngược lại).

Ngay sau khi áp dụng, phần **Xem Trước Kết Quả** hiển thị logo trên nền trong suốt, nền trắng và thang xám.

## Bước 3. Chọn bộ màu theme

Khi bạn áp dụng vùng cắt ở tab Logo, công cụ tự trích màu từ logo và chọn Primary, Secondary, Accent.

![Bộ chọn biến theme: màu từ logo, ghim, khóa, token và Đổi phong cách](images/04-theme-picker.png)

1. **Màu trích từ logo**: bấm một ô màu để đặt làm **Primary**.
2. **Ghim trên logo**: kéo ghim P, S, A (Primary, Secondary, Accent) tới đúng điểm màu mong muốn. Với bàn phím, focus ghim rồi dùng phím mũi tên (Shift để dịch từng điểm).
3. **Dòng ghim**: mỗi dòng có mã hex (bấm để sao chép) và nút **khóa**. Màu đã khóa được giữ nguyên khi **Đặt lại**, **Đổi phong cách** và khi tool tự gợi ý lại.
4. **Bảng token** (`--color-primary`, `--color-bg`, `--color-text`...): sửa tay bằng ô chọn màu hoặc nhập mã hex.
5. **Đổi phong cách** (Change style): đổi lần lượt qua 8 cách phối nền, chữ và viền từ ba màu đã chọn. **Đặt lại** trích lại bảng màu từ logo.

Cuối khối có các nút **Xem trước** (xem trang mẫu), **Sao chép CSS** và **Tải theme-variables.css**.

### Kiểm tra độ tương phản

Mục **Độ tương phản (WCAG)** nằm trong khối theme, thu gọn mặc định.

![Mục độ tương phản: huy hiệu trạng thái và danh sách AA/AAA](images/13-contrast.png)

1. **Huy hiệu trạng thái**: **Đạt** hoặc "N cần chỉnh". Bấm để mở mục.
2. **Danh sách WCAG**: mỗi cặp màu (chữ trên nền, chữ trên thẻ, chữ trên Primary...) có huy hiệu AAA, AA, AA Lớn hoặc Không đạt. Bấm **Sửa** để tool chỉnh màu tới mức AA. Mục tự thu lại sau lần sửa cuối.

> **Lưu ý:** bảng màu chỉ được trích lại khi bạn áp dụng vùng cắt ở tab Logo hoặc bấm **Đặt lại**. Phần đã chỉnh tay sẽ bị ghi đè, trừ các màu đã khóa.

## Bước 4. Cắt App Icon

App Icon và Favicon luôn xuất ảnh **vuông**.

![Cắt App Icon: tab, tỷ lệ, xem thử mask và khoảng cách](images/05-crop-icon.png)

1. Chọn tab **App Icon**.
2. **Tỷ lệ cắt**: chọn **Tự Do** (Free) hoặc **1:1**. Khi đổi từ Tự Do sang 1:1, khung vuông giữ nguyên tâm của khung cũ.
3. **Xem thử mask**: bốn biểu tượng Vuông, Bo iOS, Bo tròn, Bo góc. Vùng bị mờ là phần mask sẽ cắt đi. Đây chỉ là xem trước, file xuất ra không đổi.
4. **Khoảng cách** (Padding): khoảng cách viền quanh hình, từ 0 đến 40%.

Bấm **Áp dụng vùng cắt này** để áp dụng.

## Bước 5. Cắt Favicon

Chọn tab **Favicon**, chỉnh khung rồi bấm **Áp dụng vùng cắt này**. Nếu bạn chưa cắt favicon, công cụ dùng ảnh của tab App Icon (hoặc Logo) thay thế.

![Cắt Favicon](images/06-crop-favicon.png)

1. Tab **Favicon**.
2. **Áp dụng vùng cắt này**.

## Bước 6. Xem trước trang web mẫu

Bấm **Xem trước** trong khối theme, hoặc nút **Xem thử website** ở đầu phần Xem Trước Kết Quả, để xem bảng màu áp dụng lên một trang web mẫu (header, nút, thẻ, thống kê, lời nhận xét).

![Cửa sổ Xem thử website với công tắc nền tối](images/07-theme-preview.png)

Công tắc **Xem thử nền tối** cho thấy bản tối của bảng màu. Dùng cửa sổ này để kiểm tra độ tương phản, rồi đóng lại và chỉnh màu nếu chưa ưng.

## Bước 7. Kiểm tra kết quả

Phần **Xem Trước Kết Quả** bên phải cho thấy kết quả trong ngữ cảnh thật.

![Kết quả xem trước: header website, tab trình duyệt, iOS, Android, PWA](images/08-result-preview.png)

1. **Header website**: mô phỏng header với logo của bạn.
2. **Tab trình duyệt**: hiển thị favicon.
3. **iOS / Android / màn hình chờ PWA**: mô phỏng icon trên màn hình chính và màn hình chờ.
4. **Nền ứng dụng** (App background): màu dùng cho các icon bắt buộc không trong suốt: App Store, iOS, Apple Touch, Android Chrome và tròn (Play Store), maskable. Mặc định là trắng.

Mỗi mô phỏng chỉ hiện sau khi bạn áp dụng vùng cắt của chính nó; logo không thay thế cho App Icon hay Favicon. Mục **Chi tiết kỹ thuật** (thu gọn) chứa ảnh từng file (logo, App Icon, favicon, Apple Touch, Android 512, App Store 1024...) và khối **Thiết lập web**.

![Thiết lập web: đoạn head và site.webmanifest](images/12-web-setup.png)

1. **Đoạn `<head>`**: các thẻ link/meta cần dán vào trang web.
2. **`site.webmanifest`**: tên ứng dụng, tên viết tắt, danh sách icon; `theme_color` và `background_color` lấy từ theme.

Mỗi khối có nút **Sao chép**, nội dung khớp với file trong ZIP (đoạn `<head>` cũng nằm trong `README-head-snippet.txt`).

### Icon thích ứng Android

Thẻ tùy chọn **Icon thích ứng Android** (Android adaptive icon) nằm giữa **Nền ứng dụng** và **Chi tiết kỹ thuật**, thu gọn mặc định.

![Thẻ Icon thích ứng Android: hàng lớp trước, chế độ nền và màu, ô lớp đơn sắc và các ảnh xem thử launcher](images/11-adaptive-icon.png)

1. **Lớp trước** (Foreground): mặc định là vùng cắt App Icon. Bấm **Tải lớp trước** để dùng logo trong suốt của bạn, hoặc **Dùng vùng cắt App Icon** để quay lại.
2. **Nền** (Background): chọn **Màu** hoặc **Ảnh**. Ô chọn màu đi theo **Nền ứng dụng** cho tới khi bạn tự chọn màu; với **Ảnh**, bấm **Tải ảnh nền**.
3. **Thêm lớp đơn sắc (icon theo giao diện, Android 13)**: tick để thêm lớp icon theo giao diện. Lớp này là bóng đen của lớp trước nên lớp trước cần có phần trong suốt. Nếu lớp trước không trong suốt, lớp đơn sắc bị bỏ qua và thẻ sẽ báo.
4. **Xem thử launcher**: Tròn, Bo mềm, Vuông bo góc và Theo giao diện (lớp đơn sắc). Ảnh hiện vùng giữa 72dp trong lớp 108dp mà launcher hiển thị, nên bạn thấy được phần mask cắt đi.

Nội dung đưa vào ZIP (chỉ `icons/android`; iOS, Web và favicon không đổi):

- Không có gì thay đổi cho tới khi bạn tải lớp lên hoặc tick lớp đơn sắc.
- Lớp trước tùy chỉnh hoặc nền ảnh cũng làm lại icon cũ (`ic_launcher.png`, `ic_launcher_round.png`) và icon Play Store 512 px từ các lớp đã ghép.
- Nền ảnh thêm `ic_launcher_background.png` ở mọi mật độ và thay `values/ic_launcher_background.xml` (+4 tệp).
- Lớp đơn sắc thêm `ic_launcher_monochrome.png` ở mọi mật độ (+5 tệp) và phần tử `<monochrome>` trong cả hai file XML adaptive.
- Bộ Android có 19 tệp mặc định, 24 khi có lớp đơn sắc, 23 khi có nền ảnh và 28 khi có cả hai. Số **+N** cạnh Android và tổng số tệp thay đổi theo (77 tệp trong ZIP khi có lớp đơn sắc).

> **Lưu ý:** lớp đã tải lên không được nhớ sau khi tải lại trang (ô tick lớp đơn sắc và màu nền đã chọn thì có). Lớp được thu nhỏ còn tối đa 1024 px. Nút tải lên là ô chọn file chuẩn (Enter/Space) và các ảnh xem thử có nhãn.

## Bước 8. Tải về file ZIP

![Mẫu bộ icon, số tệp và nút Tải Về (.ZIP)](images/09-download.png)

1. **Mẫu bộ icon**: **Tối thiểu** (chỉ favicon, Apple Touch và manifest) hoặc **Đầy đủ** (mọi bộ icon). Bên dưới bật/tắt riêng từng bộ: **Android** (+19 tệp), **iOS** (+16), **Web / PWA** (+15), lưu trong thư mục `icons/` của ZIP. Số tệp Android tăng theo tùy chọn icon thích ứng (xem Bước 7).
2. **Số tệp**: tổng số tệp trong ZIP, cập nhật theo lựa chọn.
3. **Tải Về (.ZIP)**: chỉ có một nút này. Nút hiện tiến độ khi đang tạo file, và hiện lý do khi chưa bật được (cần áp dụng ít nhất một vùng cắt).

File tải về có tên theo Tên ứng dụng, ví dụ `pixel_studio_assets.zip`.

## Dùng file ZIP trong dự án

Cấu trúc file ZIP (ví dụ với bộ icon đầy đủ, 72 tệp; 77 tệp nếu thêm lớp đơn sắc Android):

```
pixel_studio_assets.zip
├── favicon.ico            # PNG 32×32 đổi đuôi .ico, đặt ở thư mục gốc website
├── site.webmanifest       # tên, tên viết tắt, màu theme và danh sách icon
├── README-head-snippet.txt  # đoạn <head> cần dán
├── css/
│   └── theme-variables.css
├── images/                # logo, icon và các biến thể; favicon 16/32;
│                          # android-chrome 192/512; apple-touch-icon; appstore-1024x1024
├── icons/                 # (tùy chọn) android/ (có thể kèm các lớp adaptive), ios/, web/
├── index.html             # trang mẫu
├── preview.html
└── presentation.html
```

Cách dùng nhanh cho website:

1. Sao chép `favicon.ico`, `site.webmanifest` và thư mục `images/` (cùng `css/` nếu dùng theme) vào thư mục gốc của site.
2. Thêm vào `<head>` (nội dung giống `README-head-snippet.txt`; `theme-color` lấy từ theme của bạn):

```html
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/images/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/images/favicon-16x16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/images/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#d14413">
<link rel="stylesheet" href="/css/theme-variables.css">
```

3. Dùng biến màu trong CSS: `color: var(--color-primary);`.

## Mẹo và câu hỏi thường gặp

- **Ảnh gốc nên thế nào?** Ảnh vuông, nền trắng hoặc trong suốt, từ 1024 px trở lên cho App Icon sắc nét. Tool cảnh báo nếu ảnh dưới 512 px hoặc không vuông.
- **Vì sao icon App Store, iOS và Apple Touch không trong suốt?** Các nền tảng này không nhận ảnh trong suốt, nên tool tô màu **Nền ứng dụng** (mặc định trắng) phía sau icon.
- **Dữ liệu của tôi được nhớ thế nào?** Ảnh gốc, các vùng cắt và tab đang mở được lưu để còn nguyên sau khi tải lại trang. Dữ liệu chỉ nằm trong trình duyệt này và không bao giờ được tải lên. Bấm **Xóa dữ liệu đã lưu** ở chân trang để xóa hết. Nếu rời trang khi còn thay đổi chưa tải về, trình duyệt sẽ cảnh báo.
- **Phím tắt và hỗ trợ bàn phím?** Có liên kết **Bỏ qua tới nội dung** ở đầu trang. Tab cắt chuyển bằng phím mũi tên. Trong vùng cắt: mũi tên di chuyển (Shift = 1 px), `+` / `-` zoom, `R` xoay (Shift+R ngược lại). Khung thả ảnh dùng được bằng Enter/Space. Ghim màu di chuyển bằng phím mũi tên.
- **Muốn xem giao diện tiếng Việt?** Thêm `?lang=vi` vào URL: https://brand-assets-generator.web.app/?lang=vi

![Giao diện tiếng Việt](images/10-vietnamese.png)

- **Làm sao có icon Android theo giao diện (đơn sắc)?** Mở thẻ **Icon thích ứng Android**, tải logo trong suốt bằng **Tải lớp trước** (lớp đơn sắc là bóng của lớp trước nên cần phần trong suốt), tick **Thêm lớp đơn sắc (icon theo giao diện, Android 13)** rồi xem thử mục **Theo giao diện**. ZIP sẽ có thêm `ic_launcher_monochrome.png` và phần tử `<monochrome>`.
- **Ảnh của tôi có bị gửi đi đâu không?** Không. Mọi xử lý diễn ra trong trình duyệt của bạn.
- **Chưa cắt Logo thì có tải được không?** Có, miễn là đã áp dụng ít nhất một vùng cắt. Tab nào chưa cắt sẽ dùng ảnh của tab khác.

---

Công cụ thuộc [Open Tools](https://opentools.web.app) · Mã nguồn: https://github.com/cuongcds/brand-assets-generator · [Điều khoản](https://opentools.web.app/terms) · [Quyền riêng tư](https://opentools.web.app/privacy)
