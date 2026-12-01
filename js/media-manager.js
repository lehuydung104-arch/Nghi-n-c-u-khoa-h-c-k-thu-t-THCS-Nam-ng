/* ============================================================================
   TỆP: js/media-manager.js
   NHIỆM VỤ: Điều khiển trang "Quản lý & Thêm ảnh tư liệu" (media-manager.html):
             - Tự động tạo danh sách đầy đủ tất cả các mục có thể thêm ảnh
               (Ảnh bìa, Ảnh nhóm, Từng bước quy trình 2 nghề, Sản phẩm, Hộ nghề).
             - Cho phép chọn 1 hoặc nhiều ảnh từ máy, tự nén và lưu vào IndexedDB.
             - Hiển thị, xóa ảnh và hỗ trợ xuất/nhập tệp sao lưu JSON.
   ============================================================================ */

// Mảng lưu danh sách tất cả các mục có thể gắn ảnh để dễ tra cứu
var DANH_SACH_MUC_ANH = [];

/* ----------------------------------------------------------------------------
   HÀM 1: taoDanhSachTatCaMucAnh()
   Nhiệm vụ: Gom toàn bộ các vị trí cần ảnh từ 3 tệp dữ liệu thành danh sách
             có phân nhóm rõ ràng để đưa vào ô chọn <select>.
   ---------------------------------------------------------------------------- */
function taoDanhSachTatCaMucAnh() {
  DANH_SACH_MUC_ANH = [];

  // Nhóm 1: Hình ảnh chung của quê hương & nhóm nghiên cứu
  DANH_SACH_MUC_ANH.push({
    nhom: "1. Ảnh quê hương & dự án",
    key: "site:hero",
    ten: "Ảnh bìa Trang chủ (Phong cảnh Nam Động – Thiên Phủ)",
    linkXem: "index.html"
  });
  DANH_SACH_MUC_ANH.push({
    nhom: "1. Ảnh quê hương & dự án",
    key: "site:group",
    ten: "Ảnh hoạt động khảo sát thực tế của nhóm học sinh",
    linkXem: "about.html"
  });

  // Nhóm 2 & 3: Ảnh đại diện và TỪNG BƯỚC QUY TRÌNH của 2 nhóm nghề
  (window.DATA_CRAFTS || []).forEach(function (nghe, chiSo) {
    var tenNhom = (chiSo + 2) + ". Quy trình " + nghe.tenNghe;

    DANH_SACH_MUC_ANH.push({
      nhom: tenNhom,
      key: "craft:" + nghe.id,
      ten: "Ảnh đại diện " + nghe.tenNghe,
      linkXem: "crafts.html?nghe=" + encodeURIComponent(nghe.id)
    });

    (nghe.quyTrinh || []).forEach(function (buoc) {
      DANH_SACH_MUC_ANH.push({
        nhom: tenNhom,
        key: "step:" + buoc.id,
        ten: "Bước " + buoc.buocSo + ": " + buoc.tieuDe,
        linkXem: "crafts.html?nghe=" + encodeURIComponent(nghe.id)
      });
    });
  });

  // Nhóm 4: Ảnh từng sản phẩm thủ công
  (window.DATA_PRODUCTS || []).forEach(function (sp) {
    DANH_SACH_MUC_ANH.push({
      nhom: "4. Ảnh từng sản phẩm thủ công",
      key: "product:" + sp.id,
      ten: sp.tenSanPham,
      linkXem: "product-detail.html?id=" + encodeURIComponent(sp.id)
    });
  });

  // Nhóm 5: Ảnh chân dung nghệ nhân / hộ sản xuất
  (window.DATA_ARTISANS || []).forEach(function (ho) {
    DANH_SACH_MUC_ANH.push({
      nhom: "5. Ảnh nghệ nhân & hộ sản xuất",
      key: "artisan:" + ho.id,
      ten: ho.tenNgheNhan + " (" + ho.thonBan + ")",
      linkXem: "map.html?ho=" + encodeURIComponent(ho.id)
    });
  });
}

/* ----------------------------------------------------------------------------
   HÀM 2: doDuLieuVaoOChonMuc()
   Nhiệm vụ: Vẽ các nhóm <optgroup> và <option> vào thẻ select #chon-muc-anh.
   ---------------------------------------------------------------------------- */
