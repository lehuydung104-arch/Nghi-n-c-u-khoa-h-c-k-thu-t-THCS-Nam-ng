/* ============================================================================
   TỆP: js/map.js
   NHIỆM VỤ: Điều khiển trang Bản đồ số tương tác (map.html):
             - Khởi tạo bản đồ Leaflet với 2 lớp (Đường phố & Ảnh vệ tinh).
             - Vẽ các điểm ghim màu theo từng nhóm nghề từ data/artisans.js.
             - Lọc theo nhóm nghề, tìm kiếm và hiển thị chi tiết khi nhấn điểm.
   ============================================================================ */

// Các biến lưu trạng thái hiện tại của trang Bản đồ
var banDo = null;
var lopDiemGhim = null;
var ngheDangLoc = "all";
var tuKhoaTim = "";
var hoDangChonId = null;
var danhSachMarkerTheoId = {};

/* ----------------------------------------------------------------------------
   HÀM 1: khoiTaoTrangBanDo()
   Nhiệm vụ: Chạy khi trang map.html mở lên; dựng menu, nạp kho ảnh và vẽ bản đồ.
   ---------------------------------------------------------------------------- */
function khoiTaoTrangBanDo() {
  veThanhDieuHuong("map");
  veChanTrang();
  khoiTaoTienIchChung();

  taiKhoAnhNguoiDung().then(function () {
    khoiTaoLeaflet();
    ganSuKienBoLoc();
    capNhatDanhSachVaBanDo();

    // Nếu đường dẫn có tham số ?ho=ho-01 thì tự động chọn và phóng tới hộ đó
    var maHoTuUrl = layThamSoUrl("ho");
    if (maHoTuUrl) {
      chonHoNghe(maHoTuUrl, true);
    }
  });
}

/* ----------------------------------------------------------------------------
   HÀM 2: khoiTaoLeaflet()
   Nhiệm vụ: Tạo bản đồ Leaflet tại tâm xã Thiên Phủ và thêm 2 lớp nền:
             1) OpenStreetMap (bản đồ đường phố)
             2) Esri World Imagery (ảnh vệ tinh rất hữu ích ở vùng núi)
   ---------------------------------------------------------------------------- */
function khoiTaoLeaflet() {
  var tam = window.SITE_CONFIG.banDoMacDinh;

  banDo = L.map("ban-do-chinh").setView([tam.lat, tam.lng], tam.zoom);

  // Lớp 1: Bản đồ đường phố (OpenStreetMap)
  var lopDuongPho = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "© OpenStreetMap"
  });

  // Lớp 2: Ảnh vệ tinh thực tế (Esri)
  var lopVeTinh = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
      maxZoom: 19,
      attribution: "© Esri World Imagery"
    }
  );

  // Mặc định bật bản đồ đường phố trước
  lopDuongPho.addTo(banDo);

  // Thêm nút chuyển đổi lớp bản đồ ở góc trên bên phải
  L.control
    .layers(
      {
        "🗺️ Bản đồ đường phố": lopDuongPho,
        "🛰️ Ảnh vệ tinh": lopVeTinh
      },
      null,
      { position: "topright" }
    )
    .addTo(banDo);

  // Tạo nhóm chứa tất cả điểm ghim để dễ xóa và vẽ lại khi lọc
  lopDiemGhim = L.layerGroup().addTo(banDo);
}

/* ----------------------------------------------------------------------------
   HÀM 3: taoBieuTuongGhim(craftId)
   Nhiệm vụ: Tạo điểm ghim hình tròn màu xanh (đũa tre) hoặc nâu (đan lát).
   ---------------------------------------------------------------------------- */
function taoBieuTuongGhim(craftId) {
  var mauNen = craftId === "dua-tre-luong" ? "#2d5a3d" : "#b86b35";
  var iconChu = craftId === "dua-tre-luong" ? "🎋" : "🧺";

  return L.divIcon({
    className: "custom-craft-marker",
    html:
      '<div style="width:36px; height:36px; border-radius:50%; background:' +
      mauNen +
      '; color:#fff; display:flex; align-items:center; justify-content:center; ' +
      'font-size:17px; border:3px solid #fff; box-shadow:0 3px 10px rgba(0,0,0,0.3);">' +
      iconChu +
      "</div>",
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -18]
  });
}

/* ----------------------------------------------------------------------------
   HÀM 4: locDanhSachHoNghe()
   Nhiệm vụ: Lọc danh sách hộ sản xuất theo nhóm nghề và từ khóa người dùng gõ.
   ---------------------------------------------------------------------------- */
