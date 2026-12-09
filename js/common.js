/* ============================================================================
   TỆP: js/common.js
   NHIỆM VỤ: Tập hợp tất cả hàm dùng chung cho toàn bộ website (giúp các trang
             ngắn gọn, không lặp code, dễ đọc hiểu cho học sinh lớp 9):
             1) Quản lý Chế độ Người dùng cuối (mặc định) & Chế độ Quản trị (Admin).
             2) Vẽ thanh điều hướng, thanh trạng thái Admin và chân trang.
             3) Đọc & gộp kho ảnh, vẽ khung chờ ảnh và khung phát video (YouTube/MP4).
             4) Tra cứu nhanh nghề, nghệ nhân, sản phẩm, tải ảnh QR, Lightbox & Toast.
   ============================================================================ */

// Bộ nhớ đệm lưu ảnh người dùng đã thêm trong trình duyệt (IndexedDB)
window.ANH_NGUOI_DUNG = [];

// Khóa lưu trạng thái đăng nhập Quản trị trong phiên duyệt web hiện tại
var KHOA_ADMIN = "namdong_che_do_admin";

/* ============================================================================
   PHẦN 1: PHÂN TÁCH CHẾ ĐỘ NGƯỜI DÙNG CUỐI (MẶC ĐỊNH) & QUẢN TRỊ (ADMIN)
   ============================================================================ */

/* ----------------------------------------------------------------------------
   HÀM: laCheDoQuanTri()
   Nhiệm vụ: Kiểm tra trang hiện tại đang ở chế độ Quản trị (true) hay
             chế độ Người dùng cuối (false).
   Cách bật nhanh: Mở đường dẫn kèm ?admin=1 hoặc nhập mã PIN ở chân trang.
   ---------------------------------------------------------------------------- */
function laCheDoQuanTri() {
  var thamSoAdmin = layThamSoUrl("admin");

  // Hỗ trợ bật/tắt nhanh qua đường dẫn ?admin=1 hoặc ?admin=0
  try {
    if (thamSoAdmin === "1") {
      sessionStorage.setItem(KHOA_ADMIN, "1");
      return true;
    }
    if (thamSoAdmin === "0") {
      sessionStorage.removeItem(KHOA_ADMIN);
      return false;
    }
    return sessionStorage.getItem(KHOA_ADMIN) === "1";
  } catch (e) {
    return thamSoAdmin === "1";
  }
}

/* ----------------------------------------------------------------------------
   HÀM: moCheDoQuanTri()
   Nhiệm vụ: Hỏi mã PIN cấu hình trong data/site-config.js; nếu đúng thì bật
             chế độ Quản trị và tải lại trang.
   ---------------------------------------------------------------------------- */
function moCheDoQuanTri() {
  var maPinDung = (window.SITE_CONFIG && window.SITE_CONFIG.maPinQuanTri) || "";

  if (maPinDung !== "") {
    var maNhap = window.prompt("Nhập mã PIN quản trị của nhóm thực hiện:");
    if (maNhap === null) return; // Người dùng bấm Hủy
    if (maNhap.trim() !== maPinDung) {
      hienThongBao("Mã PIN chưa chính xác.");
      return;
    }
  }

  try {
    sessionStorage.setItem(KHOA_ADMIN, "1");
  } catch (e) {}
  window.location.reload();
}

/* ----------------------------------------------------------------------------
   HÀM: thoatCheDoQuanTri()
   Nhiệm vụ: Tắt chế độ Quản trị để quay về giao diện sạch của Người dùng cuối.
   ---------------------------------------------------------------------------- */
function thoatCheDoQuanTri() {
  try {
    sessionStorage.removeItem(KHOA_ADMIN);
  } catch (e) {}

  // Xóa tham số ?admin=1 trên thanh địa chỉ (nếu có) trước khi tải lại
  var urlSach = window.location.pathname;
  window.location.href = urlSach;
}

/* ----------------------------------------------------------------------------
   HÀM: yeuCauQuyenQuanTri(tenTrang)
   Nhiệm vụ: Bảo vệ các trang nội bộ (Quản lý ảnh, Xưởng mã QR). Nếu khách xem
             mở nhầm khi chưa bật Admin thì hiện khung khóa gọn đẹp thay thế.
   Kết quả: Trả về true nếu đã là Admin, ngược lại trả về false.
   ---------------------------------------------------------------------------- */