function doDuLieuVaoOChonMuc() {
  var oChon = document.getElementById("chon-muc-anh");
  var cacNhom = {};

  DANH_SACH_MUC_ANH.forEach(function (muc) {
    if (!cacNhom[muc.nhom]) cacNhom[muc.nhom] = [];
    cacNhom[muc.nhom].push(muc);
  });

  var html = "";
  Object.keys(cacNhom).forEach(function (tenNhom) {
    html += '<optgroup label="' + escapeHtml(tenNhom) + '">';
    cacNhom[tenNhom].forEach(function (muc) {
      html += '<option value="' + escapeHtml(muc.key) + '">' + escapeHtml(muc.ten) + "</option>";
    });
    html += "</optgroup>";
  });

  oChon.innerHTML = html;

  // Nếu người dùng bấm từ nút "Thêm ảnh cho mục này" (?target=step:dua-b1) thì tự chọn sẵn
  var mucTuUrl = layThamSoUrl("target");
  if (mucTuUrl) {
    oChon.value = mucTuUrl;
  }
}

/* ----------------------------------------------------------------------------
   HÀM 3: timThongTinMuc(key)
   Nhiệm vụ: Tìm tên hiển thị và đường dẫn xem thử của 1 mã mục ảnh.
   ---------------------------------------------------------------------------- */
function timThongTinMuc(key) {
  for (var i = 0; i < DANH_SACH_MUC_ANH.length; i++) {
    if (DANH_SACH_MUC_ANH[i].key === key) return DANH_SACH_MUC_ANH[i];
  }
  return { key: key, ten: key, linkXem: "index.html" };
}

/* ----------------------------------------------------------------------------
   HÀM 4: hienThiAnhCuaMucDangChon()
   Nhiệm vụ: Tải lại kho ảnh và vẽ toàn bộ ảnh đang có của mục được chọn.
   ---------------------------------------------------------------------------- */
function hienThiAnhCuaMucDangChon() {
  var oChon = document.getElementById("chon-muc-anh");
  var keyDangChon = oChon.value;
  var thongTin = timThongTinMuc(keyDangChon);

  document.getElementById("tieu-de-muc-dang-chon").textContent = thongTin.ten;
  document.getElementById("nut-xem-trang-lien-quan").href = thongTin.linkXem;

  taiKhoAnhNguoiDung().then(function (tatCaAnh) {
    // Cập nhật thống kê tổng số ảnh đang lưu trên máy
    document.getElementById("thong-ke-kho-anh").textContent =
      "Hiện đang có " + tatCaAnh.length + " ảnh tư liệu được thêm và lưu trên trình duyệt của thiết bị này.";

    var dsAnhMucNay = tatCaAnh.filter(function (anh) {
      return anh.targetKey === keyDangChon;
    });

    var luoi = document.getElementById("luoi-anh-cua-muc");
    if (dsAnhMucNay.length === 0) {
      luoi.innerHTML =
        '<div style="grid-column:1 / -1;">' +
        '<div class="photo-placeholder" style="min-height:170px;">' +
        '<div class="placeholder-icon">🖼️</div>' +
        '<div class="placeholder-title">Mục này chưa có ảnh nào được thêm</div>' +
        '<div class="placeholder-hint">Hãy chọn 1 hoặc nhiều ảnh ở khung bên trái rồi bấm "Lưu ảnh vào mục đã chọn".</div>' +
        "</div>" +
        "</div>";
      return;
    }

    var html = "";
    dsAnhMucNay.forEach(function (anh) {
      html +=
        '<div class="media-thumb-card">' +
        '<img src="' + anh.url + '" alt="' + escapeHtml(anh.caption || thongTin.ten) + '" data-caption="' + escapeHtml(anh.caption || thongTin.ten) + '" onclick="moPhongToTuAnh(this)">' +
        '<div class="media-thumb-meta">' +
        "<strong>" + escapeHtml(anh.caption || anh.fileName || "Ảnh tư liệu") + "</strong>" +
        '<button type="button" class="btn btn-danger btn-sm" onclick="xoaMotAnh(\'' + anh.id + '\')">🗑️ Xóa ảnh</button>' +
        "</div>" +
        "</div>";
    });
    luoi.innerHTML = html;
  });
}

/* ----------------------------------------------------------------------------
   HÀM 5: xuLyLuuAnhMoi()
   Nhiệm vụ: Đọc các tệp ảnh người dùng vừa chọn, nén gọn từng ảnh và lưu vào kho.
   ---------------------------------------------------------------------------- */
