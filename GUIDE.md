# Hướng dẫn sử dụng: Brand Assets Generator

## Tool này dùng để làm gì

Từ một ảnh gốc, tool cắt ra logo, app icon và favicon, gợi ý bộ màu theme (CSS variables) từ chính logo, rồi đóng gói tất cả vào một file ZIP để dùng cho website hoặc ứng dụng. Phiên bản hiện tại (1.1.2) hiển thị ở huy hiệu trên header.

## Cách sử dụng

1. **Thông tin & ảnh gốc**: nhập *Tên ứng dụng* và *Tên viết tắt* (dùng cho `site.webmanifest` và tên file ZIP), rồi chọn ảnh gốc.
   - Bấm vào khung, kéo thả, dán (Ctrl+V) ảnh PNG, JPG, WEBP, SVG, hoặc bấm **Dùng ảnh mẫu**. Khung thả ảnh dùng được bằng phím Enter/Space. Muốn đổi ảnh thì bấm **Tải ảnh khác**. Tool kiểm tra ảnh gốc (kích thước, tỉ lệ, trong suốt) và cảnh báo nếu ảnh dưới 512 px hoặc không vuông.
2. **Cắt & tùy chỉnh ảnh**: chọn tab **Logo**, **App Icon** hoặc **Favicon**.
   - Logo cắt tự do, tự thu nhỏ để tối đa 480x480.
   - App Icon và Favicon luôn xuất ảnh vuông. Chọn *Tỷ lệ cắt* **Tự Do** hoặc **1:1** và chỉnh *Khoảng cách* (0–40%). Khi đổi từ Tự Do sang 1:1, khung vuông giữ nguyên tâm của khung cũ.
   - Ở tab App Icon, hàng **Xem thử mask** (Vuông, Bo iOS, Bo tròn, Bo góc) cho thấy phần bị mask cắt (vùng mờ). Đây chỉ là xem trước, file xuất ra không đổi.
   - **Xóa mọi vùng trắng** nằm cạnh **Đặt lại** và được đặt riêng cho từng tab, mặc định bật. Ảnh không trong suốt luôn được xóa nền trắng nối với viền ảnh; bật tùy chọn này để xóa cả vùng trắng khép kín bên trong hình.
   - Cuộn chuột để zoom quanh điểm đang trỏ, hoặc chụm hai ngón (cảm ứng). Phím mũi tên di chuyển khung cắt (giữ Shift để dịch 1 px), `+` / `-` zoom, `R` xoay (Shift+R xoay ngược lại). Các tab cắt chuyển được bằng phím mũi tên.
   - Bấm **Áp dụng vùng cắt này** để áp dụng cho tab hiện tại. Kết quả hiện ngay ở phần Xem Trước Kết Quả.
3. **Bộ chọn biến theme**: khi áp dụng vùng cắt ở tab **Logo**, tool trích màu từ logo và chọn Primary, Secondary, Accent (dòng nhỏ dưới mỗi ô cho biết màu lấy từ logo hay được phối).
   - Bấm một ô trong *Màu trích từ logo* để đặt làm Primary, hoặc kéo các ghim P, S, A trên logo để chọn đúng màu mong muốn. Bấm mã hex để sao chép.
   - Nút khóa cạnh mỗi màu giữ màu đó nguyên khi **Đặt lại**, **Đổi phong cách** và khi tool tự gợi ý lại.
   - **Đổi phong cách** chuyển qua lần lượt 8 cách phối nền, chữ, viền từ ba màu đã chọn; **Đặt lại** trích lại bảng màu từ logo. Mỗi token có thể sửa tay bằng ô chọn màu hoặc mã hex.
   - Mục **Độ tương phản (WCAG)** (thu gọn mặc định) hiện huy hiệu **Đạt** hoặc "N cần chỉnh" và danh sách mức AA/AAA. Bấm **Sửa** để tool tự chỉnh màu; mục tự thu lại sau lần sửa cuối.
   - **Xem trước** (cũng có ở phần Xem Trước Kết Quả, tên **Xem thử website**) mở trang web mẫu dùng bảng màu, có công tắc **Xem thử nền tối**. **Sao chép CSS** hoặc **Tải theme-variables.css** để lấy file.
