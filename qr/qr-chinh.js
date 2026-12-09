/* ============================================================================
   TỆP: qr/qr-chinh.js
   NHIỆM VỤ: Quản lý độc lập 2 Mã QR Chính trong thư mục tách riêng (webapp/qr/):
             - Mã QR 1: Quét dẫn ra Trang chủ (index.html)
             - Mã QR 2: Quét dẫn ra Trang giới thiệu chung tất cả sản phẩm
                        3 cột (gioi-thieu-san-pham.html)
   LƯU Ý:    Trang này dùng chung mã PIN quản trị trong data/site-config.js
             (mặc định "namdong2026" hoặc mở nhanh bằng đuôi ?admin=1).
   ============================================================================ */

var KHOA_ADMIN_QR = "namdong_che_do_admin";

/* ----------------------------------------------------------------------------
   HÀM 1: kiemTraQuyenAdmin()
   Nhiệm vụ: Kiểm tra đã đăng nhập chế độ Quản trị hay chưa (hỗ trợ ?admin=1).
   ---------------------------------------------------------------------------- */
function kiemTraQuyenAdmin() {
  var thamSo = new URLSearchParams(window.location.search).get("admin");
  try {
    if (thamSo === "1") {
      sessionStorage.setItem(KHOA_ADMIN_QR, "1");
      return true;
    }
    return sessionStorage.getItem(KHOA_ADMIN_QR) === "1";
  } catch (e) {
    return thamSo === "1";
  }
}

/* ----------------------------------------------------------------------------
   HÀM 2: dangNhapQuanTriQr()
   Nhiệm vụ: Hỏi mã PIN từ SITE_CONFIG.maPinQuanTri để mở khóa trang quản lý QR.
   ---------------------------------------------------------------------------- */
function dangNhapQuanTriQr() {
  var maPinDung = (window.SITE_CONFIG && window.SITE_CONFIG.maPinQuanTri) || "";
  if (maPinDung !== "") {
    var maNhap = window.prompt("Nhập mã PIN quản trị của nhóm thực hiện:");
    if (maNhap === null) return;
    if (maNhap.trim() !== maPinDung) {
      alert("Mã PIN chưa chính xác.");
      return;
    }
  }
  try { sessionStorage.setItem(KHOA_ADMIN_QR, "1"); } catch (e) {}
  window.location.reload();
}

/* ----------------------------------------------------------------------------
   HÀM 3: layDuongDanGocWebsite()
   Nhiệm vụ: Tự suy ra đường dẫn thư mục gốc của website (bỏ phần "qr/index.html"
             hoặc "qr/" ở cuối đường dẫn hiện tại).
   ---------------------------------------------------------------------------- */
function layDuongDanGocWebsite() {
  var urlSach = window.location.href.split("?")[0].split("#")[0];
  return urlSach.replace(/qr\/(?:index\.html)?$/i, "");
}

/* ----------------------------------------------------------------------------
   HÀM 4: veHaiMaQr(duongDanGoc)
   Nhiệm vụ: Vẽ đúng 2 thẻ Mã QR lớn sắc nét (Trang chủ & Giới thiệu sản phẩm).
   ---------------------------------------------------------------------------- */
