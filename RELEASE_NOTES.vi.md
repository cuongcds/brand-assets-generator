# Ghi chú phát hành

*Bản tiếng Anh: [RELEASE_NOTES.md](RELEASE_NOTES.md)*

## v1.1.2 — 2026-11-29

Bản cập nhật về trải nghiệm, khả năng tiếp cận và chất lượng: bạn thấy icon trông thế nào trước khi tải về, được cảnh báo sớm về vấn đề, và tạo được icon thích ứng (adaptive icon) Android đúng chuẩn. Số phiên bản ở header lấy từ `package.json` (`npm version`, rồi `npm run build`).

![Cắt App Icon với xem thử mặt nạ, và xem kết quả trên header website, tab trình duyệt, iOS, Android và màn hình chờ PWA](docs/releases/v1.1.2/01-icon-mask-and-previews.png)

*Xem thử mặt nạ ngay trên khung cắt, kèm kết quả trong ngữ cảnh thật ở bên phải.*

![Chọn màu theme bằng ghim trên logo, khóa màu và sửa lỗi tương phản](docs/releases/v1.1.2/02-theme-pins-and-contrast.png)

*Ghim màu, khóa màu và danh sách tương phản WCAG.*

![Thẻ icon thích ứng Android: lớp trước, lớp nền, lớp đơn sắc và xem thử trên launcher](docs/releases/v1.1.2/03-android-adaptive-icon.png)

*Icon thích ứng Android: lớp riêng của bạn, xem thử qua mặt nạ launcher và lớp đơn sắc.*

### Điểm nổi bật

- **Xem trước khi tải.** Xem thử mặt nạ trên khung cắt App Icon và xem trong ngữ cảnh thật (header website, tab trình duyệt, màn hình chính iOS, launcher Android, màn hình chờ PWA).
- **Icon thích ứng Android đúng nghĩa.** Dùng lớp trước và lớp nền của riêng bạn, xem thử qua mặt nạ launcher và thêm lớp đơn sắc cho icon theo giao diện của Android 13.
- **Phát hiện vấn đề sớm.** Kiểm tra ảnh gốc, huy hiệu tương phản WCAG kèm nút sửa nhanh, và cảnh báo khi rời trang còn thay đổi chưa lưu.
- **Chọn màu bằng tay.** Kéo ghim trên logo để lấy đúng màu theme, và khóa các màu bạn ưng.
- **Đầu ra dán là dùng.** Đoạn `<head>` và `site.webmanifest` thật, có sẵn trong file ZIP.

### Thêm mới

**Icon và xem trước**
- **Xem thử mặt nạ** trên khung cắt App Icon: vuông, iOS, tròn và bo góc. Vùng mờ là phần bị mặt nạ cắt. Chỉ để xem thử; file xuất ra không đổi.
- **Xem trước trong ngữ cảnh thật**, điền dần khi bạn áp dụng từng vùng cắt: header website (logo), tab trình duyệt (favicon), màn hình chính iOS, launcher Android và màn hình chờ PWA. Logo không bao giờ thay cho App Icon hay Favicon.
- **Nền ứng dụng**: màu dùng cho các icon bắt buộc không trong suốt (App Store, bộ iOS, Apple Touch, Android Chrome, Android tròn và Play Store, maskable). Mặc định là trắng.
- **Kiểm tra ảnh gốc** khi tải lên: kích thước, tỉ lệ và độ trong suốt, kèm cảnh báo với ảnh dưới 512 px hoặc không vuông.

**Icon thích ứng Android** (thẻ tùy chọn trong phần Xem trước kết quả, mặc định thu gọn)
- **Lớp trước**: vùng cắt App Icon (mặc định) hoặc lớp trong suốt của riêng bạn.
- **Lớp nền**: một màu (theo "Nền ứng dụng" cho tới khi bạn tự chọn) hoặc ảnh tải lên.
- **Lớp đơn sắc** cho icon theo giao diện của Android 13, là bóng đen của lớp trước.
- **Xem thử trên launcher**: tròn, bo mềm, vuông bo góc và dạng theo giao diện. Ảnh hiện vùng giữa 72dp trong lớp 108dp mà launcher thực sự hiển thị, nên bạn thấy đúng phần mặt nạ cắt đi.
- **Trong file ZIP** (chỉ `icons/android`; iOS, Web và favicon không đổi): không có gì thay đổi cho tới khi bạn tải một lớp hoặc bật lớp đơn sắc. Khi dùng lớp riêng, icon cũ và icon Play Store 512 px cũng được dựng từ các lớp đó. Nền ảnh thêm `ic_launcher_background.png` ở mọi mật độ điểm ảnh và thay cho `values/ic_launcher_background.xml`; lớp đơn sắc thêm `ic_launcher_monochrome.png` ở mọi mật độ điểm ảnh và thêm thẻ `<monochrome>` vào cả hai file XML.
- **Số tệp luôn chính xác**: Android +19 mặc định, +23 với nền ảnh, +24 với lớp đơn sắc, +28 khi có cả hai. Tổng ở thanh tải về đổi theo (mặc định 72).

