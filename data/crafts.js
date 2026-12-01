/* ============================================================================
   TỆP: data/crafts.js
   NHIỆM VỤ: Lưu kho tri thức về 2 nhóm nghề truyền thống tại địa phương:
             1) Nghề sản xuất đũa từ tre, luồng
             2) Nghề đan lát truyền thống (gùi, địu, rổ, rá...)

   CÁCH THÊM ẢNH CHO TỪNG BƯỚC QUY TRÌNH:
   - Cách 1 (Nhanh nhất): Vào trang "Quản lý ảnh" ngay trên web và chọn ảnh từ máy.
   - Cách 2 (Lưu cố định khi đưa lên mạng): Copy ảnh vào thư mục assets/images/
     rồi thêm vào mảng images của bước tương ứng, ví dụ:
     images: [
       { url: "assets/images/dua_buoc1_01.jpg", caption: "Chọn cây luồng bánh tẻ" }
     ]
   ============================================================================ */

window.DATA_CRAFTS = [
  {
    id: "dua-tre-luong",
    tenNghe: "Nghề sản xuất đũa từ tre, luồng",
    tenNgan: "Đũa tre, luồng",
    mauNhan: "#2d5a3d", // Màu xanh rừng luồng (dùng cho nhãn và ghim bản đồ)
    bieuTuong: "🎋",
    moTaNgan:
      "Tận dụng nguồn tre, luồng dồi dào tại địa phương, người dân tỉ mỉ chọn cây, chẻ nan, vót chuốt và phơi tự nhiên để tạo nên những đôi đũa bền chắc, mộc mạc và an toàn.",
    lichSu:
      "Nghề làm đũa từ tre, luồng gắn bó lâu đời với đời sống sinh hoạt của người dân Nam Động, xã Thiên Phủ. Từ những cây luồng, cây tre mọc trên sườn đồi quê hương, bàn tay khéo léo của người thợ đã biến nguyên liệu tự nhiên thành vật dụng quen thuộc trong mỗi bữa cơm gia đình, vừa phục vụ nhu cầu sinh hoạt vừa tạo thêm sinh kế cho bà con.",
    nguyenLieu: [
      "Cây luồng, tre già đủ tuổi (thường từ 3 năm trở lên) để thớ thịt dày, chắc và ít bị cong vênh.",
      "Chọn thân cây thẳng, mắt dài, không bị sâu mọt hay dập nứt.",
      "Dụng cụ truyền thống: dao pha, dao vót, bàn chuốt, dây đo độ dài và sân phơi đón nắng."
    ],
    biQuyetNghe:
      "Kinh nghiệm quan trọng nhất nằm ở khâu chọn đúng độ già của cây luồng và phơi đủ nắng. Đũa vót đều tay, lấy phần cật cứng thì khi dùng không bị xơ, giữ được độ bóng tự nhiên và rất ít bị ẩm mốc.",
    // Đường dẫn video YouTube nhúng (dạng https://www.youtube.com/embed/MA_VIDEO), để rỗng "" nếu chưa có video
    videoEmbedUrl: "",
    ghiChuVideo: "Video tư liệu quy trình làm đũa tre, luồng tại địa phương (đang cập nhật).",
    // Ảnh đại diện nhóm nghề (để rỗng "" sẽ tự hiển thị khung chờ ảnh)
    anhDaiDien: "",

    // CÁC BƯỚC TRONG QUY TRÌNH CHẾ TÁC (Mỗi bước có thể chứa 0, 1 hoặc nhiều ảnh)
    quyTrinh: [
      {
        id: "dua-b1",
        buocSo: 1,
        tieuDe: "Chọn và khai thác tre, luồng nguyên liệu",
        moTa:
          "Người làm nghề vào rừng chọn những cây luồng hoặc tre đủ tuổi, thân thẳng, cật dày. Sau khi khai thác, thân cây được vận chuyển về hộ gia đình để sơ chế.",
        images: []
      },
      {
        id: "dua-b2",
        buocSo: 2,
        tieuDe: "Cắt khúc theo chiều dài tiêu chuẩn",
        moTa:
          "Thân tre, luồng được cưa thành từng đoạn đều nhau (thường từ 24 cm đến 27 cm cho đũa ăn cơm, hoặc dài hơn cho đũa nấu) và loại bỏ phần mắt gồ ghề.",
        images: []
      },
      {
        id: "dua-b3",
        buocSo: 3,
        tieuDe: "Chẻ thanh và tách phần cật",
        moTa:
          "Các khúc luồng được chẻ nhỏ thành từng thanh vuông đều nhau. Người thợ ưu tiên giữ phần cật ngoài cứng chắc để đôi đũa bền đẹp theo thời gian.",
        images: []
      },
      {
        id: "dua-b4",
        buocSo: 4,
        tieuDe: "Vót, chuốt tạo dáng tròn đều",
        moTa:
          "Thanh tre được vót tay hoặc chuốt cẩn thận: đầu cầm vừa vặn, đầu gắp thon gọn dần, bề mặt nhẵn mịn không còn dăm xước.",
        images: []
      },
      {
        id: "dua-b5",
        buocSo: 5,
        tieuDe: "Phơi nắng hoặc sấy khô tự nhiên",
        moTa:
          "Đũa sau khi vót được rải đều phơi dưới nắng tự nhiên (hoặc sấy nhiệt vừa phải) để rút hết hơi ẩm bên trong, giúp đũa cứng cáp và hạn chế nấm mốc.",
        images: []
      },
      {
        id: "dua-b6",
        buocSo: 6,
        tieuDe: "Phân loại, đánh bóng và bó sản phẩm",
        moTa:
          "Người thợ kiểm tra từng chiếc để loại bỏ chiếc cong vênh, đánh bóng nhẹ cho mịn tay, ghép thành từng đôi đều màu rồi bó thành chục (10 đôi) và gắn nhãn giới thiệu.",
        images: []
      }
    ]
  },

  {
    id: "dan-lat",
    tenNghe: "Nghề đan lát truyền thống",
    tenNgan: "Đan lát truyền thống",
    mauNhan: "#b86b35", // Màu nâu mây đan (dùng cho nhãn và ghim bản đồ)
    bieuTuong: "🧺",
    moTaNgan:
      "Nghệ thuật chẻ nan và đan tay tinh xảo tạo ra những sản phẩm bền đẹp như gùi, địu, rổ, rá... mang đậm dấu ấn văn hóa sinh hoạt và lao động vùng cao.",
    lichSu:
      "Nghề đan lát truyền thống tại Nam Động, xã Thiên Phủ được lưu truyền qua nhiều thế hệ bằng hình thức cầm tay chỉ việc trong gia đình. Những chiếc gùi lên nương, chiếc địu, rổ rá dùng trong bếp không chỉ là công cụ lao động quen thuộc mà còn chứa đựng óc thẩm mỹ và kinh nghiệm sống hài hòa với thiên nhiên của người dân bản địa.",
    nguyenLieu: [
      "Cây giang, tre, nứa dẻo dai dùng để chẻ nan đan thân sản phẩm.",
      "Dây mây rừng chắc bền dùng để buộc, nẹp và cạp vành miệng gùi, rổ, rá.",
      "Cật tre già làm khung vành tạo độ cứng vững cho sản phẩm."
    ],
    biQuyetNghe:
      "Nan phải được chẻ mỏng đều tay, cạo sạch xơ để khi đan khít mặt mà không gãy gập. Với chiếc gùi hay rổ bền nhiều năm, người thợ thường gác lên gác bếp hun khói tự nhiên để nan lên màu nâu bóng đẹp và chống mối mọt.",
    videoEmbedUrl: "",
    ghiChuVideo: "Video tư liệu nghệ nhân đan gùi, rổ, rá truyền thống (đang cập nhật).",
    anhDaiDien: "",

    quyTrinh: [
      {
        id: "dan-b1",
        buocSo: 1,
        tieuDe: "Chọn nguyên liệu tre, giang và mây rừng",
        moTa:
          "Chọn cây giang, nứa không quá non cũng không quá già để nan có độ dẻo cao; chuẩn bị thêm dây mây rừng đã tuốt sạch gai để buộc vành.",
        images: []
      },
      {
        id: "dan-b2",
        buocSo: 2,
        tieuDe: "Cắt ống và chẻ nan theo từng loại sản phẩm",
        moTa:
          "Tùy sản phẩm là gùi, địu, rổ hay rá mà người thợ đo chiều dài ống và chẻ bản nan to hoặc nhỏ khác nhau cho phù hợp với độ chịu lực.",
        images: []
      },
      {
        id: "dan-b3",
        buocSo: 3,
        tieuDe: "Vót nan, chuốt mịn và phơi dẻo",
        moTa:
          "Từng sợi nan được vót đều độ dày, chuốt trơn hai cạnh để không gây xước tay khi đan và giúp bề mặt sản phẩm phẳng đẹp.",
        images: []
      },
      {
        id: "dan-b4",
        buocSo: 4,
        tieuDe: "Bắt đáy và tạo hoa văn truyền thống",
        moTa:
          "Người thợ đan phần đáy trước bằng các kiểu đan quen thuộc (đan lóng mốt, lóng đôi hoặc đan mắt cáo), đảm bảo đáy chắc chắn và cân đối.",
        images: []
      },
      {
        id: "dan-b5",
        buocSo: 5,
        tieuDe: "Dựng thân và uốn dáng sản phẩm",
        moTa:
          "Các sợi nan được bẻ dựng lên tạo thành thân gùi, lòng rổ hoặc rá. Khâu này đòi hỏi sự khéo léo để dáng sản phẩm tròn đều, cân xứng.",
        images: []
      },
      {
        id: "dan-b6",
        buocSo: 6,
        tieuDe: "Cạp vành, buộc mây và hoàn thiện sản phẩm",
        moTa:
          "Dùng khung tre cứng kẹp miệng sản phẩm rồi quấn chặt bằng dây mây rừng. Nhiều hộ còn hong khói nhẹ giúp sản phẩm lên màu nâu óng và bền đẹp lâu dài.",
        images: []
      }
    ]
  }
];
