/* ============================================================================
   TỆP: js/product-detail.js
   NHIỆM VỤ: Hiển thị trang chi tiết & truy xuất nguồn gốc sản phẩm (đích đến
             khi người dùng quét mã QR dán trên sản phẩm thực tế):
             - Đọc mã sản phẩm ?id=... từ đường dẫn URL.
             - Hiển thị bộ sưu tập ảnh, thông số, câu chuyện sản phẩm.
             - Hiển thị khối Truy xuất nguồn gốc (nghệ nhân + bản đồ mini).
             - Tự sinh mã QR của đúng sản phẩm này và cho phép tải ảnh QR.
   ============================================================================ */

var danhSachAnhHienTai = [];

/* ----------------------------------------------------------------------------
   HÀM 1: khoiTaoTrangChiTiet()
   Nhiệm vụ: Tìm đúng sản phẩm theo ?id=... trên URL và hiển thị toàn bộ thông tin.
   ---------------------------------------------------------------------------- */
function khoiTaoTrangChiTiet() {
  veThanhDieuHuong("products");
  veChanTrang();
  khoiTaoTienIchChung();

  // Lấy mã sản phẩm trên URL; nếu không truyền thì mặc định mở sản phẩm đầu tiên
  var maSp = layThamSoUrl("id");
  var sanPham = maSp ? timSanPhamTheoId(maSp) : (window.DATA_PRODUCTS || [])[0];

  var vung = document.getElementById("vung-chi-tiet-san-pham");
  if (!sanPham) {
    vung.innerHTML =
      '<div class="info-panel" style="text-align:center;">' +
      "<h2>Không tìm thấy sản phẩm</h2>" +
      '<p style="margin:10px 0 18px; color:var(--mau-chu-phu);">Mã sản phẩm bạn truy cập không tồn tại hoặc đã thay đổi.</p>' +
      '<a class="btn btn-primary" href="products.html">Xem danh sách sản phẩm</a>' +
      "</div>";
    return;
  }

  document.title = sanPham.tenSanPham + " – Bản đồ ký ức quê hương";

  taiKhoAnhNguoiDung().then(function () {
    veNoiDungChiTiet(sanPham);
  });
}

/* ----------------------------------------------------------------------------
   HÀM 2: veNoiDungChiTiet(sp)
   Nhiệm vụ: Dựng đầy đủ giao diện sản phẩm, câu chuyện, truy xuất nguồn gốc & QR.
   ---------------------------------------------------------------------------- */