**Theme**
- **Ghim màu** trên ảnh thu nhỏ của logo cho Primary, Secondary và Accent. Di chuyển bằng chuột, cảm ứng hoặc phím mũi tên (giữ Shift để dịch 1 px). Khi bạn đổi màu ở nơi khác, ghim tự nhảy về đúng vùng màu đó trên logo.
- **Khóa màu**: màu đã khóa được giữ nguyên qua Đặt lại, Đổi phong cách, gợi ý tự động và nút Sửa tương phản. Bấm vào mã hex để sao chép.
- Mục **độ tương phản WCAG** (thu gọn, có huy hiệu cảnh báo như "2 cần chỉnh"): mức AA / AAA / Không đạt cho bảy cặp màu chính, nút Sửa, và tự thu lại sau lần sửa cuối.
- Công tắc **Xem thử nền tối** và nút **Xem thử website** ở đầu phần Xem trước kết quả.

**Đầu ra và luồng làm việc**
- **Thiết lập web**: đoạn `<head>` và `site.webmanifest` sao chép được, luôn khớp với file ZIP, cùng `README-head-snippet.txt` trong file nén.
- **Mẫu bộ icon** (Tối thiểu / Đầy đủ) kèm số tệp của từng bộ. File ZIP đầy đủ mặc định có 72 tệp.
- **Một nút tải về duy nhất** có hiển thị tiến độ, nêu rõ lý do khi chưa bật được, và báo bằng thông báo khi xong.
- **Thanh tiến độ** (Ảnh, Cắt, Theme, Tải về) cuộn tới từng mục, và cột kết quả luôn nằm trong tầm nhìn trên màn hình lớn.
- **Ảnh mẫu** và bước cắt trống, để thử luồng làm việc mà không cần file.
- **Nhớ công việc của bạn**: tên, bộ icon, mặt nạ, nền ứng dụng, tùy chọn icon thích ứng, vùng cắt, theme (kèm khóa màu) và ảnh gốc được giữ sau khi tải lại trang. Ảnh chỉ lưu trong trình duyệt này (tối đa 25 MB) và không bao giờ được tải lên. Liên kết "Xóa dữ liệu đã lưu" ở chân trang xóa hết. Khi rời trang mà còn thay đổi chưa tải về, trình duyệt sẽ cảnh báo.
- **Huy hiệu phiên bản** cạnh tên tool, lấy từ `package.json`.

### Cải thiện

- **Xóa vùng trắng** được đặt riêng cho từng tab (Logo, App Icon, Favicon), nằm cạnh nút Đặt lại, mặc định bật và giữ nguyên khung cắt khi bật/tắt.
- **Khả năng tiếp cận**: Lighthouse Accessibility đạt 100 và quét axe-core sạch ở giao diện tiếng Anh, tiếng Việt và mobile. Có liên kết bỏ qua tới nội dung, tab cắt dùng phím mũi tên, phím tắt cho khung cắt (mũi tên, `+`, `-`, `R`), nút chọn file dùng được bằng bàn phím, mọi điều khiển có nhãn và có viền focus rõ.
- **Cảm ứng**: vùng chạm 44 px với khoảng cách 8 px và tay nắm khung cắt lớn hơn trên màn hình nhỏ; chụm hai ngón để phóng to khung cắt. Cỡ chữ không đổi.
- **Bản dịch**: mọi chuỗi tiếng Anh còn sót nay đã theo công tắc ngôn ngữ.
- **Màu sắc**: bộ màu mặc định đạt WCAG AA; nút ngôn ngữ và huy hiệu phiên bản luôn đọc rõ trên mọi màu header.
- **Hướng dẫn**: hướng dẫn có hình minh họa và README được viết lại theo giao diện mới, kèm 13 ảnh chụp mới.
- Thống kê sử dụng bao gồm các tính năng mới. Không bao giờ gửi tên hay ảnh của bạn.

### Thay đổi

- `apple-touch-icon.png` và các icon Android Chrome (`android-chrome-192x192.png`, `android-chrome-512x512.png`) nay không còn trong suốt mà dùng màu nền ứng dụng (mặc định trắng). Trước đây chúng trong suốt.
- `site.webmanifest` lấy `theme_color` và `background_color` từ theme của bạn (trước đây cố định `#ffffff`).
- File ZIP có thêm một tệp: `README-head-snippet.txt`.

