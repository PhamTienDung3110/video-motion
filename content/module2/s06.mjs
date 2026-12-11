// Module 2 · Section 06 — A/B testing & observability
import { cards, check, compare, flow, hook, item, outro, quiz, quote, setSeries, slides, stat, tier, video } from "../lib.mjs";

setSeries("M2");
const AB = "m2-ab-testing-and-observability";
const WO = "m2-watch-out-50-session-winner";
const PL = "m2-experiment-design-plane";

export default [
  video("06.1", "Kiểm thử A/B có cấu trúc: 4 thành phần bắt buộc", [
    hook("A/B & quan sát", ["Không quan sát:", "bay mù.", "Không A/B: đoán mò"], ["Không A/B: đoán mò"],
      "Tích hợp đưa Claude vào ngăn xếp doanh nghiệp. Câu hỏi tiếp theo: nó có vận hành đúng kỳ vọng không? Observability trả lời câu hỏi giám sát. Kiểm thử A B có cấu trúc trả lời câu hỏi cải tiến. Thiếu cả hai, bạn hoặc đang bay mù, hoặc đang tạo ra thay đổi không đo được.", "eye"),
    compare("Giả thuyết phải cụ thể và kiểm chứng được", ["Dùng không được", "“Prompt mới tốt hơn.”"], ["Dùng được", "“Đổi sang trích 3 mục hành động quan trọng nhất sẽ tăng tỷ lệ hoàn thành tác vụ ≥ 5% mà không làm xấu p95.”"],
      "Giả thuyết phải cụ thể và kiểm chứng được. Câu prompt mới tốt hơn trượt cả hai: không nêu thay đổi, không nêu chỉ số, không có ngưỡng thành công. Một giả thuyết dùng được: thay chỉ dẫn tóm tắt bằng chỉ dẫn trích xuất ba mục hành động quan trọng nhất sẽ tăng tỷ lệ hoàn thành tác vụ ít nhất năm phần trăm, mà không làm xấu độ trễ p chín mươi lăm. Nó gọi rõ biến thử nghiệm, chỉ số, ngưỡng thành công và ràng buộc.", "green"),
    item(1, 4, "Thành phần của bài A/B", "Giả thuyết", "Cụ thể, có thể bác bỏ. Thiếu nó, kết quả nào cũng diễn giải được thành thắng lợi.",
      "Thành phần một, giả thuyết: một phát biểu cụ thể, có thể bác bỏ, nêu thay đổi thử nghiệm, chiều hướng kỳ vọng của chỉ số chính và ràng buộc trên chỉ số phụ. Không có giả thuyết, kết quả nào cũng diễn giải được thành thắng lợi, vì soi đủ nhiều chỉ số thì luôn có một cái nhích đúng hướng.", "bulb", "blue"),
    item(2, 4, "Thành phần của bài A/B", "Phân bổ thử nghiệm & đối chứng", "Ngẫu nhiên, nhất quán theo người dùng hoặc phiên. Không ngẫu nhiên → hai nhóm không so được.",
      "Thành phần hai, phân bổ nhóm: phân bổ ngẫu nhiên yêu cầu vào nhóm thử nghiệm, là phiên bản mới, hoặc nhóm đối chứng, là phiên bản hiện hành, và nhất quán theo người dùng hoặc phiên để tránh nhiễm chéo. Nếu nhóm thử nghiệm vô tình nhận truy vấn dễ hơn, chiến thắng bề ngoài chỉ là sản phẩm phụ của phân phối đầu vào.", "toolbox", "amber"),
    item(3, 4, "Thành phần của bài A/B", "Chỉ số chính định trước", "Một chỉ số duy nhất, chọn trước khi chạy. Chọn sau khi xem kết quả là “mua” kết quả.",
      "Thành phần ba, chỉ số chính: một chỉ số duy nhất, xác định trước khi thí nghiệm chạy, như tỷ lệ hoàn thành tác vụ, chi phí mỗi lượt hoàn thành, độ trễ p chín mươi lăm, hay chỉ báo hài lòng. Chọn chỉ số sau khi đã xem kết quả là chọn kết quả theo ý muốn, biến thí nghiệm thành tương quan hồi cứu.", "star", "green"),
    item(4, 4, "Thành phần của bài A/B", "Kích thước mẫu", "Tính từ MDE, giá trị cơ sở, độ tin cậy. LLM phương sai cao → cần mẫu lớn hơn.",
      "Thành phần bốn, kích thước mẫu: tính từ mức tác động tối thiểu có thể phát hiện, giá trị chỉ số cơ sở và độ tin cậy yêu cầu. Đầu ra LLM có phương sai cao hơn hệ thống tất định, nên cần mẫu lớn hơn. Thí nghiệm thiếu lực thống kê không phân biệt được tác động thật với nhiễu, và đội cứ chạy đến khi thấy điều mình muốn thì sẽ luôn thấy.", "bpm", "purple"),
    outro(["Bài A/B gần nhất", "của bạn thiếu", "thành phần nào?"], "Comment 1 / 2 / 3 / 4 👇", "Bài A B gần nhất của bạn thiếu thành phần nào trong bốn thành phần này? Comment nhé."),
  ], { screen: AB }),

  video("06.2", "Đọc kết quả không suy diễn quá & kiểm thử bóng", [
    hook("A/B & quan sát · Đọc kết quả", ["Có ý nghĩa", "thống kê", "≠ đáng triển khai"], ["≠ đáng triển khai"],
      "Ý nghĩa thống kê nghĩa là kết quả khó xảy ra do ngẫu nhiên. Tác động có đủ lớn để đáng quan tâm hay không lại là một câu hỏi riêng.", "bulb", "amber"),
    cards("Trước khi tuyên bố phiên bản thắng", [
      ["bpm", "Đủ lớn để bù chi phí?", "Duy trì phiên bản mới có chi phí vận hành riêng", "amber"],
      ["alert", "Chỉ số phụ có xấu đi?", "Thành công tăng nhưng chi phí +30% → chưa chắc thắng ròng", "red"],
      ["eye", "Hiệu ứng tương tác", "Tốt trên đầu vào điển hình, tệ trên ca biên mùa cao điểm", "purple"],
    ], "Hai câu hỏi trước khi tuyên bố thắng: tác động có đủ lớn để biện minh chi phí duy trì phiên bản mới không, và có chỉ số phụ nào xấu đi không? Một thay đổi prompt tăng tỷ lệ thành công nhưng làm chi phí tăng ba mươi phần trăm có thể không phải thắng lợi ròng. Thí nghiệm LLM còn có hiệu ứng tương tác: thay đổi giúp đầu vào điển hình nhưng làm tệ đi ca biên, vốn hiếm lúc thử nghiệm nhưng dày đặc vào mùa cao điểm. Vì vậy, độ khớp giữa giai đoạn thử nghiệm và phân phối đầu vào thật quan trọng hơn hẳn."),
    slides("Kiểm thử bóng · shadow testing", [
      ["Chạy song song", "Phiên bản mới nhận bản sao yêu cầu thật, chạy cạnh bản hiện hành.", "toolbox"],
      ["Người dùng chỉ thấy bản cũ", "Đầu ra bản mới được ghi nhật ký, không trả về.", "eye"],
      ["Chấm ngoại tuyến", "Quyết định triển khai trước khi bất kỳ người dùng nào thấy bản mới.", "star"],
    ], "A B trực tiếp gửi người dùng thật sang bản mới, nên một sự thoái lui sẽ chạm tới một tỷ lệ người dùng. Kiểm thử bóng tránh mức phơi nhiễm đó: chạy bản mới song song, gửi cho nó bản sao yêu cầu thật, nhưng trả phản hồi của bản hiện hành cho mọi người dùng. Đầu ra bản mới được ghi nhật ký và chấm ngoại tuyến, và quyết định triển khai được đưa ra trước khi bất kỳ ai nhìn thấy nó.", "blue"),
    compare("Chọn mẫu nào?", ["A/B trực tiếp", "Chịu được phơi nhiễm nhỏ, lưu lượng đủ lớn — đo được hành vi người dùng thật"], ["Kiểm thử bóng", "Một đầu ra sai đã quá rủi ro, hoặc lưu lượng thấp — đổi lại mất tín hiệu người dùng"],
      "A B trực tiếp khi bản triển khai chịu được phơi nhiễm nhỏ có giới hạn, và lưu lượng đủ lớn để đạt mẫu có ý nghĩa. Bạn đo được hành vi thật, như người dùng có chấp nhận câu trả lời hay hỏi tiếp. Kiểm thử bóng khi một đầu ra sai đã quá rủi ro, hoặc lưu lượng quá thấp. Cái giá là mất tín hiệu người dùng, phải chấm bằng rubric ngoại tuyến hay đáp án chuẩn. Ở ngành quản lý chặt, kiểm thử bóng thường là cách duy nhất được chấp nhận. Lưu ý, cả hai đều hợp lệ, tuỳ bối cảnh.", "blue"),
    outro(["Hệ thống của bạn", "hợp A/B trực tiếp", "hay kiểm thử bóng?"], "Comment A/B / bóng 👇", "Với hệ thống của bạn, A B trực tiếp hay kiểm thử bóng phù hợp hơn? Comment nhé."),
  ], { screen: AB }),

  video("06.3", "Observability ở quy mô lớn: 4 lớp đo đạc", [
    hook("A/B & quan sát · Đo đạc", ["Làm gì? Tốt", "đến đâu? Đổi khi", "nào? Vì sao?"], ["Vì sao?"],
      "Observability production cho hệ thống Claude cần trả lời bốn câu hỏi: hệ thống đang làm gì, hiệu năng tốt đến đâu, nó thay đổi lúc nào, và vì sao nó thay đổi. Mỗi câu hỏi cần một lớp đo đạc riêng.", "eye", "purple"),
    flow("4 lớp đo đạc", [
      ["Truy vết cấp yêu cầu", "Mô hình, phiên bản, token, độ trễ, stop reason, tool call"],
      ["Tổng hợp chỉ số", "Chi phí/yêu cầu, p50, p95, tỷ lệ hoàn thành, lỗi theo loại"],
      ["Phát hiện bất thường", "Cảnh báo ngưỡng + so sánh phân phối định kỳ"],
      ["Quy kết nguyên nhân", "Trôi mô hình, trôi dữ liệu hay cập nhật mô hình?"],
    ], "Lớp một, truy vết cấp yêu cầu: mỗi yêu cầu tạo một dấu vết gồm tên và phiên bản mô hình, token đầu vào, token đầu ra, độ trễ, lý do dừng và mọi lời gọi công cụ. Lớp hai, tổng hợp chỉ số: chi phí mỗi yêu cầu, độ trễ p năm mươi và p chín mươi lăm, tỷ lệ hoàn thành, tỷ lệ lỗi theo loại. Lớp ba, phát hiện bất thường. Lớp bốn, quy kết nguyên nhân thay đổi."),
    cards("Phát hiện bất thường", [
      ["bell", "Đột biến chi phí", "Vượt 150% trung bình 7 ngày → cảnh báo", "amber"],
      ["bpm", "Độ trễ p95", "Vượt ngưỡng SLA → cảnh báo", "red"],
      ["eye", "Trôi dạt mô hình", "Ngưỡng khó bắt → so sánh phân phối định kỳ", "purple"],
    ], "Phát hiện bất thường: chi phí đột biến vượt một trăm năm mươi phần trăm trung bình bảy ngày xứng đáng nhận cảnh báo. Độ trễ p chín mươi lăm vượt ngưỡng cam kết dịch vụ cũng vậy. Còn trôi dạt mô hình, tức phân phối đầu ra thay đổi dần theo thời gian, khó bắt bằng ngưỡng, cần so sánh phân phối định kỳ. Và nhớ: phân tách theo từng yêu cầu là sống còn, vì chỉ số tổng hợp có thể trông rất khoẻ trong khi một tỷ lệ nhỏ yêu cầu đang ngốn phần lớn ngân sách."),
    quiz("Kiểm tra nhanh", "Đầu vào ổn định, phiên bản không đổi, nhưng hành vi mô hình dịch chuyển. Đây là gì?", [
      "Trôi dạt dữ liệu",
      "Trôi dạt mô hình",
      "Tác động cập nhật mô hình",
    ], 1, "Trôi dữ liệu: phân phối đầu vào đổi. Cập nhật mô hình: phiên bản đổi. Ba nguyên nhân, ba cách sửa.",
      "Đầu vào ổn định, phiên bản mô hình không đổi, nhưng hành vi mô hình dịch chuyển. Đây là loại nào? Dừng video và chọn nhé. Đáp án là trôi dạt mô hình. Trôi dạt dữ liệu là khi phân phối đầu vào thay đổi. Tác động cập nhật mô hình là khi phiên bản đổi và bản mới hành xử khác. Ba nguyên nhân có ba cách sửa khác nhau, nhầm lẫn sẽ dẫn đến sửa sai chỗ."),
    outro(["Bảng điều khiển", "của bạn có", "đủ 4 lớp không?"], "Comment lớp còn thiếu 👇", "Hệ thống của bạn đang thiếu lớp đo đạc nào? Comment nhé."),
  ], { screen: AB }),

  video("06.4", "Phân loại lỗi đúng tên & năng lực thẩm định", [
    hook("A/B & quan sát · Chẩn đoán", ["Chỉ số đã dịch.", "Lỗi loại nào", "gây ra?"], ["gây ra?"],
      "Đo đạc cho bạn biết một chỉ số đã dịch chuyển. Chẩn đoán cho bạn biết loại lỗi nào gây ra. Trước khi quy kết nguyên nhân, hãy gọi đúng tên lỗi, vì mỗi nhóm cần cách xử lý khác nhau.", "bulb"),
    item(1, 4, "Phân loại lỗi", "Lỗi prompt", "Chỉ dẫn mơ hồ, mô hình tự lấp khoảng trống. Sửa ở prompt, không ở mô hình.",
      "Lỗi prompt: chỉ dẫn mơ hồ hoặc thiếu chi tiết, nên mô hình tự lấp khoảng trống. Cách sửa nằm ở prompt, không phải ở mô hình.", "doc", "blue"),
    item(2, 4, "Phân loại lỗi", "Ảo giác", "Trôi chảy, tự tin, không có căn cứ. Sửa bằng neo dữ liệu — chỉ dẫn mạnh tay hơn không giải quyết được.",
      "Ảo giác: mô hình tạo nội dung trôi chảy, đầy tự tin, nhưng không có căn cứ trong đầu vào hay nguồn đáng tin cậy. Cách sửa là neo dữ liệu qua truy xuất, gọi công cụ, hoặc xác minh. Viết chỉ dẫn mạnh tay hơn sẽ không giải quyết được.", "alert", "red"),
    item(3, 4, "Phân loại lỗi", "Sai hạng mô hình", "Hạng không hợp tác vụ, hoặc bị đổi mà không đánh giá lại. Chọn lại qua cổng eval.",
      "Sai hạng mô hình: hạng được chọn không phù hợp tác vụ, hoặc bị hoán đổi mà không đánh giá lại. Cách sửa là chọn lại mô hình, có cổng kiểm soát bằng eval.", "brain", "amber"),
    item(4, 4, "Phân loại lỗi", "Lỗi orchestrator – workers", "Trace phủ cả orchestrator lẫn subagent: lỗi worker phục hồi được khác hẳn lỗi điều phối.",
      "Lỗi orchestrator workers: trong hệ đa tác nhân, cần truy vết xuyên suốt cả bộ điều phối lẫn các subagent. Một lỗi subagent có thể phục hồi bằng thử lại hay gắn cờ trông khác hẳn một lỗi orchestrator không phục hồi được. Quy kết nguyên nhân đòi hỏi một trace phủ cả hai.", "toolbox", "purple"),
    quote("Đừng chỉ nhìn chỉ số nhảy múa — hãy hỏi đầu ra thực tế có thực sự tốt không.", "Discernment", "năng lực thẩm định trong AI Fluency",
      "Năng lực thẩm định, Discernment, là một trong bốn năng lực AI Fluency: kỷ luật đánh giá chất lượng thứ mô hình tạo ra, thay vì chấp nhận theo bề ngoài. Trên production, đó là thói quen phân loại từng đầu ra thành chấp nhận được, cần chỉnh sửa, hay cần ghi đè, rồi đưa đánh giá đó quay lại bộ eval và hệ thống giám sát.", "purple"),
    outro(["Lỗi nào", "hay bị gọi sai tên", "nhất?"], "Comment nhé 👇", "Trong đội của bạn, loại lỗi nào hay bị gọi sai tên nhất? Comment nhé."),
  ], { screen: AB }),

  video("06.5", "Nối số liệu quan sát với giá trị kinh doanh", [
    hook("A/B & quan sát · Kinh doanh", ["Người cấp tiền", "không đọc", "trace"], ["trace"],
      "Những người cấp ngân sách cho đợt triển khai Claude không đọc trace cấp yêu cầu. Họ đọc bảng điều khiển KPI đo kết quả kinh doanh. Ngăn xếp quan sát cần một lớp chuyển đổi nối chỉ số kỹ thuật với chỉ số kinh doanh.", "star", "green"),
    compare("Lớp chuyển đổi · agent chăm sóc khách hàng", ["Chỉ số kỹ thuật", "Độ trễ · tỷ lệ thành công tác vụ · tỷ lệ lỗi"], ["Chỉ số kinh doanh", "Thời gian xử lý trung bình · giải quyết lần đầu · CSAT"],
      "Với agent chăm sóc khách hàng, chỉ số kinh doanh là thời gian xử lý trung bình, tỷ lệ giải quyết ngay lần liên hệ đầu, và điểm hài lòng khách hàng. Ngăn xếp quan sát đo độ trễ, tỷ lệ thành công tác vụ và tỷ lệ lỗi. Lớp chuyển đổi ánh xạ thành công tác vụ sang giải quyết lần đầu, và độ trễ sang thời gian xử lý. Ở đây hàng trên không sai, chỉ là chưa đủ cho người ra quyết định.", "green"),
    quote("Xây lớp chuyển đổi khi thiết kế — không phải sau buổi rà soát kinh doanh đầu tiên.", "Thời điểm", "truy vấn trực tiếp thay vì tái dựng hồi cứu",
      "Hãy xây lớp chuyển đổi ngay khi thiết kế. Buổi rà soát kinh doanh đầu tiên sẽ hỏi: điều gì làm thời gian xử lý thay đổi? Có ánh xạ sẵn, bạn chạy một truy vấn. Không có, bạn phải tái dựng hồi cứu.", "amber"),
    cards("Chi phí · Độ phức tạp · Rủi ro", [
      ["bpm", "Chi phí", "Không định trước chỉ số → dương tính giả → duy trì bản chẳng tốt hơn", "amber"],
      ["eye", "Độ phức tạp", "Đo đạc sau sự cố: log sẵn có không trả lời được nguyên nhân", "blue"],
      ["alert", "Rủi ro", "Chỉ xem tổng hợp: số đẹp, trong khi phần nhỏ yêu cầu ngốn ngân sách", "red"],
    ], "Chi phí: chạy A B không định trước chỉ số chính, cộng thí nghiệm thiếu lực thống kê, sinh ra dương tính giả, và đội gánh chi phí duy trì một phiên bản chẳng tốt hơn. Độ phức tạp: bổ sung đo đạc sau sự cố đầu tiên nghĩa là câu hỏi nguyên nhân gốc không trả lời được từ log sẵn có. Rủi ro: chỉ theo dõi chỉ số tổng hợp thì hệ thống trông khoẻ, trong khi một phần nhỏ yêu cầu ngốn phần lớn ngân sách và tạo đầu ra sai. Tổng hợp bảo vệ bạn trước lỗi lộ liễu, phân tách từng yêu cầu bảo vệ bạn trước lỗi ẩn khuất."),
    outro(["KPI kinh doanh", "hệ thống của bạn", "đẩy là gì?"], "Comment KPI 👇", "Chỉ số kinh doanh mà hệ thống AI của bạn được kỳ vọng làm dịch chuyển là gì? Comment nhé."),
  ], { screen: AB }),

  video("06.6", "Cảnh giác: kẻ thắng sau 50 phiên thực ra không thắng", [
    hook("Lưu ý · A/B", ["68% vs 62%", "sau 50 phiên.", "Thắng?"], ["Thắng?"],
      "Một đội vận hành agent chăm sóc khách hàng thử một chỉ dẫn mới trong system prompt. Năm mươi phiên cho bản mới, năm mươi phiên cho bản cũ. Một buổi chiều là có kết quả.", "alert", "red"),
    stat("Tỷ lệ thành công tác vụ · bản mới", 68, "%", "sau 50 phiên — bản cũ 62%", "Đội tuyên bố thắng và triển khai ra production",
      "Bản mới đạt sáu mươi tám phần trăm thành công tác vụ, bản cũ sáu mươi hai phần trăm. Đội tuyên bố phiên bản mới thắng cuộc và triển khai ra production.", "green"),
    stat("Hai tuần sau trên production", 61, "%", "mức tăng 6 điểm đã biến mất", "Thậm chí thấp hơn bản cũ",
      "Hai tuần sau, tỷ lệ thành công tác vụ của bản mới ổn định ở sáu mươi mốt phần trăm. Mức tăng sáu điểm phần trăm bề ngoài đã biến mất.", "red"),
    cards("3 vấn đề — một cái đã đủ làm vô hiệu", [
      ["bpm", "Mẫu quá nhỏ", "50 phiên/nhóm: 6 điểm nằm gọn trong ngưỡng nhiễu", "red"],
      ["doc", "Đầu vào không kiểm soát", "Nhóm thử nghiệm tình cờ ít ca biên hơn", "amber"],
      ["star", "Chỉ số chọn sau", "So thành công tác vụ vì nó đi đúng hướng", "purple"],
    ], "Phép so sánh mắc ba vấn đề, chỉ một cũng đủ làm vô hiệu kết quả. Một: mẫu quá nhỏ. Chênh sáu điểm trên chỉ số phương sai cao cần mẫu hàng trăm, ở năm mươi phiên mỗi nhóm nó nằm gọn trong ngưỡng nhiễu. Hai: phân phối đầu vào không được kiểm soát, nhóm thử nghiệm tình cờ ít ca biên hơn. Ba: chỉ số chính không định trước, đội so tỷ lệ thành công vì nó đi đúng hướng; nếu nó đi sai hướng, họ đã chuyển sang soi chỉ số khác."),
    quote("Thiếu lực thống kê cộng chọn chỉ số sau = sự xác nhận, không phải bằng chứng.", "Điều cần cảnh giác", "nhiễu trông giống tín hiệu khi mẫu quá nhỏ",
      "Một thí nghiệm thiếu lực thống kê, kết hợp chọn chỉ số sau khi có kết quả, tạo ra sự xác nhận thay vì bằng chứng. Kết quả đó là nhiễu, và nhiễu trông giống tín hiệu vì cỡ mẫu quá nhỏ để phân biệt.", "red"),
    outro(["Bạn từng", "“thắng” kiểu này", "chưa?"], "Comment thật lòng 👇", "Bạn từng tuyên bố thắng một thay đổi prompt chỉ sau vài chục phiên chưa? Comment nhé."),
  ], { screen: WO }),

  video("06.7", "Kiểm tra: đặt kịch bản lên mặt phẳng thiết kế thử nghiệm", [
    hook("Kiểm tra · Thiết kế thử nghiệm", ["Tác động", "lớn hay nhỏ?", "Cần chắc đến đâu?"], ["Cần chắc đến đâu?"],
      "Mặt phẳng có hai trục: quy mô tác động kỳ vọng, tức mức chênh lệch bạn mong thấy, và yêu cầu độ tin cậy, tức mức chắc chắn bạn cần trước khi hành động. Đặt đúng vị trí sẽ quyết định tư thế thử nghiệm, và từ đó là kích thước mẫu tối thiểu. Năm kịch bản, thử tự xếp trước nhé.", "eye", "amber"),
    slides("5 kịch bản", [
      ["A", "Sửa nhỏ câu chữ thông điệp làm rõ trong chatbot FAQ rủi ro thấp.", "doc"],
      ["B", "Đổi kiến trúc prompt cho công cụ tóm tắt tiếp nhận y tế — sai có thể chậm điều trị.", "alert"],
      ["C", "Thêm nhóm phân loại mới vào mô hình định tuyến, dự kiến đón 30% lưu lượng.", "toolbox"],
      ["D", "Chuyển Sonnet sang Haiku cho tác vụ định dạng đơn giản — tiết kiệm mà không giảm chất lượng?", "bpm"],
      ["E", "Thay đổi nhỏ ở prompt truy xuất trong hệ RAG 200 yêu cầu/ngày.", "pin"],
    ], "A: sửa nhỏ câu chữ thông điệp làm rõ trong chatbot FAQ rủi ro thấp. B: đổi kiến trúc prompt cho công cụ tóm tắt tiếp nhận y tế, nơi một sai sót có thể làm chậm điều trị. C: thêm một nhóm phân loại mới vào mô hình định tuyến, dự kiến đón ba mươi phần trăm lưu lượng. D: chuyển từ Sonnet sang Haiku cho tác vụ định dạng đơn giản, liệu có tiết kiệm mà không giảm chất lượng. E: thay đổi nhỏ ở prompt truy xuất trong hệ RAG xử lý hai trăm yêu cầu mỗi ngày. Dừng video và xếp nhé.", "blue"),
    tier("Đáp án · vùng trên mặt phẳng", ["Nhỏ · tin cậy thấp", "Nhỏ · trung bình", "Nhỏ · cao", "Lớn · trung bình", "Lớn · cao"], [
      ["A · câu chữ chatbot FAQ", "Nhỏ · tin cậy thấp"],
      ["E · prompt truy xuất RAG", "Nhỏ · trung bình"],
      ["D · Sonnet → Haiku", "Nhỏ · cao"],
      ["C · nhóm định tuyến 30%", "Lớn · trung bình"],
      ["B · prompt tóm tắt y tế", "Lớn · cao"],
    ], "Đáp án. A, câu chữ chatbot FAQ: tác động nhỏ, độ tin cậy thấp. E, prompt truy xuất RAG: tác động nhỏ, độ tin cậy trung bình. D, chuyển Sonnet sang Haiku: tác động nhỏ nhưng cần độ tin cậy cao, vì phải chứng minh chất lượng không giảm. C, nhóm định tuyến đón ba mươi phần trăm lưu lượng: tác động lớn, độ tin cậy trung bình. B, prompt tóm tắt y tế: tác động lớn, độ tin cậy cao.", "amber"),
    quiz("Kiểm tra nhanh", "Hai trục của mặt phẳng thiết kế thử nghiệm là gì?", [
      "Giá mô hình và độ dài context window",
      "Quy mô tác động kỳ vọng và yêu cầu độ tin cậy",
      "TTL caching và kích thước lô",
    ], 1, "Hai trục này quyết định tư thế thử nghiệm và kích thước mẫu tối thiểu.",
      "Hai trục của mặt phẳng thiết kế thử nghiệm là gì? Đáp án là quy mô tác động kỳ vọng, và yêu cầu độ tin cậy. Hai trục này quyết định tư thế thử nghiệm và kích thước mẫu tối thiểu."),
    outro(["Bạn xếp đúng", "mấy trên 5?"], "Comment điểm 👇", "Bạn xếp đúng mấy kịch bản trên năm? Comment nhé."),
  ], { screen: PL }),
];
