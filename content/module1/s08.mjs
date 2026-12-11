// Section 08 — Chiến lược mô hình & ngữ cảnh (screens 21–23)
import { bars, cards, check, compare, flow, hook, item, outro, quiz, quote, slides, stat, story, video } from "../lib.mjs";

const TERMS = "4 khái niệm dễ đánh đồng";
const STRAT = "4 chiến lược ngữ cảnh";

export default [
  video("08.1", "3 quyết định cuối & 4 khái niệm hay bị đánh đồng", [
    hook("Mô hình & ngữ cảnh", ["Có kiến trúc rồi", "nhưng chưa", "chạy được"], ["chạy được"],
      "Bạn đã có mẫu kiến trúc và kiến trúc tham chiếu, nhưng chưa có hệ thống sẵn sàng vận hành. Còn ba quyết định nữa, và mỗi quyết định định ra chi phí của cả kiến trúc ở quy mô lớn.", "pin", "amber"),
    check("3 quyết định cộng dồn qua từng request", "Còn lại 3 quyết định", [
      "Mô hình nào phù hợp tác vụ?",
      "Thực sự dùng bao nhiêu context window?",
      "Ngữ cảnh luỹ tiến hay nguyên khối?",
    ], "Một: mô hình nào phù hợp với tác vụ. Hai: thực sự nên dùng bao nhiêu phần context window. Ba: chiến lược ngữ cảnh nên luỹ tiến hay nguyên khối. Các quyết định này cộng dồn qua từng yêu cầu ở lưu lượng production.", "amber"),
    item(1, 4, TERMS, "Context window", "Không gian chú ý đang hoạt động. Trong cửa sổ thì có, ngoài cửa sổ thì không tồn tại. Đặt lại giữa các lần gọi.",
      "Bốn khái niệm hay bị dùng lẫn. Một: context window, không gian chú ý đang hoạt động của mô hình. Mọi thứ bên trong sẵn có cho suy luận, bên ngoài thì không tồn tại. Nó được đặt lại giữa các lần gọi, trừ khi ứng dụng tự quản lý tính liên tục.", "doc", "blue"),
    item(2, 4, TERMS, "Truy xuất (Retrieval)", "Tri thức bên ngoài lấy về lúc truy vấn. Bổ sung cho context window, không thay thế. Mô hình chỉ thấy thứ bộ truy xuất đưa lên.",
      "Hai: truy xuất. Tri thức bên ngoài được lấy về lúc truy vấn từ một kho mà mô hình không giữ. Truy xuất bổ sung cho context window chứ không thay thế. Mô hình chỉ thấy những gì bộ truy xuất đưa lên.", "eye", "green"),
    item(3, 4, TERMS, "Trạng thái ứng dụng bền vững", "Hệ thống của bạn sở hữu: trạng thái đơn, hồ sơ người dùng, số dư. Mô hình cần tool call để lấy.",
      "Ba: trạng thái ứng dụng bền vững, do hệ thống của bạn sở hữu, không phải mô hình. Trạng thái đơn hàng, hồ sơ người dùng, số dư tài khoản. Mô hình không có sẵn, cần một tool call để lấy.", "code", "amber"),
    item(4, 4, TERMS, "Tóm tắt & lớp bộ nhớ", "Tính liên tục do ứng dụng lưu rồi truyền lại. Là lựa chọn kiến trúc, không phải năng lực có sẵn của mô hình.",
      "Bốn: bản tóm tắt và lớp bộ nhớ. Mô hình không có bộ nhớ gốc giữa các lần gọi, nên mọi thứ được giữ lại đều do ứng dụng lưu và truyền ngược vào. Đây là lựa chọn kiến trúc, không phải năng lực có sẵn của mô hình.", "bookmark", "red"),
    outro(["Bạn từng nhầm", "khái niệm nào?"], "Comment 1–4 👇", "Trong bốn khái niệm này, bạn hay thấy team mình nhầm cái nào nhất? Comment nhé."),
  ]),

  video("08.2", "Chọn mô hình & định cỡ context window", [
    hook("Chọn mô hình", ["Bắt đầu từ Sonnet", "dịch chuyển", "có chủ đích"], ["có chủ đích"],
      "Họ mô hình Claude gồm Opus, Sonnet và Haiku, mỗi dòng tối ưu cho một kiểu đánh đổi giữa chi phí, độ trễ và năng lực. Vậy chọn thế nào?", "brain", "blue"),
    cards("Opus · Sonnet · Haiku", [
      ["star", "Opus", "Mạnh nhất: suy luận khó, lập trình nâng cao — khi Sonnet chưa đạt", "amber"],
      ["spark", "Sonnet", "Điểm khởi đầu mặc định", "blue"],
      ["bpm", "Haiku", "Hạ xuống khi eval xác nhận chất lượng chấp nhận được", "green"],
    ], "Opus là mô hình mạnh nhất, cho suy luận đòi hỏi cao, lập trình nâng cao, tổng hợp nghiên cứu khi Sonnet chưa đạt. Nhưng điểm khởi đầu mặc định là Sonnet. Chỉ nâng lên Opus khi bộ đánh giá cho thấy Sonnet không đạt chuẩn. Chỉ hạ xuống Haiku khi bộ đánh giá xác nhận sự đánh đổi chất lượng là chấp nhận được. Đổi mô hình phải dựa trên đo lường, không theo phản xạ."),
    quote("Bộ nhớ làm việc: mọi thứ chạy bình thường — cho tới khi đứt gãy, và đứt gãy rất đột ngột.", "Vách đá bộ nhớ làm việc", "đặc tính có ranh giới cứng nhất",
      "Context window có một vách đá. Bộ nhớ làm việc là đặc tính có ranh giới cứng nhất trong bốn đặc tính: mọi thứ chạy bình thường cho tới khi đứt gãy, và sự chuyển trạng thái diễn ra đột ngột.", "red"),
    cards("Đo bằng token, đừng ước lượng", [
      ["doc", "Mọi thứ đều tính token", "System prompt, lịch sử, tài liệu truy xuất, đầu ra tool, câu trả lời", "blue"],
      ["eye", "Đọc trường usage", "Số token thật trên mọi phản hồi — căn cứ giới hạn và tính phí", "green"],
      ["ban", "Tỷ lệ ký tự/token", "Đổi theo mô hình, tokenizer, ngôn ngữ — chỉ để minh hoạ", "amber"],
    ], "Context window đo bằng token, và mọi thứ đi vào đều tính token: system prompt, lịch sử, tài liệu truy xuất, đầu ra công cụ, câu trả lời. Lượng chữ mỗi token phủ thay đổi theo mô hình, bộ tách token và ngôn ngữ, nên đừng dùng tỷ lệ cố định. Hãy đọc trường usage trên mọi phản hồi: đó là căn cứ cho cả giới hạn lẫn tính phí."),
    compare("Lập ngân sách ngữ cảnh", ["Đừng", "Lập ngân sách sát toàn bộ cửa sổ ngữ cảnh"], ["Hãy", "Dự trù hội thoại lớn nhất + truy xuất + system prompt + phần nháp + biên tăng trưởng"],
      "Hệ quả thực tế: đừng lập ngân sách sát toàn bộ cửa sổ. Hãy dự trù cho hội thoại thực tế lớn nhất, cộng ngữ cảnh truy xuất, system prompt, phần nháp và biên dự phòng tăng trưởng. Context window là mức trần, không phải mục tiêu. Thiết kế sát trần nghĩa là sẽ đụng trần trên production.", "green"),
    outro(["Hệ thống bạn", "đang dùng mô hình nào?"], "Comment Opus / Sonnet / Haiku 👇", "Hệ thống của bạn đang dùng mô hình nào, và có bộ eval để chứng minh lựa chọn đó không?"),
  ]),

  video("08.3", "4 chiến lược ngữ cảnh: nguyên khối, luỹ tiến, RAG, nén", [
    hook("Chiến lược ngữ cảnh", ["Ngữ cảnh", "đến với mô hình", "bằng cách nào?"], ["bằng cách nào?"],
      "Mọi workload production đều chọn, ngầm hay tường minh, cách ngữ cảnh đi tới mô hình ở mỗi lời gọi. Có bốn chiến lược.", "doc", "blue"),
    item(1, 4, STRAT, "Nguyên khối (Monolithic)", "Hợp: tác vụ biên rõ, tiền tố ổn định cho prompt caching. Hỏng: ngữ cảnh tích tụ qua lượt, chi phí tăng tuyến tính.",
      "Một: nguyên khối, nạp toàn bộ vào một prompt. Hợp với tác vụ phạm vi rõ, đầu vào dự đoán được, tiền tố ổn định tận dụng tốt prompt caching. Hỏng khi ngữ cảnh tích tụ qua từng lượt: chi phí và độ trễ tăng tuyến tính, chất lượng chú ý giảm trên ngữ cảnh rất dài, và cửa sổ đầy dần trong âm thầm.", "doc", "red"),
    item(2, 4, STRAT, "Luỹ tiến (Progressive)", "Chỉ mang thứ bước tiếp theo cần. Mặc định đúng cho đa số production. Hỏng: chi tiết bị lược ở lượt trước, khó tái dựng đầu vào.",
      "Hai: luỹ tiến, chỉ mang theo những gì bước tiếp theo cần. Hợp với hội thoại nhiều lượt, vòng lặp agent, workflow nhiều giai đoạn. Đây là mặc định đúng cho phần lớn production. Hỏng khi tác vụ cần mạch lạc xuyên suốt lịch sử, hoặc quyết định phụ thuộc chi tiết đã bị lược, và đầu vào ở bước N khó tái dựng để gỡ lỗi.", "spark", "green"),
    item(3, 4, STRAT, "Truy xuất (RAG)", "Hợp: kho quá lớn, dữ liệu đổi nhanh, cần trích dẫn. Hỏng: tổng hợp nhiều tài liệu, chunk cắt rời bảng/mã, tài liệu đúng lọt khỏi top-k.",
      "Ba: truy xuất. Hợp khi kho tri thức quá lớn, dữ liệu đổi nhanh hơn chu kỳ cập nhật prompt, hoặc bắt buộc có trích dẫn. Hỏng khi truy vấn cần tổng hợp nhiều tài liệu, khi chunk cắt rời bảng biểu hay khối mã, hoặc tài liệu đúng không bao giờ lọt vào top k.", "eye", "blue"),
    item(4, 4, STRAT, "Nén ngữ cảnh (Compaction)", "Hợp: agent chạy dài, chuyển pha workflow. Hỏng: tóm tắt làm rơi mã định danh, con số, quyết định cũ — và gần như một chiều.",
      "Bốn: nén ngữ cảnh, định kỳ tóm tắt phần đã tích tụ. Hợp với agent chạy dài và các điểm chuyển pha. Hỏng khi bản tóm tắt làm rơi chi tiết chịu tải như mã định danh, con số, quyết định trước đó. Bộ tóm tắt cũng là một lời gọi mô hình có chi phí riêng, và nén gần như là thao tác một chiều.", "scissors", "amber"),
    quiz("Ôn nhanh", "Chiến lược nào là mặc định đúng cho phần lớn workload production?", ["Nguyên khối", "Luỹ tiến", "Nén ngữ cảnh"], 1,
      "Chỉ mang theo thứ bước tiếp theo cần.",
      "Câu hỏi: chiến lược nào là mặc định đúng cho phần lớn workload production? Đáp án là B: luỹ tiến."),
    outro(["Bạn đang dùng", "chiến lược nào?"], "Comment 1–4 👇", "Hệ thống của bạn đang dùng chiến lược ngữ cảnh nào? Comment nhé."),
  ]),

  video("08.4", "Kết hợp chiến lược ngữ cảnh: ví dụ coding agent", [
    hook("Kết hợp chiến lược", ["Không chiến lược nào", "gánh nổi", "một mình"], ["một mình"],
      "Bốn chiến lược được học tách biệt, nhưng hệ thống production gần như luôn kết hợp chúng. Xem một coding agent chạy dài làm thế nào.", "code", "green"),
    flow("Coding agent chạy dài", [
      ["Khởi đầu · Tiền tố nguyên khối", "Mô tả tác vụ + vài tệp chỉ định — nhỏ, ổn định, hợp prompt caching"],
      ["Đang xử lý · Luỹ tiến", "Mỗi tool call nối thêm cập nhật mới nhất"],
      ["Khám phá · Truy xuất đúng lúc", "Tìm trong codebase, kéo đúng lát cắt cần"],
      ["Ngữ cảnh đầy · Nén", "Tóm tắt điều đã thử và rút ra, bỏ đầu ra tool nguyên văn"],
    ], "Khởi đầu phiên: nạp mô tả tác vụ và vài tệp người dùng chỉ định, đó là tiền tố nguyên khối nhỏ và ổn định, lý tưởng cho prompt caching. Đang xử lý: mỗi lời gọi công cụ nối thêm vào ngữ cảnh, đó là luỹ tiến. Khám phá: agent cần một tệp chưa nạp, tìm trong codebase và kéo kết quả vào, đó là truy xuất đúng lúc. Khi ngữ cảnh đầy: tóm tắt những gì đã thử và đã rút ra, đó là nén ngữ cảnh.", "green"),
    cards("Thiếu một lớp là hỏng", [
      ["doc", "Chỉ nguyên khối", "Đụng giới hạn ngữ cảnh", "red"],
      ["spark", "Chỉ luỹ tiến", "Không tìm được mã chưa nạp", "amber"],
      ["eye", "Chỉ truy xuất / chỉ nén", "Mất mạch điều đã thử · không có gì để nén", "blue"],
    ], "Chỉ dùng nguyên khối sẽ đụng giới hạn. Chỉ luỹ tiến thì không tìm được mã chưa nạp. Chỉ truy xuất thì mất mạch những gì đã thử. Chỉ nén thì chẳng có gì để nén cho đến khi các chiến lược khác tạo ra quỹ đạo."),
    check("Thiết kế hệ thống ngữ cảnh", "Hỏi 4 câu tách biệt", [
      "Cần gì ngay từ đầu? → lớp nền nguyên khối",
      "Cần gì từ các bước gần nhất? → cửa sổ luỹ tiến",
      "Có thể cần lấy thêm gì? → lớp truy xuất",
      "Nén được gì mà không mất chi tiết? → chính sách nén",
    ], "Khi thiết kế, hãy hỏi bốn câu tách biệt. Mô hình cần gì ngay từ đầu: đó là lớp nền nguyên khối. Cần gì từ các bước gần nhất: cửa sổ luỹ tiến. Có thể cần lấy thêm gì theo nhu cầu: lớp truy xuất. Tư liệu cũ nào nén được mà không mất chi tiết quyết định: chính sách nén.", "blue"),
    quote("Chiến lược ngữ cảnh và định cỡ ngữ cảnh là hai quyết định tách biệt.", "Nguyên tắc", "gộp làm một là nơi thiết kế đi sai",
      "Lưu ý: chiến lược ngữ cảnh và định cỡ ngữ cảnh là hai quyết định tách biệt. Chúng tương tác nhưng không quyết định lẫn nhau. Gộp làm một là nơi phần lớn thiết kế quản lý ngữ cảnh đi sai hướng."),
    outro(["Hệ thống bạn", "thiếu lớp nào?"], "Comment nhé 👇", "Hệ thống ngữ cảnh của bạn đang thiếu lớp nào trong bốn lớp? Comment nhé."),
  ]),

  video("08.5", "Extended thinking & cổng eval trước mọi lần đổi mô hình", [
    hook("Extended thinking", ["“Bật lên", "cũng chẳng hại gì”?", "Sai rồi"], ["Sai rồi"],
      "Extended thinking: bật lên cũng chẳng hại gì? Thực tế, mỗi lần bật là trả thêm tiền và độ trễ trên mọi lời gọi.", "brain", "red"),
    cards("Extended thinking là gì", [
      ["brain", "Lượt suy luận tính phí", "Suy luận trong khối thinking token riêng trước câu trả lời", "blue"],
      ["wrench", "Điều khiển bằng effort", "Adaptive thinking + effort trên thế hệ mới; budget_tokens đã bị bỏ", "green"],
      ["alert", "Tính như output token", "Theo số token thật tiêu thụ, không theo độ dài bản tóm tắt", "amber"],
    ], "Extended thinking là năng lực theo từng yêu cầu: mô hình suy luận trong một khối thinking token riêng trước khi trả lời. Trên các thế hệ mới, adaptive thinking cùng tham số effort là cách điều khiển khuyến nghị, cơ chế budget tokens thủ công đã bị ngưng. Hãy kiểm tra hỗ trợ hiện hành tại trang tài liệu. Thinking token tính phí như output token, theo số token thật tiêu thụ chứ không theo độ dài bản tóm tắt hiển thị, và cộng thêm độ trễ."),
    flow("Quy tắc bật extended thinking", [
      ["Chạy eval khi đang TẮT", "Đo độ chính xác hiện tại"],
      ["Tối ưu prompt trước", "Hầu hết khoảng trống là vấn đề prompt"],
      ["Vẫn thiếu? Mới bật", "Lý do phải là khoảng trống đã đo được"],
    ], "Quy tắc rất thẳng: chạy eval khi chưa bật. Tối ưu chính prompt trước. Nếu độ chính xác vẫn chưa đạt, lúc đó mới cân nhắc bật. Lý do để bật phải đến từ khoảng trống độ chính xác đã đo, không phải giả định bật lên cũng chẳng hại gì.", "blue"),
    quote("Đổi mô hình là một lần triển khai mã nguồn — và phải được đối xử đúng như vậy.", "Cổng eval", "mọi thay đổi mô hình là thay đổi hành vi",
      "Mọi thay đổi mô hình đều là thay đổi hành vi của hệ thống. Hoán đổi giữa hai mô hình là một lần triển khai mã nguồn, và phải được đối xử đúng như vậy."),
    check("Tối thiểu cần 3 thứ", "Cổng eval trước khi phát hành", [
      "Bộ prompt kiểm thử có đầu ra chuẩn đã xác thực",
      "Hàm chấm điểm: rubric bằng mô hình hoặc bằng code",
      "Ngưỡng chênh lệch đặt TRƯỚC khi chạy eval",
    ], "Tối thiểu cần ba thứ: một bộ prompt kiểm thử tuyển chọn, có đầu ra chuẩn đã xác thực, phủ đúng phân bố công việc thực tế. Một hàm chấm điểm, bằng mô hình theo rubric hoặc bằng code. Và một ngưỡng chênh lệch đặt trước, dưới ngưỡng thì không phát hành. Đặt ngưỡng sau khi chạy eval là viết tiêu chí nghiệm thu sau khi đã build xong.", "green"),
    outro(["Team bạn có", "cổng eval chưa?"], "Comment Có / Chưa 👇", "Team bạn đã có cổng eval trước mỗi lần đổi mô hình chưa? Comment nhé."),
  ]),

  video("08.6", "Tình huống: hạ Sonnet xuống Haiku đúng cách", [
    hook("Tình huống thực tế", ["Hạ mô hình", "để tiết kiệm", "mà không vỡ chất lượng"], ["mà không vỡ chất lượng"],
      "Một đường ống xử lý tài liệu chạy Sonnet sáu tháng và tiêu hết ngân sách. Đội muốn chuyển sang Haiku. Đây là cách làm đúng.", "doc", "green"),
    flow("Quy trình", [
      ["Bộ eval 250 tài liệu", "Đáp án xác thực thủ công, phân tầng theo loại tài liệu"],
      ["Chạy cả hai mô hình", "Cùng dữ liệu, cùng một rubric"],
      ["Đọc dấu hiệu suy giảm", "Theo từng loại tài liệu, không chỉ điểm trung bình"],
    ], "Đội xây bộ eval hai trăm năm mươi tài liệu đại diện, đáp án xác thực thủ công, phân tầng theo loại tài liệu trong lưu lượng thật. Cỡ mẫu đủ lớn để điểm từng loại có ý nghĩa. Rồi chạy cả hai mô hình trên cùng dữ liệu, chấm bằng cùng một rubric.", "blue"),
    bars("Điểm trích xuất (rubric)", [
      ["Sonnet · TB", 0.94, "green"], ["Haiku · TB", 0.86, "blue"], ["Haiku · loại A", 0.71, "red"], ["Haiku · loại B", 0.74, "red"],
    ], "Kết quả: Sonnet trung bình không phẩy chín tư, Haiku trung bình không phẩy tám sáu. Nhưng độ lệch tập trung ở hai loại tài liệu, nơi Haiku chỉ đạt không phẩy bảy mốt và không phẩy bảy tư. Các loại còn lại đều trong ngưỡng.",
      { decimals: 2, highlightIndex: 2, footnote: "Ngưỡng hoàn tác: mọi loại tài liệu ≥ 0.85", accent: "amber" }),
    compare("Tiêu chí hoàn tác đã chốt TRƯỚC", ["Chuyển toàn phần", "Bị bác: 2 loại tài liệu < 0.85"], ["Chuyển bán phần", "2 loại khó → Sonnet, còn lại → Haiku qua bộ phân loại sẵn có"],
      "Tiêu chí hoàn tác đã chốt từ trước: bất kỳ loại tài liệu nào dưới không phẩy tám lăm thì bác bỏ. Hai loại đã vượt ranh giới, nên chuyển toàn phần bị bác. Giải pháp: định tuyến hai loại khó về Sonnet qua bộ phân loại sẵn có, các loại còn lại sang Haiku. Chi phí giảm đáng kể mà không suy giảm chất lượng.", "green"),
    quote("Tiêu chí hoàn tác quyết định trước khi có dữ liệu — để khi số liệu về, không ai phải tự thương lượng với chính mình.", "Bài học", "điểm trung bình tổng sẽ che khuất phương án bán phần",
      "Bài học không nằm ở các con số, mà ở chỗ tiêu chí hoàn tác được quyết định trước khi dữ liệu về. Khi số liệu xuất hiện, đội không phải tự thương lượng với chính mình, và bộ eval làm lộ ra phương án bán phần mà một điểm trung bình duy nhất sẽ che khuất."),
    outro(["Bạn có đặt", "ngưỡng trước không?"], "Comment nhé 👇", "Khi đổi mô hình, bạn có đặt ngưỡng hoàn tác trước khi chạy eval không? Comment nhé."),
  ]),

  video("08.7", "Cảnh giác: mặc định Opus ở mọi nơi — vượt chi phí gấp 7 lần", [
    hook("Lưu ý · Chọn mô hình", ["“Dùng mô hình", "tốt nhất”", "= hoá đơn gấp 7"], ["= hoá đơn gấp 7"],
      "Khi demo buộc phải thành công và đối tác ngồi ngay trong phòng, câu nghe thông minh nhất là: dùng mô hình tốt nhất. Chín mươi ngày sau, hoá đơn tới.", "alert", "red"),
    stat("90 ngày sau ra mắt", 7, "×", "chi phí so với ước tính", "độ trễ trung vị 2,3 giây so với mục tiêu 800 ms · hài lòng không đổi",
      "Chín mươi ngày sau ra mắt: chi phí hằng tháng gấp bảy lần ước tính. Độ trễ trung vị hai phẩy ba giây, so với mục tiêu tám trăm mili giây. Và điểm hài lòng của khách hàng không nhúc nhích.", "red"),
    cards("Nguyên nhân cộng hưởng", [
      ["ban", "Opus ở mọi lời gọi", "Không chọn mô hình theo bước vì không có eval theo bước", "red"],
      ["eye", "Chi phí xem theo tháng", "Khoảng cách dự kiến ↔ thực chi lộ ra sau nhiều tuần", "amber"],
      ["brain", "Thinking trên bộ phân loại", "Cộng độ trễ và chi phí cho bước không cần suy luận", "blue"],
    ], "Nguyên nhân: mọi lời gọi đều dùng Opus, vì không có bộ eval theo từng bước để chứng minh nên chọn khác. Chi phí được rà theo tháng thay vì tính ngay khi phát triển. Và extended thinking lại bật trên bộ phân loại định tuyến, vốn không cần suy luận gì."),
    flow("Đội đã sửa", [
      ["Thêm eval hồi cứu", "Phủ công việc thật của từng bước"],
      ["Phân loại → Haiku", "Không suy giảm trên eval"],
      ["Tóm tắt giữa ống → Sonnet", "Không suy giảm trên eval"],
      ["Soạn phản hồi cuối → giữ Opus", "Nơi duy nhất eval chứng minh xứng đáng"],
    ], "Đội đã sửa: thêm bộ eval hồi cứu cho từng bước. Chuyển bước phân loại sang Haiku, bước tóm tắt giữa đường ống sang Sonnet, cả hai không suy giảm. Giữ Opus ở bước soạn phản hồi cuối, nơi duy nhất eval chứng minh xứng đáng.", "green"),
    bars("Sau khi sửa", [
      ["Độ trễ trước (ms)", 2300, "red"], ["Độ trễ sau (ms)", 940, "green"], ["Mục tiêu (ms)", 800, "blue"],
    ], "Kết quả: chi phí hằng tháng giảm bảy mươi mốt phần trăm. Độ trễ trung vị giảm từ hai nghìn ba trăm xuống chín trăm bốn mươi mili giây. Điểm hài lòng giữ nguyên.",
      { footnote: "Chi phí hằng tháng giảm 71% · hài lòng giữ nguyên", highlightIndex: 1, accent: "green" }),
    quote("Không chọn mô hình đồng nghĩa với chọn mô hình đắt nhất.", "Bài học", "eval là thứ duy nhất giúp quyết định bậc mô hình bảo vệ được",
      "Ba bài học. Không quyết định bậc mô hình tự nó là một quyết định ngầm, rơi vào phương án đắt nhất. Chi phí lộ ra chậm hơn quá trình xây dựng nhiều tuần. Và thiếu eval lúc xây dựng thì không có căn cứ nào để phản biện câu dùng mô hình tốt nhất.", "red"),
    outro(["Mỗi bước của bạn", "dùng mô hình nào?"], "Comment pipeline của bạn 👇", "Mỗi bước trong pipeline của bạn đang dùng mô hình nào? Comment nhé."),
  ]),

  video("08.8", "Kiểm tra: tìm tham số chịu tải của chi phí & độ trễ", [
    hook("Kiểm tra · Máy tính chi phí", ["Chi phí và độ trễ", "đều phải", "trong ngân sách"], ["trong ngân sách"],
      "Bài kiểm tra với máy tính chi phí và độ trễ: chỉnh bậc mô hình, chiến lược ngữ cảnh, số lời gọi mỗi ngày và extended thinking, sao cho cả chi phí lẫn độ trễ đều nằm trong ngân sách.", "bulb", "amber"),
    slides("4 nút điều chỉnh", [
      ["Bậc mô hình", "Opus · Sonnet · Haiku", "brain"],
      ["Chiến lược ngữ cảnh", "Luỹ tiến · Nguyên khối", "doc"],
      ["Số lời gọi mỗi ngày", "Lưu lượng", "bpm"],
      ["Extended thinking", "Bật · Tắt", "spark"],
    ], "Bốn nút điều chỉnh: bậc mô hình, chiến lược ngữ cảnh, số lời gọi mỗi ngày, và extended thinking. Mục tiêu là cấu hình đáp ứng cả trần chi phí lẫn ngân sách độ trễ, không đánh đổi cái này lấy cái kia. Có nhiều hơn một cấu hình hợp lệ.", "blue"),
    quiz("Câu hỏi quyết định", "Đã có cấu hình đạt. Nới thiết lập nào sẽ phá ngân sách đầu tiên?", [
      "Số lời gọi — đầu vào không đổi được",
      "Tham số của ràng buộc chủ đạo",
      "Không có — xanh rồi thì đổi thoải mái",
    ], 1, "Tham số chịu tải gắn với ngân sách ít biên dự phòng nhất.",
      "Câu hỏi: khi đã có cấu hình đạt, thiết lập đơn lẻ nào nếu nới lỏng sẽ phá ngân sách đầu tiên? Đáp án là B: tham số điều khiển của ràng buộc chủ đạo."),
    cards("Tham số chịu tải", [
      ["bpm", "Độ trễ chặt hơn", "Bậc mô hình + extended thinking", "blue"],
      ["star", "Chi phí chặt hơn", "Bậc mô hình + chiến lược ngữ cảnh", "amber"],
      ["bulb", "Gọi tên tường minh", "Biến cấu hình từ may mắn thành bảo vệ được", "green"],
    ], "Nếu độ trễ là ràng buộc chặt hơn, tham số chịu tải là bậc mô hình và extended thinking. Nếu chi phí chặt hơn, đó là bậc mô hình và chiến lược ngữ cảnh. Gọi tên nó một cách tường minh là thứ biến cấu hình của bạn từ may mắn thành có thể bảo vệ được."),
    outro(["Ràng buộc chủ đạo", "của bạn là gì?"], "Comment Chi phí / Độ trễ 👇", "Với hệ thống của bạn, ràng buộc chủ đạo là chi phí hay độ trễ? Comment nhé. Phần tiếp: prompt như một phần kiến trúc."),
  ]),
];
