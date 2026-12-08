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
- 08/12/2026: **hero mới** (sketch user duyệt "ok"), cùng kiểu hero trang chủ / Giới thiệu: nền xanh nhạt #DCEEFC · đánh giá Google 5,0/5 (364 lượt, link Google Maps) · H1 nguyên văn nhưng bỏ IN HOA, 36/30/28/22px · mô tả nguyên văn, bỏ 2 icon ⭐ chen giữa câu · nút đỏ "Báo giá: 0903 79 68 29" (gọi điện) + nút Chat Zalo viền · ảnh nền decal thay bằng ảnh catalogue thật của trang (`2026/11/In-Catalogue-Theo-Yeu-Cau-Tai-TP.HCM_.jpg`, cắt dải liên hệ in sẵn ở đáy, bo 24px). Mobile: ảnh tách khỏi chữ (không còn chữ đè ảnh), 2 nút 1 hàng (Zalo chỉ icon). Chiều cao hero: desktop 658 → 455px, tablet 768 1.030 → 532px, mobile 390 434 → 669px. Script `hero_fix.py` (ngoài repo, chạy sau `mau_fix.py`).
- 08/12/2026: bỏ **dải 6 ưu điểm** ngay dưới hero (Chất lượng vượt trội · Chi phí cạnh tranh · Thanh toán an toàn · Dịch vụ chuyên nghiệp · In mẫu miễn phí · Giao hàng miễn phí). Lý do: "Giao hàng miễn phí" lệch thân bài ("miễn phí giao hàng nội thành cho đơn lớn"), "In mẫu miễn phí" FAQ không nói miễn phí; 4/6 ô dùng chung icon túi tiền, 12 ảnh alt rỗng; chỉ có nhãn, không mô tả/link. Desktop ngắn lại 186px; mobile không đổi vì theme vốn đã ẩn dải này trên mobile (cao 0px). Script `usp_fix.py` (ngoài repo, chạy sau `hero_fix.py`).
- 08/12/2026: khối **Ấn phẩm nổi bật** — bỏ thẻ "In catalogue số lượng ít" (link `?post_type=product&p=16178` 404; `/in-catalogue-so-luong-it/` 301 về chính trang này) · thẻ "In Catalogue A4" `?p=23996` (404) → `/in-catalogue-a4/` · ảnh cắt dải liên hệ in sẵn ở đáy (khung 800/546 neo trên; ảnh A4 dải trắng 74px cắt thêm, ảnh A5 có viền trắng trên/dưới sẵn trong file cắt cả 2 đầu) · alt cho 2 ảnh rỗng (Thời trang, A4) · thẻ bo 14px, viền + bóng nhẹ, rê chuột nhích lên 4px + ảnh zoom 1.06, khoảng trắng dưới tên thu gọn (thẻ desktop 350 → 311px). `rel="nofollow"` giữ nguyên. Trang có 2 `div.an-pham-section` (khối thứ 2 = "Dịch vụ khác") → khối này gắn `id="an-pham-noi-bat"`, CSS chỉ nhắm id đó. Script `feat_fix.py` (ngoài repo, chạy sau `usp_fix.py`).
- 08/12/2026: Ấn phẩm nổi bật **5 thẻ/hàng** trên desktop (≥1200px; thẻ 378×311 → 219×196px), 4 thẻ 1024–1199px; tablet/mobile giữ như theme (3 thẻ + chấm, <600px 2 thẻ). Tên thẻ 15px trên desktop cho vừa 1 dòng. Theme dựng chung slider của cả 2 khối nên script chờ theme dựng xong rồi dựng lại riêng `#an-pham-noi-bat` (MutationObserver vì JS theme bị WP Rocket hoãn tới lúc tương tác); khối "Dịch vụ khác" vẫn 3 thẻ. Script `feat5_fix.py` (ngoài repo, chạy sau `feat_fix.py`).
- 08/12/2026: tiêu đề **Ấn phẩm nổi bật** không còn là thẻ heading (`<h2>` → `<p>`, giữ nguyên cỡ chữ, độ đậm, 2 đường kẻ hai bên) và dịch lên 20px (padding trên của khối 30 → 10px; desktop chữ ở 646 → 626px, mobile 852 → 832px; cả khối thẻ lên theo, khoảng giữa tiêu đề và thẻ không đổi). Khối "Dịch vụ khác" giữ `<h2>`. Script `feat_title_fix.py` (ngoài repo, chạy sau `feat5_fix.py`).
- 08/12/2026: hero — nút Zalo đổi thành **"Chat Zalo nhận báo giá"** (nền trắng, viền xanh, chữ xanh đậm, bỏ icon; theo ảnh mẫu user), mobile 2 nút xếp dọc · thêm **4 trust badge có tooltip ⓘ** dưới 2 nút: In từ 1 cuốn · Lấy nhanh trong ngày · Giá từ 14.150đ/cuốn · Đổi khi có lỗi in. Chữ tooltip ghép từ câu có sẵn trên trang, kèm điều kiện (in KTS mới lấy trong ngày, tiêu chuẩn 2–4 ngày; giá A4 khi in 200 cuốn). Tick tròn xanh #1A9E5C như 6 ưu điểm banner trang chủ; tooltip + JS như trang Giới thiệu (rê / Tab / chạm để mở, Esc hoặc chạm ngoài để đóng, tự căn không tràn màn hình). Desktop 2 cột, tablet/mobile 1 cột. Hero desktop 455 → 537px. Script `badge_fix.py` (ngoài repo, chạy sau `feat5_fix.py`).
- 08/12/2026: hero thêm **2 ảnh chìm dưới nền** (cách làm như trang Giới thiệu): **ảnh catalogue của chính trang** — trái catalogue gốm sứ (`2026/11/In-Catalogue-Theo-Yeu-Cau-Tai-TP.HCM-2.jpg`), phải 3 cuốn ANASU (`…-5.jpg`); ban đầu dùng ảnh xưởng Komori + máy cắt giấy, user đổi "lấy đúng hình catalogue". Mờ 14%, tan dần theo elip, cao 110% neo trên để dải liên hệ in sẵn ở đáy ảnh rơi ra ngoài hero; chỉ hiện trên màn ≥1200px, không nhận chuột, không đổi bố cục. Script `bgart_fix.py` (ngoài repo, chạy sau `badge_fix.py`).
- 08/12/2026: 4 trust badge chuyển lên **trên 2 nút CTA** (desktop: mô tả → badge → nút; mobile: ảnh → badge → nút). badge_fix.py chèn khối badge trước `.ist-ct-acts`; hero desktop 537 → 535px.
