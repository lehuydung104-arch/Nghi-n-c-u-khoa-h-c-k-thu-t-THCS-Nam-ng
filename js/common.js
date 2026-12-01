/* ============================================================================
   TỆP: js/common.js
   NHIỆM VỤ: Chứa các hàm dùng chung cho tất cả các trang HTML:
             - Vẽ thanh điều hướng (máy tính & điện thoại) và chân trang.
             - Tra cứu dữ liệu nghề, nghệ nhân, sản phẩm theo mã (id).
             - Gộp ảnh mặc định trong code với ảnh người dùng mới thêm.
             - Tạo khung chờ ảnh đẹp khi chưa có ảnh.
             - Mở hộp xem phóng to ảnh (Lightbox) và thông báo nổi (Toast).
   ============================================================================ */

// Bộ nhớ đệm lưu ảnh người dùng đã thêm sau khi tải xong từ MediaStore
window.ANH_NGUOI_DUNG = [];

/* ----------------------------------------------------------------------------
   HÀM 1: taiKhoAnhNguoiDung()
   Nhiệm vụ: Đọc tất cả ảnh đã thêm trong trình duyệt rồi lưu vào ANH_NGUOI_DUNG
             để các trang dùng ngay mà không phải gọi nhiều lần.
   ---------------------------------------------------------------------------- */
function taiKhoAnhNguoiDung() {
  if (!window.MediaStore) {
    return Promise.resolve([]);
  }
  return window.MediaStore.layTatCaAnh().then(function (danhSach) {
    window.ANH_NGUOI_DUNG = danhSach || [];
    return window.ANH_NGUOI_DUNG;
  });
}

/* ----------------------------------------------------------------------------
   HÀM 2: layTatCaAnhCuaMuc(targetKey, danhSachMacDinh)
   Nhiệm vụ: Kết hợp danh sách ảnh có sẵn trong tệp data/*.js với các ảnh
             người dùng thêm mới tại trang "Quản lý ảnh".
   Đầu vào:
     - targetKey: Mã mục ảnh (VD: "step:dua-b1", "product:sp-dua-01", "site:hero")
     - danhSachMacDinh: Mảng ảnh hoặc chuỗi 1 đường dẫn ảnh có sẵn trong file data
   Kết quả: Mảng các đối tượng dạng { url: "...", caption: "..." }
   ---------------------------------------------------------------------------- */
function layTatCaAnhCuaMuc(targetKey, danhSachMacDinh) {
  var ketQua = [];

  // Bước 1: Đưa ảnh mặc định từ file data/*.js vào trước (nếu có)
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

  // Bước 2: Nối thêm các ảnh người dùng đã thêm trên giao diện Web
  window.ANH_NGUOI_DUNG.forEach(function (anh) {
    if (anh.targetKey === targetKey) {
      ketQua.push({
        id: anh.id,
        url: anh.url,
        caption: anh.caption || "",
        laAnhNguoiDung: true
      });
    }
  });

  return ketQua;
}

/* ----------------------------------------------------------------------------
   HÀM 3: taoKhungChoAnh(tieuDe, goiY, targetKey)
   Nhiệm vụ: Tạo mã HTML của khung chờ ảnh khi mục đó chưa có hình ảnh.
             Có nút dẫn thẳng tới đúng mục trong trang "Quản lý ảnh".
   ---------------------------------------------------------------------------- */
function taoKhungChoAnh(tieuDe, goiY, targetKey) {
  var nutThem = "";
  if (targetKey) {
    nutThem =
      '<a class="btn btn-soft btn-sm" href="media-manager.html?target=' +
      encodeURIComponent(targetKey) +
      '">➕ Thêm ảnh cho mục này</a>';
  }

  return (
    '<div class="photo-placeholder">' +
    '<div class="placeholder-icon">📷</div>' +
    '<div class="placeholder-title">' + escapeHtml(tieuDe || "Đang cập nhật hình ảnh") + "</div>" +
    '<div class="placeholder-hint">' +
    escapeHtml(goiY || "Bạn có thể bổ sung ảnh thực tế sau tại mục Quản lý ảnh.") +
    "</div>" +
    nutThem +
    "</div>"
  );
}

/* ----------------------------------------------------------------------------
   HÀM 4: veThanhDieuHuong(trangHienTai)
   Nhiệm vụ: Tự động chèn thanh menu trên cùng (máy tính) và thanh điều hướng
             dưới đáy (điện thoại) để cả 7 trang dùng chung 1 thanh menu.
   Đầu vào: trangHienTai ("index", "map", "crafts", "products", "qr", "media", "about")
   ---------------------------------------------------------------------------- */
