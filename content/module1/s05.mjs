// Section 05 — Lựa chọn mẫu kiến trúc (screens 11–15)
import { cards, check, compare, flow, hook, item, outro, quiz, quote, slides, stat, story, tier, video } from "../lib.mjs";

const PAT = "3 mẫu kiến trúc";
const SUB = "4 mẫu con của Workflow";

export default [
  video("05.1", "Augmented LLM, Workflow hay Agent?", [
    hook("Lựa chọn mẫu kiến trúc", ["Augmented LLM", "Workflow", "hay Agent?"], ["hay Agent?"],
      "Quyết định tiếp theo: sự tham gia của Claude có hình thái thế nào? Có ba mẫu: Augmented LLM, Workflow và Agent.", "toolbox"),
    item(1, 3, PAT, "Augmented LLM", "Một lần gọi mô hình, có thể thêm tool, truy xuất, extended thinking. Luồng điều khiển không rẽ nhánh theo quyết định của mô hình.",
      "Một: Augmented LLM. Một lần gọi mô hình, có thể kèm công cụ hay truy xuất, nhưng luồng điều khiển không rẽ nhánh theo mô hình. Dùng khi tác vụ rõ ràng và đầu ra kiểm chứng được.", "spark", "green"),
    item(2, 3, PAT, "Workflow", "Các bước đặt tên, điều phối trong mã nguồn của bạn. Ghi log, kiểm thử như phần mềm thường.",
      "Hai: Workflow. Các bước có tên, điều phối trong mã nguồn, nên ghi log và kiểm thử được như phần mềm thường. Dùng khi sai sót có giá thật và các bước biết trước.", "code", "blue"),
    item(3, 3, PAT, "Agent", "Giao mục tiêu + công cụ, mô hình tự chọn chuỗi bước. Luồng điều khiển nằm trong mô hình.",
      "Ba: Agent. Giao mục tiêu và công cụ, mô hình tự quyết chuỗi bước. Chỉ dùng khi lộ trình không liệt kê trước được, và đầu ra bất ngờ vẫn khôi phục được.", "robot", "red"),
    cards("Định vị trên 2 trục: dự đoán & tự chủ", [
      ["spark", "Augmented LLM", "Dự đoán cao · tự chủ thấp — một lệnh gọi có giới hạn", "green"],
      ["code", "Workflow", "Dải giữa — hình thái dự đoán được, phán đoán gói trong từng bước", "blue"],
      ["robot", "Agent", "Tự chủ cao · dự đoán thấp — mô hình làm chủ quỹ đạo", "red"],
    ], "Hai trục: lộ trình dự đoán được tới đâu, và trao bao nhiêu quyền tự chủ. Augmented LLM: dự đoán cao, tự chủ thấp. Workflow ở giữa. Agent: tự chủ cao, dự đoán thấp."),
    cards("Agent: mở khoá năng lực, kèm cái giá", [
      ["star", "Khi nào chọn", "Liệt kê trước các bước lại là phần đắt nhất: điều tra mở, việc dài hạn", "green"],
      ["laptop", "Ví dụ production", "Claude Code tự khám phá codebase lạ, tự quyết đọc file nào", "blue"],
      ["alert", "Ràng buộc bắt buộc", "Công cụ giới hạn, ngân sách mỗi lượt, quyền tường minh, tiêu chí dừng", "red"],
    ], "Agent đáng chọn khi liệt kê trước các bước lại là phần đắt nhất: điều tra mở, việc dài hạn. Claude Code là ví dụ. Nhưng đây cũng là nơi lỗi tập trung nhiều nhất, nên trên production Agent bắt buộc phải có công cụ giới hạn, ngân sách lượt, quyền tường minh và tiêu chí dừng."),
    outro(["Hệ thống bạn", "là mẫu nào?"], "Comment LLM / Workflow / Agent 👇", "Hệ thống AI của bạn đang theo mẫu nào: Augmented LLM, Workflow hay Agent? Comment nhé."),
  ]),

  video("05.2", "4 mẫu con của Workflow: Chaining, Routing, Parallel, Evaluator", [
    hook("Bên trong Workflow", ["Chọn Workflow", "mới là", "một nửa câu trả lời"], ["một nửa câu trả lời"],
      "Chọn Workflow vẫn chưa đủ. Workflow có bốn hình thái, mỗi hình thái là một cách các bước liên hệ với nhau.", "code", "blue"),
    item(1, 4, SUB, "Chaining · Nối chuỗi", "Bước 2 lấy đầu ra bước 1, tuần tự. Ví dụ: trích nghĩa vụ hợp đồng → phân loại rủi ro → soạn memo cho luật sư.",
      "Một: Chaining, nối chuỗi. Bước sau lấy đầu ra bước trước. Ví dụ rà soát hợp đồng: trích nghĩa vụ, phân loại rủi ro, rồi soạn ghi nhớ cho luật sư.", "doc", "blue"),
    item(2, 4, SUB, "Routing · Định tuyến", "Bộ phân loại (thường là Claude) chọn nhánh xử lý. Ví dụ: phiếu hỗ trợ → thanh toán / kỹ thuật / leo thang cho người.",
      "Hai: Routing, định tuyến. Một bộ phân loại quyết định nhánh xử lý. Ví dụ phiếu hỗ trợ: thanh toán đi một nhánh, sự cố kỹ thuật một nhánh, ca leo thang tới con người.", "pin", "green"),
    item(3, 4, SUB, "Parallelization · Song song", "Nhiều lệnh gọi chạy cùng lúc rồi tổng hợp hoặc biểu quyết. Ví dụ: thẩm định 12 hợp đồng nhà cung cấp cùng lúc.",
      "Ba: Parallelization, song song hoá. Các tác vụ con độc lập chạy đồng thời rồi gộp lại. Ví dụ: mười hai hợp đồng nhà cung cấp, mỗi cái một lệnh gọi, gộp thành một báo cáo.", "toolbox", "amber"),
    item(4, 4, SUB, "Evaluator-optimizer · Đánh giá – Tối ưu", "Lệnh 1 soạn nháp, lệnh 2 chấm theo rubric và yêu cầu sửa, lặp tới khi đạt hoặc hết số lần thử.",
      "Bốn: Evaluator-optimizer. Một lệnh soạn nháp, lệnh khác chấm theo tiêu chí và yêu cầu sửa, lặp tới khi đạt. Ví dụ: phản hồi khiếu nại được chấm theo rubric trước khi gửi.", "star", "red"),
    quote("Chọn mẫu đơn giản nhất đáp ứng ngưỡng chịu lỗi và yêu cầu quan sát — chỉ nâng cấp khi số liệu buộc phải nâng.", "Nguyên tắc", "4 mẫu con không loại trừ nhau",
      "Chọn mẫu đơn giản nhất đáp ứng ngưỡng chịu lỗi và yêu cầu quan sát, chỉ nâng cấp khi số liệu buộc phải nâng."),
    quiz("Ôn nhanh", "Thẩm định 12 hợp đồng độc lập, gộp một báo cáo. Mẫu con nào?", ["Chaining", "Routing", "Parallelization"], 2,
      "Không lệnh gọi nào phụ thuộc lệnh khác.",
      "Câu hỏi: thẩm định mười hai hợp đồng độc lập rồi gộp một báo cáo, dùng mẫu con nào? Đáp án là C: Parallelization, vì không lệnh gọi nào phụ thuộc lệnh khác."),
    outro(["Bạn hay dùng", "mẫu con nào?"], "Comment 1–4 👇", "Trong bốn mẫu con, bạn hay dùng mẫu nào nhất? Comment nhé."),
  ]),

  video("05.3", "5 yếu tố chọn đúng mẫu kiến trúc", [
    hook("Khung chọn mẫu", ["5 yếu tố", "đi theo", "đúng trình tự"], ["đúng trình tự"],
      "Năm yếu tố chọn mẫu kiến trúc. Yếu tố đầu tiên loại được một mẫu chính là yếu tố quyết định.", "frame", "amber"),
    slides("Giá phải trả: LLM · Workflow · Agent", [
      ["1. Khả năng dự đoán", "Liệt kê trước các bước được không? LLM thấp · Workflow thấp · Agent CAO — quỹ đạo khó đoán theo thiết kế.", "eye"],
      ["2. Chi phí sai sót", "Sai thì thử lại, bị kiểm toán hay ra toà? LLM trung bình · Workflow thấp nhờ chốt chặn giữa bước · Agent CAO.", "alert"],
      ["3. Khả năng quan sát", "Dựng lại được chuyện đã xảy ra? LLM hộp đen · Workflow log như code thường · Agent là transcript khó cảnh báo.", "monitor"],
      ["4. Ngân sách độ trễ", "LLM nhanh nhất · Workflow cộng dồn theo bước · Agent không có điểm dừng cố định — dự trù ca xấu nhất.", "bpm"],
      ["5. Chi phí token", "LLM ít nhất · Workflow tăng tuyến tính · Agent không giới hạn chặt thường đắt nhất.", "star"],
    ], "Một, khả năng dự đoán: liệt kê trước được các bước không? Hai, chi phí sai sót: sai thì thử lại, bị kiểm toán, hay ra toà? Ba, khả năng quan sát: Workflow ghi log như code, Agent thì như một bản hội thoại. Bốn, độ trễ: Agent không có điểm dừng cố định, dự trù ca xấu nhất. Năm, chi phí token: Agent không giới hạn thường đắt nhất.", "blue"),
    compare("Agent có luôn đắt hơn?", ["Sai", "Agent mặc nhiên tốn kém hơn Workflow"], ["Đúng", "Chi phí do ngữ cảnh tích luỹ và số lần gọi mô hình — thiết kế quan trọng hơn tên mẫu"],
      "Lưu ý: Agent không mặc nhiên đắt hơn Workflow. Thứ chi phối chi phí là lượng ngữ cảnh tích luỹ và số lần gọi mô hình. Một Workflow thiết kế kém có thể tốn hơn một Agent thiết kế tốt. Thiết kế quan trọng hơn tên gọi.", "green"),
    cards("Workflow và Agent hỏng theo cách khác nhau", [
      ["code", "Workflow hỏng", "Một bước trong code bị lỗi — debug bằng công cụ chuẩn", "blue"],
      ["robot", "Agent hỏng", "Mô hình quyết sai ở đâu đó giữa chuỗi lượt — khó phát hiện, khó chẩn đoán", "red"],
      ["alert", "Quyền tự chủ = bề mặt rủi ro", "Giữ điểm truy cập công cụ hẹp nhất có thể", "amber"],
    ], "Workflow hỏng ở một bước trong code. Agent hỏng ở một quyết định sai giữa chuỗi lượt, khó phát hiện hơn nhiều. Quyền tự chủ chính là bề mặt rủi ro, nên giữ quyền công cụ hẹp nhất có thể."),
    outro(["Yếu tố nào", "quyết định với bạn?"], "Comment 1–5 👇", "Với dự án của bạn, yếu tố nào trong năm yếu tố là yếu tố quyết định? Comment nhé."),
  ]),

  video("05.4", "Prompt trước, fine-tuning sau — và đóng gói bằng Skills", [
    hook("Đừng vội fine-tune", ["Prompt chưa ổn?", "Fine-tuning", "thường là nước sai"], ["thường là nước sai"],
      "Prompt thiếu ổn định, nhiều kỹ sư nghĩ ngay tới fine-tuning. Với Claude, đó thường là nước đi sai.", "ban", "red"),
    flow("Lộ trình đúng thứ tự", [
      ["Tối ưu prompt", "Hầu hết vấn đề độ tin cậy là vấn đề prompt"],
      ["Thêm tool use hoặc truy xuất", "Khi riêng prompt chưa đủ"],
      ["Chuyển mẫu mạnh hơn", "Ví dụ Evaluator-optimizer"],
      ["Mới cân nhắc fine-tuning", "Bước cuối cùng, có chủ đích"],
    ], "Đi theo thứ tự: một, tối ưu prompt, vì hầu hết vấn đề độ tin cậy là vấn đề prompt. Hai, thêm công cụ hoặc truy xuất nếu prompt chưa đủ. Ba, chuyển sang mẫu mạnh hơn như Evaluator-optimizer. Chỉ sau đó mới cân nhắc fine-tuning.", "green"),
    check("Fine-tuning có chỗ đứng khi", "Chỉ 3 tình huống", [
      "Lưu lượng rất lớn, chi phí inference là nút thắt",
      "Độ trễ sống còn, mô hình nhỏ chuyên biệt thắng",
      "Cần định dạng nhất quán mà prompt không đạt",
    ], "Fine-tuning chỉ hợp ba trường hợp: lưu lượng rất lớn và chi phí suy luận là nút thắt; độ trễ sống còn; hoặc định dạng nhất quán mà prompt chưa làm được. Và nó trói bạn vào một phiên bản mô hình.", "amber"),
    quote("Fine-tuning Claude chưa mở đại trà — xác nhận với đội phụ trách tài khoản Anthropic trước khi đề xuất.", "Lưu ý khả năng hỗ trợ", "tuỳ mô hình và kênh phân phối",
      "Lưu ý: fine-tuning Claude hiện chưa mở rộng đại trà, quyền truy cập tuỳ mô hình và kênh phân phối. Hãy xác nhận với đội phụ trách tài khoản của Anthropic trước khi đề xuất cho đối tác."),
    slides("Phổ đóng gói năng lực", [
      ["Thuần prompt", "Chỉ có hướng dẫn.", "comment"],
      ["Direct tool use", "Mô hình gọi các hàm trong mã nguồn của bạn.", "wrench"],
      ["Skills-based", "Đơn vị có phiên bản, tái sử dụng: quy trình + hướng dẫn + script, quản trị thống nhất.", "bookmark"],
    ], "Cách đóng gói năng lực có ba mức: thuần prompt, gọi công cụ trực tiếp, và Skill. Chọn Skill khi quy trình lặp lại, cần chia sẻ cho nhiều đội, hoặc cần quản lý phiên bản.", "blue"),
    quote("Agent tự chủ chỉ đúng khi mức hệ trọng và khả năng đảo ngược tương xứng với quyền tự chủ được trao.", "Lăng kính uỷ quyền", "áp cho chính mẫu kiến trúc",
      "Agent tự chủ chỉ đúng khi mức hệ trọng và khả năng đảo ngược tương xứng với quyền tự chủ được trao."),
    outro(["Bạn từng fine-tune", "khi chưa cần?"], "Kể mình nghe 👇", "Bạn từng thấy dự án nào fine-tune khi chưa cần chưa? Kể mình nghe nhé."),
  ]),

  video("05.5", "Cảnh giác: chọn Agent vì “muốn linh hoạt”", [
    hook("Lưu ý · Chọn mẫu", ["Muốn linh hoạt", "nhận về", "bất định"], ["bất định"],
      "Agent hay được chọn chỉ vì tác vụ có cảm giác mở. Đây là chín mươi ngày của một đội như vậy.", "robot", "red"),
    quote("Đến tháng thứ hai, chúng tôi đã viết lại cả Workflow bên trong vòng lặp Agent — chỉ thiếu mỗi phần ghi log.", "Kỹ sư", "buổi hồi cứu sau 90 ngày",
      "Trích dẫn một: chúng tôi chọn Agent vì không muốn gò bó nó quá sớm. Đến tháng thứ hai, chúng tôi đã thêm nhiều công cụ guardrail đến mức về cơ bản đã viết lại cả Workflow bên trong vòng lặp Agent, chỉ thiếu phần ghi log.", "red"),
    quote("Compliance hỏi bước nào duyệt lệnh giải ngân. Chúng tôi chỉ vào một lượt chạy của mô hình.", "Kỹ sư", "buổi hồi cứu sau 90 ngày",
      "Trích dẫn hai: bên tuân thủ hỏi bước nào đã duyệt lệnh giải ngân. Chúng tôi chỉ vào một lượt chạy của mô hình. Họ hỏi phiên bản nào. Trace cho thấy mô hình đã tự nâng cấp hai tuần trước mà không ai thẩm định lại.", "amber"),
    quote("Lộ trình thực tế chỉ có 4 hình thái. Một router và 4 chuỗi xử lý — đáng lẽ tiết kiệm được 6 tháng.", "Kỹ sư", "buổi hồi cứu sau 90 ngày",
      "Trích dẫn ba: khi khai thác lại trace, các lộ trình thực tế chỉ rơi vào đúng bốn hình thái. Đáng lẽ chúng tôi viết một router và bốn chuỗi xử lý, và tiết kiệm được sáu tháng.", "blue"),
    cards("Chuyện gì đã hỏng", [
      ["eye", "Tối ưu cho linh hoạt mơ hồ", "4 lộ trình liệt kê được từ tuần đầu — cần Workflow, không cần Agent", "red"],
      ["ban", "Bất định thành vấn đề tuân thủ", "Không có bước tách biệt, kiểm toán được để chỉ vào", "amber"],
      ["alert", "Phiên bản mô hình không ghim", "Lỗ hổng quản trị — xảy ra với mọi mẫu, không riêng Agent", "blue"],
    ], "Ba lỗi cộng dồn. Một: tối ưu cho linh hoạt mơ hồ, trong khi bốn lộ trình đã liệt kê được ngay tuần đầu. Hai: không có bước tách biệt để kiểm toán viên chỉ vào. Ba: không ghim phiên bản mô hình."),
    compare("Khi chưa chắc chọn mẫu nào", ["Đừng", "Coi Agent là lựa chọn mặc định an toàn"], ["Hãy", "Chọn Agent chỉ khi các bước thật sự không xác định trước được"],
      "Chọn Agent khi chưa chắc không phải lựa chọn an toàn. Các bước đã rõ thì Agent là trả tiền cho linh hoạt không dùng tới. Dùng Agent khi công việc thật sự không đoán trước được.", "green"),
    outro(["Hệ thống bạn", "có mấy lộ trình?"], "Comment con số 👇", "Nếu khai thác trace hệ thống của bạn, có bao nhiêu lộ trình thực tế? Comment con số nhé."),
  ]),

  video("05.6", "Multi-Agent: orchestrator, subagent và fan-out", [
    hook("Hệ thống Multi-Agent", ["Một agent", "không đủ chỗ?", "Chia cho nhiều agent"], ["Chia cho nhiều agent"],
      "Khi bài toán quá lớn cho một ngữ cảnh, thiết kế chuyển sang nhiều agent phối hợp.", "robot", "blue"),
    cards("Hai vai trò", [
      ["brain", "Orchestrator", "Giữ mục tiêu: phân rã, giao việc, tổng hợp — không tự làm việc con", "amber"],
      ["robot", "Subagents", "Nhận tác vụ con khoanh vùng, chạy trong ngữ cảnh riêng, trả kết quả", "blue"],
    ], "Hai vai trò. Orchestrator nắm mục tiêu: phân rã, giao việc, tổng hợp, và không tự làm việc con. Subagent nhận tác vụ đã khoanh vùng, chạy trong ngữ cảnh riêng và trả kết quả."),
    check("Phải thiết kế, không được mặc định", "3 điều bắt buộc", [
      "Cách phân rã công việc thành tác vụ con",
      "Cấu trúc kết quả để orchestrator ghép được",
      "Cách xử lý xung đột hoặc khoảng trống",
    ], "Ba thứ phải được thiết kế, không được để mặc định: cách phân rã công việc thành tác vụ con, cách cấu trúc kết quả của subagent để orchestrator ghép được, và cách orchestrator xử lý xung đột hay khoảng trống khi kết quả trả về.", "blue"),
    flow("Mẫu fan-out", [
      ["Hạng mục quá lớn", "Kiểm toán codebase 400 tệp, tóm tắt 200 văn bản, đối chiếu 50 quy định"],
      ["Tách đơn vị độc lập", "Orchestrator chia hạng mục"],
      ["Mỗi đơn vị một subagent", "Chạy song song khi không phụ thuộc nhau"],
      ["Tổng hợp", "Thành một sản phẩm bàn giao duy nhất"],
    ], "Hình thái phổ biến nhất là fan-out, ví dụ kiểm toán codebase bốn trăm tệp. Orchestrator tách thành đơn vị độc lập, mỗi đơn vị một subagent chạy song song, rồi tổng hợp. Mỗi subagent có ngữ cảnh sạch, và chạy đồng thời.", "amber"),
    cards("Đừng dùng Multi-Agent làm mặc định", [
      ["alert", "Chi phí", "Nhân bội token: mỗi subagent một ngữ cảnh + chi phí tổng hợp", "red"],
      ["robot", "Độ phức tạp", "Mỗi agent thêm = thêm một ranh giới lỗi. Dùng ít agent nhất", "blue"],
      ["eye", "Rủi ro", "Rơi mất đơn vị nhưng bản tổng hợp vẫn tự tin — kiểm chứng độ bao phủ", "amber"],
    ], "Multi-agent nhân bội chi phí token, chỉ dùng khi thật sự vượt một ngữ cảnh. Lỗi nguy hiểm nhất là lỗi âm thầm: một subagent làm rơi đơn vị, orchestrator vẫn tổng hợp đầy tự tin. Hãy kiểm chứng độ bao phủ."),
    outro(["Bạn đã thử", "fan-out chưa?"], "Comment bài toán của bạn 👇", "Bạn có bài toán nào hợp với fan-out không? Comment nhé."),
  ]),

  video("05.7", "Multi-Agent: lỗi nào khôi phục được, đặt con người ở đâu", [
    hook("Khôi phục lỗi", ["Lỗi ở đâu", "thì", "cứu được ở đó?"], ["cứu được ở đó?"],
      "Trong hệ thống multi-agent, câu hỏi kiến trúc cần đặt ra là: mỗi chế độ lỗi có thể khôi phục ở đâu?", "wrench", "amber"),
    cards("Sự bất đối xứng", [
      ["robot", "Subagent lỗi", "Thường khôi phục được: thử lại, chuyển hướng, hoặc đánh dấu khoảng trống", "green"],
      ["brain", "Orchestrator lỗi", "Thường KHÔNG khôi phục được: cả phiên chạy thất bại", "red"],
    ],
      "Lỗi ở subagent thường khôi phục được: thử lại, hoặc đánh dấu khoảng trống. Lỗi ở orchestrator thì cả phiên thất bại. Vì vậy việc của subagent phải thử lại được, còn trạng thái orchestrator phải được bảo vệ.", "blue"),
    item(1, 4, "Bảng lỗi Multi-Agent", "Subagent trả về sai định dạng / rỗng", "Kiểm tra hợp lệ từng kết quả; thử lại hoặc định tuyến lại; ghi nhận khoảng trống thay vì đánh sập phiên.",
      "Lỗi một: subagent trả về sai định dạng hoặc rỗng. Kiểm tra hợp lệ từng kết quả, thử lại hoặc định tuyến lại, và ghi nhận khoảng trống thay vì đánh sập cả phiên.", "doc", "blue"),
    item(2, 4, "Bảng lỗi Multi-Agent", "Hai subagent mâu thuẫn nhau", "Cho orchestrator quy tắc giải quyết xung đột tường minh, hoặc leo thang lên con người.",
      "Lỗi hai: hai subagent trả về kết quả mâu thuẫn. Cho orchestrator một quy tắc giải quyết xung đột tường minh, hoặc leo thang lên con người.", "comment", "amber"),
    item(3, 4, "Bảng lỗi Multi-Agent", "Orchestrator mất mục tiêu / trạng thái", "Bảo vệ trạng thái; lưu checkpoint tiến độ để chạy tiếp thay vì chạy lại từ đầu.",
      "Lỗi ba: orchestrator đánh mất mục tiêu hoặc trạng thái tổng hợp. Bảo vệ trạng thái, lưu checkpoint tiến độ để phiên lỗi chạy tiếp được thay vì chạy lại từ đầu.", "brain", "red"),
    item(4, 4, "Bảng lỗi Multi-Agent", "Trace phân mảnh giữa các agent", "Lan truyền một trace ID dùng chung để dựng lại cả phiên từ đầu đến cuối.",
      "Lỗi bốn: trace bị phân mảnh giữa orchestrator và subagent. Lan truyền một mã trace dùng chung để dựng lại toàn bộ phiên chạy.", "eye", "green"),
    cards("Chốt kiểm tra con người (HITL)", [
      ["alert", "Không đảo ngược / hệ trọng", "Đặt cổng duyệt TRƯỚC khi subagent thực thi", "red"],
      ["eye", "Rủi ro thấp", "Lấy mẫu kiểm tra, không chặn từng hành động", "blue"],
    ],
      "Multi-agent làm được rất nhiều trước khi con người kịp nhìn. Đặt cổng duyệt trước mọi hành động không đảo ngược được; với việc rủi ro thấp thì lấy mẫu kiểm tra. Cổng duyệt là một phần của thiết kế, không gắn vào sau.", "green"),
    outro(["Cổng duyệt", "của bạn đặt ở đâu?"], "Comment nhé 👇", "Trong hệ thống của bạn, cổng duyệt của con người đang đặt ở đâu? Comment nhé."),
  ]),

  video("05.8", "Cảnh giác: fan-out che giấu một đơn vị bị rơi", [
    hook("Lưu ý · Multi-Agent", ["“Đã rà soát 48 mục”", "nhưng hợp đồng", "có 50 mục"], ["có 50 mục"],
      "Bản tóm tắt ghi: đã rà soát bốn mươi tám mục, gắn cờ ba mục. Nghe rất trọn vẹn. Vấn đề là hợp đồng có năm mươi mục.", "alert", "red"),
    story("Bản ghi trace", "Rà soát hợp đồng nhà cung cấp 50 mục",
      "Đội tuân thủ fan-out 50 mục hợp đồng tới các subagent, mỗi subagent trả về đạt / gắn cờ. Bản tóm tắt “Đã rà soát 48 mục, gắn cờ 3 mục” được gửi lên trưởng pháp chế. Thực tế: một subagent timeout không trả gì, một subagent không đọc được trang scan và trả về rỗng.",
      "Hệ thống rà soát hợp đồng năm mươi mục, fan-out mỗi mục một subagent. Bản tóm tắt gọn gàng gửi lên trưởng pháp chế. Thực tế: một subagent bị timeout, một cái khác không đọc được trang scan và trả về rỗng.", "red", "Đội tuân thủ"),
    stat("Không ai nhận ra", 2, " mục", "chưa từng được rà soát", "orchestrator chỉ đếm kết quả nhận được",
      "Hai mục chưa từng được rà soát. Orchestrator chỉ đếm những kết quả nó nhận được, và không có gì buộc bước tổng hợp phải đối chiếu số lượng.", "red"),
    cards("3 lỗ hổng cộng hưởng", [
      ["ban", "Không đối chiếu số lượng", "48 kết quả thành “đã rà soát 48” thay vì “thiếu 2”", "red"],
      ["wrench", "Lỗi khôi phục được, không ai canh", "Timeout và kết quả rỗng trôi qua âm thầm", "amber"],
      ["comment", "Đầu ra nghe hoàn chỉnh", "Sự trôi chảy làm khoảng trống vô hình", "blue"],
    ], "Ba lỗ hổng. Một: không đối chiếu số lượng, nên thiếu hai thành đã rà soát bốn mươi tám. Hai: không ai làm chủ ranh giới subagent. Ba: bản tóm tắt trôi chảy khiến khoảng trống vô hình."),
    compare("Cách khắc phục", ["Đừng", "Tổng hợp trên những gì tình cờ nhận về"], ["Hãy", "Kiểm tra độ bao phủ: số kết quả = số đơn vị đã gửi, lệch thì gắn cờ trước khi ai đọc"],
      "Cách khắc phục: kiểm tra độ bao phủ khi tổng hợp. Số kết quả trả về phải bằng số đơn vị đã điều phối. Nếu lệch, phiên chạy phải gắn cờ trước khi bất kỳ ai đọc bản tóm tắt.", "green"),
    outro(["Pipeline của bạn", "có đếm lại không?"], "Comment Có / Không 👇", "Pipeline fan-out của bạn có đối chiếu số lượng kết quả không? Comment nhé."),
  ]),

  video("05.9", "Kiểm tra: tìm 3 khiếm khuyết trong thiết kế điều phối", [
    hook("Kiểm tra · Phản biện thiết kế", ["6 thành phần", "3 khiếm khuyết", "bạn tìm ra không?"], ["bạn tìm ra không?"],
      "Thiết kế fan-out phân loại kho tài liệu. Sáu thành phần, ba cái có khiếm khuyết. Dừng video và tìm thử nhé.", "eye", "amber"),
    slides("Bản thiết kế nháp · 6 thành phần", [
      ["1. Phân rã theo tài liệu", "Orchestrator chia kho thành đơn vị theo từng tài liệu.", "doc"],
      ["2. Fan-out song song", "Các subagent chạy song song, mỗi cái trả một kết luận.", "robot"],
      ["3. Tổng hợp cộng dồn", "Bước tổng hợp cộng dồn các kết luận thành báo cáo.", "toolbox"],
      ["4. Tự động lưu trữ", "Hành động không đảo ngược, không có cổng duyệt của con người.", "bookmark"],
      ["5. Lỗi subagent", "Không thử lại, không gắn cờ báo thiếu khi subagent lỗi.", "alert"],
      ["6. Trace ID dùng chung", "Lan truyền một mã trace tới mọi subagent.", "eye"],
    ], "Sáu thành phần: một, phân rã kho tài liệu theo từng tài liệu. Hai, subagent chạy song song, mỗi cái trả một kết luận. Ba, bước tổng hợp cộng dồn kết luận thành báo cáo. Bốn, tự động lưu trữ không có cổng duyệt của con người. Năm, subagent lỗi thì không thử lại hay gắn cờ. Sáu, lan truyền trace ID dùng chung.", "blue"),
    tier("Đáp án", ["Hợp lý", "Khiếm khuyết"], [
      ["1 · Phân rã theo tài liệu", "Hợp lý"],
      ["2 · Fan-out song song", "Hợp lý"],
      ["3 · Tổng hợp cộng dồn", "Khiếm khuyết"],
      ["4 · Lưu trữ không cổng duyệt", "Khiếm khuyết"],
      ["5 · Lỗi không thử lại", "Khiếm khuyết"],
      ["6 · Trace ID dùng chung", "Hợp lý"],
    ], "Đáp án: ba, bốn và năm là khiếm khuyết. Một, hai và sáu là thiết kế hợp lý.", "red"),
    item(1, 3, "3 khiếm khuyết", "#3 · Tổng hợp thiếu kiểm tra độ bao phủ", "Chỉ cộng dồn sẽ che giấu đơn vị bị rơi nếu không đối chiếu số kết quả với số đơn vị.",
      "Thành phần ba: tổng hợp thiếu kiểm tra độ bao phủ. Chỉ cộng dồn sẽ che giấu đơn vị bị rơi.", "ban", "red"),
    item(2, 3, "3 khiếm khuyết", "#4 · Hành động không đảo ngược thiếu cổng duyệt", "Mọi hành động không đảo ngược hoặc hệ trọng cần chốt kiểm tra trước khi thực thi.",
      "Thành phần bốn: tự động lưu trữ là hành động không đảo ngược, cần cổng duyệt của con người trước khi thực thi.", "alert", "amber"),
    item(3, 3, "3 khiếm khuyết", "#5 · Ranh giới subagent không được giám sát", "Lỗi khôi phục được sẽ trôi qua âm thầm nếu không thử lại, định tuyến lại hoặc gắn cờ.",
      "Thành phần năm: ranh giới subagent không được giám sát. Lỗi khôi phục được sẽ trôi qua âm thầm nếu không thử lại hoặc gắn cờ.", "wrench", "blue"),
    outro(["Bạn tìm đúng", "mấy/3?"], "Comment điểm của bạn 👇", "Bạn tìm đúng mấy trên ba khiếm khuyết? Comment nhé. Phần tiếp theo: kiến trúc tham chiếu."),
  ]),
];
