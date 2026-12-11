// Module 2 · Section 03 — Từ POC lên production
import { cards, check, compare, flow, hook, item, outro, quiz, quote, setSeries, slides, stat, story, tier, video } from "../lib.mjs";

setSeries("M2");
const POC = "m2-from-poc-to-production";
const WO = "m2-watch-out-demo-cost";
const CALC = "m2-cost-and-reliability-calculator";
const T = 4;

export default [
  video("03.1", "POC và production khác nhau ở 4 chiều vô hình", [
    hook("Từ POC lên production", ["Eval nói", "hệ thống đúng.", "Bạn trả nổi không?"], ["Bạn trả nổi không?"],
      "Bộ eval cho biết hệ thống hành xử đúng. Nó không cho biết bạn có đủ tiền duy trì hành vi đúng đó ở lưu lượng thật hay không. Đó là khoảng cách từ POC lên production.", "bpm", "amber"),
    compare("POC khác production thế nào?", ["POC", "Lưu lượng thấp, đầu vào sạch, người dùng kiên nhẫn — để chứng minh năng lực"], ["Production", "Lưu lượng thật, đầu vào thật, người dùng không chấp nhận chậm hay sai"],
      "POC được thiết kế để chứng minh năng lực. Nó chạy ở lưu lượng thấp, trên đầu vào sạch, với người dùng kiên nhẫn. Hệ thống production chạy ở lưu lượng thật mà doanh nghiệp đối tác tạo ra, trên đầu vào thật, với người dùng không chấp nhận phản hồi chậm hay sai.", "blue"),
    item(1, T, "4 chiều POC dễ đánh lừa bạn", "Chi phí", "Mười đến năm mươi yêu cầu mỗi ngày cho hoá đơn không đáng kể. Production là phép tính khác hẳn.",
      "Chiều thứ nhất: chi phí. Một POC chạy mười đến năm mươi yêu cầu mỗi ngày chỉ tạo hoá đơn không đáng kể. Khi lỗi, bảng thanh toán vượt ngân sách đã duyệt, và kiến trúc buộc phải thiết kế lại sau khi đã triển khai.", "bpm", "amber"),
    item(2, T, "4 chiều POC dễ đánh lừa bạn", "Độ trễ", "Demo chạy từng yêu cầu một. Độ trễ p95 dưới tải đồng thời là con số khác hẳn.",
      "Chiều thứ hai: độ trễ. Demo thường chạy từng yêu cầu một. Độ trễ p chín mươi lăm dưới tải đồng thời khác hẳn độ trễ của một yêu cầu đơn lẻ. Khi lỗi: vi phạm cam kết dịch vụ và người dùng rời bỏ.", "bell", "blue"),
    item(3, T, "4 chiều POC dễ đánh lừa bạn", "Độ tin cậy", "Không retry, không fallback, không circuit breaker. Lỗi thì lập trình viên bấm tải lại.",
      "Chiều thứ ba: độ tin cậy. POC không có retry, không có fallback, không có circuit breaker. Khi lỗi, lập trình viên bấm tải lại. Trên production, một lỗi API thoáng qua có thể đánh sập cả luồng người dùng, thay vì suy giảm êm ái.", "wrench", "green"),
    item(4, T, "4 chiều POC dễ đánh lừa bạn", "Chế độ lỗi", "Demo chỉ test đầu vào đã dự liệu. Production ném vào những đầu vào không ai ngờ.",
      "Chiều thứ tư: chế độ lỗi. Demo chỉ kiểm thử các đầu vào đã dự liệu sẵn, còn production ném vào những đầu vào không ai ngờ tới. Kết quả là chất lượng suy giảm âm thầm, bịa đầu ra ở ca biên, hoặc hỏng hẳn trên một nhóm đầu vào chưa từng kiểm thử.", "alert", "red"),
    quote("Chi phí khớp ngân sách mà không cải thiện chỉ số then chốt vẫn là một triển khai thất bại.", "Đừng quên", "đo kết quả đối tác quan tâm ngay trên mẫu POC",
      "Một bản POC cũng cho tín hiệu đầu tiên xem hệ thống có thật sự thúc đẩy chỉ số kinh doanh hay không. Hãy đo kết quả đối tác quan tâm ngay trên mẫu POC. Vì một hồ sơ chi phí khớp ngân sách, trên một hệ thống không cải thiện được chỉ số then chốt, vẫn là một triển khai thất bại.", "purple"),
    outro(["Chiều nào", "từng làm bạn", "bất ngờ nhất?"], "Comment 1–4 👇", "Trong bốn chiều này, chiều nào từng làm dự án của bạn bất ngờ nhất khi lên production? Comment nhé."),
  ], { screen: POC }),

  video("03.2", "Mô hình chi phí & độ trễ: phân phối lệch, p95 và caching", [
    hook("POC lên production · Chi phí", ["Tính theo", "trung bình?", "Sai 2–3 lần"], ["Sai 2–3 lần"],
      "Mô hình chi phí và độ trễ phải dựng trước khi chốt kiến trúc. Và phần lớn mô hình chi phí sai ở cùng một chỗ: dùng con số trung bình.", "bpm", "red"),
    cards("3 đầu vào của mô hình chi phí", [
      ["bpm", "Lưu lượng lời gọi", "Số yêu cầu mỗi ngày hoặc mỗi tháng", "blue"],
      ["doc", "Ngân sách token", "Token đầu vào + đầu ra dự kiến mỗi yêu cầu", "amber"],
      ["robot", "Hạng mô hình", "Haiku, Sonnet hay Opus", "purple"],
    ], "Ba đầu vào cần có: lưu lượng lời gọi, tức số yêu cầu mỗi ngày hoặc mỗi tháng; ngân sách token mỗi yêu cầu, gồm token đầu vào cộng token đầu ra dự kiến; và hạng mô hình. Từ ba thông số đó, bạn ước lượng chi phí tháng và so với trần ngân sách, trước khi viết bất kỳ dòng mã nào."),
    compare("Ngân sách token: nơi mô hình chi phí hay sai", ["Sai", "Lấy số token trung bình rồi coi đó là cả phân phối"], ["Đúng", "Phân phối bị lệch: phần đuôi yêu cầu dài ngốn tỷ trọng chi phí lớn — tính cả phần đuôi"],
      "Ngân sách token là nơi phần lớn mô hình chi phí bị sai. Các đội tính số token trung bình rồi giả định đó là cả phân phối. Thực tế phân phối thường bị lệch: đa số yêu cầu ngắn, nhưng phần đuôi các yêu cầu dài ngốn tỷ trọng chi phí lớn bất cân xứng. Mô hình dựa trên trung bình thường đánh giá thấp tác động đó tới hai hoặc ba lần.", "green"),
    cards("Độ trễ: thiết kế theo p95, không theo trung vị", [
      ["bell", "Trung vị", "Phản ánh nhóm ở giữa — không phải nơi vi phạm SLA xảy ra", "amber"],
      ["star", "p95", "95% yêu cầu hoàn tất dưới ngưỡng này — chỉ 5% chậm nhất vượt lên", "green"],
    ], "Độ trễ theo quy luật tương tự. Độ trễ trung vị phản ánh nhóm ở giữa, nhưng vi phạm cam kết dịch vụ lại do nhóm yêu cầu chậm ở phần đuôi gây ra. Vì vậy p chín mươi lăm là mục tiêu thiết kế hữu ích hơn: đó là ngưỡng mà chín mươi lăm phần trăm yêu cầu hoàn tất bên dưới, chỉ năm phần trăm chậm nhất vượt lên.", "blue"),
    cards("Đòn bẩy hiệu quả nhất: prompt caching", [
      ["bookmark", "Lưu tiền tố prompt", "Tiết kiệm tăng theo độ dài tiền tố và tần suất tái sử dụng", "green"],
      ["alert", "Rủi ro: tính nhất quán", "Nội dung cần trạng thái trực tiếp → cửa sổ bất nhất quán", "red"],
    ],
      "Đòn bẩy chi phí và độ trễ hiệu quả nhất khi system prompt dài và ổn định là prompt caching. Nó lưu lại tiền tố prompt đã xử lý, để các yêu cầu sau không phải tính lại. Tiết kiệm tăng theo độ dài tiền tố lẫn tần suất tái sử dụng. Rủi ro nằm ở tính nhất quán: nếu nội dung cần phản ánh trạng thái trực tiếp, caching tạo ra một cửa sổ bất nhất quán.", "green"),
    outro(["Bạn đang ước", "chi phí theo", "trung bình hay p95?"], "Comment nhé 👇", "Team bạn đang ước lượng chi phí và độ trễ theo trung bình, hay theo phần đuôi và p chín mươi lăm? Comment nhé."),
  ], { screen: POC }),

  video("03.3", "Retry, fallback, circuit breaker — và đặt ở tầng nào", [
    hook("POC lên production · Độ tin cậy", ["Đặt sai tầng", "là bảo vệ", "nhầm chỗ"], ["nhầm chỗ"],
      "Ba kiểm soát độ tin cậy cần có trong mọi hệ thống Claude production. Mỗi kiểm soát xử lý một kịch bản lỗi khác nhau, và phải nằm đúng tầng của nó.", "wrench"),
    slides("3 kiểm soát độ tin cậy", [
      ["Retry với exponential backoff", "Lỗi thoáng qua như 429, timeout, 5xx: thử lại với khoảng chờ tăng dần, có trần số lần và tổng thời gian.", "bpm"],
      ["Chuỗi dự phòng", "Endpoint chính không khả dụng: chuyển sang hạng mô hình khác hoặc phản hồi đã lưu — và test ngay trong eval.", "toolbox"],
      ["Circuit breaker", "Đo tỷ lệ lỗi dịch vụ phụ thuộc; vượt ngưỡng thì ngắt, yêu cầu báo lỗi ngay thay vì chờ timeout.", "ban"],
    ], "Một: retry với exponential backoff. Khi gặp lỗi thoáng qua như giới hạn tần suất bốn trăm hai mươi chín, timeout hay lỗi năm trăm, hệ thống thử lại với khoảng chờ tăng dần, tránh làn sóng retry biến trục trặc ngắn thành sự cố dài. Hai: chuỗi dự phòng. Nếu mô hình hay endpoint chính không khả dụng, tự định tuyến sang hạng mô hình khác hoặc phản hồi đã lưu, và hành vi dự phòng phải được kiểm thử ngay trong bộ eval. Ba: circuit breaker. Nó đo tỷ lệ lỗi của dịch vụ phụ thuộc và tự ngắt khi vượt ngưỡng, để yêu cầu báo lỗi ngay thay vì chờ timeout, ngăn một thành phần suy giảm kéo sập cả hệ thống.", "blue"),
    tier("Mỗi kiểm soát ở tầng nào?", ["API", "Biên", "Điều phối"], [
      ["Retry + backoff", "API"],
      ["Circuit breaker", "Biên"],
      ["Chuỗi dự phòng", "Điều phối"],
    ], "Đặt đúng tầng mới hiệu quả. Retry đặt sát lời gọi API. Circuit breaker đặt ở biên dịch vụ. Chuỗi dự phòng đặt ở tầng điều phối. Đặt sai tầng nghĩa là bảo vệ nhầm chỗ, và để hở đúng phần cần bảo vệ.", "blue"),
    cards("Chi phí · Độ phức tạp · Rủi ro", [
      ["bpm", "Chi phí", "Đừng giả định chi phí POC giống production — mô hình hoá trước khi chốt kiến trúc", "amber"],
      ["wrench", "Độ phức tạp", "Retry, fallback, circuit breaker rất khó chắp vá sau — xây ngay từ đầu", "blue"],
      ["alert", "Rủi ro", "Không fallback, không circuit breaker = một điểm lỗi duy nhất", "red"],
    ], "Về chi phí: đừng giả định chi phí POC giống production, hãy mô hình hoá trước khi chốt kiến trúc. Về độ phức tạp: retry, chuỗi dự phòng và circuit breaker khó chắp vá hơn nhiều vào hệ thống không được thiết kế sẵn cho chúng, nên xây ngay từ đầu. Về rủi ro: không có fallback và circuit breaker thì endpoint mô hình chính là điểm lỗi duy nhất. Khi nó gián đoạn lúc cao điểm, cả luồng người dùng đổ sập."),
    quiz("Kiểm tra nhanh", "Circuit breaker nên đặt ở tầng nào?", ["Sát lời gọi API", "Biên dịch vụ", "Trong system prompt"], 1,
      "Circuit breaker bảo vệ ranh giới giữa các dịch vụ.",
      "Circuit breaker nên đặt ở tầng nào: sát lời gọi API, ở biên dịch vụ, hay trong system prompt? Dừng video và chọn nhé. Đáp án là biên dịch vụ, nơi nó ngắt nhanh khi một dịch vụ phụ thuộc lỗi quá ngưỡng."),
    outro(["Hệ thống của bạn", "có đủ 3 lớp", "bảo vệ chưa?"], "Comment lớp còn thiếu 👇", "Hệ thống của bạn đã có đủ retry, fallback và circuit breaker chưa? Comment lớp còn thiếu nhé."),
  ], { screen: POC }),

  video("03.4", "Chế độ lỗi theo từng kiến trúc: điểm nào gãy trước", [
    hook("POC lên production · Chế độ lỗi", ["Mỗi kiến trúc", "gãy ở", "một chỗ riêng"], ["một chỗ riêng"],
      "Agent, RAG, đường ống tài liệu và orchestrator workers, mỗi kiến trúc gãy ở một điểm khác nhau. Biết trước điểm gãy, bạn thiết kế được biện pháp giảm thiểu.", "alert", "red"),
    item(1, T, "Điểm gãy đầu tiên", "Agent: gọi công cụ không giới hạn", "Ngân sách token mỗi lượt, trần số lần gọi công cụ, tiêu chí dừng — và eval cả hành vi dừng.",
      "Agent gãy trước tiên ở việc gọi công cụ không giới hạn và ngữ cảnh phình to. Không có trần ngân sách hay giới hạn lượt, chi phí và độ trễ tăng âm thầm cho tới khi một yêu cầu vượt trần. Giảm thiểu: ngân sách token mỗi lượt, số lần gọi công cụ tối đa, tiêu chí dừng tường minh, bộ công cụ tối thiểu, và eval cả hành vi dừng chứ không chỉ chất lượng đầu ra.", "robot", "red"),
    item(2, T, "Điểm gãy đầu tiên", "RAG: chất lượng truy xuất trôi dạt", "Giám sát precision, recall truy xuất như chỉ số hệ thống; tách truy vấn trạng thái trực tiếp.",
      "RAG gãy ở chất lượng truy xuất trôi dạt: tài liệu thêm bớt mà không tái lập chỉ mục, truy vấn và biểu diễn tài liệu lệch pha, hoặc lịch làm mới gây dữ liệu cũ. Giảm thiểu: giữ chất lượng truy xuất trong vòng lặp eval, giám sát precision và recall truy xuất như chỉ số hệ thống, và tách truy vấn trạng thái trực tiếp khỏi truy vấn tri thức tĩnh.", "pin", "amber"),
    item(3, T, "Điểm gãy đầu tiên", "Đường ống tài liệu: không có nhánh ngoại lệ", "Chấm độ tin cậy cho bước trích xuất; ca thấp đưa vào hàng đợi con người rà soát.",
      "Đường ống xử lý tài liệu gãy khi không có nhánh ngoại lệ cho trích xuất độ tin cậy thấp: mọi tài liệu đi cùng một luồng, nên sinh đầu ra sai ở ca biên nhanh như đầu ra đúng ở tài liệu sạch. Giảm thiểu: chấm điểm độ tin cậy cho bước trích xuất, đưa ca độ tin cậy thấp vào hàng đợi con người rà soát.", "doc", "blue"),
    item(4, T, "Điểm gãy đầu tiên", "Orchestrator-workers: ranh giới lỗi bị nhòe", "Phân định lỗi phục hồi được và không; trace ID dùng chung; đối soát số kết quả khi tổng hợp.",
      "Orchestrator workers gãy khi ranh giới lỗi bị nhòe, trace phân mảnh, và một subagent rơi rớt thất bại âm thầm ở bước tổng hợp. Giảm thiểu: phân định lỗi phục hồi được ở subagent và không phục hồi được ở orchestrator, tạo trace ID dùng chung, và đối soát để số kết quả khớp đúng số đơn vị đã gửi.", "toolbox", "purple"),
    quote("Ghim phiên bản mô hình là kỷ luật vận hành, áp dụng cho mọi kiến trúc.", "Lưu ý", "ghim trong cấu hình · theo dõi lịch ngừng hỗ trợ · có runbook cập nhật",
      "Và một kỷ luật vận hành áp dụng cho mọi kiến trúc: ghim phiên bản mô hình. Ghim rõ phiên bản trong cấu hình, theo dõi trang ngừng hỗ trợ mô hình của Anthropic, và duy trì sổ tay quy trình cập nhật phiên bản.", "amber"),
    quiz("Kiểm tra nhanh", "Biện pháp chính cho agent “gọi công cụ không giới hạn”?", [
      "Tắt prompt caching",
      "Ngân sách lượt, trần gọi công cụ, tiêu chí dừng, eval hành vi dừng",
      "Tăng mục tiêu độ trễ",
      "Gỡ hết quyền gọi công cụ",
    ], 1, "Giới hạn tường minh + kiểm thử cả việc agent biết dừng.",
      "Biện pháp chính cho agent gọi công cụ không giới hạn là gì? Dừng video và chọn nhé. Đáp án là đặt ngân sách token mỗi lượt, trần số lần gọi công cụ, tiêu chí dừng tường minh, và eval cả hành vi dừng của agent."),
    outro(["Kiến trúc của bạn", "đã có biện pháp", "cho điểm gãy chưa?"], "Comment kiến trúc của bạn 👇", "Hệ thống của bạn theo kiến trúc nào, và đã có biện pháp cho điểm gãy của nó chưa? Comment nhé."),
  ], { screen: POC }),

  video("03.5", "Cảnh giác: hoá đơn bản demo biến thành hoá đơn production", [
    hook("Lưu ý · POC lên production", ["Demo rẻ.", "60 ngày sau", "hoá đơn tới"], ["hoá đơn tới"],
      "Bản POC chạy vài trăm yêu cầu, hoá đơn không đáng kể. Sáu mươi ngày sau khi lên production, đội phân loại tài liệu ngồi rà soát lại. Đây là ba trích dẫn từ buổi rà soát đó.", "bpm", "red"),
    quote("Chi phí demo thô trình cho khách hàng mà không nhân quy mô kèm biên độ sai số — đó là nơi rủi ro nảy sinh.", "Trích dẫn 1", "lưu lượng",
      "Trích dẫn một: một POC chạy mười đến năm mươi yêu cầu mỗi ngày vẫn giúp ước lượng chi phí production, nhưng chỉ khi các con số được nhân quy mô lên lưu lượng production dự kiến, kèm biên độ sai số phù hợp. Trình chi phí demo thô cho khách hàng mà không có bước ngoại suy đó chính là nơi rủi ro nảy sinh.", "amber"),
    quote("Những tài liệu dài ở phần đuôi đã tiêu tốn tới 80% tổng chi phí token.", "Trích dẫn 2", "phân phối đầu vào",
      "Trích dẫn hai: chúng tôi giả định phân phối token sẽ đồng đều. Thực tế không phải vậy. Những tài liệu dài ở phần đuôi đã tiêu tốn tới tám mươi phần trăm tổng chi phí token.", "red"),
    quote("Lỗi 529 giờ cao điểm ngày thứ ba đánh sập toàn bộ quy trình — vì chưa từng test khi lời gọi thất bại.", "Trích dẫn 3", "độ tin cậy",
      "Trích dẫn ba: khi endpoint trả về lỗi năm trăm hai mươi chín vào giờ cao điểm ngày thứ ba, toàn bộ quy trình bị sập. Chúng tôi không có phương án dự phòng, vì chưa từng kiểm thử điều gì xảy ra khi lời gọi thất bại.", "red"),
    cards("Ba thất bại cộng dồn theo thứ tự", [
      ["bpm", "Sai lưu lượng", "Mô hình chi phí xây ở mức POC", "amber"],
      ["doc", "Sai tập đầu vào", "Giả định token đồng đều", "red"],
      ["alert", "Chưa test kịch bản lỗi", "Lỗi độ tin cậy vô hình lúc phát triển", "purple"],
    ], "Ba thất bại cộng dồn theo thứ tự. Mô hình chi phí sai vì được xây ở sai mức lưu lượng. Giả định phân phối token sai vì được xây trên sai tập đầu vào. Và lỗi độ tin cậy vô hình lúc phát triển, vì các kịch bản lỗi chưa bao giờ được kiểm thử."),
    compare("Nguyên nhân gốc rễ chung", ["Sai", "Coi bản POC như một mô hình chi phí, phân phối đầu vào và độ tin cậy"], ["Đúng", "POC chỉ trả lời “làm được không”. Chi phí ở quy mô lớn và khi phụ thuộc gặp sự cố phải thiết kế riêng"],
      "Cả ba có chung một nguyên nhân gốc rễ: bản POC bị coi như một mô hình chi phí và độ tin cậy, thay vì chỉ là bản trình diễn năng lực. POC trả lời câu hỏi hệ thống có làm được việc này không. Nó không trả lời làm việc này ở quy mô lớn tốn bao nhiêu, hay chuyện gì xảy ra khi một thành phần phụ thuộc gặp sự cố.", "green"),
    outro(["Bạn từng trình", "chi phí demo", "cho khách chưa?"], "Comment kinh nghiệm 👇", "Bạn đã từng trình chi phí demo cho khách hàng mà chưa nhân quy mô chưa? Comment kinh nghiệm của bạn nhé."),
  ], { screen: WO }),

  video("03.6", "Kiểm tra: tìm cấu hình vừa trần chi phí, vừa mục tiêu độ trễ", [
    hook("Kiểm tra · Chi phí & độ tin cậy", ["$800/tháng", "p95 < 3 giây", "Chỉnh gì?"], ["Chỉnh gì?"],
      "Một agent chăm sóc khách hàng, trần chi phí tám trăm đô một tháng, độ trễ p chín mươi lăm dưới ba giây. Bạn sẽ chỉnh đòn bẩy nào?", "bpm", "amber"),
    cards("Kịch bản", [
      ["bpm", "50.000 yêu cầu/tháng", "System prompt 5.000 token, ổn định giữa các yêu cầu", "blue"],
      ["doc", "300 → 400 token", "Đầu vào người dùng trung bình 300, đầu ra 400", "amber"],
      ["star", "Trần $800 · p95 < 3s", "Phải đạt đồng thời cả hai mục tiêu", "green"],
    ], "Kịch bản: agent chăm sóc khách hàng xử lý năm mươi nghìn yêu cầu mỗi tháng. System prompt dài năm nghìn token và ổn định giữa các yêu cầu. Đầu vào trung bình của người dùng là ba trăm token, đầu ra bốn trăm token. Trần chi phí tám trăm đô mỗi tháng, mục tiêu độ trễ p chín mươi lăm là ba giây."),
    quiz("Quyết định", "Đòn bẩy nào đóng góp nhiều nhất?", [
      "Chuyển sang Opus cho an toàn",
      "Bật prompt caching cho system prompt",
      "Tăng max_tokens để có dư địa",
    ], 1, "System prompt chiếm khoảng 94% token đầu vào và lặp lại ở cả 50.000 yêu cầu.",
      "Đòn bẩy nào đóng góp nhiều nhất: chuyển sang Opus, bật prompt caching, hay tăng max tokens? Dừng video và chọn nhé. Đáp án là bật prompt caching. System prompt năm nghìn token chiếm khoảng chín mươi tư phần trăm token đầu vào mỗi yêu cầu, và lặp lại ở cả năm mươi nghìn yêu cầu. Lưu đệm nó cắt mạnh nguồn chi phí lớn nhất, và rút ngắn thời gian tới token đầu tiên."),
    stat("Sonnet + prompt caching", 720, " $/tháng", "dưới trần $800", "p95 khoảng 2,5 giây — dưới mục tiêu 3 giây",
      "Với Sonnet và prompt caching, chi phí khoảng bảy trăm hai mươi đô mỗi tháng, dưới trần tám trăm, và độ trễ p chín mươi lăm khoảng hai phẩy năm giây, dưới mục tiêu ba giây. Các con số mang tính minh hoạ, hãy xác nhận biểu giá hiện hành khi triển khai.", "green"),
    compare("Vì sao hai phương án kia trượt?", ["Opus / tăng max_tokens", "Opus nhân chi phí khoảng 5 lần và đẩy p95 vượt 3 giây; max_tokens cao kéo dài phản hồi đuôi"], ["Caching", "Đánh thẳng vào 5.000 token đầu vào lặp lại — nguồn chi phí lớn nhất"],
      "Vì sao hai phương án kia trượt? Chuyển sang Opus nhân chi phí lên khoảng năm lần so với Sonnet và đẩy p chín mươi lăm vượt xa ba giây. Tăng max tokens kéo dài các phản hồi ở phần đuôi, làm tăng cả độ trễ lẫn chi phí đầu ra, mà không chạm tới năm nghìn token đầu vào. Còn nếu tắt caching, chi phí vọt vượt trần vì system prompt phải tính lại trên mọi yêu cầu.", "green"),
    outro(["System prompt", "của bạn đã", "được cache chưa?"], "Comment rồi / chưa 👇", "System prompt dài và ổn định của bạn đã được bật prompt caching chưa? Comment nhé."),
  ], { screen: CALC }),
];