function veHaiMaQr(duongDanGoc) {
  // Nếu chạy trên mạng (http/https) thì link Trang chủ gọn là đường dẫn gốc
  var urlTrangChu = duongDanGoc.indexOf("http") === 0 ? duongDanGoc : duongDanGoc + "index.html";
  var urlSanPham = duongDanGoc + "gioi-thieu-san-pham.html";

  var danhSach2Qr = [
    {
      idKhung: "qr-chinh-trang-chu",
      nhan: "Mã QR 1 • Trang chủ",
      tieuDe: "Trang chủ Bản đồ ký ức quê hương",
      moTa: "Quét để mở Trang chủ: giới thiệu tổng quan dự án, video quảng bá, bản đồ số và 2 nhóm nghề truyền thống.",
      goiY: "Phù hợp in trên băng rôn, áp phích, bìa hồ sơ KHKT",
      url: urlTrangChu,
      tenTepTai: "QR_Trang_Chu_Nam_Dong.png",
      linkMoThu: "../index.html"
    },
    {
      idKhung: "qr-chinh-gioi-thieu-sp",
      nhan: "Mã QR 2 • Giới thiệu chung sản phẩm",
      tieuDe: "Trang Giới thiệu các sản phẩm (Lưới 3 cột)",
      moTa: "Quét để mở trang giới thiệu chung tất cả sản phẩm (3 cột, tự xuống dòng); bấm vào từng sản phẩm để xem trang chi tiết.",
      goiY: "Phù hợp đặt tại bàn trưng bày sản phẩm, tờ rơi giới thiệu",
      url: urlSanPham,
      tenTepTai: "QR_Gioi_Thieu_San_Pham_Nam_Dong.png",
      linkMoThu: "../gioi-thieu-san-pham.html"
    }
  ];

  var luoi = document.getElementById("luoi-2-ma-qr");
  luoi.innerHTML = "";

  danhSach2Qr.forEach(function (muc) {
    var the = document.createElement("div");
    the.className = "qr-label-card";
    the.innerHTML =
      '<span class="badge badge-dua">' + muc.nhan + "</span>" +
      '<h2 style="font-size:21px; margin-top:4px;">' + muc.tieuDe + "</h2>" +
      '<div class="qr-canvas-holder" id="' + muc.idKhung + '"></div>' +
      '<p style="font-size:13.5px; color:var(--mau-chu-phu); max-width:390px;">' + muc.moTa + "</p>" +
      '<div style="font-size:12px; color:var(--mau-diem-nhan-dam); font-weight:600;">' + muc.goiY + "</div>" +
      '<div class="no-print" style="font-size:12px; color:var(--mau-chu-phu); word-break:break-all; background:var(--mau-nen); padding:8px 10px; border-radius:8px; width:100%;">' +
      muc.url +
      "</div>" +
      '<div class="no-print" style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">' +
      '<button type="button" class="btn btn-primary btn-sm" onclick="taiAnhQr(\'' + muc.idKhung + '\', \'' + muc.tenTepTai + '\')">⬇️ Tải ảnh QR (.png)</button>' +
      '<button type="button" class="btn btn-soft btn-sm" onclick="saoChepLink(\'' + muc.url + '\')">📋 Sao chép link</button>' +
      '<a class="btn btn-outline btn-sm" href="' + muc.linkMoThu + '" target="_blank">🔗 Mở xem thử</a>' +
      "</div>";

    luoi.appendChild(the);

    // Sinh hình mã QR nét lớn 210x210px
    if (window.QRCode) {
      new QRCode(document.getElementById(muc.idKhung), {
        text: muc.url,
        width: 210,
        height: 210,
        colorDark: "#1f412b",
        colorLight: "#ffffff"
      });
    }
  });
}

/* ----------------------------------------------------------------------------
   HÀM 5: taiAnhQr(idKhung, tenTep) & saoChepLink(url)
   Nhiệm vụ: Lưu hình mã QR thành tệp PNG hoặc sao chép nhanh đường dẫn đích.
   ---------------------------------------------------------------------------- */
function taiAnhQr(idKhung, tenTep) {
  var khung = document.getElementById(idKhung);
  if (!khung) return;
  var canvas = khung.querySelector("canvas");
  var img = khung.querySelector("img");
  var duLieu = canvas ? canvas.toDataURL("image/png") : img ? img.src : "";
  if (!duLieu) return;

  var a = document.createElement("a");
  a.href = duLieu;
  a.download = tenTep;
  a.click();
}

function saoChepLink(url) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(function () {
      alert("Đã sao chép đường dẫn:\n" + url);
    });
  } else {
    window.prompt("Sao chép đường dẫn bên dưới:", url);
  }
}

/* ----------------------------------------------------------------------------
   HÀM 6: Khởi chạy trang Quản lý 2 Mã QR Chính
   ---------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
  // Nếu chưa bật Admin thì hiện khung khóa gọn đẹp yêu cầu nhập mã PIN
  if (!kiemTraQuyenAdmin()) {
    document.getElementById("vung-chinh-qr").innerHTML =
      '<div class="container"><div class="admin-lock-box">' +
      '<div style="font-size:40px; margin-bottom:10px;">🔐</div>' +
      '<h1 style="font-size:24px; margin-bottom:10px;">Khu vực Quản lý 2 Mã QR Chính</h1>' +
      '<p style="color:var(--mau-chu-phu); margin-bottom:20px;">Vui lòng nhập mã PIN quản trị để xem, tải và in 2 mã QR chính của dự án.</p>' +
      '<div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">' +
      '<button type="button" class="btn btn-primary" onclick="dangNhapQuanTriQr()">🔐 Nhập mã PIN quản trị</button>' +
      '<a class="btn btn-soft" href="../index.html">← Về Trang chủ</a>' +
      "</div></div></div>";
    return;
  }

  var duongDanGoc = layDuongDanGocWebsite();
  var oNhap = document.getElementById("o-duong-dan-goc-2qr");
  oNhap.value = duongDanGoc;

  veHaiMaQr(duongDanGoc);

  document.getElementById("nut-cap-nhat-2qr").addEventListener("click", function () {
    var gocMoi = oNhap.value.trim();
    if (gocMoi !== "" && !gocMoi.endsWith("/")) {
      gocMoi += "/";
      oNhap.value = gocMoi;
    }
    veHaiMaQr(gocMoi || duongDanGoc);
  });

  document.getElementById("nut-in-2qr").addEventListener("click", function () {
    window.print();
  });
});
