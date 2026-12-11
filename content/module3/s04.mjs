// Module 3 · Section 05 — Fairness and transparency
import { cards, check, flow, hook, item, outro, quiz, quote, setSeries, slides, story, video } from "../lib.mjs";

setSeries("M3");
const FA = "m3-where-unequal-outcomes-enter";
const WO = "m3-watch-out-fairness-as-vendors-problem";
const CK = "m3-critique-the-decision-logging-design";

export default [
  video("05.1", "4 injection point nơi kết quả bất bình đẳng đi vào", [
    hook("Fairness & transparency", ["Qua mọi", "bước kiểm tra.", "Vẫn bất công"], ["Vẫn bất công"],
      "Runtime control chặn output vi phạm rời khỏi hệ thống. Nhưng nó không tính tới một output vượt qua mọi bước kiểm tra mà vẫn tạo kết quả khác biệt cho các nhóm người khác nhau. Lỗi này khó phát hiện, vì nó trông giống hệt một output bình thường.", "alert", "red"),
    item(1, 4, "4 fairness injection point", "Retrieval corpus", "Kho tài liệu đại diện quá mức hoặc thiếu một số nhóm — context mô hình thấy đã lệch sẵn.",
      "Fairness dễ thiết kế hơn khi bạn ngừng coi nó là thuộc tính đơn lẻ của mô hình, và xem nó như thứ đi vào tại những điểm cụ thể. Điểm một, retrieval corpus: kho tài liệu có thể đại diện quá mức hoặc thiếu hụt một số nhóm, khiến context mô hình nhìn thấy đã bị skewed ngay từ đầu.", "doc", "blue"),
    item(2, 4, "4 fairness injection point", "Prompt framing", "Cách đặt khung prompt mã hoá một giả định đẩy kết quả nghiêng về một hướng.",
      "Điểm hai, prompt framing: cách đặt khung cho prompt có thể mã hoá một giả định, đẩy kết quả nghiêng về một hướng.", "spark", "amber"),
    item(3, 4, "4 fairness injection point", "Few-shot examples", "Ví dụ few-shot mang theo đúng độ lệch của kho tài liệu.",
      "Điểm ba, few-shot examples: các ví dụ dùng trong few-shot prompting có thể mang theo đúng độ lệch giống như kho tài liệu.", "bookmark", "purple"),
    item(4, 4, "4 fairness injection point", "Downstream routing", "Sau khi có output, các nhóm bị đẩy đi theo những nhánh khác nhau.",
      "Điểm bốn, downstream routing: những gì xảy ra với output sau khi sinh ra có thể đẩy các nhóm đi theo những nhánh khác nhau. Mỗi điểm là một nơi bạn kiểm tra được, và đó là điều biến fairness thành một thuộc tính kiến trúc thực thụ.", "toolbox", "red"),
    quiz("Kiểm tra nhanh", "Bốn fairness injection point là gì?", [
      "Model tier, cache TTL, rate limit, circuit breaker",
      "Retrieval corpus, prompt framing, few-shot examples, downstream routing",
      "SSO, VPC, DNS, TLS",
    ], 1, "Cả bốn đều là điểm kiến trúc sư kiểm soát và gắn instrumentation được.",
      "Bốn fairness injection point là gì? Dừng video và chọn nhé. Đáp án là retrieval corpus, prompt framing, few-shot examples, và downstream routing. Cả bốn đều nằm trong phần kiến trúc sư kiểm soát."),
    outro(["Điểm nào", "bạn chưa từng", "đo?"], "Comment 1–4 👇", "Trong bốn điểm này, điểm nào hệ thống của bạn chưa từng đo? Comment nhé."),
  ], { screen: FA }),

  video("05.2", "Ai hỏi, hệ thống phải giải trình gì: decision logging", [
    hook("Fairness · Transparency", ["Người dùng,", "cơ quan quản lý,", "đội của bạn"], ["đội của bạn"],
      "Ai là người hỏi sẽ quyết định hệ thống phải giải trình điều gì. Ba nhóm đối tượng, ba nhu cầu, nhưng cùng một bản ghi.", "eye", "purple"),
    item(1, 3, "Ai cần giải trình gì", "Người dùng bị ảnh hưởng", "Cần: lời giải thích để hành động tiếp. Ghi: input dẫn tới quyết định và lý do, ở dạng dễ hiểu.",
      "Người dùng bị ảnh hưởng cần một lời giải thích rõ ràng vì sao quyết định được đưa ra, theo cách họ có thể hành động tiếp. Bạn phải ghi các input dẫn đến quyết định, và lý do đạt tới kết quả đó.", "grad", "blue"),
    item(2, 3, "Ai cần giải trình gì", "Cơ quan quản lý", "Cần: bằng chứng đối xử nhất quán, tái dựng được một quyết định. Ghi: bản ghi bền vững, truy vấn được.",
      "Cơ quan quản lý cần bằng chứng hệ thống đối xử nhất quán với các trường hợp tương đương, và tái dựng được một quyết định cụ thể khi được yêu cầu. Bạn phải có một bản ghi bền vững, truy vấn được về input, output và đường đi quyết định.", "bookmark", "amber"),
    item(3, 3, "Ai cần giải trình gì", "Đội xây dựng", "Cần: tìm ra vì sao quyết định sai. Ghi: full trace — prompt, retrieved context, output, từng bước routing.",
      "Đội xây dựng của bạn cần đủ chi tiết để tìm ra vì sao một quyết định bị gắn cờ đã sai và sửa nó. Bạn phải có full trace: prompt, retrieved context, model output và từng bước routing, gắn với hệ thống observability sẵn có.", "toolbox", "green"),
    quote("Cùng instrumentation với observability — khác retention và query path.", "Decision logging", "hỏi “vì sao quyết định này xảy ra”, không phải “hệ thống có khoẻ không”",
      "Decision logging chính là lớp observability từ phần production, áp dụng cho một câu hỏi khác. Thay vì hỏi hệ thống có khoẻ không, ta hỏi vì sao một quyết định cụ thể đã xảy ra. Instrumentation giống nhau, nhưng retention và query path khác.", "purple"),
    outro(["Bạn có tái dựng", "được một quyết định", "từ tháng trước không?"], "Comment có / không 👇", "Nếu bị hỏi hôm nay, bạn có tái dựng được một quyết định hệ thống đưa ra từ tháng trước không? Comment nhé."),
  ], { screen: FA }),

  video("05.3", "Fairness checklist, Discernment và xử lý dữ liệu log", [
    hook("Fairness · Checklist", ["Trả lời “không”", "ở mục nào", "là lỗ hổng thiết kế"], ["là lỗ hổng thiết kế"],
      "Xét một hệ thống hỗ trợ quyết định tín dụng. Rà bốn câu hỏi dưới đây một lần, và tiêu chí fairness sẽ không còn trừu tượng nữa.", "star"),
    check("Hệ thống hỗ trợ quyết định tín dụng", "Fairness & transparency checklist", [
      "Điểm nào trong 4 injection point có thể làm lệch kết quả, đã gắn instrumentation chưa?",
      "Với adverse decision, xuất được input và lý do để người nộp đơn hành động tiếp không?",
      "Cơ quan quản lý hỏi hồ sơ tương tự có được đối xử ngang bằng — truy vấn log trả lời được không?",
      "Đội có kéo được full trace cho bất kỳ quyết định bị gắn cờ không?",
    ], "Một: điểm nào trong bốn injection point có thể làm lệch kết quả, và từng điểm đã có instrumentation chưa? Hai: với một adverse decision, bạn có xuất được input và lý do để người nộp đơn hành động tiếp không? Ba: nếu cơ quan quản lý hỏi các hồ sơ tương tự có được đối xử ngang bằng không, bạn có truy vấn log để trả lời được không? Bốn: đội có kéo được full trace cho bất kỳ quyết định bị gắn cờ không? Trả lời không ở bất kỳ mục nào là một lỗ hổng thiết kế.", "green"),
    quote("Discernment giúp người duyệt nhận ra kết quả lệch — không chỉ xác nhận rằng có một giá trị.", "Discernment · AI Fluency", "chấp nhận, chỉnh sửa hay ghi đè",
      "Discernment là một trong bốn năng lực AI Fluency: đánh giá output và hành vi của AI, phán đoán output chấp nhận được, cần chỉnh sửa hay cần ghi đè. Với fairness, nó giúp người duyệt nhận ra một kết quả bị lệch hoặc vô căn cứ, thay vì chỉ xác nhận một giá trị đã được sinh ra. Hồ sơ minh bạch là thứ làm việc đó khả thi.", "purple"),
    cards("Cost · Complexity · Risk · Data", [
      ["bpm", "Cost", "Log cấp quyết định tăng theo lưu lượng, không cố định", "amber"],
      ["alert", "Risk", "Chỉ số tổng hợp đẹp, tác hại dồn vào một phân nhóm", "red"],
      ["ban", "Data handling", "Decision log chứa dữ liệu cá nhân: tối giản, retention, kiểm soát truy cập", "blue"],
    ], "Cost: lưu log cấp quyết định cho mọi request làm tăng chi phí lưu trữ và truy vấn, tăng theo lưu lượng. Complexity: bốn injection point và ba nhóm đối tượng, mỗi nhóm cần một lát cắt khác nhau từ cùng một bản ghi. Risk: chỉ số tổng hợp có thể trông ổn trong khi tác hại dồn vào một phân nhóm. Và data handling: chính decision log cũng nằm trong compliance register. Với HIPAA hay GDPR, nó chứa dữ liệu cá nhân, nên cần tối giản dữ liệu, giới hạn retention và kiểm soát truy cập. Minh bạch và tuân thủ không mâu thuẫn: cùng một bản log, khác cách quản trị."),
    outro(["Dashboard của bạn", "có phân rã", "theo phân nhóm chưa?"], "Comment có / chưa 👇", "Dashboard chất lượng của bạn có phân rã theo từng phân nhóm người dùng chưa? Comment nhé."),
  ], { screen: FA }),

  video("05.4", "Cảnh giác: coi fairness là việc của nhà cung cấp mô hình", [
    hook("Watch out · Fairness", ["“Mô hình đã", "qua bias eval", "rồi mà.”"], ["rồi mà.”"],
      "Fairness thoạt nhìn có vẻ là thuộc tính của mô hình. Nhà cung cấp đã huấn luyện, chạy bias eval và công bố kết quả. Cách nhìn đó chỉ đúng cho tới khi bạn ghép mô hình với retrieval corpus của chính mình.", "alert", "red"),
    quote("Chúng tôi mặc định công bằng là việc của mô hình. Độ lệch nằm ngay trong kho tài liệu của chúng tôi — và chúng tôi ghi log quá ít để chứng minh điều đó.", "Một kiến trúc sư", "buổi post-incident review",
      "Đây là lời một kiến trúc sư trong buổi rà soát sau sự cố: chúng tôi mặc định công bằng là việc của mô hình. Độ lệch nằm ngay trong kho tài liệu truy xuất của chúng tôi, và chúng tôi đã ghi log quá ít đến mức không thể chứng minh được điều đó.", "amber"),
    cards("Điều gì đã xảy ra", [
      ["doc", "Nguồn lệch", "Retrieval corpus đại diện quá mức một số trường hợp — chưa ai giám sát", "amber"],
      ["eye", "Không có decision log", "Không tái dựng được quyết định cụ thể", "red"],
      ["bell", "Câu hỏi của regulator", "Độ lệch đến từ đâu? — không trả lời được", "purple"],
    ], "Kết quả bất bình đẳng không đến từ training. Chúng đến từ một kho tài liệu đại diện quá mức một số trường hợp, một injection point đội chưa bao giờ giám sát, vì đã khoán fairness cho nhà cung cấp. Khi bị chất vấn, đội không có decision logging để tái dựng. Họ không giải thích được quyết định cụ thể, cũng không loại trừ được kho tài liệu là nguyên nhân, nên bó tay trước câu hỏi duy nhất của cơ quan quản lý: độ lệch đến từ đâu?"),
    quote("Fairness và khả năng giải trình là yêu cầu kiến trúc.", "Vì sao gãy", "gắn instrumentation tại nơi độ lệch có thể đi vào",
      "Fairness đã bị coi là thuộc tính của mô hình do nhà cung cấp sở hữu. Nhưng kết quả bất bình đẳng đi vào tại những điểm kiến trúc sư kiểm soát, và retrieval corpus là một trong số đó. Hãy gắn instrumentation tại các điểm độ lệch có thể đi vào.", "red"),
    outro(["Kho tài liệu", "của bạn đã được", "kiểm tra độ lệch chưa?"], "Comment nhé 👇", "Retrieval corpus của bạn đã từng được kiểm tra độ lệch giữa các nhóm chưa? Comment nhé."),
  ], { screen: WO }),

  video("05.5", "Kiểm tra: phản biện thiết kế decision logging", [
    hook("Checkpoint · Fairness", ["6 thành phần.", "Cái nào", "không tái dựng được?"], ["không tái dựng được?"],
      "Bản phác thảo kiến trúc cho một luồng hỗ trợ quyết định, sáu thành phần. Tìm những chỗ thiếu transparency. Câu hỏi để soi: nếu bị hỏi, bạn có tái dựng được quyết định này không?", "eye", "amber"),
    slides("6 thành phần cần rà", [
      ["1", "Một bước routing đẩy một số ca sang nhánh khác, không có log.", "toolbox"],
      ["2", "Bước retrieval, context trả về không được ghi.", "doc"],
      ["3", "Lưu model output mà không có input tạo ra nó.", "spark"],
      ["4", "Input, output, routing đều log, gắn session ID.", "bookmark"],
      ["5", "Log truy vấn được theo từng quyết định, retention 90 ngày.", "pin"],
      ["6", "Dashboard độ chính xác tổng hợp, không phân rã theo phân nhóm.", "eye"],
    ], "Một: một bước routing đẩy một số ca sang nhánh khác nhưng không có log. Hai: bước retrieval mà context trả về không được ghi. Ba: lưu model output mà không có input tạo ra nó. Bốn: input, output và routing đều được log, gắn với session ID. Năm: log truy vấn được theo từng quyết định, retention chín mươi ngày. Sáu: dashboard độ chính xác tổng hợp, không phân rã theo phân nhóm. Dừng video và đánh dấu nhé.", "blue"),
    quiz("Kiểm tra", "Những thành phần nào là thiết kế ĐẠT, không chọn?", [
      "1 và 2",
      "4 và 5",
      "3 và 6",
    ], 1, "1, 2, 3, 6 là lỗ hổng: không tái dựng được, hoặc che giấu tác hại theo phân nhóm.",
      "Những thành phần nào là thiết kế đạt? Đáp án là bốn và năm. Một, hai, ba và sáu đều là lỗ hổng: routing không log thì không giải thích được vì sao hồ sơ rẽ nhánh; không lưu retrieved context thì không loại trừ được độ lệch kho tài liệu; output thiếu input thì không replay được; còn dashboard chỉ tổng hợp sẽ che giấu tác hại dồn vào một phân nhóm."),
    outro(["Bạn tìm đúng", "mấy lỗ hổng?"], "Comment điểm / 4 👇", "Bạn tìm đúng mấy lỗ hổng trên bốn? Comment nhé."),
  ], { screen: CK }),
];
