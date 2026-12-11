// Section 11 — Tổng hợp & ôn tập (screens 31–33) + hoàn thành module
import { cards, check, hook, item, outro, quiz, recap, slides, story, video } from "../lib.mjs";

const G = "Thuật ngữ Module 1";

export default [
  video("11.1", "Bài tổng hợp: kiến trúc rà soát hợp đồng cho hãng luật", [
    hook("Tổng hợp Module 1", ["5 quyết định", "1 kiến trúc", "bảo vệ được"], ["bảo vệ được"],
      "Bài tổng hợp: ghép cả năm quyết định của module thành một kiến trúc hoàn chỉnh mà bạn dám bảo vệ trước hội đồng thẩm định.", "frame", "purple"),
    story("Đề bài", "Hãng luật 180 luật sư · rà soát hợp đồng",
      "Luật sư cộng sự cao cấp mất 12–18 giờ/tuần đọc hợp đồng (trung bình 35 trang) để gắn cờ điều khoản lệch playbook; đầu ra là PDF sửa đỏ kèm ghi chú. Hãng dùng iManage, có LLM gateway riêng đã được CIO duyệt, chịu ràng buộc bảo mật luật sư–thân chủ. Mục tiêu: giảm 60% thời gian, luật sư cao cấp vẫn là người duyệt cuối.",
      "Hãng luật một trăm tám mươi luật sư. Luật sư cộng sự cao cấp mất mười hai tới mười tám giờ mỗi tuần đọc hợp đồng, trung bình ba mươi lăm trang, để gắn cờ điều khoản lệch playbook của hãng. Hãng dùng iManage, có LLM gateway riêng đã được duyệt, và chịu ràng buộc bảo mật luật sư thân chủ. Mục tiêu: giảm sáu mươi phần trăm thời gian, nhưng luật sư cao cấp vẫn duyệt cuối. Dừng video và tự phác kiến trúc trước nhé.", "blue", "Đề bài"),
    slides("4 phương án", [
      ["A · Claude.ai + Project", "Luật sư tải hợp đồng vào Project có playbook. Workflow song song, Sonnet, luỹ tiến.", "monitor"],
      ["B · API, nạp cả playbook", "Sau SSO + gateway. Toàn bộ playbook nhồi vào system prompt mọi lời gọi.", "doc"],
      ["C · API, agent mở + Opus", "Agent tự quyết cách xử lý, có công cụ iManage. Opus ở mọi lời gọi.", "robot"],
      ["D · API, workflow + evaluator", "Song song từng phần + evaluator cưỡng chế schema. Playbook truy xuất theo điều khoản. Sonnet mặc định.", "star"],
    ], "Bốn phương án. A: xây trên Claude chấm ai, luật sư tải hợp đồng vào một Project có playbook. B: API sau SSO và gateway, nhưng nhồi toàn bộ playbook vào system prompt ở mọi lời gọi. C: API, một agent mở tự quyết cách xử lý, và Opus ở mọi lời gọi. D: API, workflow song song từng phần kèm lượt evaluator cưỡng chế schema, playbook truy xuất theo từng điều khoản, Sonnet mặc định.", "blue"),
    quiz("Bạn chọn phương án nào?", "Phương án nào đứng vững trước hội đồng thẩm định?", ["A", "B", "C", "D"], 3,
      "Chỉ D đúng cả 5 quyết định.",
      "Phương án nào đứng vững trước hội đồng thẩm định? Đáp án là D."),
    cards("Vì sao A, B, C gãy", [
      ["ban", "A · sai điểm truy cập", "Claude.ai cấp người tiêu dùng — vi phạm ràng buộc đặc quyền", "red"],
      ["doc", "B · sai chiến lược ngữ cảnh", "Nhồi nguyên khối playbook thay vì truy xuất theo điều khoản", "amber"],
      ["robot", "C · sai mẫu & mô hình", "Agent mở cho quy trình cố định, Opus khắp nơi không có eval", "blue"],
    ], "Vì sao ba phương án kia gãy? A sai điểm truy cập: Claude chấm ai cấp người tiêu dùng bị ràng buộc đặc quyền loại trừ. B sai chiến lược ngữ cảnh: nhồi nguyên khối cả playbook vào mọi lời gọi thay vì truy xuất theo điều khoản. C sai mẫu và mô hình: agent mở cho một quy trình rà soát cố định, và Opus ở mọi nơi mà không có eval chứng minh."),
    check("Phương án D · đủ 5 quyết định", "Kiến trúc bảo vệ được", [
      "Điểm truy cập: API/SDK trong web app nội bộ, SSO + gateway đã duyệt",
      "Mẫu: workflow song song từng phần + evaluator cưỡng chế schema",
      "Phân việc: iManage lấy tài liệu · playbook có phiên bản ở hệ thống hãng · Claude trích, phân loại, soạn redline",
      "Mô hình & ngữ cảnh: Sonnet + luỹ tiến; thinking chỉ khi eval chứng minh",
      "Con người: luật sư cao cấp ký duyệt, điều khoản độ tin cậy thấp được gắn cờ",
    ], "Phương án D chốt đủ năm quyết định. Điểm truy cập: API hoặc SDK trong ứng dụng web nội bộ, SSO và gateway đã duyệt. Mẫu: workflow song song từng phần, kèm evaluator cưỡng chế schema. Phân việc: iManage lấy tài liệu, playbook có phiên bản nằm ở hệ thống của hãng và được truy xuất theo điều khoản, Claude trích xuất, phân loại và soạn bản sửa đỏ. Mô hình và ngữ cảnh: Sonnet mặc định, ngữ cảnh luỹ tiến, extended thinking chỉ bật khi eval chứng minh. Con người: luật sư cao cấp ký duyệt mọi đầu ra, điều khoản độ tin cậy thấp được gắn cờ.", "green"),
    outro(["Thiết kế của bạn", "gần phương án nào?"], "Comment A / B / C / D 👇", "Thiết kế bạn tự phác gần với phương án nào nhất? Comment nhé."),
  ]),

  video("11.2", "Thuật ngữ (1/3): Claude.ai, Claude Code, API, SDK, Agent SDK", [
    hook(G, ["8 thuật ngữ", "về nền tảng", "& công cụ"], ["& công cụ"],
      "Bảng thuật ngữ Module 1, phần một: tám thuật ngữ về nền tảng và công cụ. Lưu lại để tra cứu nhé.", "bookmark", "blue"),
    slides("Nền tảng & công cụ", [
      ["Claude.ai", "Sản phẩm chat cho người dùng cuối: web, di động, Claude Desktop. Projects, trình kết nối dựng sẵn.", "monitor"],
      ["Claude Code", "Công cụ lập trình tác tử: đọc tệp, sửa mã, chạy lệnh trong ranh giới phân quyền. CLI, IDE, desktop, web.", "code"],
      ["Terminal", "Giao diện văn bản để gõ lệnh cho hệ điều hành — còn gọi là dòng lệnh hay shell.", "laptop"],
      ["IDE", "Môi trường phát triển tích hợp: trình soạn mã, gỡ lỗi… ví dụ VS Code, PyCharm.", "code"],
      ["API", "Cách trực tiếp gửi yêu cầu tới Claude từ mã của bạn — kiểm soát trọn prompt, mô hình, tham số.", "wrench"],
      ["SDK", "Thư viện theo ngôn ngữ bọc API bằng mã chuẩn của ngôn ngữ đó.", "toolbox"],
      ["Wrapper · Lớp bọc", "Mã bao quanh mã/thư viện/API khác để dễ dùng hơn hoặc thêm tính năng.", "frame"],
      ["Claude Agent SDK", "Môi trường chạy tác tử quản lý sẵn — cùng vòng lặp vận hành Claude Code, cho TypeScript và Python.", "robot"],
    ], "Claude chấm ai: sản phẩm chat cho người dùng cuối trên web, di động và desktop, có Projects và trình kết nối dựng sẵn. Claude Code: công cụ lập trình tác tử, đọc tệp, sửa mã, chạy lệnh trong ranh giới phân quyền. Terminal: giao diện văn bản để gõ lệnh cho hệ điều hành. IDE: môi trường phát triển tích hợp, như VS Code. API: cách trực tiếp gửi yêu cầu tới Claude từ mã của bạn, kiểm soát trọn prompt, mô hình, tham số. SDK: thư viện theo ngôn ngữ bọc API. Wrapper, lớp bọc: mã bao quanh một thư viện hay API khác cho dễ dùng hơn. Và Claude Agent SDK: môi trường chạy tác tử quản lý sẵn, cùng vòng lặp vận hành Claude Code.", "blue"),
    outro(["Lưu lại", "để tra cứu"], "Theo dõi phần 2 🔖", "Lưu video lại để tra cứu, và xem tiếp phần hai về dữ liệu và ngữ cảnh."),
  ]),

  video("11.3", "Thuật ngữ (2/3): MCP, RAG, live state, nguồn chuẩn", [
    hook(G, ["8 thuật ngữ", "về dữ liệu", "& kết nối"], ["& kết nối"],
      "Bảng thuật ngữ phần hai: tám thuật ngữ về dữ liệu và kết nối.", "bookmark", "green"),
    slides("Dữ liệu & kết nối", [
      ["MCP", "Model Context Protocol — chuẩn mở để kết nối Claude với công cụ và dữ liệu qua một máy chủ chuyên biệt.", "pin"],
      ["CSP delivery route", "Đường lưu lượng API tới Claude: trực tiếp Anthropic, AWS Bedrock, GCP Vertex AI, Microsoft Foundry.", "frame"],
      ["Corpus · Kho tài liệu", "Tập tài liệu mà hệ thống truy xuất tìm kiếm trên đó: kho tri thức, chính sách, sổ tay.", "doc"],
      ["Retrieval · Truy xuất", "Lấy thông tin từ nguồn ngoài lúc nhận yêu cầu, đưa cho mô hình kèm câu hỏi.", "eye"],
      ["Live state · Trạng thái trực tiếp", "Dữ liệu biến đổi: trạng thái đơn, tồn kho, giá, lịch hẹn — đúng lúc 10 giờ có thể sai lúc 10 giờ 05.", "bpm"],
      ["Authoritative · Nguồn chuẩn", "Nguồn được thống nhất coi là chính xác: hệ thống ghi nhận chính, bảng chính sách đang áp dụng.", "star"],
      ["Parametric knowledge", "Tri thức mô hình học lúc huấn luyện, nằm trong trọng số — trả lời từ trí nhớ, không tra cứu.", "brain"],
      ["Tool use · Gọi công cụ", "Claude gọi hàm, API, dịch vụ ngoài trong lúc phản hồi; tự quyết khi nào gọi, truyền gì.", "wrench"],
    ], "MCP: chuẩn mở để kết nối Claude với công cụ và nguồn dữ liệu qua một máy chủ chuyên biệt. Tuyến triển khai CSP: đường lưu lượng API tới Claude, trực tiếp Anthropic hoặc qua Bedrock, Vertex, Foundry. Corpus: kho tài liệu mà hệ thống truy xuất tìm kiếm. Retrieval: lấy thông tin từ nguồn ngoài lúc nhận yêu cầu. Live state: dữ liệu biến đổi như trạng thái đơn, tồn kho, giá. Authoritative: nguồn được thống nhất coi là chính xác. Parametric knowledge: tri thức mô hình học lúc huấn luyện, nằm trong trọng số. Và tool use: Claude gọi hàm hay dịch vụ ngoài trong lúc phản hồi.", "green"),
    outro(["Lưu lại", "để tra cứu"], "Theo dõi phần 3 🔖", "Lưu video lại, và xem tiếp phần ba về vận hành và chất lượng."),
  ]),

  video("11.4", "Thuật ngữ (3/3): ngữ cảnh, thinking, eval, shippable", [
    hook(G, ["9 thuật ngữ", "về vận hành", "& chất lượng"], ["& chất lượng"],
      "Bảng thuật ngữ phần ba: chín thuật ngữ về vận hành và chất lượng.", "bookmark", "amber"),
    slides("Vận hành & chất lượng", [
      ["Monolithic · Nguyên khối", "Nạp mọi thứ vào ngữ cảnh ngay từ đầu — dễ làm, nhưng phình to và chạm trần.", "doc"],
      ["Progressive · Tăng tiến", "Nạp ngữ cảnh theo giai đoạn khi cần — tập trung và rẻ hơn mỗi lượt.", "spark"],
      ["Prompt caching", "Lưu các phần lặp lại của prompt để không xử lý lại ở mỗi yêu cầu.", "bookmark"],
      ["Extended thinking", "Mô hình suy luận trong khối token riêng trước khi chốt câu trả lời.", "brain"],
      ["Adaptive thinking", "Mô hình tự quyết có nghĩ và nghĩ bao nhiêu, điều hướng bằng mức nỗ lực (effort).", "bulb"],
      ["Deterministic rule", "Quy tắc luôn cho cùng đầu ra với cùng đầu vào — không biến thiên.", "code"],
      ["Eval · Bộ đánh giá", "Tập kiểm thử có cấu trúc đo mô hình đã đủ tốt trên một tác vụ chưa, trả về điểm để so sánh.", "star"],
      ["Observability", "Nhìn thấy hệ thống đang làm gì, tái dựng vì sao, phát hiện sự cố.", "eye"],
      ["Shippable", "Sẵn sàng production: đạt ngưỡng chính xác, độ trễ, chi phí; qua eval và cổng phát hành.", "grad"],
    ], "Monolithic: nạp mọi thứ vào ngữ cảnh ngay từ đầu, dễ làm nhưng phình to. Progressive: nạp theo giai đoạn khi cần. Prompt caching: lưu các phần lặp lại của prompt để không xử lý lại. Extended thinking: mô hình suy luận trong khối token riêng trước khi trả lời. Adaptive thinking: mô hình tự quyết có nghĩ và nghĩ bao nhiêu, điều hướng bằng mức nỗ lực. Deterministic rule: quy tắc luôn cho cùng đầu ra với cùng đầu vào. Eval: tập kiểm thử có cấu trúc đo mô hình đủ tốt chưa. Observability: nhìn thấy hệ thống đang làm gì và vì sao. Và shippable: sẵn sàng production, đã qua eval và cổng phát hành.", "amber"),
    quiz("Ôn nhanh", "Thinking token của extended thinking được tính phí thế nào?", [
      "Miễn phí, giảm độ trễ",
      "Như token đầu vào được cache",
      "Như output token, và tăng độ trễ",
    ], 2, "Đó là lý do chỉ bật khi eval chứng minh.",
      "Câu hỏi: thinking token được tính phí thế nào? Đáp án là C: như output token, và làm tăng độ trễ."),
    outro(["Thuật ngữ nào", "bạn mới biết?"], "Comment nhé 👇", "Trong hai mươi lăm thuật ngữ, thuật ngữ nào bạn mới biết lần đầu? Comment nhé."),
  ]),

  video("11.5", "5 điều cốt lõi của Module 1", [
    hook("Tổng kết Module 1", ["5 điều", "kiến trúc sư Claude", "phải nhớ"], ["phải nhớ"],
      "Tổng kết Module 1: năm điều cốt lõi mà một kiến trúc sư giải pháp với Claude phải nhớ.", "grad", "purple"),
    item(1, 5, "Điều cốt lõi", "Phân rã trước khi vẽ kiến trúc", "Chia việc cho Claude, hệ thống sẵn có và con người — dựa trên hành vi của mô hình ở từng phần việc.",
      "Một: phân rã bài toán là nước đi phải làm trước khi vẽ kiến trúc. Chia việc vào ba nhóm: Claude, hệ thống sẵn có, và con người, dựa trên hành vi của mô hình ở từng phần. Bỏ qua bước này, bạn sẽ ép Claude làm việc mà hệ thống khác làm rẻ hơn.", "scissors", "red"),
    item(2, 5, "Điều cốt lõi", "Chọn mẫu = chọn mức tự chủ", "Augmented LLM → workflow → agent. Ràng buộc chặt nhất trong 5 yếu tố là yếu tố quyết định.",
      "Hai: chọn mẫu kiến trúc chính là chọn mức tự chủ sẽ trao. Augmented LLM, workflow và agent là các điểm trên cùng một phổ. Năm yếu tố: dự đoán, chi phí sai sót, quan sát, độ trễ, chi phí. Ràng buộc chặt nhất là yếu tố quyết định.", "toolbox", "blue"),
    item(3, 5, "Điều cốt lõi", "Dùng kiến trúc tham chiếu trước khi tự phát minh", "Agent, RAG, xử lý tài liệu, routing, coding agent. Đừng bao giờ dùng retrieval thay cho live state.",
      "Ba: hãy tìm tới kiến trúc tham chiếu đã kiểm chứng trước khi tự phát minh. Năm mẫu: Agent, RAG, đường ống xử lý tài liệu, routing, và coding agent. Sai lầm phổ biến nhất là dùng truy xuất thay cho trạng thái trực tiếp.", "frame", "green"),
    item(4, 5, "Điều cốt lõi", "Bắt đầu Sonnet · đổi mô hình = phát hành", "Eval định nghĩa “tốt hơn”, tiêu chí hoàn tác đặt TRƯỚC. Ưu tiên ngữ cảnh luỹ tiến.",
      "Bốn: bắt đầu với Sonnet và coi mọi lần đổi mô hình như một bản phát hành: có bộ eval định nghĩa thế nào là tốt hơn, và tiêu chí hoàn tác đặt trước khi đổi. Với ngữ cảnh, luỹ tiến bền hơn nguyên khối.", "brain", "amber"),
    item(5, 5, "Điều cốt lõi", "Chọn điểm truy cập theo công việc", "Không theo thứ có sẵn trên kệ. Gọi tên đánh đổi ngay khi khuyến nghị — nó báo khi nào cần chuyển.",
      "Năm: chọn điểm truy cập theo công việc nó phải làm, không theo thứ có sẵn trên kệ. Gọi tên sự đánh đổi ngay khi khuyến nghị, chính điều đó sau này sẽ báo cho bạn khi nào cần chuyển đổi.", "pin", "purple"),
    recap("Module 1 · lưu lại", [
      [["scissors"], "Phân rã trước", "red"],
      [["toolbox"], "Mẫu = mức tự chủ", "blue"],
      [["frame"], "Kiến trúc tham chiếu", "green"],
      [["brain"], "Sonnet + eval gate", "amber"],
      [["pin"], "Điểm truy cập theo việc", "purple"],
    ], "Lưu lại năm điều này: phân rã trước, mẫu là mức tự chủ, dùng kiến trúc tham chiếu, Sonnet kèm cổng eval, và chọn điểm truy cập theo công việc."),
    outro(["Hoàn thành", "Module 1! 🎉"], "Comment “Xong M1” 👇", "Chúc mừng bạn đã hoàn thành Module 1. Comment xong M1, và theo dõi để học tiếp Module 2 về đánh giá nhé."),
  ]),
];
