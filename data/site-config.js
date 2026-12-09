/* ============================================================================
   TỆP: data/site-config.js
   NHIỆM VỤ: Lưu các thông tin chung của dự án và cấu hình bản đồ.
   CÁCH SỬA: Khi có tọa độ thực tế hoặc ảnh bìa mới, chỉ cần sửa trực tiếp
             các dòng bên dưới là toàn bộ website sẽ tự động cập nhật.
   ============================================================================ */

window.SITE_CONFIG = {
  // Thông tin định danh dự án
  tenDuAn: "Bản đồ ký ức quê hương",
  phuDeDuAn: "Số hóa tri thức nghề truyền thống và quảng bá sản phẩm thủ công địa phương",
  donViThucHien: "Trường Tiểu học và THCS Nam Động",
  diaPhuong: "Xã Thiên Phủ",
  phienBan: "v1.3.0 (Trang giới thiệu SP 3 cột & Thư mục quản lý 2 Mã QR)",
  namThucHien: "2026",

  // Mã PIN để bật chế độ Quản trị (hiện mục Thêm ảnh, Xưởng mã QR, Dán thử video)
  // Khách xem thông thường sẽ luôn thấy giao diện sạch đẹp của Người dùng cuối.
  // Bạn có thể đổi mã PIN tùy ý ngay tại đây (hoặc mở nhanh bằng đuôi ?admin=1).
  maPinQuanTri: "namdong2026",

  // Cấu hình tâm bản đồ mặc định (khu vực xã Thiên Phủ - Nam Động)
  // Lưu ý: Khi đã có tọa độ khảo sát thực tế, có thể đổi lại lat/lng cho chuẩn tâm xã
  banDoMacDinh: {
    lat: 20.3715,
    lng: 105.0585,
    zoom: 14,
    ghiChu: "Tọa độ mẫu khu vực xã Thiên Phủ – Nam Động (sẽ cập nhật GPS thực tế sau khảo sát)"
  },

  // Đường dẫn ảnh bìa trang chủ và ảnh hoạt động nhóm (để rỗng "" sẽ hiện khung chờ ảnh đẹp)
  // Ví dụ khi có ảnh: "assets/images/anh_bia_nam_dong.jpg"
  anhBiaTrangChu: "",
  moTaAnhBia: "Khung cảnh quê hương Nam Động – xã Thiên Phủ với rừng tre, luồng và nghề thủ công truyền thống",

  // Cấu hình video quảng bá sản phẩm & nghề truyền thống hiển thị trên Trang chủ
  // CÁCH GẮN VIDEO CỐ ĐỊNH (để mọi người trên mạng đều xem được):
  //   - Cách 1 (Khuyên dùng): Đăng video lên YouTube rồi dán link vào dòng "duongDan"
  //     (Ví dụ: "https://www.youtube.com/watch?v=dQw4w9WgXcQ" hoặc "https://youtu.be/...")
  //   - Cách 2: Chép tệp video MP4 nhẹ (< 20MB) vào thư mục assets/videos/ và điền đường dẫn
  //     (Ví dụ: "assets/videos/quang_ba_nam_dong.mp4")
  //   - Để rỗng "" nếu chưa quay xong video (trang web sẽ tự hiển thị khung chờ gọn đẹp).
  videoQuangBaTrangChu: {
    duongDan: "",
    tieuDe: "Thước phim giới thiệu nghề truyền thống & sản phẩm Nam Động",
    moTa: "Cùng lắng nghe câu chuyện giữ nghề của bà con xã Thiên Phủ và khám phá sự tỉ mỉ đằng sau mỗi bó đũa luồng, chiếc gùi, địu, rổ, rá thủ công mộc mạc.",
    thoiLuong: "Dự kiến 1 – 2 phút",
    diemNoiBat: [
      "Nguyên liệu tre, luồng, mây rừng khai thác tự nhiên tại địa phương.",
      "Quy trình chế tác thủ công tỉ mỉ, phơi nắng tự nhiên, an toàn cho sức khỏe.",
      "Mỗi sản phẩm gắn mã QR truy xuất nguồn gốc tới tận hộ làm nghề trên bản đồ."
    ]
  },

  // Danh sách ảnh hoạt động khảo sát của nhóm học sinh (hiển thị ở trang Giới thiệu)
  anhHoatDongNhom: [
    // Ví dụ khi có ảnh, bỏ dấu // ở dòng dưới và sửa tên tệp:
    // { url: "assets/images/nhom_khao_sat_01.jpg", caption: "Nhóm học sinh khảo sát hộ làm đũa luồng" }
  ]
};