function yeuCauQuyenQuanTri(tenTrang) {
  if (laCheDoQuanTri()) return true;

  var vungChinh = document.querySelector("main");
  if (vungChinh) {
    vungChinh.innerHTML =
      '<div class="container">' +
      '<div class="admin-lock-box">' +
      '<div style="font-size:40px; margin-bottom:10px;">🔐</div>' +
      '<h1 style="font-size:24px; margin-bottom:10px;">Khu vực dành cho Quản trị viên</h1>' +
      '<p style="color:var(--mau-chu-phu); margin-bottom:20px;">' +
      "Trang <strong>" + escapeHtml(tenTrang) + "</strong> là công cụ biên tập của nhóm thực hiện. " +
      "Vui lòng nhập mã PIN quản trị để truy cập hoặc quay lại trang dành cho người xem." +
      "</p>" +
      '<div style="display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">' +
      '<button type="button" class="btn btn-primary" onclick="moCheDoQuanTri()">🔐 Nhập mã PIN quản trị</button>' +
      '<a class="btn btn-soft" href="index.html">← Về Trang chủ</a>' +
      "</div>" +
      "</div>" +
      "</div>";
  }
  return false;
}

/* ============================================================================
   PHẦN 2: KHỞI TẠO KHUNG GIAO DIỆN CHUNG (HEADER, ADMIN BAR, FOOTER, TIỆN ÍCH)
   ============================================================================ */

/* ----------------------------------------------------------------------------
   HÀM: khoiTaoKhungTrang(trangHienTai)
   Nhiệm vụ: Hàm rút gọn gọi 1 lần ở đầu mỗi trang HTML để:
             - Bật lớp CSS che-do-admin nếu đang ở chế độ Quản trị.
             - Vẽ thanh trạng thái Admin (nếu là Admin), menu, chân trang và
               hộp phóng to ảnh / thông báo nổi.
   ---------------------------------------------------------------------------- */
function khoiTaoKhungTrang(trangHienTai) {
  var laAdmin = laCheDoQuanTri();

  if (laAdmin) {
    document.body.classList.add("che-do-admin");
    veThanhTrangThaiAdmin();
  } else {
    document.body.classList.remove("che-do-admin");
  }

  veThanhDieuHuong(trangHienTai, laAdmin);
  veChanTrang(laAdmin);
  khoiTaoTienIchChung();
}

// Vẽ thanh mỏng phía trên cùng nhắc đang ở chế độ Quản trị và cho phép thoát nhanh
function veThanhTrangThaiAdmin() {
  if (document.getElementById("thanh-admin-chung")) return;

  var thanh = document.createElement("div");
  thanh.id = "thanh-admin-chung";
  thanh.className = "admin-bar no-print";
  thanh.innerHTML =
    '<div class="container admin-bar-inner">' +
    "<span>🔐 <strong>Đang ở chế độ Quản trị (Admin)</strong> — Các nút thêm ảnh &amp; xưởng in QR đang được bật.</span>" +
    '<div class="admin-bar-actions">' +
    '<a href="qr-links.html">🏷️ 2 Mã QR chính</a>' +
    '<a href="qr-studio.html">🖨️ Tem QR từng SP</a>' +
    '<a href="media-manager.html">📷 Quản lý ảnh</a>' +
    '<button type="button" onclick="thoatCheDoQuanTri()">👁️ Xem bản Người dùng</button>' +
    "</div>" +
    "</div>";

  document.body.insertBefore(thanh, document.body.firstChild);
}

/* ----------------------------------------------------------------------------
   HÀM: veThanhDieuHuong(trangHienTai, laAdmin)
   Nhiệm vụ: Vẽ thanh menu máy tính và thanh dưới đáy điện thoại.
             - Bản Người dùng cuối: 5 mục gọn đẹp (Trang chủ, Bản đồ, Nghề, Sản phẩm, Giới thiệu).
             - Bản Quản trị: Hiện thêm Xưởng mã QR và Thêm ảnh.
   ---------------------------------------------------------------------------- */
