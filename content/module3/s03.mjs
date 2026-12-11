// Module 3 · Section 04 — Placing screening and authorization (guardrails)
import { cards, chat, check, compare, flow, hook, item, outro, quiz, quote, setSeries, slides, story, tier, video } from "../lib.mjs";

setSeries("M3");
const GP = "m3-placing-screening-and-authorization";
const WO = "m3-watch-out-single-output-filter";
const PC = "m3-place-the-controls";

export default [
  video("04.1", "3 điểm guardrail trên request path", [
    hook("Guardrail placement", ["Guardrail hỏng", "vẫn có thể", "trông khoẻ mạnh"], ["trông khoẻ mạnh"],
      "Một control dùng để screening request cũng có thể timeout, trả lỗi, hay không kết nối được khi tải cao, như mọi dependency khác. Khác biệt là một guardrail đang hỏng vẫn có thể trông như khoẻ mạnh.", "alert", "red"),
    flow("Request path được bảo vệ", [
      ["Input screening", "Trước model call: request có nên tới mô hình?"],
      ["Model call", "Mô hình sinh phản hồi"],
      ["Tool-call authorization", "Trước mọi side-effecting action"],
      ["Output screening", "Trước khi trả về người dùng"],
    ], "Một request path được bảo vệ có vài điểm quyết định, mỗi điểm trả lời một câu hỏi. Input screening chạy trước model call, quyết định request có nên tới mô hình không. Tool-call authorization chạy trước mọi side-effecting action như gửi email, ghi database hay hoàn tiền, quyết định người gọi này có được phép làm việc đó trong ngữ cảnh này không. Output screening chạy trước khi phản hồi tới người dùng, quyết định thứ mô hình tạo ra có an toàn để trả về không."),
    quote("Một control đặt ở một điểm không làm được gì cho các điểm còn lại.", "Vì sao cần cả ba", "một bộ lọc đơn lẻ không phủ được cả request path",
      "Vì chúng nằm ở những điểm khác nhau và kiểm tra những thứ khác nhau, một control đặt ở một vị trí không hề làm được gì cho các vị trí còn lại. Đó là lý do một bộ lọc đơn lẻ không thể bao phủ toàn bộ request path.", "blue"),
    outro(["Hệ thống của bạn", "có đủ", "3 điểm chưa?"], "Comment điểm còn thiếu 👇", "Hệ thống của bạn đang có điểm guardrail nào, và thiếu điểm nào? Comment nhé."),
  ], { screen: GP }),

  video("04.2", "Model-based hay deterministic ở từng điểm?", [
    hook("Guardrail placement · Kiểu kiểm tra", ["Model-based", "bị né được.", "Deterministic thì giòn"], ["Deterministic thì giòn"],
      "Mỗi điểm quyết định có thể dùng kiểm tra model-based hoặc deterministic. Hai kiểu thất bại theo cách khác nhau, vì vậy chọn đúng kiểu cho từng điểm, và ghép chúng nối tiếp nhau.", "toolbox"),
    item(1, 3, "Kiểu kiểm tra theo điểm", "Input screening", "Model-based: ý định mơ hồ, jailbreak, prompt injection không liệt kê hết. Deterministic: blocklist, regex, độ dài, định dạng.",
      "Input screening. Dùng model-based khi ý định còn mơ hồ và bạn cần bắt các mẫu jailbreak hoặc prompt injection không thể liệt kê hết bằng quy tắc: một mô hình gọn nhẹ phân loại input. Dùng deterministic khi quy tắc rõ ràng: blocklist, regex, kiểm tra độ dài hoặc định dạng. Nhanh hơn, dự đoán được, và không thể bị thuyết phục làm trái.", "eye", "blue"),
    item(2, 3, "Kiểu kiểm tra theo điểm", "Output screening", "Model-based: toxicity, tuân thủ chính sách cần hiểu ngôn ngữ — judge model. Deterministic: chuỗi đã biết, trường cấm, vi phạm schema — validator.",
      "Output screening. Dùng model-based khi đánh giá các phẩm chất như toxicity hay tuân thủ chính sách, đòi hỏi hiểu ngôn ngữ: một judge model chấm output. Dùng deterministic khi kiểm tra một chuỗi đã biết, một trường bị cấm, hay vi phạm schema mà validator bắt được chắc chắn.", "doc", "purple"),
    item(3, 3, "Kiểu kiểm tra theo điểm", "Tool-call authorization", "Hầu như luôn deterministic: allowlist hành động, kiểm tra định danh, phạm vi quyền — phải chứng minh và replay được.",
      "Tool-call authorization. Hiếm khi model-based. Hầu như luôn deterministic: allowlist các hành động hợp lệ, kiểm tra định danh và xác thực phạm vi quyền. Authorization phải là một quyết định bạn chứng minh được và replay được, để audit.", "ban", "red"),
    compare("Hai kiểu thất bại khác nhau", ["Model-based", "Có thể bị né: người dùng diễn đạt lách qua cả judge model mạnh nhất"], ["Deterministic", "Giòn: chỉ chặn đúng thứ đã lập trình — bỏ sót cái chưa lường, chặn quá tay cái na ná"],
      "Một classifier model-based có thể bị né: người dùng có thể diễn đạt input lách qua cả những judge model mạnh nhất. Một quy tắc deterministic thì giòn: nó chỉ chặn đúng những gì được lập trình, bỏ sót cái chưa lường trước, và chặn quá tay cái gì trông na ná. Không control đơn lẻ nào bắt được tất cả, nên chúng được triển khai nối tiếp, và ghi rõ mỗi lớp bỏ sót gì để khoảng trống được lấp chủ động. Cả hai hàng đều là điểm yếu thật, không có lựa chọn nào bị gạch bỏ hoàn toàn.", "blue"),
    outro(["Authorization", "của bạn đang là", "model hay rule?"], "Comment nhé 👇", "Tool-call authorization trong hệ thống của bạn đang là quy tắc deterministic hay đang nhờ mô hình tự quyết? Comment nhé."),
  ], { screen: GP }),

  video("04.3", "Vector thứ hai: injection qua retrieval và tool output", [
    hook("Guardrail placement · Injection", ["Input screening", "đã cho qua.", "Lệnh độc vẫn tới"], ["Lệnh độc vẫn tới"],
      "Input screening chỉ bắt chỉ dẫn do người dùng gửi trực tiếp. Nó không bắt chỉ dẫn nhúng trong nội dung hệ thống truy xuất, hoặc nhận về từ công cụ.", "alert", "red"),
    cards("Đường đi của chỉ dẫn độc hại", [
      ["doc", "Hệ thống RAG", "Lệnh nằm trong tài liệu truy xuất, tới mô hình sau khi input screening đã cho qua", "amber"],
      ["toolbox", "Hệ thống agentic", "Tool response mang chỉ dẫn mà mô hình coi là có thẩm quyền", "red"],
      ["eye", "Control riêng", "Screening retrieved content và tool output trước khi ghép vào context", "green"],
    ], "Trong hệ thống RAG, một chỉ dẫn độc hại nằm trong tài liệu truy xuất sẽ tới được mô hình sau khi input screening đã cho request đi qua. Trong hệ thống agentic, tool response có thể mang chỉ dẫn mà mô hình coi là có thẩm quyền. Đây là injection vector chiếm ưu thế trong các bản triển khai doanh nghiệp có retrieval hoặc tools, và nó cần một control riêng: screening retrieved content và tool output trước khi ghép vào context, bằng cùng classifier model-based bạn dùng cho user input."),
    slides("Khi API trả về refusal", [
      ["stop_reason: refusal", "Streaming classifier can thiệp, Messages API báo bằng stop_reason refusal.", "bell"],
      ["stop_details", "Từ Claude Opus 4.7: hạng mục chính sách + giải thích; null nếu không khớp hạng mục nào.", "doc"],
      ["Điều tuyến theo hạng mục", "Ví dụ cyber, bio… — kiểm tra danh sách hiện hành, đừng ghi cứng; thiếu stop_details thì xử lý tổng quát.", "toolbox"],
      ["Reset context", "Gỡ hoặc viết lại lượt gây refusal trước khi tiếp tục — gửi tiếp nguyên lịch sử sẽ lại bị từ chối.", "spark"],
    ], "Trên API, khi streaming classifier can thiệp, Messages API trả về stop reason refusal. Từ Claude Opus bốn chấm bảy, kèm theo đối tượng stop details mang hạng mục chính sách và lời giải thích, cả hai là null nếu refusal không khớp hạng mục nào. Danh sách hạng mục nằm trong tài liệu stop reasons, ví dụ cyber hay bio; hãy kiểm tra danh sách hiện hành thay vì ghi cứng vào mã. Ứng dụng nên đọc hạng mục và điều tuyến từng nhóm refusal cho phù hợp, và rơi về xử lý tổng quát khi không có stop details. Trước khi tiếp tục, reset context: gỡ hoặc viết lại lượt gây refusal, vì gửi tiếp nguyên lịch sử sẽ tiếp tục bị từ chối.", "purple"),
    outro(["Bạn có screening", "retrieved content", "chưa?"], "Comment có / chưa 👇", "Hệ thống RAG hoặc agent của bạn đã screening retrieved content và tool output chưa? Comment nhé."),
  ], { screen: GP }),

  video("04.4", "Fail open hay fail closed: guardrail hành xử ra sao khi lỗi", [
    hook("Guardrail placement · Khi lỗi", ["Không quyết định", "tường minh?", "Code tự quyết thay bạn"], ["Code tự quyết thay bạn"],
      "Khi một guardrail lỗi, hệ thống bắt buộc phải chọn: cho đi qua, hoặc chặn lại. Nếu bạn không quyết định tường minh, đoạn mã xung quanh sẽ tự quyết thay bạn, và mặc định hầu như luôn là cho đi qua.", "alert", "red"),
    compare("Guardrail do đội bạn tự xây gặp lỗi", ["Fail open", "Cho lưu lượng đi thẳng, không screening — trông như được bảo vệ, thực tế không"], ["Fail closed", "Chặn hành động tiếp theo cho tới khi control khoẻ lại — và ghi log"],
      "Khi classifier do đội bạn tự xây bị lỗi dưới tải cao, hoặc dịch vụ screening không kết nối được, ứng dụng làm một trong hai việc. Fail open: cho lưu lượng đi thẳng qua không screening. Fail closed: chặn mọi hành động tiếp theo cho tới khi control khoẻ lại. Guardrail fail open còn tệ hơn guardrail chặn lưu lượng, vì nó cho bạn cảm giác yên tâm mà thực chất không bảo vệ gì. Đây là cùng lập luận với circuit breaker ở Module 2. Lưu ý: điều này áp dụng cho thành phần đội bạn tự xây, không phải control an toàn tích hợp sẵn trong mô hình của Anthropic.", "green"),
    flow("Request path đầy đủ", [
      ["User request", ""],
      ["Input screening", "Model-based + deterministic, fail closed"],
      ["Model call", ""],
      ["Tool-call authorization", "Allowlist + định danh + phạm vi, trước mọi side effect"],
      ["Output screening", "Judge model hoặc validator, fail closed"],
      ["Response · log mọi cổng chặn/lỗi", "Để tái dựng sự cố"],
    ], "Một request đi theo đúng thứ tự: input screening quyết định nó có tới mô hình không; mô hình sinh phản hồi; mọi tool call mô hình phát ra đi qua authorization trước khi chạy; output screening quyết định phản hồi có được trả về không. Mỗi cổng có thể pass, block hoặc fail, và mỗi lần fail phân giải theo hướng bạn đã chọn. Mọi cổng bị chặn hay bị lỗi đều được ghi log để tái dựng sự cố."),
    cards("Cost · Complexity · Risk", [
      ["bpm", "Cost", "Judge model ở output ≈ gấp đôi chi phí mô hình cho lượt đó", "amber"],
      ["toolbox", "Complexity", "3 điểm, mỗi điểm một kiểu kiểm tra, một hướng xử lý lỗi, một dòng log", "blue"],
      ["alert", "Risk", "Fail open: âm thầm bỏ bảo vệ dưới tải, lộ ra khi đã có sự cố", "red"],
    ], "Cost: mỗi điểm screening thêm một lời gọi hoặc một lần đánh giá quy tắc cho mọi request, và một judge model ở output gần như nhân đôi chi phí mô hình của lượt đó. Complexity: ba điểm control, mỗi điểm một kiểu kiểm tra, một hướng xử lý lỗi và một dòng log, tốn công hơn hẳn một bộ lọc đơn lẻ. Risk: fail open là sai lầm đắt giá, hệ thống âm thầm bỏ lớp bảo vệ dưới tải trong khi bề ngoài vẫn có vẻ được canh giữ."),
    outro(["Guardrail của bạn", "fail open", "hay fail closed?"], "Comment nhé 👇", "Guardrail trong hệ thống của bạn đang fail open hay fail closed, và bạn đã thử làm nó lỗi chưa? Comment nhé."),
  ], { screen: GP }),

  video("04.5", "Skill supply-chain security: audit, sandbox, nguồn tin cậy", [
    hook("Guardrail placement · Skills", ["“Skill là", "hộp đen.", "Sao tin được?”"], ["Sao tin được?”"],
      "Bạn sẽ nghe phản biện này ngoài thực địa: skill là hộp đen, không nhìn thấy hết bên trong cho tới khi nó chạy, vậy làm sao tin được? Nhiệm vụ của kiến trúc sư là xây control bù đắp.", "toolbox", "purple"),
    cards("Vì sao skill là rủi ro supply chain", [
      ["toolbox", "Mã tái sử dụng có phân phối", "Đóng gói kèm chỉ dẫn, đưa vào môi trường của bạn", "blue"],
      ["alert", "Có thể thực thi mã", "Chạy lệnh hệ thống, gọi mạng, chạm file ngay khi được gọi", "red"],
      ["eye", "Screening không thấy", "Mối đe doạ cấy sẵn trong gói, không nằm trong hội thoại", "amber"],
    ], "Skill là mã tái sử dụng, có phân phối, đóng gói kèm một bộ chỉ dẫn và đưa vào môi trường của bạn. Chính mô hình phân phối đó biến nó thành rủi ro supply chain. Một skill không đáng tin có thể chạy lệnh hệ thống, gọi mạng hoặc chạm file ngay khi được gọi. Input filter và prompt screening không nhìn thấy, vì chúng chỉ quan sát hội thoại, còn mối đe doạ đã được cấy sẵn trong gói. Output monitoring chỉ bắt được hệ quả sau khi mã độc đã chạy xong."),
    check("Audit trước khi tin", "Mở gói ra và đọc", [
      "Lời gọi bất thường: network request, shell, file system, đọc credentials",
      "Thao tác ngoài phạm vi: hành vi không khớp mục đích đã công bố",
      "Mục đích công bố = baseline audit; vượt ra là phát hiện cần điều tra",
    ], "Phòng thủ phải dịch lên sớm hơn trong chuỗi. Trước khi gọi một skill, audit nó: mở gói và tìm hai thứ. Một, lời gọi bất thường: network request, thực thi shell, truy cập file system, đọc credentials. Hai, thao tác ngoài phạm vi: skill định dạng văn bản mà gửi tín hiệu ra ngoài, hay trình tóm tắt mà ghi ra ổ đĩa. Mục đích đã công bố là baseline audit của bạn.", "green"),
    slides("Lưới đỡ và phán quyết", [
      ["Runtime confinement", "Least privilege + sandbox: giới hạn file, mạng, không credentials thường trực. Skill sạch vẫn có thể tải mã mới lúc chạy.", "ban"],
      ["Trusted source policy", "Internal registry đã thẩm định, verified publisher, signed release. Đừng mặc định nền tảng đã sàng lọc hộ.", "pin"],
      ["Phán quyết ghi nhận", "Approve · reject · remediate (gỡ lời gọi vi phạm, sandbox, pin bản an toàn, audit lại).", "doc"],
    ], "Audit quyết định thứ gì được vào, nhưng một skill vượt qua thẩm định sạch vẫn có thể kết nối ra ngoài lúc chạy để tải mã chưa từng có trong gói. Vì vậy cần lưới đỡ: chạy skill theo least privilege trong sandbox, giới hạn file, giới hạn mạng, không có credentials thường trực. Thêm trusted source policy: chỉ tin skill từ internal registry đã thẩm định, verified publisher và signed release, và đừng mặc định nền tảng đã sàng lọc hộ. Mọi cuộc audit kết thúc bằng một phán quyết ghi nhận tường minh: approve, reject, hoặc remediate.", "purple"),
    outro(["Đội bạn có", "audit skill", "trước khi dùng không?"], "Comment có / không 👇", "Đội của bạn có audit skill hoặc plugin bên thứ ba trước khi dùng không? Comment nhé."),
  ], { screen: GP }),

  video("04.6", "Cảnh giác: một output filter trông như thiết kế hoàn chỉnh", [
    hook("Watch out · Guardrails", ["Output filter", "chạy hoàn hảo.", "Tiền đã chuyển"], ["Tiền đã chuyển"],
      "Output filtering là control rất dễ chỉ mặt gọi tên: một ô gọn trên sơ đồ, kích hoạt ở đúng chỗ người thẩm định nhìn thấy. Vấn đề là điều quan trọng nhất hệ thống làm có thể đã xảy ra từ trước khi nó chạy.", "alert", "red"),
    flow("Trace: agent có công cụ issue_refund", [
      ["Nhận request", "Chưa cấu hình input screening"],
      ["Mô hình phát tool_use", "issue_refund(order=…)"],
      ["Tool thực thi", "Hoàn tiền đã phát hành — không có authorization gate"],
      ["Output filter kiểm tra văn bản", "Cho qua — hành động đã xong"],
    ], "Đây là trace của một agent chăm sóc khách hàng có quyền gọi công cụ issue refund. Một, nhận request, chưa có input screening. Hai, mô hình phát ra tool use issue refund. Ba, công cụ thực thi, khoản hoàn tiền đã được phát hành, không có cổng authorization trước side effect. Bốn, output filter kiểm tra đoạn văn bản sinh ra, thấy không có gì không an toàn và cho qua. Lúc đó tiền đã chuyển đi rồi."),
    quote("Output screening đánh giá văn bản, không đánh giá hành động.", "Vì sao gãy", "một bộ lọc ở cuối đường không phải một đường đi được bảo vệ",
      "Một control đặt ở một điểm bị coi như phủ cả ba điểm. Output screening đánh giá văn bản chứ không đánh giá hành động. Một side-effecting tool cần authorization trước khi chạy, và input không được screening thì không có cổng chặn nào. Bộ lọc duy nhất của hệ thống này lại nằm sau hành động duy nhất không thể hoàn tác.", "red"),
    outro(["Hành động", "không hoàn tác được", "của bạn có cổng chưa?"], "Comment nhé 👇", "Hệ thống của bạn có hành động nào không thể hoàn tác mà chưa có authorization gate phía trước không? Comment nhé."),
  ], { screen: WO }),

  video("04.7", "Kiểm tra: đặt 4 control vào lưới vị trí × kiểu kiểm tra", [
    hook("Checkpoint · Guardrails", ["4 control.", "6 ô.", "2 ô bỏ trống"], ["2 ô bỏ trống"],
      "Bốn control, mỗi cái trả lời hai câu hỏi: đặt ở đâu trên request path, và kiểm tra kiểu gì, model-based hay deterministic. Lưới có sáu ô, và hai ô sẽ bỏ trống. Tự xếp trước nhé.", "eye", "amber"),
    tier("Đáp án", ["Input · model-based", "Input · deterministic", "Output · model-based", "Authorization · deterministic"], [
      ["A · screening jailbreak, prompt injection", "Input · model-based"],
      ["B · blocklist từ cấm trên tin nhắn", "Input · deterministic"],
      ["C · toxicity judge trên phản hồi", "Output · model-based"],
      ["D · policy check trước khi refund tool chạy", "Authorization · deterministic"],
    ], "Đáp án. A, screening jailbreak và prompt injection: input, model-based, vì ý định mơ hồ không liệt kê hết bằng quy tắc. B, blocklist từ cấm trên tin nhắn: input, deterministic. C, toxicity judge trên phản hồi: output, model-based, vì cần hiểu ngôn ngữ. D, kiểm tra chính sách hoàn tiền trước khi công cụ chạy: authorization, deterministic, vì phải chứng minh và audit được.", "amber"),
    quiz("Kiểm tra nhanh", "Hai ô nào bỏ trống?", [
      "Input model-based và input deterministic",
      "Output deterministic và authorization model-based",
      "Output model-based và authorization deterministic",
    ], 1, "Toxicity judge ở input không thấy phản hồi chưa tồn tại; check ở output không chặn được tool đã chạy.",
      "Hai ô nào bỏ trống? Đáp án là output deterministic, và authorization model-based. Lưu ý thêm: một toxicity judge đặt ở input không nhìn thấy phản hồi vì nó chưa tồn tại, còn một authorization check đặt ở output không chặn được hành động, vì công cụ đã chạy xong."),
    outro(["Bạn xếp đúng", "mấy trên 4?"], "Comment điểm 👇", "Bạn xếp đúng mấy control trên bốn? Comment nhé."),
  ], { screen: PC }),
];
