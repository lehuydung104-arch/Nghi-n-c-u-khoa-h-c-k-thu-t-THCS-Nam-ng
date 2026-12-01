/* ============================================================================
   TỆP: data/products.js
   NHIỆM VỤ: Lưu danh sách các sản phẩm thủ công truyền thống để trưng bày,
             truy xuất nguồn gốc và tự động tạo mã QR.

   CÁCH THÊM 1 SẢN PHẨM MỚI (CHỈ CẦN LÀM 3 BƯỚC):
   1. Sao chép 1 khối từ dấu { đến dấu }, bên dưới và dán vào cuối danh sách.
   2. Đổi "id" thành mã riêng không dấu (ví dụ: "sp-dan-05").
   3. Sửa tên sản phẩm, chọn đúng "craftId" ("dua-tre-luong" hoặc "dan-lat")
      và "artisanId" (ví dụ: "ho-01").
   => Trang chủ, Trang sản phẩm, Trang chi tiết và Xưởng in QR sẽ TỰ ĐỘNG cập nhật!
   ============================================================================ */

window.DATA_PRODUCTS = [
  {
    id: "sp-dua-01",
    craftId: "dua-tre-luong",
    artisanId: "ho-01",
    tenSanPham: "Đũa luồng cật tự nhiên (Bó 10 đôi)",
    giaThamKhao: "35.000đ / bó 10 đôi",
    chatLieu: "Cật luồng già tự nhiên tại địa phương",
    kichThuoc: "Dài 25 cm, đầu tròn thon gọn",
    congDung: "Dùng ăn cơm hằng ngày trong gia đình, thân thiện với môi trường và an toàn cho sức khỏe.",
    baoQuan: "Rửa sạch sau khi dùng, để nơi khô thoáng; tránh ngâm nước quá lâu.",
    moTaNgan: "Đũa làm từ phần cật luồng già, phơi nắng tự nhiên không hóa chất, cầm chắc tay và ít cong vênh.",
    cauChuyenSanPham:
      "Mỗi bó đũa được chọn từ thân luồng đủ tuổi trên đồi xã Thiên Phủ, trải qua 6 công đoạn từ cưa khúc, chẻ cật, chuốt tròn đến phơi nắng tự nhiên để giữ trọn mùi thơm mộc của tre luồng.",
    // Danh sách ảnh sản phẩm (có thể thêm nhiều ảnh, hoặc thêm trực tiếp tại trang Quản lý ảnh)
    images: []
  },
  {
    id: "sp-dua-02",
    craftId: "dua-tre-luong",
    artisanId: "ho-02",
    tenSanPham: "Đũa tre già nấu bếp (Đôi dài)",
    giaThamKhao: "20.000đ / đôi",
    chatLieu: "Tre già phơi khô tự nhiên",
    kichThuoc: "Dài 38 cm – 40 cm",
    congDung: "Dùng xào nấu, chiên rán, đảo thức ăn mà không lo nóng tay hay biến dạng ở nhiệt độ cao.",
    baoQuan: "Rửa sạch, dựng thẳng cho ráo nước ở nơi thoáng gió.",
    moTaNgan: "Đũa bếp dài chắc chắn, bề mặt nhẵn mịn, chịu nhiệt tốt và không sinh chất độc hại khi nấu nướng.",
    cauChuyenSanPham:
      "Đũa nấu bếp được người thợ lựa những đoạn tre thẳng và dài mắt nhất, vót tay cẩn thận để hai đầu cân bằng, giúp thao tác nấu nướng thuận tiện và bền bỉ.",
    images: []
  },
  {
    id: "sp-dua-03",
    craftId: "dua-tre-luong",
    artisanId: "ho-01",
    tenSanPham: "Đũa tre mộc đầu vuông truyền thống (Bó 10 đôi)",
    giaThamKhao: "40.000đ / bó 10 đôi",
    chatLieu: "Tre già bản địa chọn lọc",
    kichThuoc: "Dài 26 cm, đầu cầm vuông – đầu gắp tròn",
    congDung: "Phù hợp cho bữa cơm gia đình, dễ đặt trên bàn ăn không bị lăn.",
    baoQuan: "Rửa sạch bằng nước ấm, phơi ráo nắng nhẹ định kỳ.",
    moTaNgan: "Thiết kế đầu vuông truyền thống dễ cầm nắm, hạn chế trơn trượt khi gắp thức ăn.",
    cauChuyenSanPham:
      "Kiểu đũa đầu vuông – chân tròn mang nét quen thuộc trong mâm cơm truyền thống vùng cao, thể hiện sự tỉ mỉ ở từng đường vót phẳng của người thợ.",
    images: []
  },
  {
    id: "sp-dan-01",
    craftId: "dan-lat",
    artisanId: "ho-03",
    tenSanPham: "Gùi tre mây truyền thống",
    giaThamKhao: "250.000đ – 350.000đ / chiếc",
    chatLieu: "Nan giang, tre già và dây mây rừng",
    kichThuoc: "Cao 40 cm, đường kính miệng 30 cm",
    congDung: "Dùng đựng nông sản đi nương, trưng bày không gian văn hóa hoặc làm đồ trang trí mộc mạc.",
    baoQuan: "Tránh để nơi ẩm ướt lâu ngày; có thể lau khô và phơi nắng nhẹ để giữ màu nan đẹp.",
    moTaNgan: "Chiếc gùi đan tay tỉ mỉ với mắt đan đều đặn, khung vành cạp mây chắc chắn mang đậm bản sắc vùng cao.",
    cauChuyenSanPham:
      "Để hoàn thiện một chiếc gùi đẹp, nghệ nhân mất nhiều ngày từ khâu lên rừng lấy giang, mây đến chẻ nan, bắt đáy, dựng thân và cạp vành. Mỗi chiếc gùi là kết tinh của kinh nghiệm truyền đời.",
    images: []
  },
  {
    id: "sp-dan-02",
    craftId: "dan-lat",
    artisanId: "ho-03",
    tenSanPham: "Địu nan mây tre thủ công",
    giaThamKhao: "220.000đ / chiếc",
    chatLieu: "Nan giang dẻo và mây rừng buộc thủ công",
    kichThuoc: "Cao 35 cm, thân gọn ôm lưng",
    congDung: "Thuận tiện mang đồ nhẹ khi đi rẫy, du lịch trải nghiệm hoặc trưng bày giới thiệu văn hóa địa phương.",
    baoQuan: "Treo nơi khô ráo, tránh vật nặng đè làm móp dáng nan.",
    moTaNgan: "Trọng lượng nhẹ, nan chuốt mịn không xơ, quai đeo chắc chắn phù hợp với nhiều mục đích sử dụng.",
    cauChuyenSanPham:
      "Địu truyền thống gắn liền với bước chân lao động trên triền dốc của bà con xã Thiên Phủ, được đan khéo léo để ôm sát vai lưng mà vẫn thông thoáng.",
    images: []
  },
  {
    id: "sp-dan-03",
    craftId: "dan-lat",
    artisanId: "ho-04",
    tenSanPham: "Rổ tre đan thủ công đa năng",
    giaThamKhao: "65.000đ / chiếc",
    chatLieu: "Nan tre cật và vành mây rừng",
    kichThuoc: "Đường kính 32 cm, sâu 12 cm",
    congDung: "Dùng rửa rau quả, đựng thực phẩm, phơi nông sản sạch trong gia đình.",
    baoQuan: "Vệ sinh sạch và treo ráo nước sau mỗi lần sử dụng.",
    moTaNgan: "Rổ đan lóng mốt thoáng khí, thoát nước nhanh, vành cạp mây chắc tay thay thế đồ nhựa dùng một lần.",
    cauChuyenSanPham:
      "Chiếc rổ tre quen thuộc trong căn bếp Việt được người thợ Nam Động chẻ từ tre già, cạp vành dày dặn giúp giữ dáng tròn bền bỉ qua nhiều năm sử dụng.",
    images: []
  },
  {
    id: "sp-dan-04",
    craftId: "dan-lat",
    artisanId: "ho-04",
    tenSanPham: "Rá vo gạo nan mịn truyền thống",
    giaThamKhao: "75.000đ / chiếc",
    chatLieu: "Nan giang vót mỏng, vành tre bọc mây",
    kichThuoc: "Đường kính 28 cm, sâu 11 cm",
    congDung: "Dùng vo gạo, đãi đỗ, vớt thực phẩm nhỏ mà không lọt hạt.",
    baoQuan: "Đổ hết vụn gạo sau khi dùng, rửa sạch và phơi khô thoáng.",
    moTaNgan: "Nan vót cực mịn và đan khít đều, vừa thoát nước nhanh vừa giữ trọn từng hạt gạo.",
    cauChuyenSanPham:
      "Đan rá vo gạo đòi hỏi đôi tay kiên nhẫn vì bản nan rất nhỏ và mỏng, phải đan kín đều sao cho nước chảy thông thoáng nhưng hạt gạo không lọt qua khe.",
    images: []
  }
];
