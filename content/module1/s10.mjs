// Section 10 — Điểm truy cập & quản trị (screens 28–30)
import { cards, check, compare, flow, hook, item, outro, quiz, quote, slides, story, tier, video } from "../lib.mjs";

const EP = "Điểm truy cập người dùng cuối";
const BI = "Giao diện lập trình";
const RT = "4 tuyến triển khai";

export default [
  video("10.1", "Chọn điểm truy cập: Claude.ai, Claude Code, Cowork, Chrome, Excel", [
    hook("Điểm truy cập & quản trị", ["3 quyết định", "nối tiếp nhau", "đúng thứ tự"], ["đúng thứ tự"],
      "Sau khi chọn mô hình và mẫu kiến trúc, kiến trúc sư quyết định cách đối tác tiêu thụ Claude qua ba quyết định nối tiếp. Đi đúng thứ tự giúp tránh những sai lầm tích hợp và quản trị phổ biến nhất.", "pin", "amber"),
    flow("Đi đúng thứ tự", [
      ["Điểm truy cập", "Hợp với người dùng và công việc nào?"],
      ["Giao diện lập trình", "Hợp nhu cầu tích hợp của đội kỹ thuật?"],
      ["Tuyến triển khai", "Khớp cam kết mua sắm và tuân thủ?"],
    ], "Một: điểm truy cập nào phù hợp đối tượng và công việc. Hai: giao diện lập trình nào hợp nhu cầu tích hợp của đội kỹ thuật. Ba: tuyến triển khai đám mây nào khớp cam kết mua sắm và tuân thủ của đối tác.", "blue"),
    item(1, 5, EP, "Claude.ai · web, di động, desktop", "Chat dùng ngay, Projects, trình kết nối. Claude for Work thêm SSO, quản trị, cam kết không huấn luyện. Không tự xây — nhưng cũng không nhúng/tuỳ biến được.",
      "Điểm truy cập là lớp vỏ quyết định ai tương tác với Claude, chạm được công cụ nào, và đội phải tự code bao nhiêu. Một: Claude chấm ai, trên web, di động và desktop. Chat dùng ngay, có Projects và trình kết nối. Gói Team và Enterprise của Claude for Work thêm SSO, quản trị, nhật ký kiểm toán và cam kết không dùng dữ liệu để huấn luyện. Chi phí tự xây bằng không, đổi lại không nhúng hay tuỳ biến được giao diện.", "monitor", "blue"),
    item(2, 5, EP, "Claude Code · terminal, IDE, desktop, web", "Môi trường kỹ thuật phần mềm kiểu tác tử: đọc repo, sửa nhiều tệp, chạy lệnh. Rất mạnh với mã — lệch hình thái cho việc phi kỹ thuật.",
      "Hai: Claude Code, môi trường kỹ thuật phần mềm kiểu tác tử, đọc kho mã, sửa nhiều tệp, chạy lệnh shell trong ranh giới phân quyền. Dành cho kỹ sư phần mềm. Rất mạnh với mã nguồn, nhưng lệch hình thái nếu ép dùng cho chăm sóc khách hàng hay nghiệp vụ ngoài kỹ thuật.", "code", "red"),
    item(3, 5, EP, "Claude Cowork", "Tác tử trên máy tính cho người không lập trình: thao tác tệp và ứng dụng cục bộ. Hành động thật — đổi lại cần khoanh quyền chặt và giám sát.",
      "Ba: Claude Cowork, tác tử chạy trên máy tính cho người không lập trình, thao tác trực tiếp với tệp và ứng dụng cục bộ để tự động hoá việc lặp lại. Hành động hệ thống thật, đổi lại phải khoanh vùng quyền chặt và có người rà soát nhiều hơn chat thuần.", "laptop", "green"),
    cards("Hai điểm truy cập chuyên biệt nữa", [
      ["eye", "Claude in Chrome", "Tác tử duyệt web — cho người làm việc trên ứng dụng web", "blue"],
      ["doc", "Claude for Excel", "Tác tử bảng tính — cho phân tích, tài chính", "green"],
      ["alert", "Luôn kiểm tra tài liệu mới", "Năng lực, hệ điều hành, gói cước thay đổi nhanh", "amber"],
    ], "Bốn: Claude in Chrome, tác tử duyệt web cho người làm việc chủ yếu trên ứng dụng web. Năm: Claude for Excel, tác tử bảng tính cho chuyên viên phân tích và tài chính. Luôn đối chiếu tài liệu mới nhất của Anthropic về năng lực, hệ điều hành và gói cước trước khi chốt thiết kế."),
    outro(["Người dùng của bạn", "là ai?"], "Comment đối tượng của bạn 👇", "Người dùng cuối trong dự án của bạn là ai, và điểm truy cập nào hợp với họ? Comment nhé."),
  ]),

  video("10.2", "Direct API, SDK, MCP hay Agent SDK?", [
    hook("Giao diện lập trình", ["API, SDK", "MCP, Agent SDK", "xếp chồng, không loại trừ"], ["xếp chồng, không loại trừ"],
      "Sau điểm truy cập là lớp lập trình mà mã nguồn đối tác gọi vào. Direct API, SDK, MCP và Agent SDK thường xếp chồng lên nhau, không loại trừ nhau.", "code", "blue"),
    item(1, 4, BI, "Direct API", "HTTP trực tiếp. Tự lo retry, streaming, tool execution, telemetry. Kiểm soát tối đa, trách nhiệm tối đa.",
      "Một: Direct API, giao diện HTTP trực tiếp. Đội tự gánh retry, streaming, thực thi công cụ, đo lường và giao diện. Kiểm soát tối đa đổi lấy trách nhiệm tối đa.", "code", "blue"),
    item(2, 4, BI, "SDKs", "Lớp bọc theo từng ngôn ngữ: kiểu dữ liệu, retry, streaming, tool use. Mặc định cho đa số đội — tính năng mới tinh có thể phải chờ.",
      "Hai: các SDK, lớp bọc theo chuẩn từng ngôn ngữ, có kiểu dữ liệu, retry, streaming, tiện ích tool use. Đây là mặc định cho đa số đội. Đổi lại, tính năng API mới tinh chưa kịp bọc thì vẫn phải gọi HTTP trực tiếp.", "toolbox", "green"),
    item(3, 4, BI, "MCP", "Giao thức mở chia sẻ công cụ cho nhiều client. Xây máy chủ một lần, dùng mọi nơi — chỉ đáng khi ≥ 2 client.",
      "Ba: MCP, giao thức mở để một máy chủ chia sẻ công cụ, prompt và tài nguyên cho mọi client hỗ trợ MCP. Xây một lần, gắn dùng mọi nơi. Nhưng nếu chỉ một sản phẩm dùng, MCP chỉ thêm công cài đặt và bảo trì.", "pin", "amber"),
    item(4, 4, BI, "Agent SDK", "Vòng lặp tác tử quản lý sẵn (cùng lõi với Claude Code), nhúng vào app của bạn. Tiết kiệm công dựng khung, giảm can thiệp từng bước.",
      "Bốn: Agent SDK, môi trường chạy vòng lặp tác tử quản lý sẵn, cùng lõi với Claude Code, gọi từ mã ứng dụng của đối tác. Nó tự lo vòng lặp, thực thi công cụ, điều kiện dừng. Tiết kiệm công dựng khung điều phối, đổi lại giảm khả năng can thiệp sâu từng bước.", "robot", "red"),
    cards("Quy tắc nhớ nhanh", [
      ["spark", "Một lượt gọi", "→ API / SDK (cùng một bề mặt, khác trải nghiệm)", "blue"],
      ["pin", "Công cụ dùng chung nhiều client", "→ MCP (bên dưới vẫn là API tool use)", "amber"],
      ["robot", "Tác tử nhiều lượt trong app", "→ Agent SDK", "red"],
    ], "Quy tắc nhớ nhanh. Một lượt gọi thì dùng API hoặc SDK: hai thứ đi vào cùng một API, SDK chỉ bọc thêm cho tiện. Công cụ dùng chung nhiều client thì MCP: MCP và API tool use là hai lớp xếp chồng, bên dưới client MCP vẫn gọi công cụ qua tool use. Tác tử nhiều lượt nhúng trong phần mềm đối tác thì Agent SDK."),
    outro(["Bạn đang ở", "lớp nào?"], "Comment API / SDK / MCP / Agent SDK 👇", "Dự án của bạn đang dùng lớp lập trình nào? Comment nhé."),
  ]),

  video("10.3", "Claude Code: lớp định hình và lớp quản trị", [
    hook("Tuỳ biến Claude Code", ["Tác tử biết gì", "và", "được chạm vào đâu"], ["được chạm vào đâu"],
      "Chọn Claude Code mở ra quyết định thứ hai: đặt mỗi tuỳ biến vào đúng lớp. Có hai nhóm: định hình tác tử biết và làm gì, và quản trị tác tử được phép chạm tới đâu.", "code", "red"),
    slides("Định hình · tác tử biết gì, làm gì", [
      ["CLAUDE.md", "Tự nạp khi mở phiên: chỉ dẫn thường trực, cấu trúc repo, quy ước nhóm.", "doc"],
      ["Skills", "Quy trình nạp theo nhu cầu, giữ context gọn: commit-push-PR, release notes, migration.", "bookmark"],
      ["Subagents", "Ngữ cảnh cô lập cho việc có giới hạn: review mã, khám phá codebase.", "robot"],
      ["MCP servers", "Công cụ, dữ liệu ngoài — khi cần dùng chung nhiều client.", "pin"],
    ], "Nhóm định hình. CLAUDE chấm em đi: tệp tự nạp khi mở phiên, cho chỉ dẫn thường trực, cấu trúc kho mã, quy ước nhóm. Skills: quy trình nạp theo nhu cầu thay vì tải sẵn, giữ context gọn. Subagents: tác tử con chạy trong ngữ cảnh cô lập cho việc có giới hạn như rà soát mã. MCP servers: công cụ và dữ liệu bên ngoài, khi cần dùng chung nhiều client.", "blue"),
    slides("Quản trị · tác tử được chạm gì", [
      ["Hooks", "Script tất định theo sự kiện vòng đời — mô hình không thể bỏ qua.", "alert"],
      ["Chế độ quyền & phê duyệt", "Default, acceptEdits, Plan, Auto, dontAsk, bypassPermissions.", "ban"],
      ["Sandboxing", "Cô lập mức hệ điều hành / container: tệp, mạng, lệnh.", "frame"],
    ], "Nhóm quản trị. Hooks: script tất định chạy ở các sự kiện vòng đời, mô hình không thể bỏ qua, dùng cho cổng kiểm soát cứng. Ranh giới quyền và luồng phê duyệt: sáu chế độ, từ default hỏi trước mọi thao tác, tới plan chỉ đọc, dontAsk cho CI khoá chặt, và bypassPermissions chỉ dùng trong container cô lập. Sandboxing: cô lập ở tầng hệ điều hành hay container, áp ranh giới tệp, mạng và lệnh.", "red"),
    compare("Permissions vs Hooks", ["Nhầm", "Dùng lời nhắc trong prompt để đảm bảo điều bắt buộc"], ["Đúng", "Permissions: được chạm gì · Hooks: điều BẮT BUỘC xảy ra trước/sau hành động"],
      "Phân biệt: quyền hạn kiểm soát tác tử được chạm vào gì. Hooks kiểm soát điều bắt buộc phải xảy ra trước hoặc sau hành động. Khi sai sót có phạm vi ảnh hưởng lớn, chỉ hộp thoại hỏi duyệt là chưa đủ, chính môi trường phải cưỡng chế ranh giới.", "green"),
    outro(["Bạn dùng", "chế độ quyền nào?"], "Comment chế độ của bạn 👇", "Bạn đang chạy Claude Code ở chế độ quyền nào? Comment nhé."),
  ]),

  video("10.4", "Tuyến triển khai: Anthropic, Bedrock, Vertex AI, Foundry", [
    hook("Tuyến triển khai", ["Cùng một Claude", "khác nhau", "ở lớp vỏ"], ["ở lớp vỏ"],
      "Bên dưới điểm truy cập và giao diện lập trình là tuyến triển khai: lưu lượng suy luận kết thúc ở đâu. Cùng một mô hình hành xử nhất quán trên cả bốn tuyến, nên quy tắc chọn không nằm ở trí thông minh mô hình.", "pin", "green"),
    item(1, 4, RT, "Anthropic first-party", "api.anthropic.com, API key, thanh toán trực tiếp. Mặc định khi không ràng buộc cloud, hoặc cần tính năng mới ngay ngày ra mắt.",
      "Một: Anthropic trực tiếp, xác thực bằng API key, thanh toán thẳng với Anthropic. Mặc định khi không có ràng buộc mua sắm đám mây, hoặc cần tính năng mới ngay ngày ra mắt.", "star", "amber"),
    item(2, 4, RT, "AWS Bedrock", "Tính phí vào tài khoản AWS, xác thực IAM, inference profiles cho định tuyến liên vùng. Cho đối tác có cam kết AWS.",
      "Hai: AWS Bedrock. Tính phí vào tài khoản AWS, xác thực qua IAM, inference profiles giải quyết định tuyến liên vùng. Cho đối tác có hợp đồng cam kết AWS và đang vận hành hạ tầng trên AWS.", "frame", "blue"),
    item(3, 4, RT, "GCP Vertex AI", "Trong Vertex AI Model Garden, tính phí dự án GCP. Cho đối tác chạy hạ tầng và ML trên GCP.",
      "Ba: GCP Vertex AI. Claude nằm trong Model Garden, tính phí trên dự án GCP, bật theo từng dự án. Cho đối tác chạy hạ tầng và ngăn xếp ML trên GCP.", "frame", "green"),
    item(4, 4, RT, "Microsoft Foundry (Azure)", "Tính phí subscription Azure, xác thực Entra ID. Hai chế độ lưu trữ: Hosted on Azure vs Hosted on Anthropic — kiểm tra kỹ khi có GDPR.",
      "Bốn: Microsoft Foundry trên Azure, tính phí subscription Azure, xác thực Entra ID. Lưu ý quan trọng: Foundry có hai chế độ, chạy trong môi trường Azure, hoặc định tuyến về hạ tầng Anthropic. Đối tác có yêu cầu GDPR hay lưu trú dữ liệu phải kiểm tra rõ chế độ của từng mô hình.", "frame", "red"),
    cards("Giữ nguyên vs thay đổi qua các tuyến", [
      ["star", "Giữ nguyên", "Hành vi mô hình, prompt, chiến lược eval, tool use, cơ chế context window", "green"],
      ["wrench", "Thay đổi", "Mã mô hình, vùng khả dụng, khái niệm riêng của CSP", "amber"],
      ["bpm", "Độ trễ tính năng", "Tuyến CSP thường chậm hơn API chính chủ vài tuần", "red"],
    ], "Giữ nguyên qua các tuyến: hành vi mô hình, kỹ thuật prompt, chiến lược đánh giá, gọi công cụ, cơ chế context window. Thay đổi: mã định danh mô hình, vùng khả dụng, và các khái niệm riêng của từng nhà cung cấp đám mây. Và đánh đổi chính: các tuyến đám mây thường chậm hơn API chính chủ vài tuần, hoặc lâu hơn với tính năng lớn."),
    cards("Skills cũng là cơ chế tích hợp ở tầng API", [
      ["bookmark", "Đính kèm vào request", "Tham số container.skills, quản lý phiên bản qua /v1/skills", "blue"],
      ["code", "Cần Code Execution Tool", "Phụ thuộc môi trường thực thi sandbox", "amber"],
      ["toolbox", "Lựa chọn thứ ba", "Cân nhắc song song với MCP và gọi công cụ trực tiếp", "green"],
    ], "Skills không chỉ là cách đóng gói prompt, mà còn là cơ chế tích hợp ở tầng API: đính kèm vào yêu cầu, phát hành và quản lý phiên bản như mã nguồn. Vì Skill cần công cụ thực thi mã để chạy, nó kéo theo phụ thuộc vào sandbox. Đây là lựa chọn thứ ba, cân nhắc song song với MCP và gọi công cụ trực tiếp."),
    outro(["Đối tác bạn", "cam kết cloud nào?"], "Comment AWS / GCP / Azure / Không 👇", "Đối tác của bạn đang có cam kết với nhà cung cấp đám mây nào? Comment nhé."),
  ]),

  video("10.5", "Ngành bị quản lý chặt: tuân thủ lọc kiến trúc trước chi phí", [
    hook("Bảo mật & tuân thủ", ["Tuân thủ", "loại phương án", "trước cả chi phí"], ["trước cả chi phí"],
      "Trong ngành bị quản lý chặt, quy định tuân thủ sẽ lọc bớt kiến trúc trước cả khi xét chi phí, trải nghiệm hay công xây dựng. Hãy nêu ràng buộc tuân thủ ngay đầu cuộc trao đổi.", "ban", "red"),
    item(1, 5, "Ràng buộc ngành", "Bảo mật luật sư – thân chủ", "Loại: gói Claude.ai cá nhân. Qua: API/SDK sau ứng dụng nội bộ, SSO, LLM gateway của hãng ghi mọi lời gọi.",
      "Một: bảo mật luật sư thân chủ. Thường loại các gói Claude chấm ai cá nhân và mọi bề mặt hãng không kiểm toán được đầu cuối. Phương án qua được: API hoặc SDK đặt sau ứng dụng nội bộ, xác thực SSO, định tuyến qua LLM gateway của hãng ghi lại mọi lời gọi.", "ban", "red"),
    item(2, 5, "Ràng buộc ngành", "HIPAA · dữ liệu y tế", "Loại: tuyến chưa có BAA phủ đúng cấu hình. BAA ở tuyến này không tự áp sang tuyến khác; beta thường bị loại.",
      "Hai: HIPAA cho dữ liệu y tế. Loại mọi tuyến chưa có thoả thuận BAA phủ đúng cấu hình đang dùng. BAA ở tuyến này không tự áp sang tuyến khác, và tính năng beta thường nằm ngoài BAA.", "alert", "amber"),
    item(3, 5, "Ràng buộc ngành", "GDPR & lưu trú dữ liệu", "Loại: tuyến không ghim được vùng. Qua: CSP có ghim vùng (Bedrock, Vertex); Foundry phải xác minh chế độ lưu trữ.",
      "Ba: GDPR và lưu trú dữ liệu. Loại các tuyến không ghim được vùng thực thi. Phương án qua được: tuyến đám mây có ghim vùng như Bedrock hay Vertex, kế thừa điều khoản DPA sẵn có. Với Foundry phải xác minh chế độ lưu trữ.", "pin", "blue"),
    item(4, 5, "Ràng buộc ngành", "FedRAMP / chính phủ", "Chỉ môi trường được uỷ quyền đúng mức tác động; tính tới độ trễ cập nhật mô hình trong môi trường chính phủ.",
      "Bốn: FedRAMP và chính phủ. Chỉ các môi trường đám mây được uỷ quyền đúng mức tác động yêu cầu, và phải tính tới độ trễ cập nhật mô hình mới trong môi trường chính phủ.", "frame", "green"),
    item(5, 5, "Ràng buộc ngành", "Chính sách lưu trú nội bộ", "Loại mọi tuyến ngoài danh sách đám mây đã duyệt — đây là cổng mua sắm, không phải tranh luận kỹ thuật.",
      "Năm: chính sách lưu trú dữ liệu nội bộ. Loại mọi tuyến ngoài danh sách nhà cung cấp đã được phê duyệt, bất kể năng lực kỹ thuật. Đây là cổng mua sắm, không phải tranh luận kỹ thuật. Luôn xác nhận phạm vi tuân thủ hiện hành trực tiếp với Anthropic trước khi cam kết.", "doc", "amber"),
    cards("Chi phí · Độ phức tạp · Rủi ro", [
      ["alert", "Chi phí", "Mỗi điểm truy cập có chi phí riêng — đừng chọn nhiều hơn một nếu không cần", "red"],
      ["ban", "Độ phức tạp", "Hai lỗi phổ biến: ép Claude Code cho việc phi kỹ thuật, dựng MCP khi không cần", "blue"],
      ["eye", "Rủi ro", "Chọn sai thì viết lại cả mã lẫn thói quen đội đã hình thành", "amber"],
    ], "Mỗi điểm truy cập mang chi phí tích hợp và vận hành, đừng chọn nhiều hơn một trừ khi bài toán thật sự trải trên nhiều bề mặt. Hai lỗi phổ biến nhất: ép Claude Code cho việc phi kỹ thuật, và mặc định dựng MCP khi không cần dùng chung. Điểm truy cập phải đi theo công việc. Chọn sai thì không chỉ viết lại mã, mà cả thói quen đội đã hình thành."),
    outro(["Ngành bạn có", "ràng buộc nào?"], "Comment ngành của bạn 👇", "Ngành của bạn có ràng buộc tuân thủ nào ảnh hưởng tới kiến trúc AI? Comment nhé."),
  ]),

  video("10.6", "Cảnh giác: chọn Claude Code cho bài toán ngoài kỹ thuật", [
    hook("Lưu ý · Điểm truy cập", ["Claude Code", "cho nhân viên", "chi nhánh ngân hàng?"], ["chi nhánh ngân hàng?"],
      "Claude Code tạo ấn tượng rất mạnh, và đó là rủi ro: các đội mặc định tìm đến nó ngay cả khi công việc không cần. Đây là một bản thiết kế thật đối tác gửi nhờ thẩm định.", "alert", "red"),
    story("Kiến trúc đề xuất", "Trợ lý vận hành cho ngân hàng khu vực",
      "Nhân viên chi nhánh cần tra số dư, đặt lịch hẹn, trả lời câu hỏi chính sách. Đề xuất: (1) Claude Code trên laptop chi nhánh, CLAUDE.md riêng mỗi chi nhánh; (2) MCP server cho CSDL khách hàng, lịch hẹn, kho chính sách; (3) subagents chạy kiểm tra tuân thủ ở mọi lượt.",
      "Ngân hàng muốn trợ lý vận hành cho nhân viên chi nhánh: tra số dư, đặt lịch hẹn, trả lời câu hỏi chính sách. Đề xuất gồm ba phần: Claude Code chạy trên laptop chi nhánh, mỗi chi nhánh một tệp CLAUDE chấm em đi riêng. Các MCP server cho cơ sở dữ liệu khách hàng, lịch hẹn và kho chính sách. Và subagents chạy kiểm tra tuân thủ ở mọi lượt.", "blue", "Bản bàn giao của đối tác"),
    cards("3 cơ chế gây lỗi", [
      ["code", "Điểm truy cập chọn trước người dùng", "Nhân viên chi nhánh không dùng terminal", "red"],
      ["pin", "MCP bê từ dự án cũ", "Ngân hàng không có client Claude nào khác để tái sử dụng", "amber"],
      ["robot", "Tuân thủ giao cho subagents", "Luồng hệ quả nhất chạy trên lớp tất định yếu nhất", "blue"],
    ], "Ba cơ chế gây lỗi. Một: điểm truy cập bị chọn trước khi gọi tên người dùng, mà nhân viên chi nhánh không dùng terminal. Hai: MCP bị bê từ dự án trước sang làm mặc định, trong khi ngân hàng không có client Claude nào khác. Ba: kiểm tra tuân thủ, luồng có hệ quả lớn nhất, lại giao cho subagents, lớp có bảo đảm tất định yếu nhất. Mẫu thiết kế đã bị đảo ngược."),
    compare("Kiến trúc đúng ngay từ đầu", ["Đề xuất", "Claude Code + MCP + subagents tuân thủ"], ["Đúng", "Web app gọi API · tuân thủ trong mã server tất định · SSO ngân hàng · kiểm toán mọi tool call"],
      "Kiến trúc phù hợp là một ứng dụng web tuỳ chỉnh gọi trực tiếp API. Kiểm tra tuân thủ nằm trong mã phía máy chủ mang tính tất định. Giao diện xác thực qua SSO của ngân hàng, hợp quy trình nghiệp vụ. Mọi lời gọi công cụ được kiểm toán tại biên máy chủ.", "green"),
    quote("Điểm truy cập phải đi theo người dùng và công việc — không theo dự án trước.", "Bài học", "với tay chọn công cụ quen = trả tiền cho năng lực không cần",
      "Bài học: lựa chọn điểm truy cập phải đi theo người dùng và công việc. Với tay chọn Claude Code hay MCP chỉ vì dự án trước đã dùng là trả tiền cho những năng lực đối tác không hề cần.", "red"),
    outro(["Bạn từng thấy", "lỗi này chưa?"], "Comment nhé 👇", "Bạn đã từng thấy dự án nào chọn công cụ theo thói quen thay vì theo người dùng chưa? Comment nhé."),
  ]),

  video("10.7", "Kiểm tra: chọn điểm truy cập & gọi tên đánh đổi quyết định", [
    hook("Kiểm tra · Chọn điểm truy cập", ["Đúng điểm truy cập", "nhưng sai lý do", "vẫn là sai"], ["vẫn là sai"],
      "Với mỗi kịch bản, phải chọn đúng cả điểm truy cập lẫn sự đánh đổi dẫn dắt lựa chọn đó. Đúng đáp án nhưng sai lý do vẫn không tính. Ví dụ mẫu: đội vận hành không chuyên kỹ thuật cần trợ lý chat trên tài liệu nội bộ, đáp án là Claude chấm ai kèm Project, vì đánh đổi quyết định là đối tượng người dùng.", "bulb", "amber"),
    quiz("Kịch bản 2", "Ngân hàng chạy AWS, có thoả thuận doanh nghiệp, cần trợ lý truy xuất core banking cho chuyên viên tín dụng.", [
      "AWS Bedrock — độ sâu tích hợp",
      "claude.ai Enterprise — độ sâu tích hợp",
      "Direct API — kiểm soát tối đa",
    ], 0, "Tích hợp lập trình vào AWS, khấu trừ hợp đồng, kế thừa IAM/VPC.",
      "Kịch bản hai: ngân hàng chạy AWS, có thoả thuận doanh nghiệp, cần trợ lý truy xuất dữ liệu core banking. Đáp án là A: AWS Bedrock, vì đánh đổi quyết định là độ sâu tích hợp, và Bedrock khấu trừ vào hợp đồng AWS, kế thừa kiểm soát IAM."),
    quiz("Kịch bản 3", "Công ty luật: mọi công cụ AI chạm tài liệu đặc quyền phải chạy sau hạ tầng kiểm toán của chính công ty.", [
      "claude.ai Enterprise — quản trị",
      "API/SDK sau app + gateway của công ty — quản trị/kiểm soát",
      "AWS Bedrock — lưu trú dữ liệu",
    ], 1, "Công ty phải sở hữu trọn dấu vết kiểm toán đầu-cuối.",
      "Kịch bản ba: công ty luật, mọi công cụ AI chạm tài liệu đặc quyền phải chạy sau hạ tầng kiểm toán của công ty. Đáp án là B: API hoặc SDK sau ứng dụng và gateway của công ty, vì đánh đổi là quản trị và kiểm soát, không phải lưu trú vùng dữ liệu."),
    quiz("Kịch bản 4", "Nhân viên kho không chuyên kỹ thuật, dùng máy tính bảng chung, ghi bàn giao ca và bảng kiểm.", [
      "Direct API + UI tự xây",
      "claude.ai kèm Project — đối tượng người dùng",
      "Claude Code — đối tượng người dùng",
    ], 1, "Giao diện có sẵn, dùng ngay, ngữ cảnh chung qua Project.",
      "Kịch bản bốn: nhân viên kho không chuyên kỹ thuật dùng máy tính bảng chung. Đáp án là B: Claude chấm ai kèm Project, vì đánh đổi quyết định là đối tượng người dùng."),
    quiz("Kịch bản 5", "Mạng lưới y tế đã ký BAA với AWS phủ Bedrock. Có đề xuất dùng Direct API kèm BAA đàm phán riêng.", [
      "Bedrock — vì ghim vùng Hoa Kỳ",
      "Direct API — kiểm soát luồng PHI",
      "Bedrock — BAA sẵn có phủ đúng cấu hình",
    ], 2, "Bẫy: HIPAA dựa trên BAA phủ cấu hình, không phải vùng dữ liệu.",
      "Kịch bản năm: mạng lưới y tế đã ký BAA với AWS phủ Bedrock. Cẩn thận bẫy giữa A và C. Đáp án là C: Bedrock, vì BAA sẵn có đã phủ đúng cấu hình, loại rủi ro tuân thủ trước mọi đánh đổi khác. HIPAA dựa trên BAA, không chỉ nhờ ghim vùng."),
    quiz("Kịch bản 6", "Công ty tài chính trên GCP cần tóm tắt mỗi giao dịch trong 400 ms sau khi khớp lệnh.", [
      "Vertex AI — độ trễ",
      "Direct API — độ trễ",
      "AWS Bedrock — độ trễ",
    ], 0, "Giữ luồng gọi trong Google Cloud, giảm khứ hồi mạng.",
      "Kịch bản sáu: công ty tài chính trên GCP cần tóm tắt mỗi giao dịch trong bốn trăm mili giây. Đáp án là A: Vertex AI, vì đánh đổi là độ trễ, giữ luồng gọi nằm trong môi trường Google Cloud sẵn có."),
    outro(["Bạn đúng", "mấy/5?"], "Comment điểm của bạn 👇", "Bạn đúng mấy trên năm kịch bản, cả đáp án lẫn lý do? Comment nhé. Phần cuối: tổng hợp và ôn tập."),
  ]),
];