### Giới hạn đã biết

- Xem thử mặt nạ chỉ cho biết icon sẽ bị cắt thế nào; không làm đổi file xuất ra.
- Lớp đơn sắc cần lớp trước có vùng trong suốt. Với lớp trước đặc, lớp này bị bỏ qua và thẻ sẽ báo cho bạn.
- Các lớp icon thích ứng đã tải lên không được nhớ sau khi tải lại trang (lựa chọn đơn sắc và màu nền thì có). Lớp được thu nhỏ về tối đa 1024 px.
- Dung lượng ZIP chỉ biết sau khi tạo xong, nên nút tải chỉ hiện số tệp chứ không hiện số MB.
- `favicon.ico` vẫn là ảnh PNG 32×32 đổi đuôi `.ico`.

## v1.0.0 — 2026-11-28

Bản ổn định đầu tiên của **Brand Assets Generator**: biến một ảnh thành bộ tài nguyên thương hiệu hoàn chỉnh, ngay trong trình duyệt.

### Điểm nổi bật

- **Một ảnh, đủ mọi tài nguyên.** Cắt một ảnh gốc thành logo, app icon và favicon, rồi tải tất cả trong một file ZIP.
- **Riêng tư từ thiết kế.** Mọi xử lý diễn ra ở phía trình duyệt. Ảnh của bạn không bao giờ bị tải lên.
- **Có sẵn theme.** Nhận bộ màu theme trích từ logo, sẵn sàng dán dưới dạng biến CSS.

### Tính năng

**Cắt ảnh**
- Các chế độ cắt riêng cho Logo (cắt tự do, tối đa 480×480), App Icon và Favicon (luôn vuông).
- Tỉ lệ tự do hoặc 1:1, khoảng cách viền chỉnh được (0–40%), zoom theo con trỏ, xoay trái/phải và đặt lại.
- Hỗ trợ ảnh gốc PNG, JPG, WEBP và SVG.
- Tự động xóa nền trắng, có tùy chọn xóa cả các vùng trắng khép kín.

**Bộ chọn biến theme**
- Trích màu Primary, Secondary và Accent từ logo.
- 8 phong cách bảng màu cho nền, chữ và viền; mọi token đều sửa được bằng ô chọn màu hoặc mã hex.
- Xem trước trang mẫu trực tiếp, **Copy CSS** và **Tải `theme-variables.css`**.

**Xem trước**
- Logo trên nền trong suốt, trắng, nền trắng và thang xám.
- App icon (320×320), favicon (16/32), Apple Touch, Android 512 và App Store 1024.

**Xuất file (ZIP)**
- `images/` gồm các biến thể logo và icon, favicon (16/32), `android-chrome` 192/512, `apple-touch-icon` và `appstore-1024x1024` (nền trắng, theo yêu cầu của App Store).
- `favicon.ico` và `site.webmanifest` ở thư mục gốc, cùng `css/theme-variables.css`.
- Các trang mẫu: `index.html`, `preview.html`, `presentation.html`.
- Tùy chọn bộ icon Android, iOS và Web trong `icons/`.

**Giao diện**
- Giao diện tiếng Anh và tiếng Việt (`?lang=vi`).
- Liên kết GitHub ở header.

### SEO và hosting

- Metadata đầy đủ: title, description, canonical, Open Graph và Twitter card, JSON-LD `WebApplication`.
- Ảnh chia sẻ 1200×630, bộ favicon và web manifest tự lưu trong `assets/`.
- `robots.txt` và `sitemap.xml`; triển khai trên Firebase Hosting tại <https://brand-assets-generator.web.app>.
- Chân trang liên kết tới [Điều khoản sử dụng](https://opentools.web.app/terms) và [Chính sách riêng tư](https://opentools.web.app/privacy) dùng chung.

### Dự án

- Giấy phép MIT. Xem [README.md](README.md) và [GUIDE.md](GUIDE.md).
- Mã nguồn trong `src/`, build bằng `npm run build`.

### Giới hạn đã biết

- Phải áp dụng ít nhất một vùng cắt thì mới tải được ZIP; tab chưa cắt sẽ dùng ảnh của tab khác.
- Bảng màu chỉ được trích lại khi áp dụng vùng cắt ở tab Logo (hoặc khi bấm **Đặt lại**), việc này ghi đè các chỉnh sửa thủ công.
- `favicon.ico` trong ZIP là ảnh PNG 32×32 đổi đuôi `.ico`.
