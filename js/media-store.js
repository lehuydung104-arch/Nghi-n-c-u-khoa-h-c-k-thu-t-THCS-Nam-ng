/* ============================================================================
   TỆP: js/media-store.js
   NHIỆM VỤ: Lưu trữ, đọc, xóa và sao lưu các ảnh mà giáo viên/học sinh
             thêm trực tiếp trên giao diện Web (sử dụng IndexedDB của trình duyệt).
   ƯU ĐIỂM:  - Không cần cài máy chủ (Server).
             - Chứa được nhiều ảnh chất lượng đẹp (lớn hơn localStorage rất nhiều).
             - Tự động thu nhỏ kích thước ảnh để trang web luôn chạy mượt.
   ============================================================================ */

window.MediaStore = (function () {
  // Tên cơ sở dữ liệu và bảng lưu ảnh trong trình duyệt
  var TEN_CSDL = "BanDoKyUcNamDong_MediaDB";
  var PHIEN_BAN_CSDL = 1;
  var TEN_BANG = "danh_sach_anh";

  /* --------------------------------------------------------------------------
     HÀM 1: moCSDL()
     Nhiệm vụ: Mở kết nối tới kho IndexedDB của trình duyệt.
     Kết quả: Trả về Promise chứa đối tượng cơ sở dữ liệu (db).
     -------------------------------------------------------------------------- */
  function moCSDL() {
    return new Promise(function (resolve, reject) {
      var yeuCau = indexedDB.open(TEN_CSDL, PHIEN_BAN_CSDL);

      // Chạy lần đầu khi trình duyệt chưa có bảng lưu ảnh
      yeuCau.onupgradeneeded = function (suKien) {
        var db = suKien.target.result;
        if (!db.objectStoreNames.contains(TEN_BANG)) {
          // Tạo bảng với khóa chính là "id"
          var bang = db.createObjectStore(TEN_BANG, { keyPath: "id" });
          // Tạo chỉ mục theo "targetKey" để lọc nhanh ảnh của từng bước/sản phẩm
          bang.createIndex("theo_muc", "targetKey", { unique: false });
        }
      };

      yeuCau.onsuccess = function (suKien) {
        resolve(suKien.target.result);
      };

      yeuCau.onerror = function () {
        reject(new Error("Không thể mở kho lưu ảnh trong trình duyệt."));
      };
    });
  }

  /* --------------------------------------------------------------------------
     HÀM 2: nenAnhTuFile(tepAnh)
     Nhiệm vụ: Đọc tệp ảnh từ máy tính/điện thoại, thu nhỏ nếu quá lớn
               (chiều rộng tối đa 1200px) và nén nhẹ dạng JPEG để lưu nhanh.
     Đầu vào: tepAnh (đối tượng File từ thẻ <input type="file">)
     Kết quả: Promise trả về chuỗi ảnh dạng DataURL (base64).
     -------------------------------------------------------------------------- */
  function nenAnhTuFile(tepAnh) {
    return new Promise(function (resolve, reject) {
      var boDoc = new FileReader();

      boDoc.onload = function (suKien) {
        var anhGoc = new Image();

        anhGoc.onload = function () {
          var chieuRongToiDa = 1200;
          var rongMoi = anhGoc.width;
          var caoMoi = anhGoc.height;

          // Nếu ảnh rộng hơn 1200px thì thu nhỏ theo đúng tỷ lệ
          if (rongMoi > chieuRongToiDa) {
            caoMoi = Math.round((caoMoi * chieuRongToiDa) / rongMoi);
            rongMoi = chieuRongToiDa;
          }

          // Vẽ ảnh lên khung Canvas để xuất lại ảnh nhẹ hơn
          var khungVe = document.createElement("canvas");
          khungVe.width = rongMoi;
          khungVe.height = caoMoi;
          var butVe = khungVe.getContext("2d");
          butVe.drawImage(anhGoc, 0, 0, rongMoi, caoMoi);

          var duLieuAnhNhe = khungVe.toDataURL("image/jpeg", 0.82);
          resolve(duLieuAnhNhe);
        };

        anhGoc.onerror = function () {
          reject(new Error("Tệp đã chọn không phải là hình ảnh hợp lệ."));
        };

        anhGoc.src = suKien.target.result;
      };

      boDoc.onerror = function () {
        reject(new Error("Không thể đọc tệp ảnh từ thiết bị."));
      };

      boDoc.readAsDataURL(tepAnh);
    });
  }

  /* --------------------------------------------------------------------------
     HÀM 3: themAnh(targetKey, urlAnh, chuThich, tenTepGoc)
     Nhiệm vụ: Lưu 1 ảnh mới vào đúng mục (ví dụ: "step:dua-b1" hoặc "product:sp-dua-01").
     -------------------------------------------------------------------------- */
  function themAnh(targetKey, urlAnh, chuThich, tenTepGoc) {
    return moCSDL().then(function (db) {
      return new Promise(function (resolve, reject) {
        var giaoDich = db.transaction(TEN_BANG, "readwrite");
        var bang = giaoDich.objectStore(TEN_BANG);

        var banGhiMoi = {
          id: "img_" + Date.now() + "_" + Math.floor(Math.random() * 10000),
          targetKey: targetKey,
          url: urlAnh,
          caption: chuThich || "",
          fileName: tenTepGoc || "anh_tu_lieu.jpg",
          createdAt: new Date().toISOString()
        };

        var yeuCau = bang.add(banGhiMoi);
        yeuCau.onsuccess = function () {
          resolve(banGhiMoi);
        };
        yeuCau.onerror = function () {
          reject(new Error("Lưu ảnh thất bại."));
        };
      });
    });
  }

  /* --------------------------------------------------------------------------
     HÀM 4: layTatCaAnh()
     Nhiệm vụ: Đọc toàn bộ ảnh người dùng đã thêm để hiển thị trên các trang web.
     Kết quả: Promise trả về mảng các đối tượng ảnh.
     -------------------------------------------------------------------------- */
  function layTatCaAnh() {
    return moCSDL()
      .then(function (db) {
        return new Promise(function (resolve, reject) {
          var giaoDich = db.transaction(TEN_BANG, "readonly");
          var bang = giaoDich.objectStore(TEN_BANG);
          var yeuCau = bang.getAll();

          yeuCau.onsuccess = function () {
            resolve(yeuCau.result || []);
          };
          yeuCau.onerror = function () {
            reject(new Error("Không thể đọc danh sách ảnh."));
          };
        });
      })
      .catch(function () {
        // Nếu trình duyệt không hỗ trợ IndexedDB thì trả về mảng rỗng an toàn
        return [];
      });
  }

  /* --------------------------------------------------------------------------
     HÀM 5: layAnhTheoMuc(targetKey)
     Nhiệm vụ: Lấy các ảnh đã lưu thuộc riêng 1 mục cụ thể (VD: "step:dan-b2").
     -------------------------------------------------------------------------- */
  function layAnhTheoMuc(targetKey) {
    return layTatCaAnh().then(function (tatCa) {
      return tatCa.filter(function (anh) {
        return anh.targetKey === targetKey;
      });
    });
  }

  /* --------------------------------------------------------------------------
     HÀM 6: xoaAnhTheoId(idAnh)
     Nhiệm vụ: Xóa 1 ảnh đã thêm theo mã id.
     -------------------------------------------------------------------------- */
  function xoaAnhTheoId(idAnh) {
    return moCSDL().then(function (db) {
      return new Promise(function (resolve, reject) {
        var giaoDich = db.transaction(TEN_BANG, "readwrite");
        var bang = giaoDich.objectStore(TEN_BANG);
        var yeuCau = bang.delete(idAnh);

        yeuCau.onsuccess = function () {
          resolve(true);
        };
        yeuCau.onerror = function () {
          reject(new Error("Xóa ảnh thất bại."));
        };
      });
    });
  }

  /* --------------------------------------------------------------------------
     HÀM 7: xoaTatCaAnh()
     Nhiệm vụ: Xóa toàn bộ ảnh đã thêm trên trình duyệt (đặt lại như ban đầu).
     -------------------------------------------------------------------------- */
  function xoaTatCaAnh() {
    return moCSDL().then(function (db) {
      return new Promise(function (resolve, reject) {
        var giaoDich = db.transaction(TEN_BANG, "readwrite");
        var bang = giaoDich.objectStore(TEN_BANG);
        var yeuCau = bang.clear();

        yeuCau.onsuccess = function () {
          resolve(true);
        };
        yeuCau.onerror = function () {
          reject(new Error("Không thể xóa kho ảnh."));
        };
      });
    });
  }

  /* --------------------------------------------------------------------------
     HÀM 8: nhapDanhSachAnh(mangAnh)
     Nhiệm vụ: Khôi phục danh sách ảnh từ tệp sao lưu JSON (dùng khi chuyển máy).
     -------------------------------------------------------------------------- */
  function nhapDanhSachAnh(mangAnh) {
    return moCSDL().then(function (db) {
      return new Promise(function (resolve, reject) {
        var giaoDich = db.transaction(TEN_BANG, "readwrite");
        var bang = giaoDich.objectStore(TEN_BANG);

        mangAnh.forEach(function (muc) {
          if (muc && muc.id && muc.targetKey && muc.url) {
            bang.put(muc);
          }
        });

        giaoDich.oncomplete = function () {
          resolve(mangAnh.length);
        };
        giaoDich.onerror = function () {
          reject(new Error("Nhập tệp sao lưu thất bại."));
        };
      });
    });
  }

  // Công khai các hàm để các tệp JS khác gọi sử dụng
  return {
    nenAnhTuFile: nenAnhTuFile,
    themAnh: themAnh,
    layTatCaAnh: layTatCaAnh,
    layAnhTheoMuc: layAnhTheoMuc,
    xoaAnhTheoId: xoaAnhTheoId,
    xoaTatCaAnh: xoaTatCaAnh,
    nhapDanhSachAnh: nhapDanhSachAnh
  };
})();