4. **Xem trước kết quả**: kiểm tra logo (trong suốt, trắng, nền trắng, thang xám) và các bản xem trước trong ngữ cảnh thật: header website, tab trình duyệt, màn hình iOS, launcher Android, màn hình chờ PWA. Mỗi bản chỉ hiện sau khi bạn áp dụng đúng vùng cắt của nó; logo không thay thế cho App Icon hay Favicon. Ô **Nền ứng dụng** chọn màu nền cho các icon bắt buộc không trong suốt (App Store, iOS, Apple Touch, Android Chrome và tròn, maskable). Thẻ tùy chọn **Icon thích ứng Android** (thu gọn, nằm giữa **Nền ứng dụng** và **Chi tiết kỹ thuật**) cho chọn **Tải lớp trước**, nền **Màu** hoặc **Ảnh** và ô **Thêm lớp đơn sắc (icon theo giao diện, Android 13)**, kèm bốn ảnh xem thử launcher (Tròn, Bo mềm, Vuông bo góc, Theo giao diện). Chỉ thư mục `icons/android` của ZIP thay đổi, và chỉ khi bạn tải lớp lên hoặc tick lớp đơn sắc (bộ Android 19 tệp, 24 khi có lớp đơn sắc; tổng 77 tệp). Lớp đơn sắc là bóng đen của lớp trước nên cần lớp trước có phần trong suốt; lớp đã tải lên không được nhớ sau khi tải lại trang. Mục **Chi tiết kỹ thuật** (thu gọn) chứa ảnh từng file và khối **Thiết lập web**: đoạn `<head>` và `site.webmanifest`, mỗi khối có nút **Sao chép**, khớp với nội dung trong ZIP. `theme_color` và `background_color` trong manifest lấy từ theme.
5. **Tải về**: chọn mẫu bộ icon **Tối thiểu** hoặc **Đầy đủ** (từng bộ Android, iOS, Web/PWA có số tệp riêng), rồi bấm nút duy nhất **Tải Về (.ZIP)**. Nút hiện tiến độ và lý do khi chưa bật được.

## Lưu ý / giới hạn

- File ZIP gồm: thư mục `images/` (logo, icon và các biến thể; favicon 16/32; `android-chrome` 192/512; `apple-touch-icon`; `appstore-1024x1024`), `favicon.ico` ở thư mục gốc, `site.webmanifest`, `css/theme-variables.css`, `README-head-snippet.txt` (đoạn `<head>` cần dán), các trang mẫu `index.html`, `preview.html`, `presentation.html`, và thư mục `icons/` nếu bạn chọn bộ icon Android, iOS, Web. Bản đầy đủ có 72 tệp (77 khi thêm lớp đơn sắc Android).
- `favicon.ico` thực chất là ảnh PNG 32x32 đổi đuôi `.ico`. `apple-touch-icon.png`, icon Android Chrome và icon App Store không trong suốt: chúng dùng màu *Nền ứng dụng* (mặc định trắng).
- Phải áp dụng ít nhất một vùng cắt mới tải được ZIP; tab chưa cắt sẽ dùng ảnh của tab khác thay thế.
- Bộ màu chỉ được trích lại khi áp dụng vùng cắt ở tab Logo (hoặc bấm Đặt lại); phần bạn đã chỉnh tay sẽ bị ghi đè, trừ màu đã khóa.
- Ảnh gốc, các vùng cắt và tab đang mở được nhớ sau khi tải lại trang. Dữ liệu chỉ lưu trong trình duyệt này, không tải lên đâu cả; bấm liên kết **Xóa dữ liệu đã lưu** ở chân trang để xóa hết. Khi rời trang mà còn thay đổi chưa tải về, trình duyệt sẽ cảnh báo.
- Giao diện mặc định tiếng Anh; thêm `?lang=vi` vào URL để xem bản tiếng Việt.
- Ảnh được xử lý hoàn toàn trong trình duyệt, không gửi lên server.