function locDanhSachHoNghe() {
  var tatCa = window.DATA_ARTISANS || [];
  var tuKhoaThuong = tuKhoaTim.trim().toLowerCase();

  return tatCa.filter(function (ho) {
    var khopNghe = ngheDangLoc === "all" || ho.craftId === ngheDangLoc;
    var khopTuKhoa =
      tuKhoaThuong === "" ||
      ho.tenNgheNhan.toLowerCase().indexOf(tuKhoaThuong) !== -1 ||
      ho.thonBan.toLowerCase().indexOf(tuKhoaThuong) !== -1 ||
      ho.cauChuyen.toLowerCase().indexOf(tuKhoaThuong) !== -1;

    return khopNghe && khopTuKhoa;
  });
}

/* ----------------------------------------------------------------------------
   HÀM 5: capNhatDanhSachVaBanDo()
   Nhiệm vụ: Vẽ lại các điểm ghim trên bản đồ và danh sách hộ nghề ở cột trái.
   ---------------------------------------------------------------------------- */
function capNhatDanhSachVaBanDo() {
  var dsKetQua = locDanhSachHoNghe();
  var vungDanhSach = document.getElementById("danh-sach-ho-nghe");
  var vungDem = document.getElementById("dem-diem-ban-do");

  // Xóa các ghim cũ trên bản đồ
  lopDiemGhim.clearLayers();
  danhSachMarkerTheoId = {};

  vungDem.textContent = "Đang hiển thị " + dsKetQua.length + " điểm sản xuất";

  if (dsKetQua.length === 0) {
    vungDanhSach.innerHTML =
      '<p style="font-size:14px; color:var(--mau-chu-phu); padding:10px 0;">Không tìm thấy hộ nghề nào phù hợp.</p>';
    return;
  }

  var htmlDanhSach = "";

  dsKetQua.forEach(function (ho) {
    // 1. Vẽ ghim lên bản đồ
    var marker = L.marker([ho.lat, ho.lng], {
      icon: taoBieuTuongGhim(ho.craftId)
    });

    marker.bindPopup(
      "<strong>" +
        escapeHtml(ho.tenNgheNhan) +
        "</strong><br>" +
        '<span style="font-size:12.5px; color:#555;">' +
        escapeHtml(ho.thonBan) +
        "</span><br>" +
        '<button type="button" onclick="chonHoNghe(\'' +
        ho.id +
        '\', false)" style="margin-top:6px; padding:4px 10px; border-radius:999px; border:0; background:#2d5a3d; color:#fff; cursor:pointer; font-size:12px;">Xem chi tiết bên dưới</button>'
    );

    marker.on("click", function () {
      chonHoNghe(ho.id, false);
    });

    marker.addTo(lopDiemGhim);
    danhSachMarkerTheoId[ho.id] = marker;

    // 2. Tạo thẻ hộ nghề ở cột bên trái
    var lopChon = ho.id === hoDangChonId ? " selected" : "";
    htmlDanhSach +=
      '<div class="artisan-item' +
      lopChon +
      '" onclick="chonHoNghe(\'' +
      ho.id +
      '\', true)">' +
      taoNhanNghe(ho.craftId) +
      '<h3 style="font-size:16px; margin-top:6px;">' +
      escapeHtml(ho.tenNgheNhan) +
      "</h3>" +
      '<div style="font-size:13px; color:var(--mau-chu-phu); margin-top:2px;">📍 ' +
      escapeHtml(ho.thonBan) +
      "</div>" +
      "</div>";
  });

  vungDanhSach.innerHTML = htmlDanhSach;
}

/* ----------------------------------------------------------------------------
   HÀM 6: chonHoNghe(artisanId, phongToBanDo)
   Nhiệm vụ: Hiển thị đầy đủ câu chuyện, ảnh và sản phẩm của hộ nghề được chọn.
   ---------------------------------------------------------------------------- */