function veNoiDungChiTiet(sp) {
  var nghe = timNgheTheoId(sp.craftId);
  var ngheNhan = timNgheNhanTheoId(sp.artisanId);
  var khoaAnhSp = "product:" + sp.id;
  danhSachAnhHienTai = layTatCaAnhCuaMuc(khoaAnhSp, sp.images);

  // 1. Tạo khung ảnh chính và các ảnh thu nhỏ bên dưới
  var htmlBoSuuTap = "";
  if (danhSachAnhHienTai.length > 0) {
    var anhDau = danhSachAnhHienTai[0];
    htmlBoSuuTap +=
      '<div class="gallery-main" id="khung-anh-chinh" onclick="phongToAnhChinh()">' +
      '<img id="anh-san-pham-chinh" src="' + anhDau.url + '" alt="' + escapeHtml(sp.tenSanPham) + '">' +
      "</div>";

    if (danhSachAnhHienTai.length > 1) {
      htmlBoSuuTap += '<div class="gallery-thumbs">';
      danhSachAnhHienTai.forEach(function (anh, viTri) {
        var lopActive = viTri === 0 ? " active" : "";
        htmlBoSuuTap +=
          '<div class="gallery-thumb' + lopActive + '" onclick="chonAnhThuNho(' + viTri + ', this)">' +
          '<img src="' + anh.url + '" alt="Ảnh ' + (viTri + 1) + '">' +
          "</div>";
      });
      htmlBoSuuTap += "</div>";
    }
  } else {
    htmlBoSuuTap =
      '<div class="gallery-main" style="cursor:default;">' +
      taoKhungChoAnh(sp.tenSanPham, "Chưa có ảnh sản phẩm. Bạn có thể thêm 1 hoặc nhiều ảnh thật của sản phẩm này.", khoaAnhSp) +
      "</div>";
  }

  // 2. Tạo khối ảnh nghệ nhân trong phần truy xuất nguồn gốc
  var htmlAnhNgheNhan = "";
  if (ngheNhan) {
    var dsAnhNgheNhan = layTatCaAnhCuaMuc("artisan:" + ngheNhan.id, ngheNhan.anhDaiDien);
    if (dsAnhNgheNhan.length > 0) {
      htmlAnhNgheNhan =
        '<img src="' +
        dsAnhNgheNhan[dsAnhNgheNhan.length - 1].url +
        '" alt="' +
        escapeHtml(ngheNhan.tenNgheNhan) +
        '" style="width:72px; height:72px; border-radius:50%; object-fit:cover; border:2px solid var(--mau-chu-dao); flex-shrink:0;">';
    } else {
      htmlAnhNgheNhan =
        '<div style="width:72px; height:72px; border-radius:50%; background:var(--mau-chu-dao-nhat); display:grid; place-items:center; font-size:28px; flex-shrink:0;">👤</div>';
    }
  }

  // 3. Ghép toàn bộ HTML lên màn hình
  document.getElementById("vung-chi-tiet-san-pham").innerHTML =
    '<div class="detail-grid">' +
    // Cột trái: Bộ sưu tập ảnh
    "<div>" +
    htmlBoSuuTap +
    '<div style="margin-top:12px;">' +
    '<a class="btn btn-soft btn-sm" href="media-manager.html?target=' + encodeURIComponent(khoaAnhSp) + '">📷 Thêm / Quản lý ảnh sản phẩm này</a>' +
    "</div>" +
    "</div>" +

    // Cột phải: Thông tin sản phẩm & Mã QR
    '<div class="info-panel">' +
    taoNhanNghe(sp.craftId) +
    '<h1 style="font-size:28px; margin:10px 0 8px;">' + escapeHtml(sp.tenSanPham) + "</h1>" +
    '<div style="font-size:20px; font-weight:700; color:var(--mau-diem-nhan-dam); margin-bottom:10px;">Giá tham khảo: ' +
    escapeHtml(sp.giaThamKhao) +
    "</div>" +
    '<p style="color:var(--mau-chu-phu);">' + escapeHtml(sp.moTaNgan) + "</p>" +

    '<ul class="spec-list">' +
    "<li><span>Nhóm nghề</span><strong>" + escapeHtml(nghe ? nghe.tenNghe : "") + "</strong></li>" +
    "<li><span>Chất liệu</span><strong>" + escapeHtml(sp.chatLieu) + "</strong></li>" +
    "<li><span>Kích thước / Đặc điểm</span><strong>" + escapeHtml(sp.kichThuoc) + "</strong></li>" +
    "<li><span>Công dụng</span><strong>" + escapeHtml(sp.congDung) + "</strong></li>" +
    "<li><span>Bảo quản</span><strong>" + escapeHtml(sp.baoQuan) + "</strong></li>" +
    "</ul>" +

    '<div class="notice-box">' +
    "<strong>📖 Câu chuyện sản phẩm:</strong><br>" +
    escapeHtml(sp.cauChuyenSanPham) +
    "</div>" +

    // Khối mã QR của riêng sản phẩm này
    '<div class="qr-inline-box">' +
    '<div id="ma-qr-san-pham" class="qr-canvas-holder"></div>' +
    '<div style="flex:1; min-width:180px;">' +
    '<strong style="display:block; margin-bottom:4px;">Mã QR truy xuất sản phẩm này</strong>' +
    '<p style="font-size:13px; color:var(--mau-chu-phu); margin-bottom:10px;">In mã này dán lên sản phẩm thật để người xem quét bằng điện thoại.</p>' +
    '<div style="display:flex; flex-wrap:wrap; gap:8px;">' +
    '<button type="button" class="btn btn-primary btn-sm" onclick="taiAnhQrSanPham(\'' + escapeHtml(sp.id) + '\')">⬇️ Tải ảnh QR</button>' +
    '<a class="btn btn-outline btn-sm" href="qr-studio.html">🖨️ Mở xưởng in tem A4</a>' +
    "</div>" +
    "</div>" +
    "</div>" +
    "</div>" +
    "</div>" +

    // Khối truy xuất nguồn gốc & Bản đồ mini
    (ngheNhan
      ? '<section class="traceability-box">' +
        '<span class="section-kicker">Hộ chiếu số của sản phẩm</span>' +
        '<h2 style="margin-bottom:14px;">Truy xuất nguồn gốc &amp; Người làm nghề</h2>' +
        '<div class="grid-2" style="align-items:start;">' +
        "<div>" +
        '<div style="display:flex; gap:14px; align-items:center; margin-bottom:12px;">' +
        htmlAnhNgheNhan +
        "<div>" +
        '<h3 style="font-size:20px;">' + escapeHtml(ngheNhan.tenNgheNhan) + "</h3>" +
        '<div style="font-size:13.5px; color:var(--mau-chu-phu);">📍 ' + escapeHtml(ngheNhan.thonBan) + "</div>" +
        '<div style="font-size:13px; color:var(--mau-chu-dao);">⭐ ' + escapeHtml(ngheNhan.kinhNghiem) + "</div>" +
        "</div>" +
        "</div>" +
        '<p style="margin-bottom:14px;">' + escapeHtml(ngheNhan.cauChuyen) + "</p>" +
        '<p style="font-size:13.5px; color:var(--mau-chu-phu); margin-bottom:16px;">📞 Liên hệ hộ sản xuất: <strong>' +
        escapeHtml(ngheNhan.soDienThoai) +
        "</strong></p>" +
        '<div style="display:flex; flex-wrap:wrap; gap:10px;">' +
        '<a class="btn btn-primary btn-sm" href="map.html?ho=' + encodeURIComponent(ngheNhan.id) + '">🗺️ Xem trên bản đồ lớn</a>' +
        '<a class="btn btn-outline btn-sm" href="crafts.html?nghe=' + encodeURIComponent(sp.craftId) + '">🎋 Xem quy trình làm ra sản phẩm</a>' +
        "</div>" +
        "</div>" +
        "<div>" +
        '<div style="font-size:13px; color:var(--mau-chu-phu);">Vị trí cơ sở sản xuất tại xã Thiên Phủ:</div>' +
        '<div id="ban-do-mini"></div>' +
        "</div>" +
        "</div>" +
        "</section>"
      : "");

  // 4. Vẽ mã QR trỏ đúng vào trang hiện tại
  taoMaQrChoTrang();

  // 5. Vẽ bản đồ mini Leaflet nếu có thông tin hộ sản xuất
  if (ngheNhan && window.L) {
    veBanDoMini(ngheNhan);
  }
}