function veThanhDieuHuong(trangHienTai, laAdmin) {
  var vungHeader = document.getElementById("header-chung");
  var vungMobile = document.getElementById("mobile-nav-chung");
  var cauHinh = window.SITE_CONFIG || {};

  // 5 mục chính dành cho người dùng cuối
  var danhSachMenu = [
    { id: "index", ten: "Trang chủ", link: "index.html" },
    { id: "map", ten: "Bản đồ số", link: "map.html" },
    { id: "crafts", ten: "Tri thức nghề", link: "crafts.html" },
    { id: "products", ten: "Sản phẩm", link: "products.html" },
    { id: "about", ten: "Giới thiệu", link: "about.html" }
  ];

  // Chỉ thêm các trang công cụ nội bộ khi đang ở chế độ Quản trị
  if (laAdmin) {
    danhSachMenu.splice(4, 0,
      { id: "qr-links", ten: "2 Mã QR chính", link: "qr-links.html" },
      { id: "qr", ten: "Xưởng mã QR", link: "qr-studio.html" },
      { id: "media", ten: "Thêm ảnh", link: "media-manager.html" }
    );
  }

  if (vungHeader) {
    var htmlLink = "";
    danhSachMenu.forEach(function (muc) {
      var lopActive = muc.id === trangHienTai ? ' class="active"' : "";
      htmlLink += "<a" + lopActive + ' href="' + muc.link + '">' + muc.ten + "</a>";
    });

    vungHeader.innerHTML =
      '<div class="container header-inner">' +
      '<a class="brand-link" href="index.html">' +
      '<div class="brand-icon">🗺️</div>' +
      '<div class="brand-text">' +
      "<strong>" + escapeHtml(cauHinh.tenDuAn || "Bản đồ ký ức quê hương") + "</strong>" +
      "<span>" + escapeHtml((cauHinh.donViThucHien || "Trường TH&THCS Nam Động") + " • " + (cauHinh.diaPhuong || "Xã Thiên Phủ")) + "</span>" +
      "</div>" +
      "</a>" +
      '<nav class="desktop-nav" aria-label="Điều hướng chính">' + htmlLink + "</nav>" +
      "</div>";
  }

  // Thanh điều hướng dưới đáy cho điện thoại (5 mục chuẩn cho khách xem)
  if (vungMobile) {
    var menuDiDong = [
      { id: "index", icon: "🏠", ten: "Trang chủ", link: "index.html" },
      { id: "map", icon: "🗺️", ten: "Bản đồ", link: "map.html" },
      { id: "crafts", icon: "🎋", ten: "Nghề", link: "crafts.html" },
      { id: "products", icon: "🧺", ten: "Sản phẩm", link: "products.html" },
      laAdmin
        ? { id: "media", icon: "📷", ten: "Quản trị", link: "media-manager.html" }
        : { id: "about", icon: "ℹ️", ten: "Giới thiệu", link: "about.html" }
    ];

    var htmlDiDong = "";
    menuDiDong.forEach(function (muc) {
      var lopActive = muc.id === trangHienTai ? ' class="active"' : "";
      htmlDiDong +=
        "<a" + lopActive + ' href="' + muc.link + '">' +
        '<span class="nav-ic">' + muc.icon + "</span>" +
        "<span>" + muc.ten + "</span>" +
        "</a>";
    });
    vungMobile.innerHTML = htmlDiDong;
  }
}

/* ----------------------------------------------------------------------------
   HÀM: veChanTrang(laAdmin)
   Nhiệm vụ: Tạo chân trang thống nhất; ẩn liên kết quản trị với khách xem và
             đặt 1 nút kín đáo "Quản trị nội dung" ở dòng cuối.
   ---------------------------------------------------------------------------- */