function chonHoNghe(artisanId, phongToBanDo) {
  var ho = timNgheNhanTheoId(artisanId);
  if (!ho) return;

  hoDangChonId = artisanId;

  // Cập nhật lại viền nổi bật ở danh sách bên trái
  var tatCaThe = document.querySelectorAll(".artisan-item");
  tatCaThe.forEach(function (the) {
    the.classList.remove("selected");
  });

  // Di chuyển bản đồ tới đúng vị trí hộ nghề và mở popup
  var marker = danhSachMarkerTheoId[artisanId];
  if (marker && phongToBanDo) {
    banDo.setView([ho.lat, ho.lng], 16, { animate: true });
    marker.openPopup();
  }

  // Lấy ảnh nghệ nhân/xưởng (nếu có)
  var dsAnh = layTatCaAnhCuaMuc("artisan:" + ho.id, ho.anhDaiDien);
  var phanAnh =
    dsAnh.length > 0
      ? '<img src="' +
        dsAnh[dsAnh.length - 1].url +
        '" alt="' +
        escapeHtml(ho.tenNgheNhan) +
        '" data-caption="' +
        escapeHtml(ho.tenNgheNhan) +
        '" style="width:100%; height:220px; object-fit:cover; border-radius:12px; cursor:zoom-in;" onclick="moPhongToTuAnh(this)">'
      : '<div style="height:220px; border-radius:12px; overflow:hidden;">' +
        taoKhungChoAnh(ho.tenNgheNhan, "Thêm ảnh chân dung nghệ nhân hoặc không gian xưởng.", "artisan:" + ho.id) +
        "</div>";

  // Tìm các sản phẩm do hộ này sản xuất
  var sanPhamCuaHo = (window.DATA_PRODUCTS || []).filter(function (sp) {
    return sp.artisanId === ho.id;
  });

  var htmlSanPham = "";
  if (sanPhamCuaHo.length > 0) {
    htmlSanPham = '<div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:8px;">';
    sanPhamCuaHo.forEach(function (sp) {
      htmlSanPham +=
        '<a class="btn btn-soft btn-sm" href="product-detail.html?id=' +
        encodeURIComponent(sp.id) +
        '">🔎 ' +
        escapeHtml(sp.tenSanPham) +
        "</a>";
    });
    htmlSanPham += "</div>";
  } else {
    htmlSanPham = '<p style="font-size:13.5px; color:var(--mau-chu-phu);">Đang cập nhật sản phẩm của hộ này.</p>';
  }

  // Link mở chỉ đường Google Maps trực tiếp trên điện thoại
  var linkChiDuong = "https://www.google.com/maps/search/?api=1&query=" + ho.lat + "," + ho.lng;

  document.getElementById("chi-tiet-diem-chon").innerHTML =
    '<div class="grid-2" style="align-items:start;">' +
    "<div>" + phanAnh + "</div>" +
    "<div>" +
    taoNhanNghe(ho.craftId) +
    '<h2 style="font-size:22px; margin:8px 0 4px;">' + escapeHtml(ho.tenNgheNhan) + "</h2>" +
    '<p style="font-size:13.5px; color:var(--mau-chu-phu); margin-bottom:10px;">📍 ' +
    escapeHtml(ho.thonBan) + " • " + escapeHtml(ho.kinhNghiem) +
    "</p>" +
    '<p style="margin-bottom:14px;">' + escapeHtml(ho.cauChuyen) + "</p>" +
    '<div style="margin-bottom:14px;"><strong>Sản phẩm tiêu biểu của hộ:</strong>' + htmlSanPham + "</div>" +
    '<div style="display:flex; flex-wrap:wrap; gap:10px;">' +
    '<a class="btn btn-primary btn-sm" href="' + linkChiDuong + '" target="_blank" rel="noopener">🧭 Mở trên Google Maps</a>' +
    '<a class="btn btn-outline btn-sm" href="crafts.html?nghe=' + encodeURIComponent(ho.craftId) + '">📖 Xem quy trình nghề</a>' +
    '<a class="btn btn-soft btn-sm" href="media-manager.html?target=' + encodeURIComponent("artisan:" + ho.id) + '">📷 Thêm ảnh hộ này</a>' +
    "</div>" +
    "</div>" +
    "</div>";
}

/* ----------------------------------------------------------------------------
   HÀM 7: ganSuKienBoLoc()
   Nhiệm vụ: Lắng nghe người dùng gõ ô tìm kiếm, bấm nút lọc và nút về tâm xã.
   ---------------------------------------------------------------------------- */
function ganSuKienBoLoc() {
  // Gõ tìm kiếm
  document.getElementById("o-tim-ban-do").addEventListener("input", function (suKien) {
    tuKhoaTim = suKien.target.value;
    capNhatDanhSachVaBanDo();
  });

  // Bấm nút lọc nhóm nghề
  var cacNutLoc = document.querySelectorAll("#bo-loc-ban-do .pill-btn");
  cacNutLoc.forEach(function (nut) {
    nut.addEventListener("click", function () {
      cacNutLoc.forEach(function (n) {
        n.classList.remove("active");
      });
      nut.classList.add("active");
      ngheDangLoc = nut.getAttribute("data-craft");
      capNhatDanhSachVaBanDo();
    });
  });

  // Bấm nút quay về tâm bản đồ xã Thiên Phủ
  document.getElementById("nut-ve-tam").addEventListener("click", function () {
    var tam = window.SITE_CONFIG.banDoMacDinh;
    banDo.setView([tam.lat, tam.lng], tam.zoom, { animate: true });
  });
}

// Khởi chạy trang Bản đồ
document.addEventListener("DOMContentLoaded", khoiTaoTrangBanDo);
