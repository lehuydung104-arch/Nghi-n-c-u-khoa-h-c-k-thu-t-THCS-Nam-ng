/* ============================================================================
   TỆP: js/qr-studio.js
   NHIỆM VỤ: Tạo đúng bộ 5 mã QR liên kết của dự án theo bảng nội dung chuẩn,
             cho phép đổi đường dẫn web gốc, tải từng ảnh QR (.png) hoặc in A4.

   CÁCH THÊM / SỬA MÃ QR: Chỉ cần chỉnh trực tiếp trong mảng DANH_SACH_MA_QR bên dưới.
   ============================================================================ */

var DANH_SACH_MA_QR = [
  {
    id: "ban-do-ky-uc",
    tenHienThi: "Bản đồ ký ức quê hương",
    mucDich: "Giới thiệu tổng quan và hướng dẫn khám phá",
    duongDanCon: "index.html",
    tenTepTai: "QR_01_Ban_Do_Ky_Uc_Que_Huong.png"
  },
  {
    id: "nghe-lam-dua",
    tenHienThi: "Nghề làm đũa tre/luồng",
    mucDich: "Tìm hiểu nguyên liệu, quy trình, tư liệu nghề và sản phẩm đũa",
    duongDanCon: "crafts.html?nghe=dua-tre-luong",
    tenTepTai: "QR_02_Nghe_Lam_Dua_Tre_Luong.png"
  },
  {
    id: "sp-gui",
    tenHienThi: "Sản phẩm gùi",
    mucDich: "Giới thiệu đặc điểm, công dụng, hình ảnh và thông tin sản phẩm",
    duongDanCon: "product-detail.html?id=sp-gui",
    tenTepTai: "QR_03_San_Pham_Gui.png"
  },
  {
    id: "sp-diu",
    tenHienThi: "Sản phẩm địu",
    mucDich: "Giới thiệu đặc điểm, cách sử dụng và giá trị của sản phẩm",
    duongDanCon: "product-detail.html?id=sp-diu",
    tenTepTai: "QR_04_San_Pham_Diu.png"
  },
  {
    id: "sp-ro-ra",
    tenHienThi: "Sản phẩm rổ, rá",
    mucDich: "Giới thiệu hình ảnh, công dụng và tư liệu nghề đan rổ, rá",
    duongDanCon: "product-detail.html?id=sp-ro-ra",
    tenTepTai: "QR_05_San_Pham_Ro_Ra.png"
  }
];

/* ----------------------------------------------------------------------------
   HÀM 1: khoiTaoXuongQr()
   Nhiệm vụ: Kiểm tra quyền Admin, tự lấy đường dẫn gốc hiện tại và vẽ 5 mã QR.
   ---------------------------------------------------------------------------- */
function khoiTaoXuongQr() {
  khoiTaoKhungTrang("qr");

  // Chỉ cho phép mở Xưởng mã QR khi đang ở chế độ Quản trị (Admin)
  if (!yeuCauQuyenQuanTri("Xưởng tạo & in tem mã QR")) return;

  // Lấy thư mục gốc hiện tại (bỏ phần ?admin=1 và tên tệp qr-studio.html ở cuối)
  var duongDanSach = window.location.href.split("?")[0].split("#")[0];
  var duongDanMacDinh = duongDanSach.replace(/[^/]*$/, "");

  var oNhap = document.getElementById("o-duong-dan-goc");
  oNhap.value = duongDanMacDinh;

  veTatCaTemQr(duongDanMacDinh);

  // Nút cập nhật lại toàn bộ 5 mã QR khi đổi sang tên miền khác (VD: tài khoản dự thi)
  document.getElementById("nut-cap-nhat-qr").addEventListener("click", function () {
    var gocMoi = oNhap.value.trim();
    if (gocMoi !== "" && !gocMoi.endsWith("/")) {
      gocMoi += "/";
      oNhap.value = gocMoi;
    }
    veTatCaTemQr(gocMoi || duongDanMacDinh);
    hienThongBao("Đã cập nhật bộ 5 mã QR theo đường dẫn mới!");
  });

  // Nút gọi hộp thoại in khổ A4 của trình duyệt
  document.getElementById("nut-in-a4").addEventListener("click", function () {
    window.print();
  });
}

/* ----------------------------------------------------------------------------
   HÀM 2: veTatCaTemQr(duongDanGoc)
   Nhiệm vụ: Duyệt qua DANH_SACH_MA_QR để vẽ đúng 5 thẻ tem nhãn mã QR.
   ---------------------------------------------------------------------------- */
function veTatCaTemQr(duongDanGoc) {
  var luoi = document.getElementById("luoi-tem-qr");
  luoi.innerHTML = "";

  DANH_SACH_MA_QR.forEach(function (muc, chiSo) {
    // Với Trang chủ khi chạy online (http/https), dùng link gốc cho gọn đẹp
    var urlDich =
      muc.duongDanCon === "index.html" && duongDanGoc.indexOf("http") === 0
        ? duongDanGoc
        : duongDanGoc + muc.duongDanCon;

    var idKhungQr = "qr-item-" + muc.id;

    var theTem = document.createElement("div");
    theTem.className = "qr-label-card";
    theTem.innerHTML =
      '<div class="qr-label-header">Mã QR ' + (chiSo + 1) + " • Nam Động – Thiên Phủ</div>" +
      '<div class="qr-canvas-holder" id="' + escapeHtml(idKhungQr) + '"></div>' +
      '<strong style="font-size:16px;">' + escapeHtml(muc.tenHienThi) + "</strong>" +
      '<div style="font-size:12.5px; color:var(--mau-chu-phu);">' + escapeHtml(muc.mucDich) + "</div>" +
      '<div class="no-print" style="display:flex; gap:8px; margin-top:6px;">' +
      '<button type="button" class="btn btn-soft btn-sm" onclick="taiAnhQrTuKhung(\'' + escapeHtml(idKhungQr) + '\', \'' + escapeHtml(muc.tenTepTai) + '\')">⬇️ Tải ảnh QR</button>' +
      '<a class="btn btn-outline btn-sm" href="' + escapeHtml(muc.duongDanCon) + '" target="_blank">Mở trang</a>' +
      "</div>";

    luoi.appendChild(theTem);

    // Sinh hình mã QR sắc nét bên trong thẻ vừa tạo
    var oVeQr = document.getElementById(idKhungQr);
    if (oVeQr && window.QRCode) {
      new QRCode(oVeQr, {
        text: urlDich,
        width: 160,
        height: 160,
        colorDark: "#1f412b",
        colorLight: "#ffffff"
      });
    }
  });
}

document.addEventListener("DOMContentLoaded", khoiTaoXuongQr);
