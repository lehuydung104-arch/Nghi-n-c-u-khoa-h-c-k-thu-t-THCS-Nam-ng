/* ============================================================================
   TỆP: js/qr-products.js
   NHIỆM VỤ: Điều khiển trang riêng đích đến của Mã QR Sản phẩm (qr-products.html):
             - Đọc danh sách sản phẩm từ data/products.js.
             - Hiển thị thành lưới tối đa 3 cột (nhiều hơn 3 sản phẩm sẽ tự xếp
               dần xuống các hàng bên dưới).
             - Bấm vào cả thẻ sản phẩm sẽ nhảy thẳng sang trang chi tiết sản phẩm
               (product-detail.html?id=...).
   ============================================================================ */

var nhomNgheDangChon = "all";

/* ----------------------------------------------------------------------------
   HÀM 1: khoiTaoTrangQrSanPham()
   Nhiệm vụ: Khởi tạo khung trang, gắn nút lọc nhóm nghề và vẽ lưới sản phẩm.
   ---------------------------------------------------------------------------- */
function khoiTaoTrangQrSanPham() {
  khoiTaoKhungTrang("products");
  ganSuKienLoc();

  taiKhoAnhNguoiDung().then(function () {
    veLuoiSanPham3Cot();
  });
}

/* ----------------------------------------------------------------------------
   HÀM 2: veLuoiSanPham3Cot()
   Nhiệm vụ: Lọc theo nhóm nghề đang chọn rồi vẽ các thẻ sản phẩm vào lưới
             .grid-3 (tối đa 3 cột/hàng, tự xuống dòng khi nhiều hơn 3 sản phẩm).
   ---------------------------------------------------------------------------- */
function veLuoiSanPham3Cot() {
  var tatCa = window.DATA_PRODUCTS || [];
  var danhSachLoc = tatCa.filter(function (sp) {
    return nhomNgheDangChon === "all" || sp.craftId === nhomNgheDangChon;
  });

  document.getElementById("dem-qr-san-pham").textContent =
    "Hiển thị " + danhSachLoc.length + " sản phẩm";

  var luoi = document.getElementById("luoi-qr-san-pham");
  var html = "";

  danhSachLoc.forEach(function (sp) {
    var ngheNhan = timNgheNhanTheoId(sp.artisanId);
    var dsAnh = layTatCaAnhCuaMuc("product:" + sp.id, sp.images);
    var duongDanChiTiet =
      "product-detail.html?id=" + encodeURIComponent(sp.id) + "&from=qr-products";

    // Nếu đã có ảnh thật thì hiện ảnh; chưa có thì hiện khung chờ gọn (không hiện nút thêm ảnh bên trong thẻ link)
    var phanAnh =
      dsAnh.length > 0
        ? '<img src="' + dsAnh[0].url + '" alt="' + escapeHtml(sp.tenSanPham) + '">'
        : '<div class="photo-placeholder">' +
          '<div class="placeholder-icon">🧺</div>' +
          '<div class="placeholder-title">' + escapeHtml(sp.tenSanPham) + "</div>" +
          "</div>";

    // Toàn bộ thẻ là một liên kết <a>: bấm vào đâu trên thẻ cũng nhảy sang trang chi tiết sản phẩm
    html +=
      '<a class="card product-card-link" href="' + duongDanChiTiet + '">' +
      '<div class="card-media">' + phanAnh + "</div>" +
      '<div class="card-body">' +
      taoNhanNghe(sp.craftId) +
      '<h2 class="card-title">' + escapeHtml(sp.tenSanPham) + "</h2>" +
      '<p class="card-desc">' + escapeHtml(sp.moTaNgan) + "</p>" +
      '<div style="font-size:13px; color:var(--mau-chu-phu);">📍 ' +
      escapeHtml(ngheNhan ? ngheNhan.thonBan : "Xã Thiên Phủ") +
      "</div>" +
      '<div class="card-footer">' +
      '<strong style="color:var(--mau-diem-nhan-dam); font-size:14px;">' + escapeHtml(sp.giaThamKhao) + "</strong>" +
      '<span class="btn btn-primary btn-sm">Xem sản phẩm →</span>' +
      "</div>" +
      "</div>" +
      "</a>";
  });

  luoi.innerHTML = html;
}

/* ----------------------------------------------------------------------------
   HÀM 3: ganSuKienLoc()
   Nhiệm vụ: Đổi màu nút đang chọn và vẽ lại lưới khi bấm lọc nhóm nghề.
   ---------------------------------------------------------------------------- */
function ganSuKienLoc() {
  var cacNut = document.querySelectorAll("#bo-loc-qr-san-pham .pill-btn");
  cacNut.forEach(function (nut) {
    nut.addEventListener("click", function () {
      cacNut.forEach(function (n) { n.classList.remove("active"); });
      nut.classList.add("active");
      nhomNgheDangChon = nut.getAttribute("data-craft");
      veLuoiSanPham3Cot();
    });
  });
}

document.addEventListener("DOMContentLoaded", khoiTaoTrangQrSanPham);
