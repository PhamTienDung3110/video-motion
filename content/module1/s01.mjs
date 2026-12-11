// Screen 1 — Định hướng khóa học (orientation)
import { check, item, hook, outro, quiz, slides, video, cards, compare } from "../lib.mjs";

const T = 4;
export default [
  video("01.1", "4 quyết định then chốt khi thiết kế với Claude", [
    hook("Claude Architect · Module 1", ["Thiết kế với Claude", "không chỉ là", "chọn mô hình"], ["chọn mô hình"],
      "Thiết kế giải pháp với Claude không chỉ dừng lại ở việc chọn mô hình. Trước khi xây dựng, có bốn quyết định then chốt bạn cần đưa ra.", "brain"),
    item(1, T, "4 quyết định then chốt", "Claude nên đảm nhiệm phần việc nào?",
      "Phần nào giao Claude, phần nào để hệ thống hiện có, phần nào giữ lại cho con người.",
      "Quyết định thứ nhất: Claude nên đảm nhiệm phần việc nào? Trước khi định hình bất cứ thứ gì, hãy chia rõ phần nào giao cho Claude, phần nào để cho các hệ thống hiện có, và phần nào giữ lại cho con người.", "robot", "blue"),
    item(2, T, "4 quyết định then chốt", "Công việc có hình thái như thế nào?",
      "Tăng cường một lời gọi trực tiếp, tự động hoá một workflow, hay triển khai một agent tự hành động?",
      "Quyết định thứ hai: công việc có hình thái như thế nào? Bạn chỉ đang tăng cường một lời gọi trực tiếp, đang tự động hoá một workflow, hay triển khai một agent có thể tự hành động?", "toolbox", "green"),
    item(3, T, "4 quyết định then chốt", "Gọi tên được kiến trúc tham chiếu?",
      "Chọn kiến trúc tham chiếu ngay từ đầu để tránh những lần đổi hướng tốn kém về sau.",
      "Quyết định thứ ba: bạn có gọi tên được kiến trúc tham chiếu mình chọn không? Chọn một kiến trúc tham chiếu ngay từ đầu giúp bạn tránh những lần đổi hướng tốn kém về sau.", "frame", "amber"),
    item(4, T, "4 quyết định then chốt", "Công việc tương tác với Claude ở đâu?",
      "Chọn đúng điểm truy cập, mô hình và chiến lược ngữ cảnh → hiệu quả và tối ưu chi phí.",
      "Quyết định thứ tư: công việc của bạn tương tác với Claude ở đâu? Chọn đúng điểm truy cập, mô hình và chiến lược ngữ cảnh thì giải pháp vận hành hiệu quả và tối ưu chi phí.", "pin", "red"),
    cards("Mục tiêu của Module 1", [
      ["comment", "Đầu vào", "Một yêu cầu kinh doanh còn mơ hồ từ đối tác", "amber"],
      ["star", "Đầu ra", "Một đề xuất giải pháp cụ thể, bảo vệ được trước phương án thay thế", "green"],
    ], "Trong module này, bạn học cách đưa ra bốn quyết định đó, để biến một bài toán kinh doanh còn mơ hồ thành một đề xuất giải pháp cụ thể, và bảo vệ được lựa chọn của mình trước các phương án thay thế khả thi khác."),
    outro(["Quyết định nào", "bạn hay bỏ qua?"], "Comment số 1–4 👇", "Trong bốn quyết định này, bạn hay bỏ qua quyết định nào nhất?"),
  ]),

  video("01.2", "Học xong Module 1 bạn làm được gì?", [
    hook("Mục tiêu Module 1", ["6 năng lực", "của một", "Kiến trúc sư Claude"], ["Kiến trúc sư Claude"],
      "Học xong Module 1, bạn sẽ có sáu năng lực của một kiến trúc sư giải pháp với Claude.", "grad"),
    check("Mục tiêu 1–3", "Phân tích & chọn mẫu", [
      "Phân rã yêu cầu: Claude / hệ thống hiện có / con người",
      "Chọn lời gọi tăng cường, workflow hay agent — gọi tên cái giá",
      "Chọn kiến trúc tham chiếu hợp hình thái bài toán",
    ], "Một: phân rã yêu cầu của đối tác thành phần do Claude làm, phần do hệ thống hiện có xử lý và phần do con người đảm nhiệm, dùng bốn đặc tính của AI tạo sinh làm lăng kính. Hai: chọn giữa lời gọi tăng cường, workflow và agent, bằng cách gọi tên cái giá phải trả của từng lựa chọn. Ba: chọn kiến trúc tham chiếu phù hợp, và nhận ra khi nào truy xuất đang làm thay việc của trạng thái trực tiếp."),
    check("Mục tiêu 4–6", "Mô hình, ngữ cảnh & điểm truy cập", [
      "Quyết định mô hình, context window, chiến lược ngữ cảnh — eval là cổng duyệt",
      "Biết mỗi điểm truy cập hợp ở đâu: Claude.ai, API, SDK, Claude Code, MCP",
      "Phân biệt điểm truy cập, giao diện phát triển, kênh phân phối",
    ], "Bốn: quyết định có cơ sở về mô hình, context window và chiến lược ngữ cảnh, dùng bộ đánh giá làm cổng duyệt trước mọi lần đổi mô hình. Năm: biết từng điểm truy cập phù hợp ở đâu: Claude.ai, API, SDK, Claude Code hay một MCP server. Sáu: phân biệt điểm truy cập người dùng thấy, giao diện phát triển kỹ sư lập trình, và kênh phân phối doanh nghiệp mua; đồng thời loại trước những lựa chọn bị ràng buộc quản trị hay quy định ngành chặn.", "blue"),
    cards("Module này dành cho ai", [
      ["grad", "Kiến trúc sư giải pháp", "Biến yêu cầu mơ hồ thành giải pháp xây được, cấp ngân sách được, bảo vệ được"],
      ["ban", "Không dạy viết code production", "Dạy các quyết định ở tầng trên mã nguồn"],
      ["bulb", "Luôn cân nhắc đánh đổi", "Chính xác và hợp lý về chi phí khi chạy thật"],
    ], "Module này dành cho kiến trúc sư: người biến một yêu cầu mơ hồ thành giải pháp có thể xây dựng, cấp ngân sách và bảo vệ được. Bạn sẽ không viết mã production. Module dạy những quyết định nằm ở tầng trên mã nguồn, để hệ thống vừa chính xác vừa hợp lý về chi phí khi đi vào thực tế."),
    outro(["Bạn đang ở", "vai trò nào?"], "Comment vai trò của bạn 👇", "Bạn đang làm vai trò nào trong dự án AI? Comment cho mình biết nhé."),
  ]),

  video("01.3", "Lộ trình 4 phần & sai lầm cần cảnh giác", [
    hook("Bản đồ Module 1", ["Mỗi phần", "một quyết định,", "một cái bẫy"], ["một cái bẫy"],
      "Module 1 đi theo một dự án mẫu: nhận bài toán kinh doanh từ đối tác và đi tới một kiến trúc bạn tự tin bảo vệ. Mỗi phần là một quyết định, và mỗi quyết định có một cái bẫy riêng.", "pin"),
    cards("Bối cảnh dự án mẫu", [
      ["alert", "Khách hàng doanh nghiệp", "Môi trường rủi ro cao, chịu quản lý chặt"],
      ["eye", "Demo gọn gàng ≠ đúng", "Có thể thành lỗi bị phát hiện khi kiểm toán 3 tháng sau"],
    ], "Đối tác trong kịch bản là khách hàng doanh nghiệp, hoạt động ở môi trường rủi ro cao và chịu quản lý chặt chẽ. Ở đó, một lựa chọn thiết kế trông rất gọn khi demo có thể trở thành lỗi bị phát hiện trong đợt kiểm toán ba tháng sau.", "red"),
    slides("4 phần của Module 1", [
      ["Phân rã bài toán", "Bẫy: giao quá nhiều việc cho Claude — sai lầm sớm nhất và tốn kém nhất.", "scissors"],
      ["Chọn mẫu kiến trúc", "Lời gọi tăng cường, workflow hay agent — phải gọi tên được cái giá.", "toolbox"],
      ["Kiến trúc tham chiếu", "Bẫy: truy xuất âm thầm làm thay việc của trạng thái giao dịch trực tiếp.", "frame"],
      ["Mô hình, ngữ cảnh, điểm truy cập", "Eval là cổng duyệt trước mọi lần đổi mô hình. Kiểm tra ràng buộc quản trị trước chi phí.", "pin"],
    ], "Phần một, phân rã bài toán: cái bẫy là giao quá nhiều việc cho Claude, đây là sai lầm sớm nhất và tốn kém nhất. Phần hai, chọn mẫu kiến trúc: lời gọi tăng cường, workflow hay agent, và phải gọi tên được cái giá. Phần ba, kiến trúc tham chiếu: cảnh giác khi truy xuất âm thầm làm thay việc của trạng thái giao dịch trực tiếp. Phần bốn, mô hình, ngữ cảnh và điểm truy cập: bộ đánh giá là cổng duyệt trước mọi lần đổi mô hình, và phải kiểm tra ràng buộc quản trị, quy định ngành trước khi tính chi phí hay độ trễ."),
    quiz("Ôn nhanh", "Sai lầm sớm và tốn kém nhất khi phân rã bài toán là gì?", [
      "Chọn mô hình nhỏ trước khi chạy eval",
      "Giao quá nhiều việc cho Claude",
      "Dùng MCP server thay vì API",
    ], 1, "Phải chia việc cho Claude, hệ thống hiện có và con người.",
      "Câu hỏi nhanh: sai lầm sớm và tốn kém nhất khi phân rã bài toán là gì? Chọn mô hình nhỏ trước khi chạy đánh giá, giao quá nhiều việc cho Claude, hay dùng MCP server thay vì API? Đáp án là B: giao quá nhiều việc cho Claude."),
    quiz("Ôn nhanh", "Cái gì là cổng duyệt bắt buộc trước mọi lần đổi mô hình?", [
      "Đối tác duyệt bản demo",
      "Dự báo tiết kiệm chi phí",
      "Bộ đánh giá (evaluations)",
    ], 2, "Chưa qua eval thì chưa đổi mô hình.",
      "Câu tiếp theo: cái gì là cổng duyệt bắt buộc trước mọi lần đổi mô hình? Đối tác duyệt demo, dự báo tiết kiệm chi phí, hay bộ đánh giá? Đáp án là C: bộ đánh giá."),
    compare("Cách học module này", ["Đừng", "Học thuộc 4 phần như các giai đoạn cứng nhắc"], ["Hãy", "Nhận ra quyết định nào đang ở trước mặt — mỗi quyết định cần một nước đi khác"],
      "Cuối cùng, đừng học thuộc bốn phần như các giai đoạn cứng nhắc. Hãy nhận ra quyết định nào đang ở trước mặt bạn, vì mỗi quyết định đòi hỏi một nước đi khác. Ở bài tổng hợp cuối module, bạn sẽ ghép tất cả lại thành một kiến trúc hoàn chỉnh.", "green"),
    outro(["Lưu lại", "để học tiếp phần 2"], "Theo dõi series 🔖", "Lưu video lại và theo dõi để học tiếp phần hai: cách Claude hoạt động."),
  ]),
];