function veChanTrang(laAdmin) {
  var vungFooter = document.getElementById("footer-chung");
  if (!vungFooter) return;

  var cauHinh = window.SITE_CONFIG || {};

  var htmlCotPhai = laAdmin
    ? '<li><a href="qr-links.html">Quản lý 2 Mã QR chính (Trang chủ &amp; SP)</a></li>' +
      '<li><a href="qr-studio.html">Xưởng tạo &amp; in tem mã QR từng sản phẩm</a></li>' +
      '<li><a href="media-manager.html">Thêm / Quản lý ảnh tư liệu</a></li>' +
      '<li><a href="about.html">Giới thiệu dự án KHKT</a></li>'
    : '<li><a href="about.html">Giới thiệu dự án KHKT</a></li>' +
      '<li><a href="crafts.html?nghe=dua-tre-luong">Nghề làm đũa tre, luồng</a></li>' +
      '<li><a href="crafts.html?nghe=dan-lat">Nghề đan lát truyền thống</a></li>';

  var nutQuanTri = laAdmin
    ? '<button type="button" class="footer-admin-btn" onclick="thoatCheDoQuanTri()">👁️ Thoát chế độ Quản trị</button>'
    : '<button type="button" class="footer-admin-btn" onclick="moCheDoQuanTri()">🔐 Quản trị nội dung</button>';

  vungFooter.innerHTML =
    '<div class="container">' +
    '<div class="footer-grid">' +
    "<div>" +
    "<h3>" + escapeHtml(cauHinh.tenDuAn || "Bản đồ ký ức quê hương") + "</h3>" +
    "<p style='font-size:14px; margin-bottom:10px;'>" + escapeHtml(cauHinh.phuDeDuAn || "") + "</p>" +
    "<p style='font-size:13.5px; color:#f3c89c;'>Đơn vị: " +
    escapeHtml(cauHinh.donViThucHien || "Trường Tiểu học và THCS Nam Động") + " – " +
    escapeHtml(cauHinh.diaPhuong || "Xã Thiên Phủ") + "</p>" +
    "</div>" +
    "<div>" +
    "<h4>Khám phá nhanh</h4>" +
    '<ul class="footer-links">' +
    '<li><a href="index.html">Trang chủ</a></li>' +
    '<li><a href="map.html">Bản đồ điểm nghề truyền thống</a></li>' +
    '<li><a href="crafts.html">Kho tri thức 2 nhóm nghề</a></li>' +
    '<li><a href="products.html">Trưng bày sản phẩm thủ công</a></li>' +
    "</ul>" +
    "</div>" +
    "<div>" +
    "<h4>" + (laAdmin ? "Công cụ quản trị" : "Thông tin dự án") + "</h4>" +
    '<ul class="footer-links">' + htmlCotPhai + "</ul>" +
    "</div>" +
    "</div>" +
    '<div class="footer-bottom">' +
    "<span>© " + escapeHtml(cauHinh.namThucHien || "2026") + " Nhóm nghiên cứu KHKT – " + escapeHtml(cauHinh.donViThucHien || "") + "</span>" +
    nutQuanTri +
    "</div>" +
    "</div>";
}

/* ============================================================================
   PHẦN 3: XỬ LÝ KHO ẢNH, KHUNG CHỜ ẢNH & KHUNG PHÁT VIDEO DÙNG CHUNG
   ============================================================================ */

/* ----------------------------------------------------------------------------
   HÀM: taiKhoAnhNguoiDung()
   Nhiệm vụ: Đọc tất cả ảnh đã lưu trong trình duyệt (MediaStore) vào bộ nhớ đệm.
   ---------------------------------------------------------------------------- */
function taiKhoAnhNguoiDung() {
  if (!window.MediaStore) return Promise.resolve([]);
  return window.MediaStore.layTatCaAnh().then(function (danhSach) {
    window.ANH_NGUOI_DUNG = danhSach || [];
    return window.ANH_NGUOI_DUNG;
  });
}

/* ----------------------------------------------------------------------------
   HÀM: layTatCaAnhCuaMuc(targetKey, danhSachMacDinh)
   Nhiệm vụ: Gộp ảnh cố định trong tệp data/*.js với ảnh thêm mới (nếu có).
   ---------------------------------------------------------------------------- */
function layTatCaAnhCuaMuc(targetKey, danhSachMacDinh) {
  var ketQua = [];

  if (typeof danhSachMacDinh === "string" && danhSachMacDinh.trim() !== "") {
    ketQua.push({ url: danhSachMacDinh.trim(), caption: "" });
  } else if (Array.isArray(danhSachMacDinh)) {
    danhSachMacDinh.forEach(function (muc) {
      if (typeof muc === "string" && muc.trim() !== "") {
        ketQua.push({ url: muc.trim(), caption: "" });
      } else if (muc && muc.url) {
        ketQua.push({ url: muc.url, caption: muc.caption || "" });
      }
    });
  }

  window.ANH_NGUOI_DUNG.forEach(function (anh) {
    if (anh.targetKey === targetKey) {
      ketQua.push({ id: anh.id, url: anh.url, caption: anh.caption || "", laAnhNguoiDung: true });
    }
  });

  return ketQua;
}

/* ----------------------------------------------------------------------------
   HÀM: taoKhungChoAnh(tieuDe, goiYAdmin, targetKey)
   Nhiệm vụ: Hiển thị khung chờ gọn đẹp khi mục đó chưa có ảnh thật.
             - Bản Người dùng cuối: Hiện gọn gàng, KHÔNG hiện nút thêm ảnh.
             - Bản Quản trị: Hiện thêm gợi ý & nút dẫn tới đúng mục trong Quản lý ảnh.
   ---------------------------------------------------------------------------- */
