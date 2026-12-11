// Module 2 · Section 05 — Tích hợp doanh nghiệp
import { cards, check, compare, flow, hook, item, outro, quiz, quote, setSeries, slides, video } from "../lib.mjs";

setSeries("M2");
const IP = "m2-enterprise-integration-patterns";
const WO = "m2-watch-out-pii-in-prompt";
const CK = "m2-critique-the-integration-diagram";

export default [
  video("05.1", "5 điểm truy cập: dùng phương thức tích hợp nào, khi nào", [
    hook("Tích hợp doanh nghiệp", ["Quyết định", "đầu tiên:", "điểm truy cập"], ["điểm truy cập"],
      "Ước lượng quy mô cho biết hệ thống cần làm gì. Các mẫu tích hợp cho biết hệ thống cắm vào ngăn xếp doanh nghiệp ra sao. Quyết định đầu tiên trong mọi bản tích hợp là: kết nối qua điểm truy cập nào.", "frame"),
    slides("5 điểm truy cập · dùng khi nào · đánh đổi gì", [
      ["Direct API", "Toàn quyền kiểm soát yêu cầu, phản hồi, lỗi. Đổi lại: tự xây retry, streaming, điều phối công cụ.", "toolbox"],
      ["SDK Python / TypeScript", "Lo lớp HTTP, giao diện có kiểu, vẫn giữ điều phối trong mã của bạn. Nâng phiên bản cần rà soát.", "doc"],
      ["Claude Code", "Cho lập trình viên viết, rà soát, điều hướng mã. Không làm backend sản phẩm đa khách hàng.", "spark"],
      ["Agent SDK", "Vòng lặp nhiều lượt được quản lý sẵn trong sản phẩm. Đổi lại: ít kiểm soát chi li từng bước.", "brain"],
      ["MCP", "Chuẩn hoá kết nối tới công cụ, dịch vụ nội bộ, tách tích hợp khỏi điều phối. Gỡ lỗi khó hơn gọi hàm trực tiếp.", "pin"],
    ], "Năm điểm truy cập. Direct API: bạn toàn quyền kiểm soát cách dựng yêu cầu, xử lý phản hồi và lỗi, nhưng phải tự xây logic thử lại, streaming và điều phối công cụ. SDK Python hoặc TypeScript: lo lớp HTTP, cho giao diện có kiểu rõ ràng, trong khi phần điều phối vẫn nằm trong mã của bạn; đổi lại, nâng phiên bản SDK đôi khi đổi hành vi và cần rà soát. Claude Code: dành cho lập trình viên viết, rà soát và điều hướng mã nguồn, không phải backend cho sản phẩm đa khách hàng. Agent SDK: vòng lặp nhiều lượt được quản lý sẵn ngay trong sản phẩm, lo lặp bước, thực thi công cụ và điều kiện dừng, đổi lại ít kiểm soát chi li từng bước. MCP: giao thức chuẩn để kết nối công cụ và dịch vụ nội bộ, tách lớp tích hợp khỏi lớp điều phối, nhưng gỡ lỗi lời gọi công cụ phức tạp hơn gọi hàm trực tiếp.", "blue"),
    compare("Claude Code cho sản phẩm hướng khách hàng?", ["Sai", "Dùng Claude Code làm backend chat cho khách hàng đa tenant"], ["Đúng", "Tích hợp sản phẩm dùng Claude API, client SDK hoặc Agent SDK"],
      "Một lỗi hay gặp: dùng Claude Code làm backend cho sản phẩm hướng khách hàng. Claude Code được xây cho quy trình phát triển của lập trình viên. Tích hợp sản phẩm đa khách hàng nên dùng Claude API, client SDK, hoặc Agent SDK.", "green"),
    quiz("Kiểm tra nhanh", "Tác vụ chỉ cần một lượt yêu cầu – phản hồi, không suy luận nhiều lượt trên công cụ. Agent SDK có phải lựa chọn đúng?", [
      "Có — Agent SDK luôn tốt hơn API thô",
      "Không — một lượt đơn lẻ thì API hoặc SDK là đủ",
      "Có — vì nó hỗ trợ cả Python lẫn TypeScript",
    ], 1, "Agent SDK đáng giá khi cần vòng lặp nhiều lượt trên công cụ.",
      "Tác vụ chỉ cần một lượt yêu cầu và phản hồi, không cần suy luận nhiều lượt trên công cụ. Agent SDK có phải lựa chọn đúng không? Dừng video và chọn nhé. Đáp án là không. Agent SDK đáng giá khi Claude cần hành động xuyên nhiều lượt. Một lượt đơn lẻ thì API hoặc SDK là đủ."),
    outro(["Bạn đang", "tích hợp qua", "điểm truy cập nào?"], "Comment API / SDK / MCP 👇", "Dự án của bạn đang tích hợp Claude qua điểm truy cập nào: API, SDK, Agent SDK hay MCP? Comment nhé."),
  ], { screen: IP }),

  video("05.2", "Tuân thủ đi trước: ma trận ràng buộc sang tích hợp", [
    hook("Tích hợp doanh nghiệp · Tuân thủ", ["Ràng buộc pháp lý", "loại phương án", "trước tiên"], ["trước tiên"],
      "Các ràng buộc pháp lý và chính sách loại bỏ lựa chọn điểm truy cập trước khi mọi quyết định khác được đưa ra. Phần này đi sâu thêm một tầng: tuyến chạy, mẫu kết nối, định danh, dữ liệu, và nhật ký cho từng ràng buộc. Lưu ý, đây không phải tư vấn pháp lý, hãy làm việc với đội pháp chế của tổ chức bạn.", "alert", "amber"),
    item(1, 5, "Ma trận ràng buộc", "Đặc quyền luật sư – thân chủ", "Gateway do hãng luật phê duyệt: giữ API key, thực thi quyền truy cập, ghi nhật ký kiểm toán thuộc sở hữu hãng.",
      "Đặc quyền luật sư và thân chủ: API chạy phía sau ứng dụng riêng của hãng luật, đi qua một cổng gateway được hãng phê duyệt. Gateway giữ API key, thực thi ai được truy cập gì, và tạo nhật ký kiểm toán thuộc quyền sở hữu của hãng. Người dùng đăng nhập qua SSO, quyền do máy chủ gán.", "bookmark", "purple"),
    item(2, 5, "Ma trận ràng buộc", "HIPAA · dữ liệu PHI", "Tuyến có BAA: Claude API trực tiếp, AWS Bedrock, Google Vertex AI. BAA phải phủ đúng cấu hình đang dùng.",
      "HIPAA với dữ liệu sức khoẻ được bảo vệ: API chạy trên cấu hình được Thoả thuận Đối tác Kinh doanh, BAA, bao phủ. Các tuyến đủ điều kiện gồm Claude API trực tiếp có ký BAA với Anthropic, AWS Bedrock, và Google Vertex AI. BAA phải phủ đúng cấu hình cụ thể đang dùng, không chỉ nhà cung cấp nói chung. Dữ liệu PHI được lược bỏ chỉ còn phần tác vụ cần, ưu tiên mã tham chiếu.", "doc", "green"),
    item(3, 5, "Ma trận ràng buộc", "GDPR & lưu trú dữ liệu", "inference_geo hiện hỗ trợ “us” và “global”. Cần ghim dữ liệu EU → đi tuyến đám mây.",
      "GDPR và lưu trú dữ liệu: quá trình thực thi mô hình được khoanh trong khu vực đã duyệt, qua tuyến đám mây hoặc qua tham số inference geo trên Claude API. Tham số này hiện hỗ trợ us và global, chưa ghim trực tiếp tại EU. Khi bản triển khai yêu cầu lưu trú dữ liệu EU, nên dùng tuyến đám mây như AWS Bedrock hoặc Google Vertex AI.", "pin", "blue"),
    item(4, 5, "Ma trận ràng buộc", "FedRAMP & chính phủ", "Claude for Government, Bedrock GovCloud, Vertex Assured Workloads. Claude Enterprise trên direct API không thay thế được.",
      "FedRAMP và khối chính phủ: bản tích hợp chạy trên cấu hình có chứng nhận FedRAMP ở đúng mức tác động. Tuyến đủ điều kiện gồm Claude for Government, AWS Bedrock GovCloud và Google Vertex Assured Workloads. Claude Enterprise trên direct API không có chứng nhận FedRAMP, nên không thể thay thế các tuyến này.", "ban", "red"),
    item(5, 5, "Ma trận ràng buộc", "Chính sách lưu trú nội bộ", "Tuyến đúng là tuyến CIO đã duyệt — bất kể đội kỹ thuật thích gì.",
      "Chính sách lưu trú dữ liệu nội bộ: bản tích hợp chạy trên nhà cung cấp đám mây mà tổ chức đối tác đã phê duyệt. Tuyến đúng là tuyến CIO đã thông qua, bất kể mức độ thuận tiện hay sở thích của đội kỹ thuật. Lớp Claude kế thừa kiểm soát hiện hữu, và nhật ký đổ về hạ tầng ghi nhật ký sẵn có.", "star", "amber"),
    flow("Đi qua ràng buộc theo đúng thứ tự", [
      ["Quy định / chính sách chi phối", "HIPAA, GDPR, FedRAMP, nội bộ…"],
      ["Điểm truy cập & tuyến còn lại", "Cái gì vượt qua bộ lọc"],
      ["Chọn mẫu tích hợp", "Gateway, cloud, khoanh vùng"],
      ["Ghi định danh, dữ liệu, quan sát", "Yêu cầu đi kèm từng lớp"],
    ], "Trước khi bắt đầu thiết kế, đi qua các ràng buộc theo đúng thứ tự: xác định quy định hoặc chính sách chi phối, xác định điểm truy cập và tuyến nào còn khả dụng, chọn mẫu tích hợp phù hợp, rồi ghi tài liệu cho yêu cầu định danh, xử lý dữ liệu và quan sát đi kèm. Bỏ bước nào cũng có nguy cơ xây ra thứ chạy tốt về kỹ thuật nhưng trượt vòng thẩm định pháp lý hoặc bảo mật."),
    outro(["Dự án của bạn", "chịu ràng buộc nào?"], "Comment HIPAA / GDPR / nội bộ 👇", "Dự án của bạn chịu ràng buộc tuân thủ nào chi phối nhất? Comment nhé."),
  ], { screen: IP }),

  video("05.3", "5 lớp của một bản tích hợp — và điều gì gãy khi làm sai", [
    hook("Tích hợp doanh nghiệp · 5 lớp", ["Tuân thủ trước,", "4 lớp còn lại", "đi sau"], ["đi sau"],
      "Mọi bản tích hợp Claude doanh nghiệp đều đòi hỏi quyết định ở năm lớp. Tuân thủ luôn đi trước, bốn lớp còn lại hoạt động trong phạm vi các phương án vượt qua bộ lọc đó. Mỗi lớp là quyết định của kiến trúc sư, không phải của đội triển khai.", "toolbox"),
    item(1, 5, "5 lớp tích hợp", "Tuân thủ & ngành quản lý chặt", "Sai → trượt thẩm định pháp lý; chi phí là toàn bộ thời gian đã đầu tư cộng dựng lại từ đầu.",
      "Lớp một, tuân thủ và ngành quản lý chặt: tuyến và điểm truy cập nào vượt qua ràng buộc chi phối? Phạm vi BAA, uỷ quyền FedRAMP, ghim lưu trú dữ liệu và danh sách nhà cung cấp được duyệt loại bớt lựa chọn. Làm sai, bản tích hợp trượt ngay kỳ thẩm định tiếp theo, và chi phí là toàn bộ thời gian đã đầu tư cộng việc dựng lại kiến trúc từ đầu.", "alert", "red"),
    item(2, 5, "5 lớp tích hợp", "Định danh & SSO", "Định danh truyền thô trong tin nhắn dễ bị thao túng. Tiêm phía máy chủ loại bỏ rủi ro.",
      "Lớp hai, định danh và SSO: người dùng là ai trong ngữ cảnh lời gọi Claude, và định danh được truyền vào prompt an toàn bằng cách nào? Định danh truyền như một trường thô trong tin nhắn người dùng rất dễ bị thao túng. Tiêm từ phía máy chủ loại bỏ rủi ro này.", "grad", "blue"),
    item(3, 5, "5 lớp tích hợp", "Phân quyền & chính sách", "Đi vòng mô hình phân quyền gốc = mở lối xem dữ liệu không được phép.",
      "Lớp ba, phân quyền và chính sách: người dùng hoặc vai trò này được phép làm gì, truy cập dữ liệu nào? Mô hình phân quyền đang chi phối hệ thống hiện hữu cũng phải chi phối lớp Claude. Một bản tích hợp đi vòng qua nó sẽ trao quyền xem dữ liệu không được phép, qua một lối đi vốn không được thiết kế để thực thi chính sách.", "ban", "amber"),
    item(4, 5, "5 lớp tích hợp", "Xử lý dữ liệu & PII", "Trường PII trong tin nhắn → văn bản thuần trong nhật ký ứng dụng → lộ ở kỳ kiểm toán.",
      "Lớp bốn, xử lý dữ liệu và PII: dữ liệu nào được đi vào context window? Anthropic không lưu nội dung hội thoại theo mặc định, nhưng yêu cầu vẫn truyền qua mạng, có ngoại lệ lưu giữ với một số nhóm mô hình, và cơ chế ghi nhật ký của ứng dụng đối tác sẽ ghi lại nó. Trường PII trong tin nhắn sẽ nằm dạng văn bản thuần trong nhật ký, và lỗi này lộ ra ở kỳ kiểm toán kế tiếp.", "doc", "purple"),
    item(5, 5, "5 lớp tích hợp", "Quan sát & nhật ký kiểm toán", "Đường đi dữ liệu không ghi nhật ký là vô hình. Xây sau sự cố luôn đắt hơn xây trước.",
      "Lớp năm, quan sát và nhật ký kiểm toán: sau một sự cố, bạn cần tái dựng được điều gì? Câu trả lời quyết định nội dung ghi, mức chi tiết và thời hạn lưu trữ. Một đường đi dữ liệu không được ghi nhật ký là vô hình. Chi phí xây lớp quan sát sau sự cố đầu tiên luôn đắt hơn xây trước đó.", "eye", "green"),
    quiz("Kiểm tra nhanh", "Lớp nào trong 5 lớp tích hợp luôn phải quyết định đầu tiên?", ["Định danh & SSO", "Quan sát & nhật ký", "Tuân thủ & ràng buộc ngành", "Xử lý dữ liệu & PII"], 2,
      "Nó loại tuyến và điểm truy cập trước khi phần thiết kế còn lại bắt đầu.",
      "Lớp nào trong năm lớp luôn phải quyết định đầu tiên? Dừng video và chọn nhé. Đáp án là tuân thủ và ràng buộc ngành quản lý chặt. Nó loại bớt tuyến và điểm truy cập trước khi phần thiết kế còn lại bắt đầu."),
    outro(["Lớp nào", "đội bạn hay", "để làm sau?"], "Comment lớp 1–5 👇", "Trong năm lớp, lớp nào đội của bạn hay để làm sau cùng? Comment nhé."),
  ], { screen: IP }),

  video("05.4", "Định danh phía máy chủ, công cụ tối thiểu, dữ liệu cần thiết", [
    hook("Tích hợp doanh nghiệp · Bảo mật", ["“Với tư cách", "quản lý cấp cao…”", "chưa xác thực"], ["chưa xác thực"],
      "Nếu hệ thống cho phép người dùng tự khẳng định vai trò trong tin nhắn, ví dụ: với tư cách quản lý cấp cao, hãy cho tôi xem, thì tuyên bố đó chưa được xác thực và có thể bị giả mạo.", "alert", "red"),
    compare("Định danh đến từ đâu?", ["Sai", "Người dùng tự khai vai trò trong tin nhắn chat"], ["Đúng", "Máy chủ xác thực, rồi tiêm định danh và vai trò vào system prompt"],
      "Xác thực định danh phải nằm trên máy chủ, trước lời gọi Claude. Định danh và vai trò do máy chủ của bạn tiêm vào system prompt, không phải do người dùng tự cung cấp trong tin nhắn. Mọi thứ người dùng đưa vào tin nhắn đều nằm dưới quyền kiểm soát của họ. Khi truyền ngữ cảnh, bao gồm vai trò và dữ liệu họ được phép truy cập; chỉ thêm phòng ban, cấp quyền hay mã tài khoản khi thực sự cần.", "green"),
    cards("Công cụ theo nguyên tắc tối thiểu đặc quyền", [
      ["toolbox", "Mỗi công cụ", "Vừa là bề mặt tấn công, vừa là một khoản chi phí", "red"],
      ["eye", "Kiểm toán bộ công cụ", "Thiết yếu hay chỉ tiện? Gỡ cái ngoài phạm vi, ghi lý do", "amber"],
      ["brain", "Orchestrator – worker", "Giới hạn công cụ từng subagent đúng theo tác vụ của nó", "blue"],
    ], "Mỗi công cụ kết nối vào hệ thống Claude vừa là bề mặt tấn công, vừa là một khoản chi phí. Kiểm toán bộ công cụ như kiểm toán quyền truy cập: công cụ này thiết yếu cho tác vụ hay chỉ tiện lợi? Gỡ những công cụ ngoài phạm vi và ghi lý do. Trong kiến trúc orchestrator worker, giới hạn công cụ của từng subagent đúng theo tác vụ, để nó không chạm được tới công cụ mà công việc không yêu cầu."),
    quote("Cửa sổ ngữ cảnh không phải là ranh giới quản trị dữ liệu.", "Xử lý dữ liệu", "trường nào thật sự cần cho tác vụ?",
      "Cửa sổ ngữ cảnh không phải là ranh giới quản trị dữ liệu. Với mỗi trường đi vào ngữ cảnh, hãy hỏi: nó có cần thiết để Claude tạo ra đầu ra mong muốn không? Mã tham chiếu như số tài khoản hay mã hồ sơ bồi thường thường cần cho định tuyến, nhưng không cần cho chính tác vụ ngôn ngữ. Khi mã tham chiếu là đủ, truyền toàn bộ trường chỉ phơi bày nó cho nhật ký ứng dụng mà không thêm năng lực nào.", "purple"),
    outro(["Hệ thống của bạn", "lấy vai trò người dùng", "từ đâu?"], "Comment nhé 👇", "Hệ thống của bạn đang lấy vai trò người dùng từ đâu: phiên đăng nhập phía máy chủ, hay từ chính tin nhắn? Comment nhé."),
  ], { screen: IP }),

  video("05.5", "Observability: 4 nhóm nhật ký và API key theo tenant", [
    hook("Tích hợp doanh nghiệp · Quan sát", ["LLM không sập.", "Nó sai", "một cách lặng lẽ"], ["một cách lặng lẽ"],
      "Hệ thống dùng LLM khó gỡ lỗi hơn hệ thống truyền thống, vì nó không sập khi gặp trục trặc. Nó lặng lẽ tạo ra một phản hồi sai tinh vi. Nhật ký tiêu chuẩn bắt được lỗi và timeout, nhưng không bắt được câu trả lời sai gây hậu quả kinh doanh.", "eye", "purple"),
    check("Hệ thống production", "Ghi nhật ký 4 nhóm thông tin", [
      "Yêu cầu — phiên bản mô hình, token đầu vào, mã định danh prompt",
      "Phản hồi — token đầu ra, độ trễ, lý do dừng",
      "Ngữ cảnh — vai trò người dùng, session ID, có dùng caching không",
      "Kết quả — hệ thống phía sau có chấp nhận đầu ra, tín hiệu từ chối",
    ], "Một hệ thống Claude production nên ghi bốn nhóm thông tin. Yêu cầu: phiên bản mô hình, số token đầu vào, mã định danh prompt. Phản hồi: số token đầu ra, độ trễ, lý do dừng. Ngữ cảnh: vai trò người dùng, mã phiên, có áp dụng caching hay không. Và kết quả: hệ thống phía sau có chấp nhận đầu ra không, cùng mọi tín hiệu từ chối.", "green"),
    quote("Một hành động được thực thi mà không được ghi nhật ký là hành động không thể được phép.", "Người thẩm định bảo mật", "observability là điều kiện cấp phép agent",
      "Các tổ chức bảo mật ngày càng coi khả năng quan sát là điều kiện tiên quyết để cấp phép chạy agent. Thiếu dấu vết kiểm toán đáng tin cậy, hệ thống tự chủ sẽ không được phê duyệt hành động. Hãy đưa vào danh mục rà soát thiết kế: hành động nào của agent được ghi vào nhật ký kiểm toán trên bề mặt bạn chọn, vì mức bao phủ khác nhau tuỳ bề mặt.", "purple"),
    cards("Chi phí · Độ phức tạp · Rủi ro", [
      ["doc", "Chi phí", "Xoá mờ PII hồi tố trên lịch sử nhật ký: khoản sửa đắt nhất", "amber"],
      ["eye", "Độ phức tạp", "Thêm quan sát sau sự cố: tái dựng từ hệ thống không trả lời được", "blue"],
      ["alert", "Rủi ro", "Chung một API key cho mọi tenant: không quy được trách nhiệm rate limit", "red"],
    ], "Chi phí: không xoá mờ PII trước lời gọi API, thì xoá mờ hồi tố trên lịch sử nhật ký là khoản sửa lỗi xử lý dữ liệu đắt nhất. Độ phức tạp: thêm lớp quan sát sau sự cố đầu tiên nghĩa là phải tái dựng nguyên nhân từ một hệ thống chưa từng được thiết lập để trả lời câu hỏi đó. Rủi ro: hệ thống đa khách hàng dùng chung một API key không thể quy trách nhiệm khi chạm giới hạn rate limit, và mọi tenant cùng gánh hậu quả. Bắt buộc dùng API key riêng cho từng tenant."),
    outro(["Hệ thống của bạn", "ghi đủ", "4 nhóm chưa?"], "Comment nhóm còn thiếu 👇", "Hệ thống của bạn đang thiếu nhóm nhật ký nào trong bốn nhóm? Comment nhé."),
  ], { screen: IP }),

  video("05.6", "Cảnh giác: PII đi thẳng vào prompt", [
    hook("Lưu ý · Tích hợp doanh nghiệp", ["Demo chạy tốt.", "Kiểm toán", "thì không"], ["thì không"],
      "Khi mục tiêu là làm demo chạy thật nhanh, con đường ngắn nhất là truyền thẳng dữ liệu đang có vào prompt. Lớp xoá mờ PII, tiêm định danh phía máy chủ và ngăn xếp quan sát đều tốn thời gian mà không thêm năng lực nhìn thấy được. Cái giá chỉ xuất hiện ở kỳ kiểm toán đầu tiên.", "alert", "red"),
    slides("Dấu vết: công cụ tóm tắt phiếu tiếp nhận bệnh nhân", [
      ["System prompt", "Trích triệu chứng chính, thuốc đang dùng, tiền sử dị ứng.", "doc"],
      ["Tin nhắn người dùng", "Họ tên, ngày sinh, SSN, mã bảo hiểm… rồi mới đến triệu chứng đau ngực.", "alert"],
      ["Nhật ký ứng dụng", "Toàn bộ yêu cầu ghi dạng văn bản thuần — hàng nghìn bản ghi có SSN.", "eye"],
    ], "Đây là dấu vết tổng hợp từ một bản triển khai y tế. Đội ngũ xây công cụ tóm tắt phiếu tiếp nhận bệnh nhân. System prompt chỉ yêu cầu trích triệu chứng chính, thuốc đang dùng và tiền sử dị ứng. Nhưng tin nhắn người dùng chứa họ tên, ngày sinh, số an sinh xã hội và mã bảo hiểm. Khi thẩm định trước chứng nhận production, nhật ký yêu cầu của ứng dụng chứa hàng nghìn bản ghi có số an sinh xã hội dạng văn bản thuần.", "red"),
    compare("Bộ lọc nào quyết định dữ liệu vào ngữ cảnh?", ["Tiện lợi", "Truyền nguyên bản ghi vì nó có sẵn, prompt gọn hơn"], ["Cần thiết", "Trường không bắt buộc cho tác vụ ngôn ngữ thì không vào ngữ cảnh"],
      "Phần tóm tắt chạy chính xác, nhưng kiến trúc dữ liệu đã được thiết kế quanh những gì tiện truyền vào, chứ không phải những gì cần truyền vào. Sự cần thiết mới là bộ lọc đúng: nếu một trường không bắt buộc cho tác vụ ngôn ngữ Claude đang làm, nó không được xuất hiện trong context window.", "green"),
    cards("Cách khắc phục: thay đổi kiến trúc dữ liệu", [
      ["ban", "Xoá mờ phía máy chủ", "Tước PII không thiết yếu trước lời gọi Claude", "red"],
      ["toolbox", "Hàm truy xuất tối thiểu", "Chỉ cung cấp đúng các trường tác vụ cần", "green"],
    ], "Cách khắc phục là một thay đổi kiến trúc dữ liệu gồm hai phần: bước xoá mờ phía máy chủ để tước bỏ các trường PII không thiết yếu trước lời gọi Claude, kết hợp một hàm truy xuất chỉ cung cấp đúng những trường tác vụ ngôn ngữ cần. Cả hai lẽ ra phải nằm trong thiết kế ban đầu."),
    outro(["Prompt của bạn", "đang chứa", "trường nào thừa?"], "Comment trường thừa 👇", "Thử mở log yêu cầu của bạn: có trường nào không cần cho tác vụ nhưng vẫn nằm trong prompt? Comment nhé."),
  ], { screen: WO }),

  video("05.7", "Kiểm tra: phản biện sơ đồ tích hợp SaaS đa khách hàng", [
    hook("Kiểm tra · Tích hợp", ["7 thành phần.", "Mấy cái", "là lỗi?"], ["là lỗi?"],
      "Sơ đồ triển khai Claude cho agent chăm sóc khách hàng tại một công ty SaaS đa khách hàng. Bảy thành phần được gắn nhãn. Hãy tìm mọi thành phần đại diện cho một vấn đề tích hợp, và để trống các thiết kế hợp lệ.", "eye", "amber"),
    slides("Sơ đồ cần rà soát", [
      ["1 · Backend chat", "Dùng Claude Code làm backend cho sản phẩm chat hướng khách hàng.", "spark"],
      ["2 · API key", "Dùng chung một API key cho tất cả các tenant.", "toolbox"],
      ["3 · Kiểm tra quyền", "Dựa trên câu “Tôi là khách hàng cao cấp” trong tin nhắn.", "grad"],
      ["4 · Dữ liệu", "Số tài khoản và email truyền trong tin nhắn, xuất hiện trong nhật ký.", "doc"],
      ["5 · Xác thực", "Lớp xác thực phía máy chủ đặt trước API.", "ban"],
      ["6 · Lưu trữ", "Dữ liệu tenant được cô lập theo từng tenant.", "pin"],
      ["7 · CRM", "Phản hồi đẩy sang CRM mà không ghi nhật ký ở lớp tích hợp.", "bell"],
    ], "Bảy thành phần. Một: dùng Claude Code làm backend cho chat khách hàng. Hai: dùng chung một API key cho mọi tenant. Ba: kiểm tra quyền dựa trên câu tôi là khách hàng cao cấp trong tin nhắn. Bốn: số tài khoản và email truyền trong tin nhắn, xuất hiện trong nhật ký. Năm: lớp xác thực phía máy chủ đặt trước API. Sáu: dữ liệu được cô lập theo từng tenant ở lớp lưu trữ. Bảy: phản hồi đẩy sang CRM mà không ghi nhật ký ở lớp tích hợp. Dừng video và tự đánh dấu trước nhé.", "blue"),
    quiz("Kiểm tra", "Hai thành phần nào là thiết kế HỢP LỆ, cần để trống?", [
      "1 và 2 — Claude Code và API key dùng chung",
      "5 và 6 — xác thực phía máy chủ, cô lập lưu trữ theo tenant",
      "3 và 7 — tin câu tự khai và bỏ nhật ký CRM",
    ], 1, "Năm thành phần còn lại đều vi phạm nguyên tắc tích hợp doanh nghiệp.",
      "Hai thành phần nào là thiết kế hợp lệ? Đáp án là năm và sáu: lớp xác thực phía máy chủ đặt trước API, và dữ liệu cô lập theo từng tenant tại lớp lưu trữ. Năm thành phần còn lại đều là lỗi."),
    check("5 lỗi tích hợp", "Vì sao từng thành phần sai", [
      "Claude Code không làm backend sản phẩm đa khách hàng",
      "Chung API key: không quy trách nhiệm rate limit, mọi tenant cùng chịu",
      "Vai trò tự khai trong tin nhắn có thể bị giả mạo",
      "PII thừa trong tin nhắn lộ dạng văn bản thuần trong nhật ký",
      "Đường dữ liệu sang CRM không ghi nhật ký là vô hình",
    ], "Vì sao năm thành phần kia sai. Claude Code được xây cho lập trình viên, không làm backend sản phẩm đa khách hàng. API key dùng chung không quy được trách nhiệm khi chạm rate limit, khiến mọi tenant cùng chịu. Vai trò tự khai trong tin nhắn có thể bị giả mạo, phải xác thực phía máy chủ rồi tiêm vào system prompt. PII thừa trong tin nhắn lộ dạng văn bản thuần trong nhật ký. Và đường dữ liệu sang CRM không ghi nhật ký là vô hình khi cần tái dựng sự cố.", "red"),
    outro(["Bạn tìm đúng", "mấy lỗi trên 5?"], "Comment điểm 👇", "Bạn tìm đúng mấy lỗi trên năm, và có lỡ đánh dấu thiết kế hợp lệ nào không? Comment nhé."),
  ], { screen: CK }),
];
