/* ============================================================================
   TỆP: js/products.js
   NHIỆM VỤ: Điều khiển trang Trưng bày sản phẩm (products.html):
             - Hiển thị toàn bộ sản phẩm từ tệp data/products.js.
             - Hỗ trợ tìm kiếm theo tên/chất liệu và lọc theo 2 nhóm nghề.
   ============================================================================ */

var locNgheSanPham = "all";
var tuKhoaSanPham = "";

/* ----------------------------------------------------------------------------
   HÀM 1: khoiTaoTrangSanPham()
   Nhiệm vụ: Khởi động trang, đọc bộ lọc ?nghe=... trên URL (nếu có) và vẽ lưới.
   ---------------------------------------------------------------------------- */
function khoiTaoTrangSanPham() {
  khoiTaoKhungTrang("products");

  // Nếu bấm từ trang Tri thức nghề sang (VD: products.html?nghe=dan-lat)
  var ngheTuUrl = layThamSoUrl("nghe");
  if (ngheTuUrl === "dua-tre-luong" || ngheTuUrl === "dan-lat") {
    locNgheSanPham = ngheTuUrl;
    capNhatNutLocDangChon(ngheTuUrl);
  }

  ganSuKienTrangSanPham();

  taiKhoAnhNguoiDung().then(function () {
    hienThiDanhSachSanPham();
  });
}

/* ----------------------------------------------------------------------------
   HÀM 2: capNhatNutLocDangChon(maNghe)
   Nhiệm vụ: Tô màu nổi bật cho đúng nút lọc đang được chọn.
   ---------------------------------------------------------------------------- */
function capNhatNutLocDangChon(maNghe) {
  var cacNut = document.querySelectorAll("#bo-loc-san-pham .pill-btn");
  cacNut.forEach(function (nut) {
    if (nut.getAttribute("data-craft") === maNghe) {
      nut.classList.add("active");
    } else {
      nut.classList.remove("active");
    }
  });
}

/* ----------------------------------------------------------------------------
   HÀM 3: hienThiDanhSachSanPham()
   Nhiệm vụ: Lọc dữ liệu sản phẩm và vẽ ra các thẻ sản phẩm trên màn hình.
   ---------------------------------------------------------------------------- */
function hienThiDanhSachSanPham() {
  var tatCa = window.DATA_PRODUCTS || [];
  var tuKhoaThuong = tuKhoaSanPham.trim().toLowerCase();

  var ketQua = tatCa.filter(function (sp) {
    var khopNghe = locNgheSanPham === "all" || sp.craftId === locNgheSanPham;
    var khopTuKhoa =
      tuKhoaThuong === "" ||
      sp.tenSanPham.toLowerCase().indexOf(tuKhoaThuong) !== -1 ||
      (sp.chatLieu || "").toLowerCase().indexOf(tuKhoaThuong) !== -1 ||
      (sp.dacDiem || "").toLowerCase().indexOf(tuKhoaThuong) !== -1 ||
      (sp.congDung || "").toLowerCase().indexOf(tuKhoaThuong) !== -1 ||
      (sp.moTaNgan || "").toLowerCase().indexOf(tuKhoaThuong) !== -1;
    return khopNghe && khopTuKhoa;
  });

  document.getElementById("dem-san-pham").textContent =
    "Đang hiển thị " + ketQua.length + " / " + tatCa.length + " sản phẩm thủ công";

  var luoi = document.getElementById("luoi-san-pham");
  if (ketQua.length === 0) {
    luoi.innerHTML =
      '<div class="info-panel" style="grid-column:1 / -1; text-align:center;">' +
      "<p>Không tìm thấy sản phẩm nào khớp từ khóa bạn nhập.</p>" +
      "</div>";
    return;
  }

  var html = "";
  ketQua.forEach(function (sp) {
    var ngheNhan = timNgheNhanTheoId(sp.artisanId);
    var dsAnh = layTatCaAnhCuaMuc("product:" + sp.id, sp.images);

    var phanAnh =
      dsAnh.length > 0
        ? '<img src="' + dsAnh[0].url + '" alt="' + escapeHtml(sp.tenSanPham) + '">'
        : taoKhungChoAnh(sp.tenSanPham, "Chưa có ảnh sản phẩm.", "product:" + sp.id);

    html +=
      '<article class="card">' +
      '<div class="card-media">' + phanAnh + "</div>" +
      '<div class="card-body">' +
      taoNhanNghe(sp.craftId) +
      '<h3 class="card-title">' + escapeHtml(sp.tenSanPham) + "</h3>" +
      '<p class="card-desc">' + escapeHtml(sp.moTaNgan) + "</p>" +
      '<div style="font-size:13px; color:var(--mau-chu-phu);">👤 ' +
      escapeHtml(ngheNhan ? ngheNhan.tenNgheNhan : "Cơ sở địa phương") +
      "</div>" +
      '<div class="card-footer">' +
      '<span style="font-size:13px; color:var(--mau-chu-dao); font-weight:600;">📍 ' + escapeHtml(ngheNhan ? ngheNhan.thonBan : "Xã Thiên Phủ") + "</span>" +
      '<a class="btn btn-primary btn-sm" href="product-detail.html?id=' + encodeURIComponent(sp.id) + '">Xem thông tin →</a>' +
      "</div>" +
      "</div>" +
      "</article>";
  });

  luoi.innerHTML = html;
}

/* ----------------------------------------------------------------------------
   HÀM 4: ganSuKienTrangSanPham()
   Nhiệm vụ: Gắn sự kiện khi người dùng gõ ô tìm kiếm hoặc bấm nút lọc nghề.
   ---------------------------------------------------------------------------- */
function ganSuKienTrangSanPham() {
  document.getElementById("o-tim-san-pham").addEventListener("input", function (e) {
    tuKhoaSanPham = e.target.value;
    hienThiDanhSachSanPham();
  });

  var cacNut = document.querySelectorAll("#bo-loc-san-pham .pill-btn");
  cacNut.forEach(function (nut) {
    nut.addEventListener("click", function () {
      locNgheSanPham = nut.getAttribute("data-craft");
      capNhatNutLocDangChon(locNgheSanPham);
      hienThiDanhSachSanPham();
    });
  });
}

document.addEventListener("DOMContentLoaded", khoiTaoTrangSanPham);
