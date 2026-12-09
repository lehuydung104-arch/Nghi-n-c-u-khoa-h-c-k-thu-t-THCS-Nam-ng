/* ============================================================================
   TỆP: js/crafts.js
   NHIỆM VỤ: Hiển thị trang Kho tri thức 2 nhóm nghề (crafts.html):
             - Chuyển đổi giữa Nghề đũa tre, luồng và Nghề đan lát.
             - Hiển thị lịch sử, nguyên liệu, bí quyết nghề và khung video.
             - Hiển thị từng bước quy trình kèm ảnh thực tế (hỗ trợ nhiều ảnh/bước
               và có nút thêm ảnh nhanh cho từng bước).
   ============================================================================ */

var maNgheDangXem = "dua-tre-luong";

/* ----------------------------------------------------------------------------
   HÀM 1: khoiTaoTrangNghe()
   Nhiệm vụ: Khởi động trang, đọc tham số ?nghe=... trên URL và hiển thị nghề.
   ---------------------------------------------------------------------------- */
function khoiTaoTrangNghe() {
  khoiTaoKhungTrang("crafts");

  // Nếu URL có ?nghe=dan-lat thì mở thẳng tab Đan lát
  var ngheTuUrl = layThamSoUrl("nghe");
  if (ngheTuUrl && timNgheTheoId(ngheTuUrl)) {
    maNgheDangXem = ngheTuUrl;
  }

  taiKhoAnhNguoiDung().then(function () {
    veCacTabChonNghe();
    hienThiNoiDungNghe(maNgheDangXem);
  });
}

/* ----------------------------------------------------------------------------
   HÀM 2: veCacTabChonNghe()
   Nhiệm vụ: Vẽ 2 nút tab lớn để người dùng chuyển qua lại giữa 2 nhóm nghề.
   ---------------------------------------------------------------------------- */
function veCacTabChonNghe() {
  var vungTab = document.getElementById("vung-tab-nghe");
  var html = "";

  (window.DATA_CRAFTS || []).forEach(function (nghe) {
    var lopActive = nghe.id === maNgheDangXem ? " active" : "";
    html +=
      '<button type="button" class="craft-tab-btn' +
      lopActive +
      '" onclick="chuyenNhomNghe(\'' +
      nghe.id +
      '\')">' +
      "<strong>" + nghe.bieuTuong + " " + escapeHtml(nghe.tenNghe) + "</strong>" +
      "<span>" + nghe.quyTrinh.length + " công đoạn chế tác • Tìm hiểu nguyên liệu &amp; bí quyết</span>" +
      "</button>";
  });

  vungTab.innerHTML = html;
}

/* ----------------------------------------------------------------------------
   HÀM 3: chuyenNhomNghe(craftId)
   Nhiệm vụ: Chuyển sang nhóm nghề được bấm và cập nhật lại màn hình.
   ---------------------------------------------------------------------------- */
function chuyenNhomNghe(craftId) {
  maNgheDangXem = craftId;
  veCacTabChonNghe();
  hienThiNoiDungNghe(craftId);
}

/* ----------------------------------------------------------------------------
   HÀM 4: hienThiNoiDungNghe(craftId)
   Nhiệm vụ: Vẽ toàn bộ thông tin tri thức, quy trình từng bước, video và danh
             sách hộ làm nghề thuộc nhóm nghề craftId.
   ---------------------------------------------------------------------------- */