function veThanhDieuHuong(trangHienTai) {
  var vungHeader = document.getElementById("header-chung");
  var vungMobile = document.getElementById("mobile-nav-chung");
  var cauHinh = window.SITE_CONFIG || {};

  // Danh sách các trang trên menu máy tính
  var danhSachMenu = [
    { id: "index", ten: "Trang chủ", link: "index.html" },
    { id: "map", ten: "Bản đồ số", link: "map.html" },
    { id: "crafts", ten: "Tri thức nghề", link: "crafts.html" },
    { id: "products", ten: "Sản phẩm", link: "products.html" },
    { id: "qr", ten: "Xưởng mã QR", link: "qr-studio.html" },
    { id: "media", ten: "Thêm ảnh", link: "media-manager.html" },
    { id: "about", ten: "Giới thiệu", link: "about.html" }
  ];

  // Vẽ Header máy tính
  if (vungHeader) {
    var htmlLink = "";
    danhSachMenu.forEach(function (muc) {
      var lopActive = muc.id === trangHienTai ? " active" : "";
      htmlLink += '<a class="' + lopActive.trim() + '" href="' + muc.link + '">' + muc.ten + "</a>";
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
      '<nav class="desktop-nav" aria-label="Điều hướng chính">' +
      htmlLink +
      "</nav>" +
      "</div>";
  }

  // Vẽ thanh điều hướng dưới đáy cho điện thoại (5 mục hay dùng nhất)
  if (vungMobile) {
    var menuDiDong = [
      { id: "index", icon: "🏠", ten: "Trang chủ", link: "index.html" },
      { id: "map", icon: "🗺️", ten: "Bản đồ", link: "map.html" },
      { id: "crafts", icon: "🎋", ten: "Nghề", link: "crafts.html" },
      { id: "products", icon: "🧺", ten: "Sản phẩm", link: "products.html" },
      { id: "media", icon: "📷", ten: "Thêm ảnh", link: "media-manager.html" }
    ];

    var htmlDiDong = "";
    menuDiDong.forEach(function (muc) {
      var lopActive = muc.id === trangHienTai ? "active" : "";
      htmlDiDong +=
        '<a class="' + lopActive + '" href="' + muc.link + '">' +
        '<span class="nav-ic">' + muc.icon + "</span>" +
        "<span>" + muc.ten + "</span>" +
        "</a>";
    });
    vungMobile.innerHTML = htmlDiDong;
  }
}

/* ----------------------------------------------------------------------------
   HÀM 5: veChanTrang()
   Nhiệm vụ: Tự động tạo chân trang (Footer) thống nhất cho tất cả các trang.
   ---------------------------------------------------------------------------- */
function veChanTrang() {
  var vungFooter = document.getElementById("footer-chung");
  if (!vungFooter) return;

  var cauHinh = window.SITE_CONFIG || {};

  vungFooter.innerHTML =
    '<div class="container">' +
    '<div class="footer-grid">' +
    "<div>" +
    "<h3>" + escapeHtml(cauHinh.tenDuAn || "Bản đồ ký ức quê hương") + "</h3>" +
    "<p style='font-size:14px; margin-bottom:10px;'>" +
    escapeHtml(cauHinh.phuDeDuAn || "") +
    "</p>" +
    "<p style='font-size:13.5px; color:#f3c89c;'>Đơn vị: " +
    escapeHtml(cauHinh.donViThucHien || "Trường Tiểu học và THCS Nam Động") +
    " – " +
    escapeHtml(cauHinh.diaPhuong || "Xã Thiên Phủ") +
    "</p>" +
    "</div>" +
    "<div>" +
    "<h4>Khám phá nhanh</h4>" +
    '<ul class="footer-links">' +
    '<li><a href="map.html">Bản đồ điểm nghề truyền thống</a></li>' +
    '<li><a href="crafts.html">Kho tri thức 2 nhóm nghề</a></li>' +
    '<li><a href="products.html">Trưng bày sản phẩm thủ công</a></li>' +
    '<li><a href="qr-studio.html">Xưởng tạo &amp; in tem mã QR</a></li>' +
    "</ul>" +
    "</div>" +
    "<div>" +
    "<h4>Quản lý &amp; Phát triển</h4>" +
    '<ul class="footer-links">' +
    '<li><a href="media-manager.html">Thêm / Quản lý ảnh tư liệu</a></li>' +
    '<li><a href="about.html">Giới thiệu dự án KHKT</a></li>' +
    "<li style='opacity:0.8;'>Phiên bản: " + escapeHtml(cauHinh.phienBan || "v1.0.0") + "</li>" +
    "</ul>" +
    "</div>" +
    "</div>" +
    '<div class="footer-bottom">' +
    "<span>© " + escapeHtml(cauHinh.namThucHien || "2026") + " Nhóm nghiên cứu KHKT – " + escapeHtml(cauHinh.donViThucHien || "") + "</span>" +
    "<span>Nền tảng quảng bá &amp; số hóa tri thức nghề truyền thống</span>" +
    "</div>" +
    "</div>";
}

/* ----------------------------------------------------------------------------
   HÀM 6: Các hàm tra cứu dữ liệu theo mã (id)
   Nhiệm vụ: Giúp các trang tìm nhanh thông tin nghề, nghệ nhân, sản phẩm.
   ---------------------------------------------------------------------------- */
function timNgheTheoId(craftId) {
  var ds = window.DATA_CRAFTS || [];
  for (var i = 0; i < ds.length; i++) {
    if (ds[i].id === craftId) return ds[i];
  }
  return null;
}

function timNgheNhanTheoId(artisanId) {
  var ds = window.DATA_ARTISANS || [];
  for (var i = 0; i < ds.length; i++) {
    if (ds[i].id === artisanId) return ds[i];
  }
  return null;
}

function timSanPhamTheoId(productId) {
  var ds = window.DATA_PRODUCTS || [];
  for (var i = 0; i < ds.length; i++) {
    if (ds[i].id === productId) return ds[i];
  }
  return null;
}

function layThamSoUrl(tenThamSo) {
  var boDocUrl = new URLSearchParams(window.location.search);
  return boDocUrl.get(tenThamSo);
}

/* ----------------------------------------------------------------------------
   HÀM 7: escapeHtml(chuoi)
   Nhiệm vụ: Bảo vệ giao diện không bị vỡ thẻ HTML khi hiển thị chữ người dùng nhập.
   ---------------------------------------------------------------------------- */
function escapeHtml(chuoi) {
  if (chuoi === null || chuoi === undefined) return "";
  return String(chuoi)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* ----------------------------------------------------------------------------
   HÀM 8: taoNhanNghe(craftId)
   Nhiệm vụ: Tạo thẻ nhãn màu xanh (đũa tre) hoặc nâu (đan lát) cho đồng bộ.
   ---------------------------------------------------------------------------- */
function taoNhanNghe(craftId) {
  var nghe = timNgheTheoId(craftId);
  if (!nghe) return "";
  var lopMau = craftId === "dua-tre-luong" ? "badge-dua" : "badge-dan-lat";
  return '<span class="badge ' + lopMau + '">' + nghe.bieuTuong + " " + escapeHtml(nghe.tenNgan) + "</span>";
}

/* ----------------------------------------------------------------------------
   HÀM 9: Hộp xem phóng to ảnh (Lightbox) và Thông báo nổi (Toast)
   Nhiệm vụ: Khi người dùng bấm vào ảnh bất kỳ, ảnh sẽ phóng to rõ nét.
   ---------------------------------------------------------------------------- */
function khoiTaoTienIchChung() {
  // Tạo khung Lightbox nếu trang chưa có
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

    // Đóng khi bấm nút X hoặc bấm ra nền tối bên ngoài
    document.getElementById("nut-dong-phong-to").addEventListener("click", dongPhongToAnh);
    hop.addEventListener("click", function (e) {
      if (e.target === hop) dongPhongToAnh();
    });
  }

  // Tạo khung Toast thông báo nổi nếu chưa có
  if (!document.getElementById("thong-bao-noi")) {
    var toast = document.createElement("div");
    toast.id = "thong-bao-noi";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
}

function moPhongToAnh(urlAnh, chuThich) {
  khoiTaoTienIchChung();
  var hop = document.getElementById("hop-phong-to");
  document.getElementById("anh-phong-to").src = urlAnh;
  document.getElementById("chu-thich-phong-to").textContent = chuThich || "";
  hop.classList.add("open");
}

// Hàm tiện lợi: bấm trực tiếp vào thẻ <img> để phóng to (không cần lặp lại đường dẫn ảnh)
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

function hienThongBao(noiDung) {
  khoiTaoTienIchChung();
  var toast = document.getElementById("thong-bao-noi");
  toast.textContent = noiDung;
  toast.classList.add("show");
  clearTimeout(window._boDemThongBao);
  window._boDemThongBao = setTimeout(function () {
    toast.classList.remove("show");
  }, 3000);
}
