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
  phienBan: "v1.0.0 (Giai đoạn 1 - Quảng bá & Số hóa)",
  namThucHien: "2026",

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

  // Danh sách ảnh hoạt động khảo sát của nhóm học sinh (hiển thị ở trang Giới thiệu)
  anhHoatDongNhom: [
    // Ví dụ khi có ảnh, bỏ dấu // ở dòng dưới và sửa tên tệp:
    // { url: "assets/images/nhom_khao_sat_01.jpg", caption: "Nhóm học sinh khảo sát hộ làm đũa luồng" }
  ]
};
