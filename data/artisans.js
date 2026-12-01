/* ============================================================================
   TỆP: data/artisans.js
   NHIỆM VỤ: Lưu danh sách các hộ sản xuất / nghệ nhân làm nghề truyền thống
             kèm tọa độ GPS để hiển thị trên Bản đồ số tương tác (Leaflet).

   CÁCH THÊM 1 HỘ LÀM NGHỀ MỚI (3 BƯỚC):
   1. Sao chép 1 khối từ dấu { đến dấu }, bên dưới và dán vào cuối danh sách.
   2. Đổi mã "id" (ví dụ: "ho-07") và điền tên, thôn/bản, câu chuyện nghề.
   3. Mở Google Maps trên điện thoại tại nhà hộ nghề, nhấn giữ lấy tọa độ
      rồi điền vào 2 dòng "lat" và "lng".
   ============================================================================ */

window.DATA_ARTISANS = [
  {
    id: "ho-01",
    craftId: "dua-tre-luong",
    tenNgheNhan: "Hộ sản xuất đũa tre mẫu số 1",
    thonBan: "Thôn Nam Động, xã Thiên Phủ",
    kinhNghiem: "Hơn 15 năm gắn bó với nghề",
    // Tọa độ mẫu tại khu vực xã Thiên Phủ (cập nhật lại bằng GPS thực tế sau khảo sát)
    lat: 20.3738,
    lng: 105.0552,
    laToaDoMau: true,
    cauChuyen:
      "Gia đình duy trì nghề làm đũa từ luồng bản địa vào những lúc nông nhàn, luôn giữ nguyên quy trình phơi nắng tự nhiên, không dùng hóa chất tẩy trắng để đảm bảo an toàn cho người sử dụng.",
    soDienThoai: "Đang cập nhật",
    anhDaiDien: ""
  },
  {
    id: "ho-02",
    craftId: "dua-tre-luong",
    tenNgheNhan: "Cơ sở vót đũa luồng mẫu số 2",
    thonBan: "Khu vực Nam Động, xã Thiên Phủ",
    kinhNghiem: "Hơn 10 năm kinh nghiệm",
    lat: 20.3694,
    lng: 105.0618,
    laToaDoMau: true,
    cauChuyen:
      "Cơ sở chuyên sơ chế cây luồng già thành các dòng đũa ăn cơm và đũa bếp thủ công, kết hợp chia sẻ kinh nghiệm chọn luồng cho thanh niên trong thôn.",
    soDienThoai: "Đang cập nhật",
    anhDaiDien: ""
  },
  {
    id: "ho-03",
    craftId: "dan-lat",
    tenNgheNhan: "Nghệ nhân đan gùi mẫu số 1",
    thonBan: "Thôn Nam Động, xã Thiên Phủ",
    kinhNghiem: "Hơn 30 năm giữ nghề đan lát",
    lat: 20.3752,
    lng: 105.0625,
    laToaDoMau: true,
    cauChuyen:
      "Học nghề đan từ cha ông từ thuở thiếu niên, nghệ nhân có thể chẻ nan cực đều bằng tay và đan hoàn chỉnh những chiếc gùi đeo lưng chắc chắn, hoa văn truyền thống tinh tế.",
    soDienThoai: "Đang cập nhật",
    anhDaiDien: ""
  },
  {
    id: "ho-04",
    craftId: "dan-lat",
    tenNgheNhan: "Hộ đan rổ, rá truyền thống mẫu số 2",
    thonBan: "Khu vực Nam Động, xã Thiên Phủ",
    kinhNghiem: "Hơn 20 năm làm nghề",
    lat: 20.3676,
    lng: 105.0536,
    laToaDoMau: true,
    cauChuyen:
      "Chuyên đan các sản phẩm phục vụ bếp núc hằng ngày như rổ tre, rá vo gạo và nia phơi nông sản. Sản phẩm được cạp vành mây kỹ lưỡng nên dùng bền nhiều năm.",
    soDienThoai: "Đang cập nhật",
    anhDaiDien: ""
  }
];