/* ----------------------------------------------------------------------------
   HÀM 3: chonAnhThuNho(viTri, theBam) & phongToAnhChinh()
   Nhiệm vụ: Đổi ảnh chính khi người dùng bấm ảnh thu nhỏ, và phóng to khi bấm ảnh chính.
   ---------------------------------------------------------------------------- */
function chonAnhThuNho(viTri, theBam) {
  var anhChon = danhSachAnhHienTai[viTri];
  if (!anhChon) return;

  var theAnhChinh = document.getElementById("anh-san-pham-chinh");
  if (theAnhChinh) theAnhChinh.src = anhChon.url;

  document.querySelectorAll(".gallery-thumb").forEach(function (t) {
    t.classList.remove("active");
  });
  if (theBam) theBam.classList.add("active");
}

function phongToAnhChinh() {
  var theAnhChinh = document.getElementById("anh-san-pham-chinh");
  if (theAnhChinh && theAnhChinh.src) {
    moPhongToAnh(theAnhChinh.src, document.title);
  }
}

/* ----------------------------------------------------------------------------
   HÀM 4: taoMaQrChoTrang() & taiAnhQrSanPham(maSp)
   Nhiệm vụ: Sinh mã QR từ địa chỉ trang hiện tại và hỗ trợ tải về dạng PNG.
   ---------------------------------------------------------------------------- */
function taoMaQrChoTrang() {
  var khungQr = document.getElementById("ma-qr-san-pham");
  if (!khungQr || !window.QRCode) return;

  khungQr.innerHTML = "";
  new QRCode(khungQr, {
    text: window.location.href,
    width: 120,
    height: 120,
    colorDark: "#1f412b",
    colorLight: "#ffffff"
  });
}

function taiAnhQrSanPham(maSp) {
  var canvas = document.querySelector("#ma-qr-san-pham canvas");
  var img = document.querySelector("#ma-qr-san-pham img");
  var duLieuAnh = canvas ? canvas.toDataURL("image/png") : img ? img.src : "";

  if (!duLieuAnh) {
    hienThongBao("Không thể tạo tệp ảnh QR.");
    return;
  }

  var linkTai = document.createElement("a");
  linkTai.href = duLieuAnh;
  linkTai.download = "QR_" + maSp + ".png";
  linkTai.click();
  hienThongBao("Đã tải ảnh mã QR về máy!");
}

/* ----------------------------------------------------------------------------
   HÀM 5: veBanDoMini(ho)
   Nhiệm vụ: Vẽ bản đồ thu nhỏ ngay trong khối Truy xuất nguồn gốc.
   ---------------------------------------------------------------------------- */
function veBanDoMini(ho) {
  var banDoNho = L.map("ban-do-mini", { scrollWheelZoom: false }).setView([ho.lat, ho.lng], 15);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "© OpenStreetMap"
  }).addTo(banDoNho);

  L.marker([ho.lat, ho.lng])
    .addTo(banDoNho)
    .bindPopup("<strong>" + escapeHtml(ho.tenNgheNhan) + "</strong><br>" + escapeHtml(ho.thonBan))
    .openPopup();
}

document.addEventListener("DOMContentLoaded", khoiTaoTrangChiTiet);
