// Section 04 — Phân rã bài toán (screens 7–10)
import { cards, chat, check, compare, hook, item, outro, quiz, quote, stat, story, tier, video } from "../lib.mjs";

const C = "Claude", S = "Hệ thống hiện có", H = "Con người";
const CASE = "Trợ lý phân loại bồi thường";

export default [
  video("04.1", "Ai làm việc gì: Claude, hệ thống hay con người?", [
    hook("Phân rã bài toán", ["Đừng hỏi", "“Claude giúp được gì?”"], ["“Claude giúp được gì?”"],
      "Khi thiết kế giải pháp, câu hỏi sai là: Claude có thể giúp ở đâu? Hôm nay ta học cách phân rã bài toán để hỏi đúng câu.", "scissors", "red"),
    cards("Mọi giải pháp có 3 chủ thể phụ trách", [
      ["robot", "Việc Claude làm", "Hiểu ngôn ngữ, tóm tắt, lập kế hoạch, soạn thảo, hành động qua công cụ", "red"],
      ["code", "Việc hệ thống hiện có làm", "Dịch vụ trạng thái đơn, bộ máy chính sách, bảng quy tắc, CSDL gốc", "blue"],
      ["grad", "Việc con người làm", "Phán đoán, ngoại lệ, phê duyệt — khi đúng quan trọng hơn nhanh", "green"],
    ], "Mọi giải pháp đều chia vào ba nhóm. Việc Claude làm: hiểu ngôn ngữ, tóm tắt, lập kế hoạch, soạn thảo, hoặc hành động qua công cụ. Việc hệ thống hiện có làm: mọi thứ đối tác đã đầu tư để đảm bảo độ tin cậy, như dịch vụ trạng thái đơn hàng, bộ máy chính sách, bảng quy tắc, cơ sở dữ liệu gốc. Và việc con người làm: quyết định cần phán đoán, xử lý ngoại lệ, phê duyệt, những lúc làm đúng quan trọng hơn làm nhanh."),
    compare("Sai lầm phổ biến nhất", ["Đừng", "Gộp cả ba nhóm thành “việc Claude làm”"], ["Hãy", "Giao Claude đúng phần nó làm tốt nhất, phần còn lại giữ cho hệ thống và con người"],
      "Kiến trúc sư đôi khi gộp cả ba nhóm thành việc Claude làm. Nhưng giao quá nhiều cho Claude hầu như luôn khiến quy trình tốn kém hơn, chậm hơn và khó vận hành hơn.", "green"),
    check("Bản đồ uỷ quyền", "Có NÊN giao cho Claude không?", [
      "Khả năng đảo ngược: quyết định sai có hoàn tác được không?",
      "Mức độ rủi ro: quyết định sai gây tổn thất bao nhiêu?",
      "Trách nhiệm giải trình: ai chịu trách nhiệm?",
    ], "Phân rã tạo ra một bản đồ uỷ quyền. Với từng phần, không chỉ hỏi Claude có làm được không, mà hỏi Claude có nên phụ trách không: việc cho AI, việc con người giữ, hay việc phối hợp nơi Claude soạn còn con người quyết. Hãy luận giải bằng ba câu hỏi: quyết định sai có hoàn tác được không, gây tổn thất bao nhiêu, và ai chịu trách nhiệm.", "blue"),
    quote("Ở đâu 4 đặc tính ủng hộ dùng Claude thay vì hệ thống vốn đã làm đúng việc này?", "Câu hỏi đúng", "thay cho “Claude giúp được gì?”",
      "Câu hỏi đúng là: ở đâu bốn đặc tính ủng hộ việc dùng Claude, thay vì hệ thống vốn đã làm đúng việc này? Đây là sự chuyển dịch góc nhìn cốt lõi của cả module."),
    outro(["Bạn có đang giao", "quá nhiều cho AI?"], "Comment việc bạn nên rút lại 👇", "Trong dự án của bạn, có việc nào đang giao cho AI mà lẽ ra nên trả về cho hệ thống hoặc con người không?"),
  ]),

  video("04.2", "Tình huống: phân rã trợ lý phân loại hồ sơ bồi thường", [
    hook("Tình huống phân rã", ["4 bước", "đừng giao hết", "cho Claude"], ["cho Claude"],
      "Đối tác muốn một trợ lý phân loại hồ sơ bồi thường: đọc hồ sơ, quyết định mức ưu tiên, tra phạm vi bảo hiểm của hợp đồng, và gửi email cho giám định viên. Phản xạ đầu tiên là giao cả bốn cho Claude. Hãy xem lăng kính bốn đặc tính nói gì.", "doc"),
    item(1, 4, CASE, "Đọc hồ sơ bồi thường → Claude", "Công việc ngôn ngữ giàu quy mẫu. Ràng buộc output schema thì dự đoán token và khả năng điều hướng đều có lợi.",
      "Bước một, đọc hồ sơ: thuộc về Claude. Đọc và diễn giải hồ sơ là công việc ngôn ngữ giàu quy mẫu. Ràng buộc lược đồ đầu ra, thì cả dự đoán token lẫn khả năng điều hướng đều phát huy lợi thế.", "robot", "red"),
    item(2, 4, CASE, "Quyết định mức ưu tiên → Hệ thống", "Là quy tắc tất định trong rule engine của đối tác, không nằm trong dữ liệu huấn luyện. Claude gọi rule engine.",
      "Bước hai, quyết định mức ưu tiên: trông như tác vụ ngôn ngữ, nhưng không phải. Đó là quy tắc tất định đối tác đã định nghĩa trong rule engine, không có trong dữ liệu huấn luyện. Đẩy cho Claude là tự tạo ra giới hạn tri thức. Thay vào đó, Claude gọi rule engine.", "code", "blue"),
    item(3, 4, CASE, "Tra phạm vi bảo hiểm → Hệ thống", "Chính sách đổi liên tục; mô hình không biết dữ liệu mình học đã lỗi thời. Truy xuất qua tool use hoặc MCP.",
      "Bước ba, tra phạm vi bảo hiểm: cùng vấn đề nhưng rủi ro cao hơn. Chính sách và bảng phạm vi cập nhật liên tục, mô hình không có cách nào biết dữ liệu nó học đã lỗi thời. Câu trả lời phải đến từ hệ thống lưu dữ liệu trực tiếp, qua tool use hoặc MCP server.", "pin", "blue"),
    item(4, 4, CASE, "Gửi email → tách 3 phần", "Claude soạn nội dung · hệ thống email gửi · con người duyệt hồ sơ vượt ngưỡng giá trị.",
      "Bước bốn, gửi email: phải tách nhỏ. Soạn nội dung là việc của Claude. Gửi thư thuộc hệ thống email. Và con người rà soát, phê duyệt mọi hồ sơ vượt một ngưỡng giá trị, vì để Claude tự quyết thì cả bộ nhớ làm việc lẫn khả năng điều hướng đều thành rủi ro.", "comment", "green"),
    tier("Bản đồ uỷ quyền", [C, S, H], [
      ["Đọc hồ sơ", C], ["Mức ưu tiên", S], ["Phạm vi bảo hiểm", S], ["Soạn email", C], ["Gửi email", S], ["Duyệt hồ sơ lớn", H],
    ], "Tổng kết bản đồ uỷ quyền: Claude đọc hồ sơ và soạn email. Hệ thống quyết định mức ưu tiên, tra phạm vi bảo hiểm và gửi email. Con người duyệt hồ sơ lớn.", "blue"),
    cards("Giao nhầm việc tất định cho Claude", [
      ["alert", "Chi phí", "Trả tiền mô hình cho việc một câu SQL làm với chi phí rất nhỏ", "red"],
      ["code", "Độ phức tạp", "Quy tắc hỏng thì dự đoán được; mô hình hỏng thì khó truy vết", "blue"],
      ["eye", "Rủi ro", "Mô hình thành nguồn chân lý → âm thầm sai, không cảnh báo", "amber"],
    ], "Cái giá khi giao nhầm: bạn trả tiền mô hình cho việc một câu truy vấn hay bảng quy tắc làm với một phần nhỏ chi phí, nhân lên hàng nghìn yêu cầu. Lỗi của quy tắc tất định thì dự đoán và gỡ được, còn mô hình cho đầu ra biến thiên, khó chẩn đoán. Và khi mô hình thành nguồn chân lý thay cho hệ thống thật, câu trả lời có thể âm thầm sai mà không cảnh báo nào."),
    outro(["Bạn sẽ chia", "bước 4 thế nào?"], "Comment cách chia của bạn 👇", "Nếu là bạn, bạn sẽ chia bước gửi email thế nào? Comment nhé."),
  ]),

  video("04.3", "Cảnh giác: khi quy tắc tất định âm thầm trôi lệch", [
    hook("Lưu ý · Phân rã bài toán", ["41 hồ sơ", "điều phối sai", "không ai hay biết"], ["không ai hay biết"],
      "Bốn mươi mốt hồ sơ bồi thường bị điều phối sai trong ba tháng, và không hệ thống nào báo lỗi. Chuyện gì đã xảy ra?", "alert", "red"),
    chat("Cuộc gọi xác định phạm vi", [
      ["them", "Mọi hồ sơ trên £5.000 cần giám định viên cấp cao. Đang chạy SQL check. Claude thay được không?"],
      ["me", "Prompt cho Claude trích số tiền rồi tự điều phối nếu vượt 5K. Gộp một bước, đơn giản hơn nhiều."],
      ["them", "Tuyệt vời, hợp lý đấy!"],
    ], "Cuộc gọi xác định phạm vi. Đối tác nói: mọi hồ sơ trên năm nghìn bảng cần giám định viên cấp cao, hiện đang chạy một bước kiểm tra SQL, Claude thay được không? Kiến trúc sư đáp: viết prompt để Claude trích số tiền và tự điều phối nếu vượt năm nghìn, gộp làm một bước, đơn giản hơn nhiều. Đối tác: tuyệt vời.", "blue", "Đối tác · Kiến trúc sư"),
    stat("Ba tháng sau, trên production", 41, " hồ sơ", "bị điều phối sai", "trong 14.000 hồ sơ đã xử lý",
      "Ba tháng sau, trong mười bốn nghìn hồ sơ đã xử lý, có bốn mươi mốt hồ sơ bị điều phối sai.", "red"),
    story("Nguyên nhân", "“Thiệt hại ước tính khoảng năm nghìn bảng Anh”",
      "Cả 41 hồ sơ chung một vấn đề: số tiền không viết thành con số rõ ràng mà nằm trong câu văn. Mô hình coi “khoảng năm nghìn” là ước lượng mơ hồ, không phải con số cần rà soát cấp cao, nên chuyển sang luồng tiêu chuẩn. Quy tắc chính xác. Đầu vào thì không. Mô hình làm theo câu chữ của quy tắc, không theo mục đích.",
      "Cả bốn mươi mốt hồ sơ chung một vấn đề: số tiền không viết thành con số rõ ràng, mà nằm trong câu văn, kiểu thiệt hại ước tính khoảng năm nghìn bảng Anh. Mô hình coi đó là ước lượng mơ hồ, không phải con số cần rà soát cấp cao. Quy tắc thì chính xác, đầu vào thì không, và mô hình làm theo câu chữ thay vì mục đích của quy tắc.", "amber"),
    cards("Điều gì đã hỏng", [
      ["ban", "Sai chủ thể thực thi", "Quy tắc phải đúng mọi lúc giao cho hệ thống chỉ đúng phần lớn thời gian", "red"],
      ["wrench", "Không có ca kiểm thử", "Coi điều phối là việc mô hình tự lo, không phải quy tắc doanh nghiệp dựa vào", "amber"],
      ["eye", "Log không thấy gì", "Log bắt được lỗi SQL, nhưng không ghi quyết định bên trong mô hình", "blue"],
    ], "Điều gì đã hỏng? Ngưỡng không đổi, nhưng thứ thực thi quy tắc đã đổi: một quy tắc phải đúng mọi lúc bị giao cho hệ thống chỉ đúng phần lớn thời gian. Nhóm chưa từng viết ca kiểm thử cho việc điều phối. Và log vốn bắt được lỗi của bước SQL lại không ghi quyết định mô hình đưa ra, nên lỗi chỉ lộ ra khi kiểm toán."),
    compare("Rút kinh nghiệm", ["Đừng", "Gộp quy tắc tất định vào prompt cho “gọn, dễ demo”"], ["Hãy", "Giữ quy tắc ở hệ thống; thứ doanh nghiệp dựa vào phải được kiểm thử, giám sát, có người sở hữu"],
      "Đừng gộp quy tắc tất định vào prompt chỉ vì thiết kế trông gọn và dễ demo. Hãy giữ quy tắc ở hệ thống. Thứ doanh nghiệp dựa vào phải được kiểm thử, giám sát và có người chịu trách nhiệm. Thứ bạn mặc định mô hình tự lo sẽ bị bỏ mặc cho tới khi hỏng.", "green"),
    quote("Cái giá của “phần lớn thời gian” không lộ ra cho tới khi kiểm toán — và lúc đó đối tác đã gọi tới rồi.", "Bài học", "demo và test ban đầu toàn ca dữ liệu đẹp",
      "Sự đánh đổi này rất dễ bị bỏ sót, vì mô hình xử lý đúng các ca dữ liệu đẹp, mà ca đẹp lại chính là thứ bạn thấy khi demo. Cái giá của phần lớn thời gian không lộ ra cho tới khi kiểm toán, và lúc đó đối tác đã gọi tới rồi."),
    outro(["Hệ thống bạn có", "quy tắc nào trong prompt?"], "Comment để mọi người cùng soi 👇", "Hệ thống của bạn có quy tắc nghiệp vụ nào đang nằm trong prompt không? Comment để mọi người cùng soi nhé."),
  ]),

  video("04.4", "Kiểm tra: xếp 8 năng lực cho Claude, hệ thống, con người", [
    hook("Kiểm tra · Kỹ thuật hiện trường", ["8 năng lực", "ai nên", "phụ trách?"], ["phụ trách?"],
      "Đối tác dịch vụ kỹ thuật hiện trường muốn một trợ lý tri thức cho kỹ sư. Tám năng lực, ba chủ thể. Tự xếp trước, rồi xem đáp án.", "wrench", "amber"),
    tier("Ai phụ trách?", [C, S, H], [
      ["Tóm tắt ghi chú sự cố", C],
      ["Tồn kho SKU 78-A", S],
      ["Duyệt hoàn tiền > £2.000", H],
      ["Đọc mã linh kiện từ ảnh", C],
      ["Tổng giờ tính phí 3 phiếu", S],
      ["Soạn email xin lỗi chậm trễ", C],
      ["Bảo hành của số sê-ri", S],
      ["Leo thang sự cố an toàn", H],
    ], "Tóm tắt ghi chú xử lý sự cố: Claude. Tồn kho linh kiện tại kho gần nhất: hệ thống. Phê duyệt hoàn tiền trên hai nghìn bảng: con người. Trích mã linh kiện từ ảnh nhãn: Claude. Tính tổng giờ tính phí: hệ thống, vì đó là phép tính tất định. Soạn email giải thích chậm trễ: Claude. Bảo hành cho số sê-ri: hệ thống. Và quyết định leo thang sự cố an toàn: con người.", "blue"),
    quiz("Bẫy hay gặp", "“Tính tổng giờ tính phí trên 3 phiếu” — vì sao không giao Claude?", [
      "Claude không đọc được phiếu",
      "Số học chính xác → để tính toán tất định",
      "Cần con người phê duyệt",
    ], 1, "Khả năng điều hướng: toán rủi ro cao → code/tool.",
      "Bẫy hay gặp: tính tổng giờ tính phí trên ba phiếu, vì sao không giao Claude? Đáp án là B: số học chính xác phải để tính toán tất định đảm nhiệm."),
    quiz("Bẫy hay gặp", "“Bảo hành có áp dụng cho số sê-ri này?” thuộc về ai?", [C, S, H], 1,
      "Dữ liệu trực tiếp, có thẩm quyền → hệ thống gốc.",
      "Còn câu hỏi bảo hành có áp dụng cho số sê-ri này không? Đáp án là B: hệ thống hiện có, vì đó là dữ liệu trực tiếp có thẩm quyền, không phải tri thức của mô hình."),
    outro(["Bạn xếp đúng", "mấy/8?"], "Comment điểm của bạn 👇", "Bạn xếp đúng mấy trên tám năng lực? Comment điểm nhé."),
  ]),

  video("04.5", "Kiểm tra: phân rã trợ lý sự cố vận chuyển", [
    hook("Kiểm tra · Logistics", ["5 bước", "3 chủ thể", "bạn chia thế nào?"], ["bạn chia thế nào?"],
      "Bài kiểm tra cuối phần phân rã. Lần này không chỉ nhận diện, mà phải chia trách nhiệm cho đúng.", "scissors", "amber"),
    story("Yêu cầu đề bài", "Trợ lý xử lý sự cố vận chuyển",
      "Với mỗi sự cố vận chuyển: (1) đọc ghi chú tự do của đơn vị vận chuyển, (2) quyết định lô hàng có đủ điều kiện hoàn tiền tự động theo chính sách đã công bố, (3) tra hạng hợp đồng của khách hàng, (4) soạn thông báo gửi khách, (5) thực hiện hoàn tiền.",
      "Đối tác logistics muốn một trợ lý, với mỗi sự cố vận chuyển sẽ: đọc ghi chú tự do của đơn vị vận chuyển, quyết định lô hàng có đủ điều kiện hoàn tiền tự động theo chính sách không, tra hạng hợp đồng của khách hàng, soạn thông báo gửi khách, và thực hiện hoàn tiền. Dừng video và tự chia trước nhé.", "blue", "Đối tác logistics khu vực"),
    tier("Đáp án", [C, S, H], [
      ["Đọc ghi chú sự cố", C], ["Xét điều kiện hoàn tiền", S], ["Tra hạng hợp đồng", S], ["Soạn thông báo", C], ["Thực hiện hoàn tiền", H],
    ], "Đọc ghi chú tự do: Claude, vì đó là hiểu ngôn ngữ giàu quy mẫu. Xét điều kiện hoàn tiền theo chính sách: hệ thống, vì đó là quy tắc tất định, không bao giờ gộp vào mô hình. Tra hạng hợp đồng: hệ thống, dữ liệu trực tiếp trong CRM qua tool use hoặc MCP. Soạn thông báo: Claude. Thực hiện hoàn tiền: con người.", "blue"),
    quiz("Vì sao?", "Vì sao “thực hiện hoàn tiền” thuộc về con người?", [
      "Claude không gọi được API thanh toán",
      "Rủi ro cao, khó đảo ngược, trách nhiệm rõ ràng",
      "Hệ thống email không hỗ trợ",
    ], 1, "Làm đúng quan trọng hơn làm nhanh.",
      "Vì sao thực hiện hoàn tiền thuộc về con người? Đáp án là B: rủi ro cao, khó đảo ngược, và trách nhiệm giải trình rõ ràng. Đây là lúc làm đúng quan trọng hơn làm nhanh."),
    outro(["Bạn chia đúng", "mấy/5?"], "Comment điểm của bạn 👇", "Bạn chia đúng mấy trên năm bước? Comment nhé. Phần tiếp theo: chọn mẫu kiến trúc."),
  ]),
];
