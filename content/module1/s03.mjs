// Section 03 — Bản đồ nền tảng & thành phần cốt lõi (screens 3–6)
import { cards, chat, flow, hook, item, outro, quiz, quote, story, tier, video } from "../lib.mjs";

const LAYERS = "3 lớp nền tảng";
const P = "7 thành phần cốt lõi";
const ENTRY = "Điểm truy cập", BUILD = "Giao diện phát triển", ROUTE = "Kênh phân phối";

export default [
  video("03.1", "3 lớp nền tảng: điểm truy cập, giao diện phát triển, kênh phân phối", [
    hook("Bản đồ nền tảng", ["Đều là Claude", "nhưng nằm ở", "3 lớp khác nhau"], ["3 lớp khác nhau"],
      "Ba thuật ngữ thường bị dùng lẫn lộn: điểm truy cập, giao diện phát triển và kênh phân phối. Thực tế chúng nằm ở ba lớp khác nhau của kiến trúc.", "frame"),
    item(1, 3, LAYERS, ENTRY, "Thứ con người hoặc hệ thống tương tác trực tiếp. Ví dụ: Claude.ai (web, di động, desktop), Claude Code, ứng dụng tự xây trên API.",
      "Lớp thứ nhất: điểm truy cập. Đây là thứ con người hoặc hệ thống tương tác trực tiếp, là lớp vỏ quyết định ai được giao tiếp với Claude và giao tiếp bằng cách nào. Ví dụ: Claude chấm ai trên web, di động, desktop; Claude Code; hoặc một ứng dụng tự xây trên API.", "monitor", "red"),
    item(2, 3, LAYERS, BUILD, "Cách kỹ sư làm việc với Claude — nơi mã nguồn viết trực tiếp vào. Ví dụ: Direct API, các SDK, MCP, Agent SDK.",
      "Lớp thứ hai: giao diện phát triển. Đây là cách kỹ sư lập trình làm việc với Claude, lớp mà mã nguồn viết trực tiếp vào. Ví dụ: Direct API, các SDK, MCP và Agent SDK.", "code", "blue"),
    item(3, 3, LAYERS, ROUTE, "Nơi lưu lượng API kết thúc — chạy trên hạ tầng của ai. Ví dụ: trực tiếp Anthropic, AWS Bedrock, GCP Vertex AI, Microsoft Foundry.",
      "Lớp thứ ba: kênh phân phối. Đây là nơi lưu lượng API kết thúc, xác định yêu cầu chạy trên hạ tầng của bên nào. Ví dụ: trực tiếp từ Anthropic, AWS Bedrock, GCP Vertex AI, hoặc Microsoft Foundry.", "pin", "green"),
    cards("Không phải 3 phương án — mọi triển khai đều có cả 3", [
      ["monitor", ENTRY, "Chọn theo người dùng và công việc", "red"],
      ["code", BUILD, "Chọn theo đội kỹ sư và cách tích hợp", "blue"],
      ["pin", ROUTE, "Chọn theo cam kết cloud và yêu cầu tuân thủ", "green"],
    ], "Ba lớp này không thay thế cho nhau, mọi triển khai thực tế đều có đủ cả ba. Điểm truy cập chọn theo người dùng và công việc. Giao diện phát triển chọn theo đội kỹ sư và cách tích hợp. Kênh phân phối chọn theo cam kết hạ tầng đám mây và yêu cầu tuân thủ. Đó là ba cuộc trao đổi với ba nhóm bên liên quan khác nhau, và quyết định ở lớp này hiếm khi áp đặt lên lớp kia."),
    story("Thất bại do gộp chung các lớp", "“Đều là Claude cả thôi”",
      "Một đề xuất workflow cho ngân hàng bán lẻ đặt Claude Code — điểm truy cập dành cho kỹ sư — trước nhân viên chi nhánh, vì “đều là Claude cả thôi”. Cùng một mô hình bên dưới, đúng. Nhưng điểm truy cập là lớp vỏ: Claude Code làm cho lập trình viên trên terminal, không phải cho nhân viên ngân hàng làm theo workflow.",
      "Một tình huống thật: đề xuất cho workflow ngân hàng bán lẻ đặt Claude Code, một điểm truy cập dành cho kỹ sư, trước nhân viên chi nhánh, chỉ vì tác giả nghĩ đều là Claude cả thôi. Đúng là cùng một mô hình bên dưới. Nhưng điểm truy cập là lớp vỏ, và Claude Code được làm cho lập trình viên thao tác trên terminal, không phải cho nhân viên ngân hàng làm theo workflow. Gộp ba lớp làm một đã xoá nhoà ranh giới, thứ lẽ ra phải loại lựa chọn này ngay lập tức.", "red"),
    cards("Vì sao phải gọi đúng tên 3 lớp", [
      ["alert", "Chi phí", "Chọn sai lớp → trả tiền cho giải pháp sai, rồi trả thêm để thay", "red"],
      ["comment", "Độ phức tạp", "Gọi đúng tên → buổi review cô lập được đúng điểm tranh luận", "blue"],
      ["eye", "Rủi ro", "Chọn điểm truy cập trước khi rõ người dùng — lỗi phổ biến, tránh được", "amber"],
    ], "Về chi phí: mỗi điểm truy cập có chi phí tích hợp riêng, chọn sai lớp thì trả tiền cho giải pháp sai rồi lại tốn thêm để thay. Về độ phức tạp: gọi đúng tên ba lớp giúp buổi đánh giá thiết kế cô lập được quyết định đang gây tranh luận. Về rủi ro: chọn điểm truy cập trước khi xác định rõ người dùng là lỗi phổ biến, nhưng hoàn toàn tránh được."),
    outro(["Dự án của bạn", "chạy kênh nào?"], "Anthropic / Bedrock / Vertex / Foundry 👇", "Dự án của bạn đang chạy Claude qua kênh phân phối nào? Comment cho mình biết nhé."),
  ]),

  video("03.2", "Kiểm tra: xếp 8 thành phần vào đúng lớp", [
    hook("Kiểm tra nhanh", ["8 thành phần", "3 lớp", "bạn xếp đúng không?"], ["bạn xếp đúng không?"],
      "Tám thành phần nền tảng, ba lớp. Thử tự xếp trong đầu trước, rồi xem đáp án nhé.", "bulb", "amber"),
    tier("Xếp vào đúng lớp", [ENTRY, BUILD, ROUTE], [
      ["claude.ai", ENTRY], ["Direct API", BUILD], ["Claude Desktop", ENTRY], ["SDKs", BUILD],
      ["Bedrock / Vertex / Foundry", ROUTE], ["Claude Code", ENTRY], ["MCP", BUILD], ["Agent SDK", BUILD],
    ], "Claude chấm ai: điểm truy cập. Direct API: giao diện phát triển. Claude Desktop: điểm truy cập. Các SDK: giao diện phát triển. Bedrock, Vertex, Foundry: kênh phân phối. Claude Code: điểm truy cập. MCP: giao diện phát triển. Và Agent SDK: cũng là giao diện phát triển.", "blue"),
    quiz("Câu 1/3", "Lớp nào xác định request chạy trên hạ tầng của ai?", [ENTRY, BUILD, ROUTE], 2,
      "Kênh phân phối = nơi lưu lượng API kết thúc.",
      "Câu một: lớp nào xác định yêu cầu API chạy trên hạ tầng của bên nào? Đáp án là C: kênh phân phối."),
    quiz("Câu 2/3", "Nhóm nào CHỈ gồm giao diện phát triển?", [
      "Claude.ai, Claude Code, app API",
      "Direct API, SDK, MCP, Agent SDK",
      "Claude Code, Bedrock, MCP",
    ], 1, "Điểm truy cập và kênh phân phối không nằm ở đây.",
      "Câu hai: nhóm nào chỉ gồm giao diện phát triển? Đáp án là B: Direct API, các SDK, MCP và Agent SDK."),
    quiz("Câu 3/3", "Vì sao Claude Code phải bị loại ngay cho nhân viên chi nhánh ngân hàng?", [
      "Claude Code dùng mô hình khác",
      "Không kết nối được Bedrock",
      "Nó là lớp vỏ cho lập trình viên trên terminal",
    ], 2, "Điểm truy cập chọn theo người dùng và công việc.",
      "Câu ba: vì sao Claude Code phải bị loại ngay cho nhân viên chi nhánh ngân hàng? Đáp án là C: điểm truy cập là lớp vỏ, và Claude Code làm cho lập trình viên trên terminal."),
    outro(["Bạn xếp đúng", "mấy/8?"], "Comment điểm của bạn 👇", "Bạn xếp đúng mấy trên tám thành phần? Comment điểm nhé."),
  ]),

  video("03.3", "7 thành phần cốt lõi (phần 1): Tools, MCP, Subagents, Hooks", [
    hook("Thành phần cốt lõi", ["Mọi kiến trúc AI", "lắp từ", "7 mảnh ghép"], ["7 mảnh ghép"],
      "Mọi mẫu thiết kế và kiến trúc trong khoá học đều lắp ghép từ một tập nhỏ thành phần cốt lõi. Có bảy mảnh, mỗi mảnh làm đúng một nhiệm vụ.", "toolbox"),
    item(1, 7, P, "Tools · Hành động", "Một hàm mô hình có thể gọi để thực hiện hành động hoặc lấy kết quả từ mã nguồn của bạn.",
      "Một: Tools, nhiệm vụ là hành động. Đó là một hàm mà mô hình có thể gọi, để thực hiện hành động hoặc lấy kết quả từ mã nguồn của bạn.", "wrench", "blue"),
    item(2, 7, P, "MCP · Kết nối", "Giao thức cung cấp bộ công cụ để nhiều Claude client cùng dùng chung.",
      "Hai: MCP, nhiệm vụ là kết nối. Đây là một giao thức để cung cấp tập công cụ, sao cho nhiều máy khách Claude cùng truy cập được.", "pin", "green"),
    item(3, 7, P, "Subagents · Cô lập / Song song", "Giao một tác vụ con có phạm vi rõ cho ngữ cảnh riêng — chạy cô lập hoặc song song.",
      "Ba: Subagents, nhiệm vụ là cô lập và song song hoá. Giao một tác vụ con có phạm vi giới hạn cho một ngữ cảnh riêng, để nó chạy cô lập hoặc chạy song song.", "robot", "amber"),
    item(4, 7, P, "Hooks · Đảm bảo", "Mã tất định chạy theo sự kiện xác định để cưỡng chế quy tắc mà mô hình không thể bỏ qua.",
      "Bốn: Hooks, nhiệm vụ là đảm bảo. Đây là mã nguồn tất định, kích hoạt theo sự kiện xác định, để cưỡng chế một quy tắc mà mô hình không thể bỏ qua.", "alert", "red"),
    quote("Hãy nhìn mỗi thành phần cốt lõi như một nhiệm vụ duy nhất.", "Nguyên tắc", "giữ góc nhìn tổng thể cả 7 trước khi đi sâu",
      "Hãy nhìn mỗi thành phần cốt lõi như một nhiệm vụ duy nhất. Đừng đi quá sâu vào riêng thành phần nào, giữ góc nhìn tổng thể về cả bảy trước. Kỹ năng then chốt của kiến trúc sư là kết hợp chúng."),
    outro(["Bạn đã dùng", "Hooks chưa?"], "Comment Có / Chưa 👇", "Bạn đã từng dùng Hooks để ép một quy tắc mà mô hình không được bỏ qua chưa? Comment nhé. Phần hai có ba thành phần còn lại."),
  ]),

  video("03.4", "7 thành phần cốt lõi (phần 2): Skills, Agent Teams, Dynamic Workflows", [
    hook("Thành phần cốt lõi · phần 2", ["Skills", "Agent Teams", "Dynamic Workflows"], ["Dynamic Workflows"],
      "Ba thành phần cốt lõi còn lại: Skills, Agent Teams và Dynamic Workflows. Rồi xem chúng ghép thành các mẫu kiến trúc thế nào.", "toolbox", "green"),
    item(5, 7, P, "Skills · Đóng gói quy trình", "Đơn vị tái sử dụng có phiên bản — chỉ dẫn kèm script tuỳ chọn — đóng gói một quy trình lặp lại.",
      "Năm: Skills, nhiệm vụ là đóng gói quy trình. Một đơn vị tái sử dụng có quản lý phiên bản, gồm chỉ dẫn kèm script tuỳ chọn, để đóng gói một quy trình lặp lại.", "bookmark", "blue"),
    item(6, 7, P, "Agent Teams · Điều phối ngang hàng", "Nhiều agent phối hợp như đối tác ngang hàng, mỗi agent lo một phần của mục tiêu lớn.",
      "Sáu: Agent Teams, nhiệm vụ là điều phối ngang hàng. Nhiều agent làm việc như đối tác ngang hàng, mỗi agent chịu trách nhiệm một phần của mục tiêu lớn hơn.", "robot", "amber"),
    item(7, 7, P, "Dynamic Workflows · Kết hợp lúc chạy", "Lắp các bước của workflow ngay lúc thực thi, thay vì cố định từ trước.",
      "Bảy: Dynamic Workflows, nhiệm vụ là kết hợp lúc thực thi. Các bước của quy trình được lắp ghép ngay lúc chạy, thay vì cố định từ trước. Agent Teams và Dynamic Workflows mở rộng vốn từ vựng cũ vốn chỉ có agent đơn lẻ và workflow cố định.", "spark", "green"),
    flow("Mẫu kiến trúc = cách lắp ghép", [
      ["Workflow", "Các bước nối sẵn trong mã nguồn, thường có dùng tools"],
      ["Agent", "Mô hình tự chọn chuỗi lệnh gọi công cụ của riêng nó"],
      ["Đa agent", "Orchestrator uỷ thác việc cho các subagent"],
    ], "Các mẫu kiến trúc ở phần sau không phải khái niệm trừu tượng, mà là cách lắp ghép cụ thể từ bảy mảnh này. Workflow là các bước nối sẵn trong mã nguồn, thường có dùng công cụ. Agent là khi mô hình tự chọn chuỗi lệnh gọi công cụ của nó. Còn hệ thống đa agent là một orchestrator uỷ thác việc cho các subagent."),
    chat("Buổi review kiến trúc", [
      ["me", "Chúng ta sẽ dùng một agent."],
      ["them", "Một mô hình có dùng tools à?"],
      ["them", "Hay workflow nhiều bước?"],
      ["them", "Một nhóm subagent?"],
      ["them", "Claude Code đúng không?"],
      ["them", "Là chatbot nhỉ?"],
    ], "Kịch bản thật: trong buổi đánh giá kiến trúc, có người nói chúng ta sẽ dùng một agent. Năm người trong phòng hiểu theo năm nghĩa: một mô hình có công cụ, một workflow nhiều bước, một nhóm subagent, Claude Code, và một chatbot. Cuộc họp chững lại hai mươi phút mới nhận ra họ đang mô tả năm kiến trúc khác nhau bằng cùng một từ.", "red", "5 người · 5 cách hiểu"),
    cards("Dùng ít mảnh nhất có thể", [
      ["alert", "Chi phí", "Mảnh nặng hơn mức cần → trả bằng độ trễ, token, bề mặt vận hành", "red"],
      ["toolbox", "Độ phức tạp", "Mỗi mảnh thêm = thêm thứ phải xây, giám sát, quản trị", "blue"],
      ["comment", "Rủi ro", "Thiếu từ vựng chung → không đồng thuận cả về bộ phận cấu thành", "amber"],
    ], "Dùng một thành phần nặng hơn mức cần, như cả một nhóm agent khi một lời gọi công cụ là đủ, sẽ trả giá bằng độ trễ, lượng token và bề mặt vận hành trên mỗi yêu cầu. Mỗi mảnh thêm vào là thêm thứ phải xây, giám sát và quản trị. Nguyên tắc: dùng ít thành phần cốt lõi nhất cần thiết."),
    outro(["Team bạn hiểu", "“agent” là gì?"], "Comment định nghĩa của team 👇", "Ở team bạn, từ agent đang được hiểu là gì? Comment định nghĩa của team nhé."),
  ]),

  video("03.5", "Kiểm tra: ghép thành phần với đúng vai trò", [
    hook("Kiểm tra trước nửa sau Module", ["Ghép đúng", "đặc tính, lớp", "và vai trò"], ["và vai trò"],
      "Bài kiểm tra sẵn sàng trước khi bước sang nửa sau của module: ghép đặc tính với hệ quả thiết kế, thành phần với lớp, và mảnh ghép với vai trò.", "bulb", "amber"),
    quiz("Bộ 1 · Đặc tính → hệ quả", "“Tự tin ≠ chính xác” dẫn tới hệ quả thiết kế nào?", [
      "Dùng eval thay vì quan sát một lần",
      "Con người trong vòng lặp & xác minh là quyết định kiến trúc",
      "Quản lý ngân sách token cố định",
    ], 1, "Không phải phần thêm vào sau cùng.",
      "Bộ một: đặc tính tự tin không đồng nghĩa với chính xác dẫn tới hệ quả nào? Đáp án là B: con người trong vòng lặp và khâu xác minh là quyết định kiến trúc."),
    quiz("Bộ 1 · Đặc tính → hệ quả", "“Tính bất định” dẫn tới hệ quả thiết kế nào?", [
      "Khung đánh giá (evals)",
      "Nguồn chân lý bên ngoài",
      "Ngân sách token",
    ], 0, "Không thể chứng nhận hành vi chỉ thấy một lần.",
      "Còn tính bất định thì sao? Đáp án là A: khung đánh giá, vì bạn không thể chứng nhận một hành vi mới quan sát một lần. Ranh giới tri thức thì dẫn tới nguồn chân lý bên ngoài, và ngữ cảnh hữu hạn dẫn tới ngân sách token."),
    quiz("Bộ 2 · Thành phần → lớp", "Claude Code, MCP, Bedrock lần lượt thuộc lớp nào?", [
      "Phát triển · Truy cập · Phân phối",
      "Truy cập · Phát triển · Phân phối",
      "Phân phối · Phát triển · Truy cập",
    ], 1, "Claude Code là điểm truy cập; MCP là giao diện phát triển.",
      "Bộ hai: Claude Code, MCP và Bedrock lần lượt thuộc lớp nào? Đáp án là B: điểm truy cập, giao diện phát triển, kênh phân phối."),
    tier("Bộ 3 · Mảnh ghép → vai trò", ["Hành động", "Cô lập / Song song", "Đảm bảo", "Đóng gói"], [
      ["Tools", "Hành động"], ["Subagents", "Cô lập / Song song"], ["Hooks", "Đảm bảo"], ["Skills", "Đóng gói"],
    ], "Bộ ba: Tools là hành động. Subagents là cô lập và song song hoá. Hooks là đảm bảo. Và Skills là đóng gói quy trình.", "green"),
    outro(["Sẵn sàng", "cho nửa sau?"], "Comment “Sẵn sàng” 👇", "Nếu bạn đúng hết, bạn đã sẵn sàng cho nửa sau của module: phân rã bài toán. Comment sẵn sàng nhé."),
  ]),
];
