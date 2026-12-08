# Bản sao trang In Catalogue insieutoc.vn (để chỉnh sửa)

Sao tĩnh trang https://insieutoc.vn/in-catalogue/ chụp ngày 08/12/2026, giữ nguyên HTML, CSS, JS, ảnh của site thật.
Link trong trang (menu, nút, bài viết) vẫn trỏ về site thật.

Chỉ sửa 3 chỗ không nhìn thấy, để bản sao không ảnh hưởng site thật:

1. `meta robots` đổi thành `noindex, nofollow` để Google không index bản trùng lặp.
2. Mã GTM `GTM-WJS4HTR` và GA4 `G-ZMJF8N7744` đổi thành mã giả, để lượt xem bản sao không đổ vào số liệu của khách (cả Yandex vì nó nạp qua GTM).
3. Form nổi My Sticky Elements trỏ sang địa chỉ chết, để gửi thử không thành lead thật (trang này không có form CF7).

Thêm 1 chỉnh kỹ thuật: `page.js` của theme gắn cứng ảnh icon "Zalo 2" bằng đường dẫn gốc `/wp-content/...`, đổi thành `wp-content/...` để ảnh hiện được dưới thư mục repo của GitHub Pages.

Lỗi sẵn có trên site thật cũng giữ nguyên, ví dụ `foogallery.min.css` 404.

Kiểm 08/12/2026: chiều cao desktop 1366px = 32.951px, mobile 390px = 39.988px, bằng trang thật; 80 ảnh, 0 ảnh hỏng, 0 lỗi JS.

## Sửa trang

Toàn bộ nội dung nằm trong `index.html`. Ảnh ở `wp-content/uploads/`.

## Đã chỉnh

- 08/12/2026: bỏ khối **Mẫu thiết kế** (slider 8 ảnh giữa "Ấn phẩm nổi bật" và khung nội dung chính). JS theme vẫn gọi slick trên `.design-slide` nhưng không còn phần tử nên không lỗi. Trang ngắn lại 453px desktop / 386px mobile. Script `mau_fix.py` (ngoài repo, chạy sau `patch.py`).
