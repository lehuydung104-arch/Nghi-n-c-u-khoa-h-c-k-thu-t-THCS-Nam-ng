/* ============================================================================
   TỆP: js/gioi-thieu-san-pham.js
   NHIỆM VỤ: Điều khiển trang giới thiệu chung tất cả sản phẩm (đích đến của
             Mã QR Sản phẩm):
             - Đọc toàn bộ sản phẩm trong data/products.js.
             - Hiển thị dạng lưới 3 cột (.grid-3); nếu có nhiều hơn 3 sản phẩm
               sẽ tự động xếp đều xuống các hàng bên dưới.
             - Thuần giới thiệu đặc điểm, công dụng & xuất xứ (không mua bán).
             - Bấm vào sản phẩm sẽ nhảy sang trang chi tiết (product-detail.html).
   ============================================================================ */

/* ----------------------------------------------------------------------------
   HÀM 1: khoiTaoTrangGioiThieuSanPham()
   Nhiệm vụ: Khởi tạo khung trang, đọc kho ảnh và vẽ lưới giới thiệu 3 cột.
   ---------------------------------------------------------------------------- */
function khoiTaoTrangGioiThieuSanPham() {
  khoiTaoKhungTrang("products");

  taiKhoAnhNguoiDung().then(function () {
    veLuoiGioiThieu3Cot();
  });
}

/* ----------------------------------------------------------------------------
   HÀM 2: veLuoiGioiThieu3Cot()
   Nhiệm vụ: Duyệt toàn bộ DATA_PRODUCTS để vẽ các thẻ giới thiệu vào lưới 3 cột.
   ---------------------------------------------------------------------------- */
function veLuoiGioiThieu3Cot() {
  var luoi = document.getElementById("luoi-gioi-thieu-san-pham");
  var dsSanPham = window.DATA_PRODUCTS || [];
  var html = "";

  dsSanPham.forEach(function (sp) {
    var ngheNhan = timNgheNhanTheoId(sp.artisanId);
    var dsAnh = layTatCaAnhCuaMuc("product:" + sp.id, sp.images);
    var duongDanChiTiet =
      "product-detail.html?id=" + encodeURIComponent(sp.id) + "&from=gioi-thieu-san-pham";

    // Hiển thị ảnh thật (nếu có) hoặc khung chờ mộc mạc
    var phanAnh =
      dsAnh.length > 0
        ? '<img src="' + dsAnh[0].url + '" alt="' + escapeHtml(sp.tenSanPham) + '">'
        : '<div class="photo-placeholder">' +
          '<div class="placeholder-icon">🎋</div>' +
          '<div class="placeholder-title">' + escapeHtml(sp.tenSanPham) + "</div>" +
          "</div>";

    // Toàn bộ thẻ là một liên kết <a> dẫn sang trang chi tiết sản phẩm
    html +=
      '<a class="card product-card-link" href="' + duongDanChiTiet + '">' +
      '<div class="card-media">' + phanAnh + "</div>" +
      '<div class="card-body">' +
      taoNhanNghe(sp.craftId) +
      '<h3 class="card-title">' + escapeHtml(sp.tenSanPham) + "</h3>" +
      '<p class="card-desc">' + escapeHtml(sp.moTaNgan) + "</p>" +
      '<div style="font-size:13px; color:var(--mau-chu-phu);">🌿 <strong>Chất liệu:</strong> ' +
      escapeHtml(sp.chatLieu) +
      "</div>" +
      '<div class="card-footer">' +
      '<span style="font-size:13px; color:var(--mau-chu-dao); font-weight:600;">📍 ' +
      escapeHtml(ngheNhan ? ngheNhan.thonBan : "Xã Thiên Phủ") +
      "</span>" +
      '<span class="btn btn-outline btn-sm">Khám phá →</span>' +
      "</div>" +
      "</div>" +
      "</a>";
  });

  luoi.innerHTML = html;
}

document.addEventListener("DOMContentLoaded", khoiTaoTrangGioiThieuSanPham);
