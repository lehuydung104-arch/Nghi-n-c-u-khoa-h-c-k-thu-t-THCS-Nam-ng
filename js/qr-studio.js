/* ============================================================================
   TỆP: js/qr-studio.js
   NHIỆM VỤ: Tự động tạo lưới tem nhãn mã QR cho tất cả sản phẩm từ data/products.js,
             cho phép đổi đường dẫn web gốc, tải từng ảnh QR hoặc in toàn bộ khổ A4.
   ============================================================================ */

/* ----------------------------------------------------------------------------
   HÀM 1: khoiTaoXuongQr()
   Nhiệm vụ: Tự lấy đường dẫn gốc hiện tại điền vào ô nhập và vẽ lưới tem QR.
   ---------------------------------------------------------------------------- */
function khoiTaoXuongQr() {
  veThanhDieuHuong("qr");
  veChanTrang();
  khoiTaoTienIchChung();

  // Tự động xác định thư mục gốc của trang hiện tại (bỏ phần qr-studio.html ở cuối)
  var duongDanMacDinh = window.location.href.replace(/[^/]*$/, "");
  var oNhap = document.getElementById("o-duong-dan-goc");
  oNhap.value = duongDanMacDinh;

  veTatCaTemQr(duongDanMacDinh);

  // Nút cập nhật lại toàn bộ mã QR khi người dùng đổi tên miền
  document.getElementById("nut-cap-nhat-qr").addEventListener("click", function () {
    var gocMoi = oNhap.value.trim();
    if (gocMoi !== "" && !gocMoi.endsWith("/")) {
      gocMoi += "/";
      oNhap.value = gocMoi;
    }
    veTatCaTemQr(gocMoi || duongDanMacDinh);
    hienThongBao("Đã cập nhật toàn bộ mã QR theo đường dẫn mới!");
  });

  // Nút gọi hộp thoại in khổ A4 của trình duyệt
  document.getElementById("nut-in-a4").addEventListener("click", function () {
    window.print();
  });
}

/* ----------------------------------------------------------------------------
   HÀM 2: veTatCaTemQr(duongDanGoc)
   Nhiệm vụ: Duyệt từng sản phẩm trong DATA_PRODUCTS để vẽ 1 thẻ tem nhãn QR.
   ---------------------------------------------------------------------------- */
function veTatCaTemQr(duongDanGoc) {
  var luoi = document.getElementById("luoi-tem-qr");
  var dsSanPham = window.DATA_PRODUCTS || [];

  luoi.innerHTML = "";

  dsSanPham.forEach(function (sp) {
    var ngheNhan = timNgheNhanTheoId(sp.artisanId);
    var urlSanPham = duongDanGoc + "product-detail.html?id=" + encodeURIComponent(sp.id);

    // Tạo thẻ HTML của 1 tem nhãn
    var theTem = document.createElement("div");
    theTem.className = "qr-label-card";
    theTem.innerHTML =
      '<div class="qr-label-header">Bản đồ ký ức quê hương • Nam Động – Thiên Phủ</div>' +
      '<div class="qr-canvas-holder" id="qr-item-' + escapeHtml(sp.id) + '"></div>' +
      '<strong style="font-size:15px;">' + escapeHtml(sp.tenSanPham) + "</strong>" +
      '<div style="font-size:12.5px; color:var(--mau-chu-phu);">' +
      escapeHtml(ngheNhan ? ngheNhan.tenNgheNhan : "Cơ sở thủ công xã Thiên Phủ") +
      "</div>" +
      '<div style="font-size:11.5px; color:var(--mau-diem-nhan-dam); font-weight:600;">Quét mã QR để xem nguồn gốc &amp; câu chuyện nghề</div>' +
      '<div class="no-print" style="display:flex; gap:8px; margin-top:6px;">' +
      '<button type="button" class="btn btn-soft btn-sm" onclick="taiTemQrTheoMa(\'' + escapeHtml(sp.id) + '\')">⬇️ Tải ảnh QR</button>' +
      '<a class="btn btn-outline btn-sm" href="product-detail.html?id=' + encodeURIComponent(sp.id) + '">Mở trang</a>' +
      "</div>";

    luoi.appendChild(theTem);

    // Sinh hình mã QR bên trong thẻ vừa tạo
    var oVeQr = document.getElementById("qr-item-" + sp.id);
    if (oVeQr && window.QRCode) {
      new QRCode(oVeQr, {
        text: urlSanPham,
        width: 145,
        height: 145,
        colorDark: "#1f412b",
        colorLight: "#ffffff"
      });
    }
  });
}

/* ----------------------------------------------------------------------------
   HÀM 3: taiTemQrTheoMa(maSp)
   Nhiệm vụ: Lưu hình ảnh mã QR của 1 sản phẩm về máy dưới dạng tệp PNG.
   ---------------------------------------------------------------------------- */
function taiTemQrTheoMa(maSp) {
  var oQr = document.getElementById("qr-item-" + maSp);
  if (!oQr) return;

  var canvas = oQr.querySelector("canvas");
  var img = oQr.querySelector("img");
  var duLieu = canvas ? canvas.toDataURL("image/png") : img ? img.src : "";

  if (!duLieu) {
    hienThongBao("Không tìm thấy hình mã QR để tải.");
    return;
  }

  var a = document.createElement("a");
  a.href = duLieu;
  a.download = "Tem_QR_" + maSp + ".png";
  a.click();
  hienThongBao("Đã tải mã QR của " + maSp + "!");
}

document.addEventListener("DOMContentLoaded", khoiTaoXuongQr);