function xuLyLuuAnhMoi() {
  var oTep = document.getElementById("o-chon-tep-anh");
  var oChuThich = document.getElementById("o-chu-thich-anh");
  var keyDangChon = document.getElementById("chon-muc-anh").value;

  if (!oTep.files || oTep.files.length === 0) {
    hienThongBao("Vui lòng chọn ít nhất 1 tệp ảnh trước khi lưu!");
    return;
  }

  var cacTep = Array.prototype.slice.call(oTep.files);
  var chuThich = oChuThich.value.trim();

  // Xử lý nén và lưu lần lượt từng ảnh
  var chuoiXuLy = Promise.resolve();
  cacTep.forEach(function (tep) {
    chuoiXuLy = chuoiXuLy.then(function () {
      return window.MediaStore.nenAnhTuFile(tep).then(function (urlAnhNhe) {
        return window.MediaStore.themAnh(keyDangChon, urlAnhNhe, chuThich, tep.name);
      });
    });
  });

  chuoiXuLy
    .then(function () {
      oTep.value = "";
      oChuThich.value = "";
      hienThongBao("Đã thêm thành công " + cacTep.length + " ảnh!");
      hienThiAnhCuaMucDangChon();
    })
    .catch(function (loi) {
      hienThongBao("Có lỗi khi lưu ảnh: " + loi.message);
    });
}

/* ----------------------------------------------------------------------------
   HÀM 6: xoaMotAnh(idAnh)
   Nhiệm vụ: Xóa 1 ảnh khỏi kho lưu trữ sau khi người dùng xác nhận.
   ---------------------------------------------------------------------------- */
function xoaMotAnh(idAnh) {
  if (!confirm("Bạn có chắc muốn xóa ảnh này khỏi mục hiện tại không?")) return;

  window.MediaStore.xoaAnhTheoId(idAnh).then(function () {
    hienThongBao("Đã xóa ảnh!");
    hienThiAnhCuaMucDangChon();
  });
}

/* ----------------------------------------------------------------------------
   HÀM 7: Sao lưu (.json) và Khôi phục ảnh giữa các thiết bị
   ---------------------------------------------------------------------------- */
function xuatTepSaoLuuAnh() {
  window.MediaStore.layTatCaAnh().then(function (tatCa) {
    if (tatCa.length === 0) {
      hienThongBao("Chưa có ảnh nào để xuất sao lưu.");
      return;
    }

    var noiDungJson = JSON.stringify(tatCa, null, 2);
    var blob = new Blob([noiDungJson], { type: "application/json" });
    var url = URL.createObjectURL(blob);

    var a = document.createElement("a");
    a.href = url;
    a.download = "sao_luu_anh_ban_do_ky_uc.json";
    a.click();
    URL.revokeObjectURL(url);
    hienThongBao("Đã tải tệp sao lưu gồm " + tatCa.length + " ảnh!");
  });
}

function nhapTepSaoLuuAnh(suKien) {
  var tep = suKien.target.files[0];
  if (!tep) return;

  var boDoc = new FileReader();
  boDoc.onload = function (e) {
    try {
      var mangAnh = JSON.parse(e.target.result);
      if (!Array.isArray(mangAnh)) throw new Error("Định dạng không đúng");

      window.MediaStore.nhapDanhSachAnh(mangAnh).then(function (soLuong) {
        hienThongBao("Đã khôi phục thành công " + soLuong + " ảnh!");
        hienThiAnhCuaMucDangChon();
      });
    } catch (loi) {
      hienThongBao("Tệp sao lưu không hợp lệ.");
    }
  };
  boDoc.readAsText(tep);
  suKien.target.value = "";
}

/* ----------------------------------------------------------------------------
   HÀM 8: khoiTaoTrangQuanLyAnh()
   Nhiệm vụ: Khởi chạy trang và gắn sự kiện cho các nút bấm.
   ---------------------------------------------------------------------------- */
function khoiTaoTrangQuanLyAnh() {
  khoiTaoKhungTrang("media");

  // Chỉ cho phép mở trang Quản lý ảnh khi đang ở chế độ Quản trị (Admin)
  if (!yeuCauQuyenQuanTri("Quản lý & Thêm ảnh tư liệu")) return;

  taoDanhSachTatCaMucAnh();
  doDuLieuVaoOChonMuc();
  hienThiAnhCuaMucDangChon();

  document.getElementById("chon-muc-anh").addEventListener("change", hienThiAnhCuaMucDangChon);
  document.getElementById("nut-luu-anh").addEventListener("click", xuLyLuuAnhMoi);
  document.getElementById("nut-xuat-sao-luu").addEventListener("click", xuatTepSaoLuuAnh);
  document.getElementById("o-nhap-sao-luu").addEventListener("change", nhapTepSaoLuuAnh);

  document.getElementById("nut-xoa-tat-ca").addEventListener("click", function () {
    if (!confirm("Bạn có chắc muốn xóa toàn bộ ảnh đã thêm trên trình duyệt này không?")) return;
    window.MediaStore.xoaTatCaAnh().then(function () {
      hienThongBao("Đã xóa sạch kho ảnh trên trình duyệt.");
      hienThiAnhCuaMucDangChon();
    });
  });
}

document.addEventListener("DOMContentLoaded", khoiTaoTrangQuanLyAnh);
