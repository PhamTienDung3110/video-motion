// Module 2 · Section 08 — Tổng hợp: danh mục sẵn sàng production, thuật ngữ, tổng kết
import { cards, check, compare, hook, item, outro, quiz, recap, setSeries, slides, stat, story, video } from "../lib.mjs";

setSeries("M2");
const RB = "m2-production-readiness-builder";
const GL = "m2-glossary";
const RC = "m2-recap-five-takeaways";

export default [
  video("08.1", "Tổng hợp: đề bài trợ lý tri thức cho công ty tư vấn", [
    hook("Tổng hợp Module 2", ["5 quyết định.", "1 hệ thống.", "Sẵn sàng production?"], ["Sẵn sàng production?"],
      "Bài tổng hợp của Module 2. Một đề bài, năm quyết định: chiến lược eval, danh mục từ nguyên mẫu lên production, ước lượng và khả thi, mẫu tích hợp, và tư thế kiểm thử A B. Video này nêu đề bài, các video sau đi qua đáp án mẫu.", "star", "amber"),
    story("Đề bài", "Trợ lý tri thức nội bộ · công ty tư vấn 600 người",
      "Truy xuất đoạn trích báo cáo dự án cũ, trả lời về phương pháp luận, soạn nháp hồ sơ trả lời RFP. 12.000 tài liệu, 5–80 trang. Đỉnh 800 yêu cầu/ngày. Trần $3.000/tháng. p95 dưới 8 giây. Có sẵn SSO và hệ quản lý tài liệu. Nhiều tài liệu bảo mật khách hàng theo NDA.",
      "Một công ty tư vấn quản trị sáu trăm nhân sự muốn trợ lý tri thức nội bộ. Trợ lý giúp chuyên viên truy xuất đoạn trích từ báo cáo dự án cũ, trả lời câu hỏi về phương pháp luận của công ty, và soạn bản nháp đầu tiên trả lời hồ sơ mời thầu. Kho gồm mười hai nghìn tài liệu, mỗi tài liệu năm đến tám mươi trang. Lưu lượng đỉnh tám trăm yêu cầu mỗi ngày. Trần chi phí ba nghìn đô mỗi tháng. Độ trễ p chín mươi lăm dưới tám giây. Công ty đã có SSO và hệ thống quản lý tài liệu, và nhiều tài liệu chứa thông tin khách hàng chịu ràng buộc NDA.", "amber", "Công ty tư vấn quản trị"),
    slides("5 quyết định cần đưa ra", [
      ["1 · Chiến lược eval", "Đo độ liên quan truy xuất và chất lượng bản nháp ra sao? Golden dataset? Ràng buộc bảo mật?", "doc"],
      ["2 · POC → production", "Mô hình chi phí có dưới $3.000? Mẫu độ tin cậy nào quan trọng nhất? Chế độ lỗi đáng lo nhất?", "bpm"],
      ["3 · Ước lượng & khả thi", "Qua 4 đặc tính. Tài liệu 80 trang có là ràng buộc? Phương pháp luận độc quyền xử lý sao?", "brain"],
      ["4 · Mẫu tích hợp", "Ranh giới định danh SSO ở đâu? Tài liệu mật xử lý thế nào? Đo đạc những gì?", "toolbox"],
      ["5 · Tư thế A/B", "Giả thuyết, chỉ số, mẫu: cơ sở 70%, cần phát hiện +5 điểm ở 800 yêu cầu/ngày.", "eye"],
    ], "Năm quyết định. Một, chiến lược eval: đo độ liên quan truy xuất và chất lượng bản nháp thế nào, golden dataset ra sao, xử lý ràng buộc bảo mật khách hàng thế nào. Hai, từ nguyên mẫu lên production: chi phí có dưới ba nghìn đô không, mẫu độ tin cậy nào quan trọng nhất, chế độ lỗi nào đáng lo nhất. Ba, ước lượng và khả thi qua bốn đặc tính. Bốn, mẫu tích hợp với SSO và kho tài liệu. Năm, tư thế A B với tỷ lệ thành công cơ sở bảy mươi phần trăm. Dừng video và viết câu trả lời của bạn trước nhé.", "blue"),
    outro(["Viết xong", "5 quyết định chưa?"], "Comment “Xong” 👇", "Bạn đã viết xong năm quyết định chưa? Comment xong rồi xem tiếp đáp án mẫu nhé."),
  ], { screen: RB }),

  video("08.2", "Đáp án mẫu: chiến lược eval và mô hình chi phí", [
    hook("Tổng hợp · Quyết định 1–2", ["Eval trước.", "Chi phí", "theo phân phối"], ["theo phân phối"],
      "Đáp án mẫu cho hai quyết định đầu: chiến lược eval, và danh mục từ nguyên mẫu lên production.", "doc"),
    cards("Quyết định 1 · Chiến lược eval", [
      ["toolbox", "Eval bằng mã", "Trích dẫn đúng schema: tên tài liệu, số trang, mục", "blue"],
      ["brain", "Eval bằng mô hình", "Độ liên quan và độ phù hợp của bản nháp RFP", "purple"],
      ["bookmark", "Golden dataset", "RFP cũ đã xoá mờ tên khách hàng; tài liệu mật chỉ vào khi được phép", "green"],
    ], "Quyết định một. Eval bằng mã kiểm tra trích dẫn tuân thủ schema: tên tài liệu, số trang, mục. Eval bằng mô hình đánh giá độ liên quan và độ phù hợp của bản nháp với hồ sơ mời thầu. Golden dataset xây từ các hồ sơ mời thầu cũ đã xoá mờ tên khách hàng. Tài liệu bảo mật của khách hàng bị loại khỏi tập eval, trừ khi khách hàng đã cho phép tường minh."),
    stat("Quyết định 2 · lưu lượng tháng", 24000, " yêu cầu", "800/ngày × 30 ngày", "≈ 5.200 token vào + 600 token ra mỗi yêu cầu",
      "Quyết định hai, mô hình chi phí: tám trăm yêu cầu mỗi ngày nhân ba mươi ngày là hai mươi bốn nghìn yêu cầu mỗi tháng. Mỗi yêu cầu khoảng hai nghìn token system prompt, ba nghìn token ngữ cảnh truy xuất và hai trăm token câu hỏi, tức khoảng năm nghìn hai trăm token đầu vào, cộng sáu trăm token đầu ra. Ở hạng Sonnet có caching cho system prompt ổn định, chi phí dự phóng nằm trong trần.", "blue"),
    compare("Kết luận “dưới trần” đứng vững tới đâu?", ["Trung bình phẳng", "Giả định mọi yêu cầu tụ quanh 5.200 token → yên tâm dưới trần"], ["Theo phân phối", "Tài liệu 5–80 trang → ngữ cảnh hai đỉnh, đuôi nặng; kiểm bằng phân tích độ nhạy"],
      "Nhưng đó là trung bình phẳng, và câu trả lời phải nói rõ điều này. Kho tài liệu từ năm đến tám mươi trang, nên kích thước ngữ cảnh truy xuất nhiều khả năng phân phối hai đỉnh, và phần đuôi các yêu cầu trích đoạn lớn sẽ làm mô hình trung bình ước tính thấp chi phí. Kết luận dưới trần phải được kiểm bằng phân tích độ nhạy trước khi dựa vào.", "green"),
    cards("Độ tin cậy & chế độ lỗi", [
      ["toolbox", "Mẫu độ tin cậy", "Chuỗi dự phòng Sonnet → Haiku khi độ trễ tăng đột biến", "blue"],
      ["alert", "Chế độ lỗi đáng lo nhất", "Trôi chất lượng truy xuất khi tài liệu mới vào kho, chỉ mục thiếu nhất quán", "red"],
    ], "Về độ tin cậy: chuỗi dự phòng từ Sonnet sang Haiku khi gặp đỉnh độ trễ. Chế độ lỗi nghiêm trọng nhất là trôi chất lượng truy xuất khi tài liệu mới được thêm vào kho. Nếu tài liệu mới được đánh chỉ mục thiếu nhất quán, độ chính xác truy xuất giảm, kéo chất lượng bản nháp đi xuống."),
    outro(["Mô hình chi phí", "của bạn có", "tính phần đuôi không?"], "Comment có / không 👇", "Mô hình chi phí bạn viết có tính tới phần đuôi nặng không, hay dừng ở trung bình? Comment nhé."),
  ], { screen: RB }),

  video("08.3", "Đáp án mẫu: khả thi, tích hợp và tư thế A/B", [
    hook("Tổng hợp · Quyết định 3–5", ["RAG vì kho,", "không vì", "tài liệu dài"], ["tài liệu dài"],
      "Đáp án mẫu cho ba quyết định còn lại: ước lượng và khả thi, mẫu tích hợp, và tư thế kiểm thử A B.", "brain", "purple"),
    slides("Quyết định 3 · qua 4 đặc tính", [
      ["Bộ nhớ làm việc", "Tài liệu 80 trang ≈ 29 nghìn token — vừa context. Nhưng cả kho ≈ 175 triệu token → cần RAG.", "brain"],
      ["Tri thức", "Phương pháp luận độc quyền không có trong dữ liệu huấn luyện → đánh chỉ mục vào cùng lớp RAG.", "pin"],
      ["Khả năng điều hướng", "Cấu trúc system prompt + schema đầu ra cho bản nháp RFP.", "toolbox"],
      ["Kết luận", "Khả thi kèm ràng buộc: độ phủ và độ tươi của chỉ mục truy xuất — ghi vào SOW.", "star"],
    ], "Quyết định ba. Bộ nhớ làm việc: tài liệu dài nhất tám mươi trang, khoảng hai mươi chín nghìn token, nằm gọn trong context window, nên tự nó không phải ràng buộc. Ràng buộc quyết định là quy mô kho: mười hai nghìn tài liệu, khoảng một trăm bảy mươi lăm triệu token, vượt xa mọi context window, và đó là lý do cần RAG. Tri thức: phương pháp luận độc quyền không có trong dữ liệu huấn luyện, nên đánh chỉ mục vào cùng lớp RAG. Khả năng điều hướng: cấu trúc system prompt và schema đầu ra. Điều kiện biên chịu lực là độ bao phủ và độ tươi mới của chỉ mục truy xuất, phải ghi thành ràng buộc vận hành trong bản mô tả công việc.", "purple"),
    check("Quyết định 4 · mẫu tích hợp", "Định danh, dữ liệu, quan sát", [
      "Token SSO xác thực phía máy chủ; vai trò và tập tài liệu được phép do máy chủ tiêm",
      "Lớp truy xuất chặn tài liệu mật theo vai trò dự án, trước khi tới Claude",
      "Tên khách hàng thay bằng mã ẩn danh trước khi vào ngữ cảnh",
      "Ghi phiên bản mô hình, token, cache hit/miss, độ chính xác truy xuất, chấp nhận hay sửa bản nháp",
      "Cảnh báo khi p95 vượt 8 giây hoặc độ chính xác truy xuất giảm",
    ], "Quyết định bốn. Token SSO được xác thực phía máy chủ, vai trò và tập tài liệu được phép do máy chủ tiêm vào system prompt. Tài liệu gắn thẻ mật chỉ được truy xuất bởi chuyên viên có vai trò gắn với dự án khách hàng đó, và lớp truy xuất thực thi kiểm soát này trước khi nội dung tới Claude. Tên khách hàng được thay bằng mã ẩn danh. Ghi phiên bản mô hình, token đầu vào kèm cache hit hay miss, độ chính xác truy xuất, token đầu ra, và tín hiệu chuyên viên chấp nhận hay phải sửa bản nháp. Cảnh báo khi p chín mươi lăm vượt tám giây hoặc độ chính xác truy xuất giảm dưới ngưỡng.", "green"),
    stat("Quyết định 5 · kích thước mẫu", 1500, " phiên/nhóm", "phát hiện 70% → 75%, power 80%, ý nghĩa 5%", "800 yêu cầu/ngày chia 2 nhóm → khoảng 4 ngày",
      "Quyết định năm. Giả thuyết: cấu hình truy xuất mới tăng tỷ lệ chuyên viên chấp nhận bản nháp mà không sửa lớn từ bảy mươi lên ít nhất bảy mươi lăm phần trăm, không làm p chín mươi lăm vượt tám giây, và không tăng chi phí mỗi yêu cầu quá mười phần trăm. Phát hiện mức tăng năm điểm với độ mạnh tám mươi phần trăm và mức ý nghĩa năm phần trăm cần khoảng một nghìn năm trăm phiên mỗi nhóm. Với tám trăm yêu cầu mỗi ngày chia đều hai nhóm, thí nghiệm mất khoảng bốn ngày, hoàn toàn khả thi. Nhớ kiểm soát phân phối đầu vào, phân tầng theo loại hồ sơ mời thầu nếu có thể.", "amber"),
    outro(["Bạn đúng", "mấy quyết định", "trên 5?"], "Comment điểm 👇", "So với đáp án mẫu, bạn đúng mấy quyết định trên năm? Comment nhé."),
  ], { screen: RB }),

  video("08.4", "Thuật ngữ Module 2: 6 cặp hay bị nhầm", [
    hook("Thuật ngữ Module 2", ["Nghe quen.", "Nhưng phân biệt", "được không?"], ["được không?"],
      "Sáu cặp thuật ngữ của Module 2 hay bị dùng lẫn. Nắm đúng định nghĩa giúp bạn nói chuyện chính xác với đội kỹ thuật, pháp chế và chủ bài toán.", "bookmark"),
    slides("Định nghĩa ngắn", [
      ["p50 vs p95", "p50: trung vị. p95: 95% yêu cầu nhanh hơn — mục tiêu thiết kế vì vi phạm SLA nằm ở đuôi.", "bpm"],
      ["Lỗi 5xx vs 429", "5xx: lỗi phía máy chủ, thường tạm thời. 429: bị giới hạn tần suất — điều tiết, không phải hỏng.", "alert"],
      ["Retry vs circuit breaker", "Retry + exponential backoff sát lời gọi API. Circuit breaker ở biên dịch vụ, chặn khi lỗi vượt ngưỡng.", "toolbox"],
      ["BAA vs DPA", "BAA: hợp đồng HIPAA cho PHI, gắn theo cấu hình. DPA: bên kiểm soát – bên xử lý dữ liệu cá nhân.", "doc"],
      ["RAG vs live state", "RAG cho tri thức ổn định. Trạng thái trực tiếp phải tra từ nguồn sự thật bằng tool call.", "pin"],
      ["Eval vs generator-verifier", "Eval đo hệ thống qua phiên bản. Generator-verifier kiểm từng đầu ra lúc chạy.", "star"],
    ], "p năm mươi là trung vị, còn p chín mươi lăm là mức mà chín mươi lăm phần trăm yêu cầu nhanh hơn, dùng làm mục tiêu thiết kế vì vi phạm cam kết nằm ở đuôi chậm. Lỗi năm trăm là lỗi phía máy chủ, thường tạm thời; lỗi bốn trăm hai mươi chín là bị giới hạn tần suất, đang bị điều tiết chứ không hỏng, xử lý bằng backoff. Retry kèm exponential backoff đặt sát lời gọi API; circuit breaker đặt ở biên dịch vụ, chặn yêu cầu khi lỗi vượt ngưỡng. BAA là hợp đồng HIPAA cho dữ liệu sức khoẻ, gắn theo từng cấu hình; DPA là hợp đồng giữa bên kiểm soát và bên xử lý dữ liệu cá nhân. RAG dành cho tri thức ổn định; trạng thái trực tiếp như tồn kho hay đơn hàng phải tra từ nguồn sự thật. Eval đo hệ thống qua các phiên bản; vòng lặp sinh và kiểm chứng kiểm từng đầu ra lúc chạy.", "blue"),
    quiz("Kiểm tra nhanh", "Hệ thống nhận HTTP 429. Cách xử lý đúng?", [
      "Đổi ngay sang nhà cung cấp khác — dịch vụ đã hỏng",
      "Lùi thời gian theo hàm mũ rồi thử lại",
      "Tăng độ dài prompt để giảm số lời gọi",
    ], 1, "429 là điều tiết tạm thời, không phải hỏng hẳn.",
      "Hệ thống nhận mã bốn trăm hai mươi chín. Cách xử lý đúng là gì? Dừng video và chọn nhé. Đáp án là lùi thời gian theo hàm mũ rồi thử lại. Bốn trăm hai mươi chín là điều tiết tạm thời, không phải hỏng hẳn."),
    outro(["Cặp nào", "bạn hay nhầm nhất?"], "Comment cặp thuật ngữ 👇", "Trong sáu cặp này, cặp nào bạn hay nhầm nhất? Comment nhé."),
  ], { screen: GL }),

  video("08.5", "Tổng kết Module 2: 5 điểm cốt lõi", [
    hook("Tổng kết Module 2", ["Từ nguyên mẫu", "đến hệ thống", "production"], ["production"],
      "Năm điểm cốt lõi của Module 2, từ nguyên mẫu đến hệ thống production. Lưu lại để dùng cho bản thiết kế tiếp theo.", "star", "green"),
    item(1, 5, "5 điểm cốt lõi", "Eval là tiêu chí nghiệm thu", "Viết eval trước mã. Golden dataset luôn cập nhật. Eval làm cổng cho mọi đổi mô hình, đổi prompt.",
      "Một, eval là tiêu chí nghiệm thu: viết bộ eval trước mã production, giữ golden dataset cập nhật theo mọi thay đổi, và dùng eval làm cổng cho mọi lần đổi mô hình hay chỉnh prompt.", "doc", "blue"),
    item(2, 5, "5 điểm cốt lõi", "Từ POC lên production", "Ước chi phí, độ trễ ở lưu lượng thật. Retry, dự phòng, circuit breaker ngay từ đầu. Gọi tên chế độ lỗi.",
      "Hai, từ nguyên mẫu lên production: ước tính chi phí và độ trễ ở lưu lượng production trước khi chốt kiến trúc. Đưa retry, chuỗi dự phòng và circuit breaker vào thiết kế ban đầu. Gọi tên chế độ lỗi đặc thù của kiến trúc và ghi biện pháp giảm thiểu.", "toolbox", "amber"),
    item(3, 5, "5 điểm cốt lõi", "Ước lượng & khả thi", "Qua 4 đặc tính. Kết luận theo 1 trong 3 dạng. Ghi điều kiện biên chịu lực cho kết luận kèm ràng buộc.",
      "Ba, ước lượng và khả thi: đưa mọi bài toán qua bốn đặc tính trước khi kết luận. Phát biểu theo một trong ba dạng: khả thi đúng phạm vi, khả thi kèm ràng buộc, hoặc không khả thi. Với kết luận kèm ràng buộc, ghi thành văn bản điều kiện biên chịu lực.", "brain", "purple"),
    item(4, 5, "5 điểm cốt lõi", "Mẫu tích hợp doanh nghiệp", "Định danh xác thực phía máy chủ. Dữ liệu tối thiểu vào ngữ cảnh. Observability ngay khi thiết kế.",
      "Bốn, mẫu tích hợp doanh nghiệp: xác thực định danh phía máy chủ, chỉ đưa lượng dữ liệu tối thiểu cần thiết vào context window, và xây đo đạc quan sát ngay ở giai đoạn thiết kế, không đợi sau sự cố đầu tiên.", "frame", "green"),
    item(5, 5, "5 điểm cốt lõi", "A/B & observability", "Chốt chỉ số chính, kích thước mẫu trước khi chạy. Tách từng yêu cầu khỏi tổng hợp. Lớp chuyển đổi sang KPI.",
      "Năm, kiểm thử A B và observability: xác định chỉ số chính và kích thước mẫu trước khi chạy thử nghiệm. Ở quy mô lớn, tách quan sát theo từng yêu cầu khỏi bảng điều khiển tổng hợp. Và xây lớp chuyển đổi ánh xạ chỉ số kỹ thuật sang chỉ số kinh doanh.", "eye", "red"),
    recap("Module 2 · lưu lại", [
      [["doc"], "Eval trước mã", "blue"],
      [["toolbox"], "Tin cậy từ thiết kế", "amber"],
      [["brain"], "3 kết luận khả thi", "purple"],
      [["frame"], "Định danh phía máy chủ", "green"],
      [["eye"], "Chỉ số định trước", "red"],
    ], "Lưu lại năm điều: eval trước mã, độ tin cậy từ thiết kế, ba kết luận khả thi, định danh phía máy chủ, và chỉ số định trước."),
    outro(["Hoàn thành", "Module 2! 🎉"], "Comment “Xong M2” 👇", "Chúc mừng bạn đã hoàn thành Module 2. Module 3 sẽ bàn về AI có trách nhiệm, an toàn và rủi ro: hàng rào bảo vệ, ngành quản lý chặt, và con người trong vòng lặp. Comment xong M2 nhé."),
  ], { screen: RC }),
];
