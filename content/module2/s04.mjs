// Module 2 · Section 04 — Ước lượng & khả thi
import { cards, chat, check, compare, flow, hook, item, outro, quiz, quote, setSeries, slides, story, video } from "../lib.mjs";

setSeries("M2");
const SZ = "m2-sizing-and-feasibility";
const WO = "m2-watch-out-scoping-call";
const JF = "m2-justify-the-feasibility-call";
const T = 4;

export default [
  video("04.1", "Ước lượng quy mô: 4 bước trước dòng mã đầu tiên", [
    hook("Ước lượng & khả thi", ["Mô hình chi phí", "trước", "dòng mã đầu tiên"], ["dòng mã đầu tiên"],
      "Ước lượng quy mô nghĩa là dựng mô hình chi phí trước khi viết bất kỳ dòng mã nào. Không cần chính xác tuyệt đối, nhưng phải đủ để thẩm định kiến trúc so với ngân sách.", "bpm"),
    item(1, T, "Ước lượng quy mô", "Ước lượng lưu lượng lời gọi", "Lấy từ chủ bài toán nghiệp vụ, không từ trực giác lập trình viên. Tính cả lượt nối tiếp.",
      "Bước một: ước lượng lưu lượng lời gọi. Con số này đến từ yêu cầu kinh doanh, không phải trực giác của lập trình viên. Một agent chăm sóc khách hàng xử lý một nghìn hội thoại mỗi ngày tạo ra một nghìn lời gọi Claude, cộng thêm mọi lượt nối tiếp. Hãy lấy con số từ chủ bài toán nghiệp vụ, vì tập dữ liệu mẫu không cho bạn con số chính xác.", "bpm", "blue"),
    item(2, T, "Ước lượng quy mô", "Đặt ngân sách token mỗi yêu cầu", "Mô hình hoá cả phân phối. Caching: ghi cache đắt hơn đầu vào chuẩn, TTL mặc định 5 phút.",
      "Bước hai: đặt ngân sách token mỗi yêu cầu, gồm token đầu vào và token đầu ra. Mô hình hoá cả phân phối, kể cả trường hợp cực trị. Nếu dùng prompt caching, nhớ hai chi tiết: thao tác ghi cache có giá mỗi token cao hơn đầu vào chuẩn, và thời gian sống mặc định của cache là năm phút. Workload gọi thưa hơn mức đó sẽ không hưởng tiết kiệm ổn định.", "doc", "amber"),
    item(3, T, "Ước lượng quy mô", "Dự phóng chi phí hàng tháng", "Tính riêng đầu vào, đầu ra, đọc cache. Vượt trần thì đổi kiến trúc trước khi viết mã.",
      "Bước ba: dự phóng chi phí hàng tháng. Tính riêng token đầu vào, token đầu ra, và token đọc cache theo đúng đơn giá của từng loại, rồi so với trần chi phí. Nếu vượt trần, kiến trúc phải đổi trước khi viết mã. Với workload chấp nhận xử lý bất đồng bộ, hãy mô hình hoá Batch API như một phương án rẻ hơn, nhưng với ngành quản lý chặt, kiểm tra nó có nằm trong BAA của đối tác không.", "star", "green"),
    item(4, T, "Ước lượng quy mô", "Chạy phân tích độ nhạy", "Lưu lượng tăng gấp đôi? Phân phối token dịch về phần đuôi? Mô hình mong manh tới đâu?",
      "Bước bốn: chạy phân tích độ nhạy. Chuyện gì xảy ra với chi phí nếu lưu lượng tăng gấp đôi? Nếu phân phối token dịch về phía phần đuôi thì sao? Phân tích độ nhạy cho thấy mô hình chi phí mong manh tới đâu, và giả định nào cần xác minh lại với chủ bài toán trước khi cam kết.", "eye", "purple"),
    cards("Bản ước lượng phục vụ điều gì?", [
      ["star", "Khả thi đúng phạm vi", "Feasible as scoped", "green"],
      ["alert", "Khả thi kèm ràng buộc", "Feasible with constraints", "amber"],
      ["ban", "Không khả thi", "Not feasible", "red"],
    ], "Ước lượng quy mô cho biết một bài toán kinh doanh có đáp ứng được chuẩn sẵn sàng production hay không, và ràng buộc nào chi phối thiết kế. Kết luận cuối cùng rơi vào một trong ba trạng thái: khả thi đúng phạm vi, khả thi kèm ràng buộc, hoặc không khả thi. Xác định đúng trạng thái này là giá trị của một tài liệu khoanh vùng."),
    outro(["Ai cho bạn", "con số lưu lượng?"], "Comment nguồn số liệu 👇", "Trong dự án gần nhất, con số lưu lượng lời gọi đến từ chủ bài toán nghiệp vụ, hay từ ước đoán của đội kỹ thuật? Comment nhé."),
  ], { screen: SZ }),

  video("04.2", "Khoanh vùng phạm vi: từ yêu cầu kinh doanh đến SOW", [
    hook("Ước lượng & khả thi · Khoanh vùng", ["Bỏ một bước", "cam kết", "không trụ nổi"], ["không trụ nổi"],
      "Chuyển một yêu cầu kinh doanh thành kiến trúc có phạm vi rõ ràng cần bốn bước. Bỏ qua bước nào, cam kết của bạn sẽ không trụ nổi qua cuộc trao đổi tiếp theo với chủ bài toán.", "frame"),
    flow("4 bước khoanh vùng", [
      ["Yêu cầu → danh sách năng lực", "Gọi tên tách biệt từng năng lực"],
      ["Năng lực → phác thảo kiến trúc", "Claude, hệ thống hay con người?"],
      ["Kiến trúc → điều kiện biên", "Khi nào chạy tốt, khi nào không"],
      ["Điều kiện biên → SOW", "Ghi vào phạm vi bản mô tả công việc"],
    ], "Bốn bước. Một: từ yêu cầu kinh doanh sang danh sách năng lực. Hai: từ danh sách năng lực sang phác thảo kiến trúc, quyết định năng lực nào do Claude, hệ thống hiện có hay con người đảm nhận, chính là bước phân rã của Module 1. Ba: từ kiến trúc sang điều kiện biên. Bốn: đưa các điều kiện biên vào phạm vi bản mô tả công việc."),
    compare("Bước 1 · Mục tiêu khác năng lực", ["Mục tiêu", "“Xử lý yêu cầu bồi thường bảo hiểm”"], ["Năng lực", "Trích trường · tra quyền lợi · điều phối vào hàng đợi · soạn thông báo"],
      "Xử lý yêu cầu bồi thường bảo hiểm là một mục tiêu. Các năng lực cụ thể là: trích xuất trường dữ liệu từ hồ sơ, tra cứu quyền lợi từ cơ sở dữ liệu hợp đồng, điều phối hồ sơ vào hàng đợi thẩm định phù hợp theo loại và giá trị, và soạn thông báo gửi thẩm định viên. Tách riêng chúng để giao đúng chủ sở hữu.", "green"),
    cards("Bước 3 · Khả thi = kết luận + ràng buộc làm nó đúng", [
      ["doc", "Ví dụ điều kiện biên", "Chạy tốt với tài liệu tối đa 20 trang, thất bại với tài liệu dài hơn", "amber"],
      ["bookmark", "Bước 4 · Ghi vào SOW", "Cả đội phát triển và chủ bài toán cùng hiểu cái gì nằm ngoài phạm vi", "blue"],
    ], "Bước ba: nêu rõ điều kiện kiến trúc hoạt động hiệu quả, và điều kiện nó không hoạt động. Tính khả thi là một kết luận, cộng với các ràng buộc làm cho kết luận đó đúng. Một kiến trúc chạy tốt với tài liệu tối đa hai mươi trang nhưng thất bại với tài liệu dài hơn có một điều kiện biên bắt buộc phải ghi thành tài liệu. Bước bốn: đưa điều kiện biên vào phạm vi bản mô tả công việc, để cả hai bên hiểu rõ cái gì nằm ngoài phạm vi."),
    outro(["SOW của bạn", "có ghi", "điều kiện biên không?"], "Comment có / không 👇", "Bản mô tả công việc gần nhất của bạn có ghi rõ điều kiện biên không? Comment nhé."),
  ], { screen: SZ }),

  video("04.3", "Đánh giá khả thi kỹ thuật qua lăng kính 4 đặc tính", [
    hook("Ước lượng & khả thi · Kỹ thuật", ["“Claude làm", "được không?”", "chưa đủ"], ["chưa đủ"],
      "Đánh giá khả thi chỉ hỏi Claude có làm được không thì mới là kiểm tra năng lực. Bốn đặc tính cho bạn một khung để biết thiết kế cần kiểm soát bù trừ ở đâu, và đó là kiểm soát gì.", "brain"),
    slides("Câu hỏi khả thi · nơi thiết kế bù trừ", [
      ["Dự đoán token", "Tác vụ xác suất hay cần chính xác tuyệt đối? → vòng lặp sinh và kiểm chứng, eval bằng mã, tool call lấy số liệu.", "spark"],
      ["Tri thức", "Có phụ thuộc thông tin hiếm, mới, đặc thù? → RAG cho tri thức ổn định, tool call cho trạng thái trực tiếp.", "pin"],
      ["Bộ nhớ làm việc", "Đầu vào có nằm gọn trong context window? → chunking, nạp luỹ tiến, tóm tắt, kiến trúc pipeline.", "brain"],
      ["Khả năng điều hướng", "Chỉ dẫn có cụ thể, kiểm chứng được? → schema đầu ra, structured outputs, chạy mã cho phép tính, evaluator-optimizer.", "toolbox"],
    ], "Dự đoán token: tác vụ cần sinh nội dung theo xác suất, hay cần chính xác tuyệt đối trên giá trị cụ thể như số tài khoản hay số tiền bồi thường? Bù trừ bằng vòng lặp sinh và kiểm chứng, eval bằng mã, và tool call lấy dữ liệu định lượng. Tri thức: tác vụ có phụ thuộc thông tin hiếm, còn tranh cãi, mới phát sinh hay đặc thù ngành không? Nếu có, phải đưa tri thức vào ngữ cảnh, bằng RAG cho tri thức ổn định và tool call cho trạng thái trực tiếp. Bộ nhớ làm việc: đầu vào có nằm gọn trong context window không? Bù trừ bằng chunking, nạp ngữ cảnh luỹ tiến, tóm tắt qua các lượt, hoặc kiến trúc pipeline. Khả năng điều hướng: chỉ dẫn có cụ thể và kiểm chứng được không? Bù trừ bằng schema đầu ra tường minh, structured outputs, chạy mã cho phép tính, và vòng lặp evaluator optimizer.", "purple"),
    quiz("Kiểm tra nhanh", "Đặc tính nào dễ bị bỏ qua nhất khi đánh giá khả thi?", ["Dự đoán token", "Tri thức", "Bộ nhớ làm việc", "Khả năng điều hướng"], 2,
      "Nó hiếm khi lộ ra khi phát triển trên đầu vào nhỏ và sạch — nhưng lộ rõ trên production.",
      "Đặc tính nào dễ bị bỏ qua nhất khi đánh giá khả thi kỹ thuật? Dừng video và chọn nhé. Đáp án là bộ nhớ làm việc. Nó hiếm khi lộ ra khi phát triển trên các đầu vào nhỏ và sạch, nhưng sẽ lộ rõ trên production."),
    outro(["Đặc tính nào", "đang chi phối", "thiết kế của bạn?"], "Comment nhé 👇", "Trong dự án của bạn, đặc tính nào đang buộc thiết kế phải có kiểm soát bù trừ nhiều nhất? Comment nhé."),
  ], { screen: SZ }),

  video("04.4", "3 kết luận khả thi — và phải ghi chép những gì", [
    hook("Ước lượng & khả thi · Kết luận", ["Đúng phạm vi", "kèm ràng buộc", "hay không khả thi"], ["hay không khả thi"],
      "Sau khi khoanh vùng và đánh giá kỹ thuật, kiến trúc sẵn sàng cho một kết luận khả thi. Có ba kết quả, và mỗi kết quả đòi hỏi ghi chép khác nhau.", "star"),
    item(1, 3, "3 kết luận khả thi", "Khả thi đúng phạm vi", "Cả 4 đặc tính ủng hộ, chi phí dưới trần, p95 trong SLA. Ghi rõ giả định.",
      "Khả thi đúng phạm vi: cả bốn đặc tính đều ủng hộ dùng Claude cho từng năng lực, chi phí nằm dưới trần, độ trễ p chín mươi lăm nằm trong cam kết dịch vụ, không năng lực nào cần kiểm soát bù trừ làm đổi kiến trúc. Cần ghi rõ các giả định, vì khi giả định thay đổi, kết luận này cũng đổi theo.", "star", "green"),
    item(2, 3, "3 kết luận khả thi", "Khả thi kèm ràng buộc", "Chỉ chạy dưới điều kiện cụ thể. Ghi từng ràng buộc và chế độ lỗi khi bị vi phạm.",
      "Khả thi kèm ràng buộc: thiết kế chỉ hoạt động dưới những điều kiện cụ thể bắt buộc phải thực thi, như độ dài tài liệu dưới một ngưỡng, chỉ mục làm mới theo lịch, hay cổng con người rà soát cho đầu ra dưới ngưỡng tin cậy. Ràng buộc là một phần của kiến trúc. Ghi từng ràng buộc, và với mỗi ràng buộc, chế độ lỗi khi nó bị vi phạm.", "alert", "amber"),
    item(3, 3, "3 kết luận khả thi", "Không khả thi", "Có giới hạn không bù trừ được trong phạm vi, ngân sách. Nêu ràng buộc loại trừ và phương án thu hẹp.",
      "Không khả thi: ít nhất một năng lực gặp giới hạn không bù trừ được trong phạm vi và ngân sách, hoặc chi phí vượt trần với khoảng cách không thu hẹp nổi. Đây là một đánh giá đúng đắn, bảo vệ dự án khỏi thất bại đắt hơn. Nêu rõ ràng buộc gây loại trừ, và nếu thu hẹp phạm vi có thể đổi kết luận, gọi tên phương án đó để chủ bài toán lựa chọn.", "ban", "red"),
    cards("Chi phí · Độ phức tạp · Rủi ro", [
      ["bpm", "Chi phí", "Ước theo token trung bình → đàm phán lại kiến trúc sau khi ký hợp đồng", "amber"],
      ["brain", "Độ phức tạp", "Bỏ qua một đặc tính là bỏ sót một ràng buộc làm đổi thiết kế", "blue"],
      ["alert", "Rủi ro", "“Khả thi kèm ràng buộc” không ghi lại → thành bất khả thi trên production", "red"],
    ], "Về chi phí: ước lượng theo token trung bình sẽ đánh giá thấp chi phí, đồng nghĩa phải đàm phán lại kiến trúc sau khi hợp đồng đã ký. Về độ phức tạp: bỏ qua bất kỳ đặc tính nào trong bốn đặc tính là có nguy cơ bỏ sót một ràng buộc làm đổi thiết kế. Về rủi ro: một kết luận khả thi kèm ràng buộc mà không ghi thành tài liệu sẽ biến thành hệ thống bất khả thi khi ràng buộc bị vi phạm trên production."),
    outro(["Dự án của bạn", "đang ở kết luận nào?"], "Comment 1 / 2 / 3 👇", "Dự án hiện tại của bạn đang ở kết luận nào: đúng phạm vi, kèm ràng buộc, hay không khả thi? Comment nhé."),
  ], { screen: SZ }),

  video("04.5", "Giá trị kinh doanh & ROI: có đáng xây không?", [
    hook("Ước lượng & khả thi · ROI", ["Xây được.", "Nhưng", "có đáng xây?"], ["có đáng xây?"],
      "Kết luận khả thi cho biết hệ thống xây được trong ngân sách. Nó chưa cho biết việc xây đó có đáng làm không. Đó là câu hỏi của bước ánh xạ giá trị và ROI.", "star", "green"),
    slides("5 trụ cột giá trị", [
      ["Hiệu suất", "Làm cùng khối lượng việc nhanh hơn hoặc rẻ hơn", "bpm"],
      ["Chuyển đổi", "Công việc trước đây không khả thi nay làm được", "spark"],
      ["Năng suất", "Nhiều đầu ra hơn từ cùng đội ngũ", "star"],
      ["Chi phí giải pháp", "Chi phí vận hành của chính hệ thống", "toolbox"],
      ["SLA hiệu năng", "Mức dịch vụ hệ thống phải giữ vững", "bell"],
    ], "Bài toán kinh doanh dựa trên năm trụ cột: hiệu suất, làm cùng việc nhanh hơn hoặc rẻ hơn; chuyển đổi, những việc trước đây không khả thi nay làm được; năng suất, nhiều đầu ra hơn từ cùng đội ngũ; chi phí giải pháp, chi phí vận hành của chính hệ thống; và SLA hiệu năng, mức dịch vụ phải giữ vững. Ánh xạ mỗi tuyên bố ROI vào trụ cột mà nó thúc đẩy.", "green"),
    compare("Cơ chế: so sánh hai trạng thái", ["Trạng thái cơ sở", "Cách công việc làm hôm nay — đo bằng đơn vị doanh nghiệp quan tâm"], ["Trạng thái dự phóng", "Cách công việc diễn ra khi có Claude — đo bằng cùng đơn vị đó"],
      "Cơ chế là so sánh hai trạng thái. Trạng thái cơ sở là cách công việc được làm hôm nay, đo bằng đơn vị doanh nghiệp quan tâm. Trạng thái dự phóng là cách công việc diễn ra khi có Claude, đo bằng cùng đơn vị. Giá trị tạo ra là phần chênh lệch giữa hai trạng thái, trừ đi chi phí vận hành lấy từ chính mô hình ước lượng quy mô.", "blue"),
    flow("4 bước ánh xạ ROI", [
      ["Gọi tên mức cơ sở", "Đo thực tế, bằng đơn vị nghiệp vụ"],
      ["Dự báo sau triển khai", "Cùng đơn vị, tính cả công người rà soát"],
      ["Trừ chi phí vận hành", "Lấy từ mô hình ước lượng quy mô"],
      ["Hoàn vốn + độ nhạy", "Gồm chi phí xây dựng; giả định sai thì sao?"],
    ], "Bốn bước. Một: gọi tên mức cơ sở bằng đơn vị nghiệp vụ, như số giờ chuyên viên trên mỗi hồ sơ, lấy từ dữ liệu vận hành thật. Hai: dự báo trạng thái sau triển khai trên cùng đơn vị, và nếu thiết kế có con người rà soát, phải tính cả chi phí đó. Ba: trừ chi phí vận hành định kỳ lấy từ mô hình ước lượng quy mô. Bốn: nêu thời gian hoàn vốn, gồm cả chi phí xây dựng, kèm phân tích độ nhạy."),
    quote("Có xây được không, và có đáng xây không — hai tài liệu đi cùng nhau vào SOW.", "Đầu ra", "bản tuyên bố giá trị + kết luận khả thi",
      "Đầu ra là một bản tuyên bố giá trị ngắn gọn, trao cho chủ bài toán cùng với kết luận khả thi. Nó gắn câu trả lời cho hai câu hỏi, có xây được không và có đáng xây không, vào những con số doanh nghiệp đang sở hữu. Hai tài liệu này đi cùng nhau vào bản mô tả công việc.", "purple"),
    outro(["ROI của bạn", "đo bằng", "đơn vị gì?"], "Comment đơn vị đo 👇", "ROI trong dự án AI của bạn đang được đo bằng đơn vị nào: giờ công, tỷ lệ lỗi, thời gian chu kỳ hay doanh thu? Comment nhé."),
  ], { screen: SZ }),

  video("04.6", "3 sai lầm khiến con số ROI bị bác", [
    hook("Ước lượng & khả thi · ROI", ["Con số ROI", "đẹp quá", "thì bị bác"], ["thì bị bác"],
      "Ba sai lầm phổ biến nhất khi ánh xạ ROI. Cả ba đều làm con số trông đẹp hơn thực tế, và đều lộ ra đúng lúc bạn không muốn.", "alert", "red"),
    item(1, 3, "Sai lầm khi ánh xạ ROI", "Mức cơ sở ước đoán, không đo đạc", "Lộ ra khi tài chính hỏi nguồn con số — cả bài toán phải làm lại.",
      "Một: mức cơ sở được ước đoán thay vì đo đạc. Khi chủ bài toán không có dữ liệu vận hành sạch, mức cơ sở bị điền bằng trực giác, làm lợi ích sai lệch. Sai sót ẩn cho tới khi đội tài chính hỏi nguồn gốc con số trong buổi duyệt, và lúc đó cả bài toán phải làm lại.", "bpm", "red"),
    item(2, 3, "Sai lầm khi ánh xạ ROI", "Giả định tự động hoá hoàn toàn", "Thiết kế có người rà soát thì công lao động giảm, không mất. Lộ ra ngay kỳ vận hành đầu.",
      "Hai: dự báo giả định tự động hoá hoàn toàn, trong khi thiết kế yêu cầu con người rà soát. Cổng rà soát nghĩa là công lao động giảm bớt, chứ không bị xoá bỏ. Khoảng hở lộ ngay kỳ vận hành đầu tiên, khi số giờ chuyên viên thực tế không giảm sâu như đã hứa.", "grad", "amber"),
    item(3, 3, "Sai lầm khi ánh xạ ROI", "Chi phí vận hành theo trung bình", "Đánh giá thấp chi phí định kỳ, thổi phồng giá trị ròng — nhất là với đầu vào đuôi nặng.",
      "Ba: lấy chi phí vận hành theo mức trung bình thay vì theo phân phối từ mô hình ước lượng quy mô. Nó đánh giá thấp chi phí định kỳ và thổi phồng giá trị ròng, đặc biệt ở quy trình có đầu vào đuôi nặng, nơi một tỷ lệ nhỏ yêu cầu lớn tạo ra phần lớn tổng chi phí.", "doc", "purple"),
    quiz("Kiểm tra nhanh", "Chi phí xây dựng được tính ở đâu trong ánh xạ ROI?", [
      "Bỏ qua nếu hoàn vốn dưới một năm",
      "Tách riêng, đưa vào thời gian hoàn vốn ở bước 4",
      "Cộng vào đơn giá mỗi token",
    ], 1, "Bước 3 chỉ trừ chi phí vận hành định kỳ; chi phí xây dựng vào phép tính hoàn vốn.",
      "Chi phí xây dựng được tính ở đâu trong ánh xạ ROI? Dừng video và chọn nhé. Đáp án là tách riêng, đưa vào phép tính thời gian hoàn vốn ở bước bốn. Bước ba chỉ trừ chi phí vận hành định kỳ."),
    outro(["Bạn từng gặp", "sai lầm nào?"], "Comment 1 / 2 / 3 👇", "Bạn từng thấy sai lầm nào trong ba sai lầm này trong một bài toán ROI? Comment nhé."),
  ], { screen: SZ }),

  video("04.7", "Cảnh giác: cuộc gọi khoanh vùng bỏ qua các ràng buộc", [
    hook("Lưu ý · Ước lượng & khả thi", ["“Làm được,", "6 tuần.”", "Quá sớm"], ["Quá sớm"],
      "Đối tác hào hứng, demo chạy tốt. Kiến trúc sư xác nhận khả thi và hứa sáu tuần. Hai tuần sau, đối tác nói thêm ba con số.", "alert", "red"),
    chat("Cuộc gọi khoanh vùng", [
      ["them", "Chúng tôi cần trợ lý rà soát hợp đồng pháp lý, gắn cờ điều khoản phi tiêu chuẩn."],
      ["me", "Làm được. Mô hình đọc hợp đồng và nhận diện mẫu điều khoản rất tốt."],
      ["them", "Tuyệt, xây mất bao lâu?"],
      ["me", "Sáu tuần cho phiên bản đầu."],
      ["them", "(2 tuần sau) À, 800 hợp đồng/ngày, có cái 300 trang, cần kết quả dưới 30 giây."],
    ], "Đối tác: chúng tôi cần một trợ lý rà soát hợp đồng pháp lý, gắn cờ các điều khoản phi tiêu chuẩn. Kiến trúc sư: làm được, mô hình đọc hợp đồng rất tốt. Đối tác: xây mất bao lâu? Kiến trúc sư: sáu tuần. Hai tuần sau khi bắt đầu xây, đối tác nói thêm: chúng tôi xử lý khoảng tám trăm hợp đồng mỗi ngày, có hợp đồng dài tới ba trăm trang, và cần kết quả dưới ba mươi giây.", "blue", "Đối tác · Kiến trúc sư"),
    cards("3 ràng buộc chưa được hỏi", [
      ["bpm", "Lưu lượng", "800 hợp đồng mỗi ngày", "blue"],
      ["doc", "Kích thước đầu vào", "Hợp đồng khung tới 300 trang", "amber"],
      ["bell", "Độ trễ", "Kết quả dưới 30 giây", "red"],
    ], "Kết luận khả thi đã được đưa ra trước khi thu thập ba ràng buộc thiết yếu: lưu lượng lời gọi, tám trăm mỗi ngày; kích thước đầu vào, tới ba trăm trang; và yêu cầu độ trễ, ba mươi giây."),
    slides("Phân tích lại với đủ ràng buộc", [
      ["300 trang có vừa ngữ cảnh?", "Tuỳ hạng mô hình: cửa sổ 1 triệu token không cần chunking; cửa sổ 200 nghìn có thể cần.", "brain"],
      ["800/ngày ≈ 1 yêu cầu mỗi 108 giây", "Xử lý tuần tự vẫn đủ. Lưu lượng gây áp lực lên chi phí, không phải độ trễ.", "bpm"],
      ["Độ trễ do đâu quyết định?", "Độ phức tạp tác vụ, kích thước mô hình, độ dài đầu ra — biến số để chọn hạng mô hình.", "bell"],
    ], "Phân tích lại với đủ ràng buộc. Hợp đồng ba trăm trang có vừa context window không phụ thuộc hạng mô hình: cửa sổ một triệu token xử lý được không cần chunking, cửa sổ hai trăm nghìn có thể cần chia đoạn. Tám trăm yêu cầu mỗi ngày tính trung bình là một yêu cầu mỗi một trăm lẻ tám giây, nên xử lý tuần tự vẫn đủ, và lưu lượng gây áp lực lên chi phí chứ không phải độ trễ. Độ trễ do độ phức tạp tác vụ, kích thước mô hình và độ dài đầu ra quyết định.", "blue"),
    quote("Kết luận khả thi chỉ vững ngang các ràng buộc đã thu thập trước nó.", "Điều cần cảnh giác", "hỏi ràng buộc trước khi trả lời năng lực",
      "Câu hỏi năng lực đã được trả lời trước khi câu hỏi ràng buộc được đặt ra. Xác nhận năng lực là bước đầu tiên cần thiết, nhưng kiến trúc sư đã dừng ở đó như bước cuối cùng. Lưu lượng, độ trễ và kích thước đầu vào là đầu vào của kết luận khả thi, và kết luận chỉ vững ngang các ràng buộc đã thu thập trước nó.", "red"),
    outro(["Bạn hỏi gì", "đầu tiên trong", "cuộc gọi khoanh vùng?"], "Comment câu hỏi đầu tiên 👇", "Trong cuộc gọi khoanh vùng, câu hỏi đầu tiên bạn thường đặt ra là gì? Comment nhé."),
  ], { screen: WO }),

  video("04.8", "Kiểm tra: bảo vệ kết luận khả thi bằng ràng buộc chịu lực", [
    hook("Kiểm tra · Khả thi", ["3 kịch bản", "kết luận", "+ ràng buộc"], ["+ ràng buộc"],
      "Ba kịch bản. Với mỗi kịch bản, chọn đúng cả kết luận khả thi lẫn ràng buộc chịu lực đứng sau nó. Chỉ riêng kết luận thì chưa đủ.", "star", "amber"),
    quiz("Kịch bản 1/3", "Tóm tắt báo cáo 10–40 trang · 50 báo cáo/tuần · trong 24 giờ · trần $500/tháng. Kết luận?", [
      "Không khả thi — báo cáo quá dài",
      "Khả thi đúng phạm vi",
      "Khả thi kèm ràng buộc — duyệt mọi bản",
    ], 1, "Đầu vào vừa ngữ cảnh, lưu lượng thấp, 24 giờ rộng rãi, $500 đủ ở hạng Sonnet.",
      "Kịch bản một: trợ lý tóm tắt báo cáo ngành dài mười đến bốn mươi trang, năm mươi báo cáo mỗi tuần, hoàn tất trong hai mươi bốn giờ, trần năm trăm đô mỗi tháng. Dừng video và chọn nhé. Đáp án là khả thi đúng phạm vi. Đầu vào nằm gọn trong context window, lưu lượng thấp, hai mươi bốn giờ rất rộng rãi, và năm trăm đô đủ ở hạng Sonnet. Không đặc tính nào tạo ra ràng buộc gây loại trừ."),
    quiz("Kịch bản 2/3", "Đọc email hãng vận chuyển, trích lý do trễ + ETA, ghi vào hệ thống đơn hàng · 5.000/ngày · dưới 10 giây. Kết luận?", [
      "Khả thi đúng phạm vi — Haiku + caching",
      "Không khả thi — lưu lượng quá cao",
      "Khả thi kèm ràng buộc — độ chính xác trên thao tác ghi",
    ], 2, "Trích sai ETA rồi ghi vào hệ thống gây hậu quả thật → eval bằng mã + duyệt ca độ tin cậy thấp.",
      "Kịch bản hai: công cụ đọc email phi cấu trúc của hãng vận chuyển, trích lý do chậm trễ và thời gian giao mới, rồi ghi vào hệ thống quản lý đơn hàng. Năm nghìn email mỗi ngày, dưới mười giây. Dừng video và chọn nhé. Đáp án là khả thi kèm ràng buộc. Ràng buộc chịu lực là độ chính xác trích xuất trên một thao tác ghi giao dịch: trích sai rồi ghi vào hệ thống sẽ gây hậu quả thật. Cần eval bằng mã kiểm tra độ chính xác, cộng cổng con người duyệt các ca độ tin cậy thấp trước khi ghi."),
    quiz("Kịch bản 3/3", "Khuyến nghị giao dịch theo diễn biến thị trường thời gian thực · dưới 2 giây. Kết luận?", [
      "Không khả thi như mô tả — khoảng trống tri thức trực tiếp",
      "Khả thi đúng phạm vi — Claude đã biết thị trường",
      "Khả thi kèm ràng buộc — chỉ cần người duyệt",
    ], 0, "Dữ liệu thị trường cần tool call; phải đo cả vòng khứ hồi có vừa 2 giây không trước khi kết luận.",
      "Kịch bản ba: khuyến nghị giao dịch theo diễn biến thị trường thời gian thực, trả kết quả dưới hai giây. Dừng video và chọn nhé. Đáp án là không khả thi như mô tả. Claude có mốc giới hạn tri thức, nên dữ liệu thị trường thời gian thực phải đến qua tool call tới nguồn cấp trực tiếp. Cả vòng khứ hồi có vừa ngân sách hai giây không phải được kiểm thử trước khi đưa ra bất kỳ kết luận nào."),
    outro(["Bạn đúng mấy", "trên 3 kịch bản?"], "Comment điểm 👇", "Bạn đúng mấy trên ba kịch bản, cả kết luận lẫn ràng buộc chịu lực? Comment nhé."),
  ], { screen: JF }),
];