function taoKhungChoAnh(tieuDe, goiYAdmin, targetKey) {
  var laAdmin = laCheDoQuanTri();
  var goiY = laAdmin
    ? (goiYAdmin || "Bấm nút bên dưới để bổ sung ảnh thực tế.")
    : "Hình ảnh tư liệu thực tế đang được nhóm nghiên cứu cập nhật.";

  var nutThem = "";
  if (laAdmin && targetKey) {
    nutThem =
      '<a class="btn btn-soft btn-sm" href="media-manager.html?target=' +
      encodeURIComponent(targetKey) +
      '">➕ Thêm ảnh cho mục này</a>';
  }

  return (
    '<div class="photo-placeholder">' +
    '<div class="placeholder-icon">📷</div>' +
    '<div class="placeholder-title">' + escapeHtml(tieuDe || "Đang cập nhật hình ảnh") + "</div>" +
    '<div class="placeholder-hint">' + escapeHtml(goiY) + "</div>" +
    nutThem +
    "</div>"
  );
}

/* ----------------------------------------------------------------------------
   HÀM: chuyenLinkYoutubeSangEmbed(duongDan)
   Nhiệm vụ: Đổi mọi dạng link YouTube (watch?v=..., youtu.be/..., shorts/...)
             sang đường dẫn nhúng chuẩn để phát được trong <iframe>.
   ---------------------------------------------------------------------------- */
function chuyenLinkYoutubeSangEmbed(duongDan) {
  if (!duongDan) return "";
  var link = duongDan.trim();
  if (link.indexOf("youtube.com/embed/") !== -1) return link;

  var khop =
    link.match(/[?&]v=([a-zA-Z0-9_-]{6,})/) ||
    link.match(/(?:youtu\.be\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{6,})/);

  return khop ? "https://www.youtube.com/embed/" + khop[1] : "";
}

/* ----------------------------------------------------------------------------
   HÀM: taoKhungVideo(duongDan, tieuDe, moTaCho, nutAdminHtml)
   Nhiệm vụ: Hàm dùng chung vẽ video cho cả Trang chủ và Trang Tri thức nghề:
             - Link YouTube -> phát bằng <iframe>
             - Tệp .mp4/.webm -> phát bằng <video controls>
             - Để trống -> hiện khung chờ đẹp (chỉ hiện nút thử link khi là Admin)
   ---------------------------------------------------------------------------- */
function taoKhungVideo(duongDan, tieuDe, moTaCho, nutAdminHtml) {
  var link = (duongDan || "").trim();

  if (link === "") {
    return (
      '<div class="video-placeholder">' +
      '<div class="video-play-badge">▶</div>' +
      '<strong style="font-size:16px; color:var(--mau-chu-chinh);">' +
      escapeHtml(tieuDe || "Video tư liệu đang được cập nhật") +
      "</strong>" +
      '<p style="font-size:13.5px; max-width:420px;">' +
      escapeHtml(moTaCho || "Thước phim thực tế về nghề truyền thống Nam Động – Thiên Phủ sẽ sớm được đăng tải tại đây.") +
      "</p>" +
      (laCheDoQuanTri() && nutAdminHtml ? nutAdminHtml : "") +
      "</div>"
    );
  }

  var linkYoutubeEmbed = chuyenLinkYoutubeSangEmbed(link);
  if (linkYoutubeEmbed !== "") {
    return (
      '<div class="video-box">' +
      '<iframe src="' + escapeHtml(linkYoutubeEmbed) + '" title="' + escapeHtml(tieuDe || "Video") + '" ' +
      'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>' +
      "</div>"
    );
  }

  return (
    '<div class="video-box">' +
    '<video controls preload="metadata">' +
    '<source src="' + escapeHtml(link) + '" type="video/mp4">' +
    "Trình duyệt của bạn không hỗ trợ phát video trực tiếp." +
    "</video>" +
    "</div>"
  );
}

/* ============================================================================
   PHẦN 4: TRA CỨU DỮ LIỆU, TẢI QR, PHÓNG TO ẢNH (LIGHTBOX) & THÔNG BÁO
   ============================================================================ */

function timTheoId(danhSach, maId) {
  var ds = danhSach || [];
  for (var i = 0; i < ds.length; i++) {
    if (ds[i].id === maId) return ds[i];
  }
  return null;
}

