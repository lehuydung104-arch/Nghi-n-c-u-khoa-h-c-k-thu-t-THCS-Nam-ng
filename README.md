# Bản Đồ Ký Ức Quê Hương – WebApp (Phiên bản v1.0.0)

**Đơn vị:** Trường Tiểu học và THCS Nam Động – Xã Thiên Phủ  
**Giai đoạn hiện tại:** Giai đoạn 1 – Số hóa tri thức 2 nhóm nghề truyền thống, Bản đồ số tương tác, Quảng bá sản phẩm & Mã QR truy xuất nguồn gốc *(chưa bật chức năng mua hàng)*.

## 1. Cách mở xem ngay trên máy tính
- Mở thư mục `webapp/` và **nháy đúp vào tệp `index.html`** bằng trình duyệt Chrome hoặc Microsoft Edge.
- Không cần cài đặt phần mềm lập trình hay máy chủ vẫn chạy đầy đủ tất cả các trang! *(Lưu ý: cần kết nối mạng để tải nền bản đồ Leaflet và phông chữ tiếng Việt đẹp hơn.)*

## 2. Cấu trúc các tệp chính
- `index.html` – Trang chủ
- `map.html` + `js/map.js` – Bản đồ số tương tác (Leaflet + Ảnh vệ tinh)
- `crafts.html` + `js/crafts.js` – Kho tri thức 2 nhóm nghề & quy trình từng bước
- `products.html` + `js/products.js` – Trưng bày, tìm kiếm và lọc sản phẩm
- `product-detail.html` + `js/product-detail.js` – Trang đích khi quét mã QR (truy xuất nguồn gốc + bản đồ mini)
- `qr-studio.html` + `js/qr-studio.js` – Xưởng tự tạo & in bảng tem nhãn QR khổ A4
- `media-manager.html` + `js/media-manager.js` – Trang thêm/quản lý ảnh cho từng bước quy trình, sản phẩm, hộ nghề
- `about.html` – Giới thiệu dự án KHKT

## 3. Cách cập nhật dữ liệu cực đơn giản (Dành cho học sinh lớp 9)
- **Thêm ảnh cho từng bước quy trình / sản phẩm / nghệ nhân:**
  - *Cách nhanh trên máy:* Mở trang **Thêm ảnh (`media-manager.html`)**, chọn đúng mục (VD: *Bước 2: Cắt khúc...*) rồi chọn ảnh từ máy và bấm Lưu.
  - *Cách lưu cố định khi đưa lên mạng:* Copy ảnh vào thư mục `assets/images/` rồi điền tên tệp ảnh vào `data/crafts.js` hoặc `data/products.js`.
- **Thêm sản phẩm mới:** Mở `data/products.js`, sao chép 1 khối mẫu sản phẩm, đổi mã `id` và nội dung → web tự hiển thị ở mọi trang và tự sinh thêm tem mã QR.
- **Cập nhật tọa độ bản đồ thật:** Mở `data/artisans.js`, thay số `lat` và `lng` lấy từ Google Maps tại nhà hộ sản xuất.