function hienThiNoiDungNghe(craftId) {
  var nghe = timNgheTheoId(craftId);
  var vung = document.getElementById("noi-dung-nghe");
  if (!nghe || !vung) return;

  // 1. Tạo danh sách nguyên liệu
  var htmlNguyenLieu = '<ul style="padding-left:20px; display:flex; flex-direction:column; gap:8px;">';
  (nghe.nguyenLieu || []).forEach(function (nl) {
    htmlNguyenLieu += "<li>" + escapeHtml(nl) + "</li>";
  });
  htmlNguyenLieu += "</ul>";

  // 2. Tạo khung video tư liệu nghề (dùng hàm chung taoKhungVideo từ js/common.js)
  var htmlVideo = taoKhungVideo(
    nghe.videoEmbedUrl,
    "Video tư liệu " + nghe.tenNghe,
    nghe.ghiChuVideo
  );

  // 3. Tạo dòng thời gian quy trình chế tác từng bước (Timeline)
  var htmlQuyTrinh = '<div class="timeline">';
  (nghe.quyTrinh || []).forEach(function (buoc) {
    // Khóa mục ảnh của riêng từng bước (VD: "step:dua-b1")
    var khoaMucAnh = "step:" + buoc.id;
    var dsAnhBuoc = layTatCaAnhCuaMuc(khoaMucAnh, buoc.images);

    var phanHinhAnh = "";
    if (dsAnhBuoc.length > 0) {
      // Nếu bước này đã có 1 hoặc nhiều ảnh -> hiển thị dạng thư viện bấm phóng to
      phanHinhAnh = '<div class="step-gallery">';
      dsAnhBuoc.forEach(function (anh) {
        var chuThichAnToan = escapeHtml(anh.caption || "Bước " + buoc.buocSo + ": " + buoc.tieuDe);
        phanHinhAnh +=
          '<div class="step-photo-item">' +
          '<img src="' + anh.url + '" alt="' + chuThichAnToan + '" data-caption="' + chuThichAnToan + '" onclick="moPhongToTuAnh(this)">' +
          (anh.caption ? '<div class="step-photo-caption">' + escapeHtml(anh.caption) + "</div>" : "") +
          "</div>";
      });
      phanHinhAnh += "</div>";
    } else {
      // Nếu bước này chưa có ảnh -> hiển thị khung chờ kèm nút thêm ảnh cho đúng bước này
      phanHinhAnh = taoKhungChoAnh(
        "Chưa có ảnh – Bước " + buoc.buocSo,
        "Bạn có thể thêm 1 hoặc nhiều ảnh minh họa cho công đoạn \"" + buoc.tieuDe + "\".",
        khoaMucAnh
      );
    }

    htmlQuyTrinh +=
      '<article class="timeline-step">' +
      "<div>" +
      '<div class="step-badge">Bước ' + buoc.buocSo + "</div>" +
      '<h3 style="font-size:20px; margin-bottom:10px;">' + escapeHtml(buoc.tieuDe) + "</h3>" +
      '<p style="color:var(--mau-chu-phu); margin-bottom:14px;">' + escapeHtml(buoc.moTa) + "</p>" +
      '<a class="btn btn-soft btn-sm chi-admin" href="media-manager.html?target=' + encodeURIComponent(khoaMucAnh) + '">' +
      "📷 Thêm / Quản lý ảnh Bước " + buoc.buocSo +
      " (" + dsAnhBuoc.length + " ảnh)" +
      "</a>" +
      "</div>" +
      "<div>" + phanHinhAnh + "</div>" +
      "</article>";
  });
  htmlQuyTrinh += "</div>";

  // 4. Lọc các sản phẩm tiêu biểu thuộc nhóm nghề này (để người xem tra cứu trực tiếp)
  var sanPhamThuocNghe = (window.DATA_PRODUCTS || []).filter(function (sp) {
    return sp.craftId === nghe.id;
  });

  var htmlSanPhamNghe = '<div class="grid-3">';
  sanPhamThuocNghe.forEach(function (sp) {
    var dsAnhSp = layTatCaAnhCuaMuc("product:" + sp.id, sp.images);
    var anhSp = dsAnhSp.length > 0
      ? '<img src="' + dsAnhSp[0].url + '" alt="' + escapeHtml(sp.tenSanPham) + '">'
      : taoKhungChoAnh(sp.tenSanPham, "Thêm ảnh cho sản phẩm này.", "product:" + sp.id);

    htmlSanPhamNghe +=
      '<article class="card">' +
      '<div class="card-media">' + anhSp + "</div>" +
      '<div class="card-body">' +
      '<h3 class="card-title">' + escapeHtml(sp.tenSanPham) + "</h3>" +
      '<p class="card-desc">' + escapeHtml(sp.moTaNgan) + "</p>" +
      '<div class="card-footer">' +
      '<span style="font-size:13px; color:var(--mau-chu-dao); font-weight:600;">Tư liệu sản phẩm</span>' +
      '<a class="btn btn-primary btn-sm" href="product-detail.html?id=' + encodeURIComponent(sp.id) + '">Xem chi tiết →</a>' +
      "</div></div></article>";
  });
  htmlSanPhamNghe += "</div>";

  // 5. Lọc danh sách các hộ đang làm nhóm nghề này để liên kết sang Bản đồ
  var cacHoLamNghe = (window.DATA_ARTISANS || []).filter(function (ho) {
    return ho.craftId === nghe.id;
  });

  var htmlCacHo = '<div class="grid-2">';
  cacHoLamNghe.forEach(function (ho) {
    htmlCacHo +=
      '<div class="info-panel">' +
      '<h3 style="font-size:18px; margin-bottom:4px;">' + escapeHtml(ho.tenNgheNhan) + "</h3>" +
      '<p style="font-size:13px; color:var(--mau-chu-phu); margin-bottom:8px;">📍 ' +
      escapeHtml(ho.thonBan) + " • " + escapeHtml(ho.kinhNghiem) +
      "</p>" +
      '<p style="font-size:14px; margin-bottom:14px;">' + escapeHtml(ho.cauChuyen) + "</p>" +
      '<a class="btn btn-outline btn-sm" href="map.html?ho=' + encodeURIComponent(ho.id) + '">🗺️ Xem vị trí trên bản đồ</a>' +
      "</div>";
  });
  htmlCacHo += "</div>";

  // 5. Ghép toàn bộ các khối lên giao diện
  vung.innerHTML =
    '<div class="grid-2" style="margin-bottom:32px;">' +
    '<div class="info-panel">' +
    taoNhanNghe(nghe.id) +
    '<h2 style="margin:10px 0 12px;">Lịch sử &amp; Giá trị văn hóa</h2>' +
    '<p style="margin-bottom:16px;">' + escapeHtml(nghe.lichSu) + "</p>" +
    '<div class="notice-box"><strong>✨ Bí quyết của người thợ:</strong> ' + escapeHtml(nghe.biQuyetNghe) + "</div>" +
    "</div>" +
    '<div class="info-panel">' +
    '<h2 style="margin-bottom:12px;">Nguyên liệu &amp; Dụng cụ</h2>' +
    htmlNguyenLieu +
    '<div style="margin-top:18px;">' + htmlVideo + "</div>" +
    "</div>" +
    "</div>" +

    '<div class="section-header" style="margin-top:12px;">' +
    "<div>" +
    '<span class="section-kicker">Số hóa kỹ thuật chế tác</span>' +
    "<h2>Quy trình chế tác từng bước (" + nghe.quyTrinh.length + " công đoạn)</h2>" +
    "</div>" +
    '<a class="btn btn-primary btn-sm" href="products.html?nghe=' + encodeURIComponent(nghe.id) + '">🧺 Xem sản phẩm của nghề này →</a>' +
    "</div>" +
    htmlQuyTrinh +

    '<div class="section-header" style="margin-top:44px;">' +
    "<div>" +
    '<span class="section-kicker">Thành phẩm từ đôi tay người thợ</span>' +
    "<h2>Sản phẩm tiêu biểu của nghề (" + sanPhamThuocNghe.length + " sản phẩm)</h2>" +
    "</div>" +
    "</div>" +
    htmlSanPhamNghe +

    '<div class="section-header" style="margin-top:44px;">' +
    "<div>" +
    '<span class="section-kicker">Người giữ lửa nghề</span>' +
    "<h2>Các hộ sản xuất tiêu biểu trên bản đồ</h2>" +
    "</div>" +
    "</div>" +
    htmlCacHo;
}

// Chạy hàm khởi tạo khi tải trang
document.addEventListener("DOMContentLoaded", khoiTaoTrangNghe);