function timNgheTheoId(craftId) { return timTheoId(window.DATA_CRAFTS, craftId); }
function timNgheNhanTheoId(artisanId) { return timTheoId(window.DATA_ARTISANS, artisanId); }
function timSanPhamTheoId(productId) { return timTheoId(window.DATA_PRODUCTS, productId); }

function layThamSoUrl(tenThamSo) {
  return new URLSearchParams(window.location.search).get(tenThamSo);
}

// Bảo vệ chuỗi văn bản khỏi ký tự HTML đặc biệt
function escapeHtml(chuoi) {
  if (chuoi === null || chuoi === undefined) return "";
  return String(chuoi)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Tạo thẻ nhãn màu đồng bộ cho 2 nhóm nghề
function taoNhanNghe(craftId) {
  var nghe = timNgheTheoId(craftId);
  if (!nghe) return "";
  var lopMau = craftId === "dua-tre-luong" ? "badge-dua" : "badge-dan-lat";
  return '<span class="badge ' + lopMau + '">' + nghe.bieuTuong + " " + escapeHtml(nghe.tenNgan) + "</span>";
}

/* ----------------------------------------------------------------------------
   HÀM: taiAnhQrTuKhung(idKhung, tenTep)
   Nhiệm vụ: Hàm dùng chung lưu ảnh mã QR thành tệp PNG (dùng ở cả Trang chi
             tiết sản phẩm và Xưởng mã QR, tránh viết lặp code).
   ---------------------------------------------------------------------------- */
function taiAnhQrTuKhung(idKhung, tenTep) {
  var khung = document.getElementById(idKhung);
  if (!khung) return;

  var canvas = khung.querySelector("canvas");
  var img = khung.querySelector("img");
  var duLieuAnh = canvas ? canvas.toDataURL("image/png") : img ? img.src : "";

  if (!duLieuAnh) {
    hienThongBao("Không tìm thấy hình mã QR để tải.");
    return;
  }

  var linkTai = document.createElement("a");
  linkTai.href = duLieuAnh;
  linkTai.download = tenTep || "Ma_QR.png";
  linkTai.click();
  hienThongBao("Đã tải ảnh mã QR về máy!");
}

// Tạo khung phóng to ảnh (Lightbox) và khung thông báo nổi (Toast)
function khoiTaoTienIchChung() {
  if (!document.getElementById("hop-phong-to")) {
    var hop = document.createElement("div");
    hop.id = "hop-phong-to";
    hop.className = "lightbox-overlay";
    hop.innerHTML =
      '<button class="lightbox-close" id="nut-dong-phong-to" aria-label="Đóng ảnh">×</button>' +
      '<div class="lightbox-content">' +
      '<img id="anh-phong-to" src="" alt="Xem phóng to">' +
      '<div id="chu-thich-phong-to" class="lightbox-caption"></div>' +
      "</div>";
    document.body.appendChild(hop);

    document.getElementById("nut-dong-phong-to").addEventListener("click", dongPhongToAnh);
    hop.addEventListener("click", function (e) {
      if (e.target === hop) dongPhongToAnh();
    });
  }

  if (!document.getElementById("thong-bao-noi")) {
    var toast = document.createElement("div");
    toast.id = "thong-bao-noi";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
}

function moPhongToAnh(urlAnh, chuThich) {
  khoiTaoTienIchChung();
  document.getElementById("anh-phong-to").src = urlAnh;
  document.getElementById("chu-thich-phong-to").textContent = chuThich || "";
  document.getElementById("hop-phong-to").classList.add("open");
}

function moPhongToTuAnh(theImg) {
  if (!theImg) return;
  var url = theImg.tagName === "IMG" ? theImg.src : (theImg.querySelector("img") ? theImg.querySelector("img").src : "");
  var chuThich = theImg.getAttribute("data-caption") || theImg.alt || "";
  if (url) moPhongToAnh(url, chuThich);
}

function dongPhongToAnh() {
  var hop = document.getElementById("hop-phong-to");
  if (hop) hop.classList.remove("open");
}

var boHenGioThongBao = null;
function hienThongBao(noiDung) {
  khoiTaoTienIchChung();
  var toast = document.getElementById("thong-bao-noi");
  toast.textContent = noiDung;
  toast.classList.add("show");
  clearTimeout(boHenGioThongBao);
  boHenGioThongBao = setTimeout(function () {
    toast.classList.remove("show");
  }, 3000);
}
