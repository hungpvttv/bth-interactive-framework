# BTH Interactive Framework

Nền tảng khởi đầu cho các sản phẩm báo chí tương tác của Báo Thanh Hóa.

## Điều kiện triển khai
- Người vận hành chỉ có quyền quản trị nội dung CMS, không sửa template/backend.
- Sản phẩm chạy trên GitHub Pages và được nhúng bằng iframe.
- CSS/JS sản phẩm chạy trong iframe, tách biệt với website mẹ.
- Không có auto-height thực sự ở phiên bản này: website mẹ không có JavaScript listener để nhận chiều cao qua postMessage.

## Cấu trúc
- `core/`: CSS và JavaScript nền tảng.
- `data/`: dữ liệu demo.
- `cms/`: CSS mẫu nếu CMS cho phép Content CSS riêng theo bài.
- `embed/`: mẫu iframe.
- `index.html`: trang demo.

## Bật GitHub Pages
Repository Settings → Pages → Deploy from a branch → main → /(root).

URL dự kiến: https://hungpvttv.github.io/bth-interactive-framework/

## Quy trình xuất bản
1. Phát triển và kiểm tra sản phẩm trên GitHub Pages.
2. Tạo iframe trong bài viết CMS, giữ ID riêng.
3. Chỉ dùng CSS theo ID nếu Content CSS là phạm vi từng bài. Không sửa quy tắc Content CSS toàn cục.
4. Kiểm thử ở 1920, 1440, 1366, 430, 390 và 375px.

## Lưu ý CSS CMS
CMS hiện có quy tắc chung ép mọi iframe cao 1350px với !important. Không thể loại bỏ ảnh hưởng đó nếu không có quyền sửa CSS toàn cục. Nếu CMS không hỗ trợ CSS riêng từng bài, iframe Interactive cũng sẽ bị ép 1350px; khi ấy cần thiết kế nội dung trong khung chiều cao đó hoặc chia nội dung thành các màn hình/accordion bên trong iframe. Không tuyên bố auto-height khi chưa có mã tiếp nhận ở website mẹ.

## Quy tắc code
- Dùng tiền tố class `bth-`.
- Không tạo selector CSS toàn cục cho component.
- Dữ liệu tách khỏi giao diện.
- Dùng textContent khi render dữ liệu dạng text.
- Bảng rộng cuộn ngang bên trong vùng bảng, không làm tràn trang.
