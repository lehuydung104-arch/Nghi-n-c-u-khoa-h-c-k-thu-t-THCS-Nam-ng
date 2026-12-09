/* ============================================================================
   TỆP: js/qr-links.js
   NHIỆM VỤ: Tạo và quản lý riêng 2 mã QR chính (tách khỏi xưởng tem từng sản phẩm
             để dễ kiểm soát):
             - Mã QR 1: Quét mở Trang chủ (index.html)
             - Mã QR 2: Quét mở Trang danh mục sản phẩm 3 cột (qr-products.html)
   ============================================================================ */

/* ----------------------------------------------------------------------------
   HÀM 1: khoiTaoTrang2MaQr()
   Nhiệm vụ: Kiểm tra quyền Admin, tự lấy đường dẫn gốc hiện tại và vẽ 2 mã QR.
   ---------------------------------------------------------------------------- */
function khoiTaoTrang2MaQr() {
  khoiTaoKhungTrang("qr-links");

  // Bảo vệ trang quản lý riêng bằng chế độ Quản trị (Admin)
  if (!yeuCauQuyenQuanTri("Quản lý 2 Mã QR Chính")) return;

  // Lấy thư mục gốc hiện tại (bỏ phần "qr-links.html?..." ở cuối)
  var duongDanSach = window.location.href.split("?")[0].split("#")[0];
  var duongDanGoc = duongDanSach.replace(/[^/]*$/, "");

  var oNhap = document.getElementById("o-duong-dan-qr-chinh");
  oNhap.value = duongDanGoc;

  veHaiMaQrChinh(duongDanGoc);

  // Nút cập nhật lại 2 mã QR khi đổi tên miền
  document.getElementById("nut-cap-nhat-2-qr").addEventListener("click", function () {
    var gocMoi = oNhap.value.trim();
    if (gocMoi !== "" && !gocMoi.endsWith("/")) {
      gocMoi += "/";
      oNhap.value = gocMoi;
    }
    veHaiMaQrChinh(gocMoi || duongDanGoc);
    hienThongBao("Đã cập nhật 2 mã QR theo đường dẫn mới!");
  });

  // Nút in khổ A4
  document.getElementById("nut-in-2-qr").addEventListener("click", function () {
    window.print();
  });
}

/* ----------------------------------------------------------------------------
   HÀM 2: veHaiMaQrChinh(duongDanGoc)
   Nhiệm vụ: Vẽ đúng 2 thẻ QR lớn (Trang chủ & Trang sản phẩm 3 cột) kèm nút
             tải ảnh PNG, sao chép link và mở xem thử.
   ---------------------------------------------------------------------------- */
function veHaiMaQrChinh(duongDanGoc) {
  // Nếu chạy online (http/https) thì link Trang chủ gọn là thư mục gốc; nếu mở file offline thì trỏ thẳng index.html
  var linkTrangChu = duongDanGoc.indexOf("http") === 0 ? duongDanGoc : duongDanGoc + "index.html";
  var linkSanPham = duongDanGoc + "qr-products.html";

  var danhSach2Qr = [
    {
      idKhung: "qr-chinh-trang-chu",
      nhan: "Mã QR số 1 • Trang chủ",
      tieuDe: "Trang chủ Bản đồ ký ức quê hương",
      moTa: "Quét để vào Trang chủ: xem video giới thiệu, bản đồ số, 2 nhóm nghề truyền thống và câu chuyện quê hương Nam Động – Thiên Phủ.",
      goiYIn: "Phù hợp in trên băng rôn, áp phích, bìa hồ sơ KHKT",
      url: linkTrangChu,
      tenTepTai: "QR_Trang_Chu_Nam_Dong.png",
      linkMoThu: "index.html"
    },
    {
      idKhung: "qr-chinh-san-pham",
      nhan: "Mã QR số 2 • Danh mục sản phẩm",
      tieuDe: "Trang Sản phẩm thủ công (Lưới 3 cột)",
      moTa: "Quét để mở ngay trang trưng bày toàn bộ sản phẩm dạng 3 cột; bấm vào bất kỳ sản phẩm nào sẽ mở trang chi tiết & truy xuất nguồn gốc.",
      goiYIn: "Phù hợp đặt trên bàn trưng bày, kệ sản phẩm, tờ rơi quảng bá",
      url: linkSanPham,
      tenTepTai: "QR_Trang_San_Pham_Nam_Dong.png",
      linkMoThu: "qr-products.html"
    }
  ];

  var vung = document.getElementById("khung-2-ma-qr");
  vung.innerHTML = "";

  danhSach2Qr.forEach(function (muc) {
    var the = document.createElement("div");
    the.className = "qr-label-card";
    the.innerHTML =
      '<span class="badge badge-dua">' + escapeHtml(muc.nhan) + "</span>" +
      '<h2 style="font-size:21px; margin-top:4px;">' + escapeHtml(muc.tieuDe) + "</h2>" +
      '<div class="qr-canvas-holder" id="' + muc.idKhung + '"></div>' +
      '<p style="font-size:13.5px; color:var(--mau-chu-phu); max-width:380px;">' + escapeHtml(muc.moTa) + "</p>" +
      '<div style="font-size:12px; color:var(--mau-diem-nhan-dam); font-weight:600;">' + escapeHtml(muc.goiYIn) + "</div>" +
      '<div class="no-print" style="font-size:12px; color:var(--mau-chu-phu); word-break:break-all; background:var(--mau-nen); padding:8px 10px; border-radius:8px; width:100%;">' +
      escapeHtml(muc.url) +
      "</div>" +
      '<div class="no-print" style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:6px;">' +
      '<button type="button" class="btn btn-primary btn-sm" onclick="taiAnhQrTuKhung(\'' + muc.idKhung + '\', \'' + muc.tenTepTai + '\')">⬇️ Tải ảnh QR (.png)</button>' +
      '<button type="button" class="btn btn-soft btn-sm" onclick="saoChepDuongDan(\'' + escapeHtml(muc.url) + '\')">📋 Sao chép link</button>' +
      '<a class="btn btn-outline btn-sm" href="' + muc.linkMoThu + '" target="_blank">🔗 Mở xem thử</a>' +
      "</div>";

    vung.appendChild(the);

    // Sinh hình mã QR nét lớn (210x210px) để in lên áp phích/kệ trưng bày thật rõ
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

// Hàm sao chép nhanh đường dẫn đích của mã QR vào bộ nhớ tạm
function saoChepDuongDan(url) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(function () {
      hienThongBao("Đã sao chép đường dẫn!");
    });
  } else {
    window.prompt("Sao chép đường dẫn bên dưới:", url);
  }
}

document.addEventListener("DOMContentLoaded", khoiTaoTrang2MaQr);
