# Hướng dẫn sử dụng: Brand Assets Generator

## Tool này dùng để làm gì

Từ một ảnh gốc, tool cắt ra logo, app icon và favicon, gợi ý bộ màu theme (CSS variables) từ chính logo, rồi đóng gói tất cả vào một file ZIP để dùng cho website hoặc ứng dụng.

## Cách sử dụng

1. **Thông tin & ảnh gốc**: nhập *Tên ứng dụng* và *Tên viết tắt* (dùng cho `site.webmanifest` và tên file ZIP), rồi bấm hoặc kéo thả ảnh PNG, JPG, WEBP hoặc SVG vào khung. Muốn đổi ảnh thì bấm **Tải ảnh khác**. Với ảnh không trong suốt, tool tự xóa nền trắng trước khi cắt; bật **Xóa mọi vùng trắng** để xóa cả vùng trắng khép kín bên trong hình (tắt thì chỉ xóa nền nối với viền ảnh).
2. **Cắt & tùy chỉnh ảnh**: chọn tab **Logo**, **App Icon** hoặc **Favicon**.
   - Logo cắt tự do, tự thu nhỏ để tối đa 480x480.
   - App Icon và Favicon luôn xuất ảnh vuông. Chọn tỉ lệ cắt **Tự do** hoặc **1:1** và chỉnh *Khoảng cách viền* (0–40%). Khi đổi từ Tự do sang 1:1, khung vuông giữ nguyên tâm của khung cũ.
   - Cuộn chuột để zoom quanh điểm đang trỏ; vùng chọn zoom theo ảnh. Dùng nút xoay trái/phải và **Reset** khi cần.
   - Bấm **Áp dụng vùng cắt này** để áp dụng cho tab hiện tại. Kết quả hiện ngay ở phần Xem trước.
3. **Theme Variable Picker**: khi áp dụng vùng cắt ở tab **Logo**, tool trích màu từ logo và chọn Primary, Secondary, Accent (dòng nhỏ dưới mỗi ô cho biết màu lấy từ logo hay được phối). Bấm một ô trong *Màu trích từ logo* để đặt làm Primary (ô đang chọn được đánh dấu). **Đổi phong cách** chuyển qua lần lượt 8 cách phối nền, chữ, viền từ ba màu đã chọn; **Đặt lại** trích lại bảng màu từ logo. Mỗi token có thể sửa tay bằng ô chọn màu hoặc mã hex. **Xem trước** mở trang web mẫu dùng bảng màu; **Copy CSS** hoặc **Tải theme-variables.css** để lấy file.
4. **Xem trước kết quả**: kiểm tra logo (trong suốt, trắng, nền trắng, thang xám), app icon 320x320, favicon 16x16/32x32, Apple Touch, Android 512 và App Store 1024. Có thể bật thêm bộ icon cho Android, iOS, Web.
5. Bấm **Tải về (.ZIP)** để tải toàn bộ.

## Lưu ý / giới hạn

- File ZIP gồm: thư mục `images/` (logo, icon và các biến thể; favicon 16/32; `android-chrome` 192/512; `apple-touch-icon`; `appstore-1024x1024`), `favicon.ico` ở thư mục gốc, `site.webmanifest`, `css/theme-variables.css`, các trang mẫu `index.html`, `preview.html`, `presentation.html`, và thư mục `icons/` nếu bạn chọn bộ icon Android, iOS, Web.
- `favicon.ico` thực chất là ảnh PNG 32x32 đổi đuôi `.ico`. Icon App Store có nền trắng vì App Store không nhận ảnh trong suốt.
- Phải áp dụng ít nhất một vùng cắt mới tải được ZIP; tab chưa cắt sẽ dùng ảnh của tab khác thay thế.
- Bộ màu chỉ được trích lại khi áp dụng vùng cắt ở tab Logo (hoặc bấm Đặt lại); phần bạn đã chỉnh tay sẽ bị ghi đè.
- Giao diện mặc định tiếng Anh; thêm `?lang=vi` vào URL để xem bản tiếng Việt.
- Ảnh được xử lý hoàn toàn trong trình duyệt, không gửi lên server.
