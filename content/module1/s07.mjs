// Section 07 — Thiết kế đường ống RAG (screens 19–20)
import { cards, check, compare, hook, item, outro, quiz, quote, story, tier, video } from "../lib.mjs";

const CH = "3 cách chunking";
const IX = "3 chiến lược lập chỉ mục";

export default [
  video("07.1", "Chunking: chia tài liệu theo bản chất của tài liệu", [
    hook("Thiết kế đường ống RAG", ["Chunk", "không có", "kích thước mặc định"], ["kích thước mặc định"],
      "Một chunk là đơn vị được truy xuất về. Cách chia chunk phải chọn theo cấu trúc của tài liệu nguồn, chứ không theo một kích thước mặc định.", "scissors", "blue"),
    item(1, 3, CH, "Fixed-size · Kích thước cố định", "Chia đoạn đều nhau, có phần gối chồng, bất kể cấu trúc. Hợp văn bản đồng nhất, ranh giới mờ — dễ vận hành nhất.",
      "Một: fixed-size, kích thước cố định. Chia thành các đoạn đều nhau, có phần gối chồng, bất kể cấu trúc. Hợp với văn bản đồng nhất, phi cấu trúc, ranh giới tự nhiên mờ nhạt. Đơn giản nhất để vận hành.", "scissors", "blue"),
    item(2, 3, CH, "Semantic · Theo ngữ nghĩa", "Chia ở điểm chuyển chủ đề, giữ nhóm câu liên kết chặt. Hợp văn xuôi cần mỗi chunk tự trọn nghĩa.",
      "Hai: semantic, theo ngữ nghĩa. Chia ở ranh giới ngữ nghĩa, điểm chuyển chủ đề, giữ các nhóm câu liên kết chặt. Hợp với văn xuôi, khi mỗi chunk truy xuất ra phải tự trọn nghĩa, giảm cắt ngang ý.", "brain", "green"),
    item(3, 3, CH, "Hierarchical · Phân cấp", "Giữ cấu trúc mục, tiểu mục, truy xuất ở cấp phù hợp. Hợp hợp đồng, sổ tay, chính sách.",
      "Ba: hierarchical, phân cấp. Bảo toàn cấu trúc tài liệu, mục và tiểu mục, rồi truy xuất ở cấp phù hợp. Hợp với tài liệu có cấu trúc như hợp đồng, sổ tay, chính sách, nơi ngữ cảnh đề mục mang ý nghĩa quan trọng.", "frame", "amber"),
    quiz("Ôn nhanh", "Hợp đồng có đề mục đánh số — chunk kiểu gì?", ["Fixed-size", "Semantic", "Hierarchical"], 2,
      "Giữ ngữ cảnh điều khoản nguyên vẹn.",
      "Câu hỏi: hợp đồng có đề mục đánh số thì chia chunk kiểu gì? Đáp án là C: hierarchical, để ngữ cảnh điều khoản luôn nguyên vẹn."),
    outro(["Bạn đang chunk", "kiểu gì?"], "Comment Fixed / Semantic / Hierarchical 👇", "Hệ thống RAG của bạn đang chia chunk kiểu gì? Comment nhé."),
  ]),

  video("07.2", "Indexing: Dense, Sparse hay Hybrid?", [
    hook("Lập chỉ mục", ["Thế nào là", "“tương đồng”?"], ["“tương đồng”?"],
      "Lập chỉ mục quyết định thế nào là tương đồng khi một câu truy vấn đến. Chiến lược này phải chọn theo mẫu câu truy vấn của người dùng.", "eye", "green"),
    item(1, 3, IX, "Dense · Embeddings", "Khớp theo ý nghĩa, không theo từng từ. Hợp truy vấn diễn đạt khác văn bản gốc: paraphrase, ý định, khái niệm.",
      "Một: dense, dùng embeddings. Khớp theo ý nghĩa, không theo từng từ. Hợp với truy vấn diễn đạt khác văn bản gốc: diễn giải lại, ý định, khái niệm.", "brain", "blue"),
    item(2, 3, IX, "Sparse · Từ khoá (BM25)", "Khớp thuật ngữ chính xác: mã linh kiện, số điều luật, mã lỗi, tên riêng.",
      "Hai: sparse, theo từ khoá, ví dụ BM25. Khớp thuật ngữ chính xác, mã định danh, tên riêng. Hợp với truy vấn phụ thuộc token cụ thể: mã linh kiện, số điều luật, mã lỗi.", "code", "amber"),
    item(3, 3, IX, "Hybrid · Kết hợp", "Chạy cả hai rồi gộp kết quả. Phổ biến nhất trên production — bắt lại các kết quả khớp chính xác mà dense bỏ sót.",
      "Ba: hybrid, kết hợp cả hai rồi gộp kết quả. Đây là trường hợp phổ biến nhất trên production, vì mẫu truy vấn thường hỗn hợp, và nó bắt lại những kết quả khớp chính xác mà dense bỏ sót.", "toolbox", "green"),
    cards("Gộp 2 danh sách: Reciprocal Rank Fusion", [
      ["star", "Chấm theo thứ hạng", "Mỗi kết quả tính điểm theo vị trí trong từng danh sách", "blue"],
      ["spark", "Ưu tiên đứng cao ở cả hai", "Điểm tổng hợp thưởng cho mục xếp cao ở cả dense lẫn sparse", "green"],
      ["bulb", "Mặc định dễ bảo vệ", "Chuẩn mực, ít phải tinh chỉnh", "amber"],
    ], "Index hybrid trả về hai danh sách xếp hạng, cần hợp nhất thành một. Reciprocal rank fusion là cách chuẩn mực, ít phải tinh chỉnh: mỗi kết quả được chấm theo thứ hạng trong từng danh sách, và điểm tổng ưu tiên mục đứng cao ở cả hai. Với kiến trúc sư, điểm mấu chốt là việc gộp dense và sparse đã có một lựa chọn mặc định dễ bảo vệ."),
    quiz("Ôn nhanh", "Người dùng hay tra “mã lỗi E-4021”. Cần index gì?", ["Chỉ dense", "Có sparse (hoặc hybrid)", "Chunk to hơn"], 1,
      "Token cụ thể → cần khớp từ khoá.",
      "Câu hỏi: người dùng hay tra cứu theo mã lỗi cụ thể. Cần chiến lược lập chỉ mục nào? Đáp án là B: phải có sparse, hoặc hybrid, vì truy vấn phụ thuộc token chính xác."),
    outro(["Bạn đã dùng", "hybrid chưa?"], "Comment Dense / Hybrid 👇", "Bạn đã dùng hybrid search cho RAG chưa? Comment nhé."),
  ]),

  video("07.3", "RAG: đánh đổi giữa chất lượng, độ trễ và bảo trì", [
    hook("Đánh đổi trong RAG", ["Không có", "điểm cân bằng", "đúng cho mọi nơi"], ["đúng cho mọi nơi"],
      "Mọi thiết kế truy xuất đều phải đánh đổi. Không có điểm cân bằng đúng cho mọi trường hợp, chỉ có điểm phù hợp với kho tài liệu và tập truy vấn của bạn.", "bpm", "amber"),
    check("Ba yếu tố luôn kéo nhau", "Đánh đổi của truy xuất", [
      "Chất lượng: đúng chunk có được trả về không?",
      "Độ trễ: truy xuất cộng thêm bao lâu mỗi yêu cầu?",
      "Bảo trì: tốn bao công giữ đúng khi kho thay đổi?",
    ], "Ba yếu tố: chất lượng truy xuất, đúng chunk có được trả về không. Độ trễ, khâu truy xuất cộng thêm bao lâu cho mỗi yêu cầu. Và bảo trì, tốn bao nhiêu công sức để giữ đường ống chính xác khi kho tài liệu lớn lên và thay đổi.", "blue"),
    cards("Hai đầu của phổ", [
      ["spark", "Chunk nhỏ + hybrid", "Chất lượng tăng — nhưng độ trễ cũng tăng", "green"],
      ["bpm", "Chunk lớn + chỉ dense", "Nhanh, dễ bảo trì — nhưng sót truy vấn khớp chính xác", "amber"],
    ], "Chunk nhỏ hơn cộng index hybrid thường nâng chất lượng, nhưng độ trễ cũng tăng theo. Chunk lớn hơn cộng chỉ dense thì giảm độ trễ và công bảo trì, nhưng bỏ sót các truy vấn khớp chính xác. Hãy diễn đạt lựa chọn của bạn thành một sự đánh đổi bảo vệ được."),
    cards("Chi phí · Độ phức tạp · Rủi ro", [
      ["alert", "Chi phí", "Thiết kế vừa với truy vấn thật, đừng cho ca cầu toàn nhất", "red"],
      ["wrench", "Độ phức tạp", "Chạy đúng lúc ra mắt vẫn suy giảm âm thầm khi thêm tài liệu", "blue"],
      ["eye", "Rủi ro", "Trả lời tự tin trên sai chunk — phải đo bằng tập dữ liệu gán nhãn", "amber"],
    ], "Về chi phí: hybrid và chunk nhỏ đều tăng chi phí tính toán và độ trễ, hãy thiết kế vừa với truy vấn bạn thực sự có. Về độ phức tạp: mọi lựa chọn chunking và indexing đều phải bảo trì, đường ống đúng lúc ra mắt vẫn có thể suy giảm âm thầm. Về rủi ro: lỗi điển hình là câu trả lời tự tin trên sai chunk. Chất lượng truy xuất không hiện trên đầu ra, phải đo trên tập dữ liệu gán nhãn. Đó là lý do RAG gắn chặt với đánh giá."),
    outro(["Bạn đo chất lượng", "truy xuất thế nào?"], "Chia sẻ cách của bạn 👇", "Bạn đang đo chất lượng truy xuất bằng cách nào? Chia sẻ nhé."),
  ]),

  video("07.4", "Bài tập: thiết kế đường ống RAG cho 4.000 tài liệu", [
    hook("Bài tập thiết kế", ["4.000 tài liệu", "3 loại", "3 kiểu câu hỏi"], ["3 kiểu câu hỏi"],
      "Bài tập: thiết kế đường ống RAG cho một đối tác dịch vụ chuyên nghiệp với khoảng bốn nghìn tài liệu. Dừng video và tự phác thảo trước nhé.", "doc", "amber"),
    story("Đề bài", "Đối tác dịch vụ chuyên nghiệp · ~4.000 tài liệu",
      "Tài liệu: hợp đồng triển khai (cấu trúc chặt, đánh số đề mục), báo cáo tổng kết dự án (văn xuôi dài), sổ tay phương pháp luận (có cấu trúc, quy trình rõ). Câu hỏi: “phương pháp luận nói gì về X?”, “tìm điều khoản chấm dứt trong hợp đồng Acme”, “tóm tắt cách ta xử lý các dự án tương tự”.",
      "Kho dữ liệu gồm ba loại: hợp đồng triển khai khách hàng có cấu trúc chặt và đề mục đánh số; báo cáo tổng kết dự án là văn xuôi dài; và sổ tay phương pháp luận có cấu trúc, quy trình rõ ràng. Đội ngũ hỏi ba kiểu: tra cứu khái niệm, tra cứu chính xác như điều khoản chấm dứt trong hợp đồng Acme, và tổng hợp diện rộng trên nhiều báo cáo. Chunk mỗi loại thế nào, và index thế nào?", "blue", "Đề bài"),
    tier("Chunking cho từng loại", ["Hierarchical", "Semantic"], [
      ["Hợp đồng triển khai", "Hierarchical"], ["Sổ tay phương pháp luận", "Hierarchical"], ["Báo cáo tổng kết dự án", "Semantic"],
    ], "Đáp án mẫu. Hợp đồng triển khai: hierarchical, để giữ phân cấp mục và ngữ cảnh điều khoản nguyên vẹn. Sổ tay phương pháp luận: cũng hierarchical, để giữ cấu trúc quy trình. Báo cáo tổng kết là văn xuôi dài: semantic, chia theo điểm chuyển chủ đề để mỗi chunk tự trọn nghĩa.", "green"),
    cards("Indexing cho toàn kho", [
      ["toolbox", "Hybrid + Reciprocal Rank Fusion", "Dense cho khái niệm & tổng hợp, sparse cho “hợp đồng Acme”", "green"],
      ["bpm", "Đánh đổi chấp nhận", "Chất lượng cao hơn ↔ thêm chi phí, độ trễ, công bảo trì", "amber"],
      ["eye", "Đo bằng eval gán nhãn", "Chất lượng truy xuất phải được đo, không đoán", "blue"],
    ], "Lập chỉ mục cho toàn kho: hybrid, dense cộng sparse, gộp bằng reciprocal rank fusion, để phục vụ cả tra cứu khái niệm, tổng hợp diện rộng, lẫn tra cứu chính xác như hợp đồng Acme. Đánh đổi cần nêu rõ: chất lượng truy xuất cao hơn trên truy vấn hỗn hợp, đổi lại chi phí, độ trễ và công bảo trì cao hơn, và phải đo bằng một bộ eval gán nhãn."),
    outro(["Bạn thiết kế", "khác ở đâu?"], "Comment thiết kế của bạn 👇", "Thiết kế của bạn khác đáp án mẫu ở đâu? Comment nhé. Phần tiếp theo: chiến lược mô hình và ngữ cảnh."),
  ]),
];
