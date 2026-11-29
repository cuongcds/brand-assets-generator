# Tổng quan kế hoạch — Brand Assets Generator

| # | Ngày tạo | File | Trạng thái | Ngày hoàn thành | Ghi chú |
|---|---|---|---|---|---|
| 01 | 2026-11-29 | [`01-ui-ux-optimization.md`](01-ui-ux-optimization.md) | Hoàn thành | 2026-11-29 | 17/19 · D3, E5 không làm · [N1](#n1), [N2](#n2) |

Cập nhật lần cuối: 2026-11-29

## Chi tiết ghi chú

### N1 — 01-ui-ux-optimization: phạm vi đã chốt và điểm còn mở {#n1}
Chủ dự án đã quyết định bỏ D3 (lớp foreground/background, icon đơn sắc Android) và E5 (header, trạng thái đang xử lý), nên hai mục này vẫn để trống trong checklist của plan. Còn một điểm chưa có xác nhận: lưu ảnh nguồn bằng IndexedDB cho B4 (hiện mặc định không lưu). Cần xác nhận: coi plan là hoàn thành với phạm vi này, hay giữ D3/E5 lại backlog.

### N2 — 01-ui-ux-optimization: việc còn lại sau khi đánh dấu xong {#n2}
Chi tiết ở mục "Điểm lệch và việc còn lại" trong plan. Cần bạn quyết định có làm không: (1) cập nhật tài liệu hướng dẫn (`GUIDE.md`, `guide/`, README) và chụp lại ảnh bằng `capture_screenshots.py`; (2) đo Lighthouse Accessibility; (3) thêm sự kiện analytics cho các tính năng mới. Hiện cả ba chưa làm.
