// Module 3 · Section 08 — Cumulative exercise, glossary, recap
import { cards, check, flow, hook, item, outro, quiz, recap, setSeries, slides, story, video } from "../lib.mjs";

setSeries("M3");
const CU = "m3-cumulative-responsible-deployment";
const GL = "m3-glossary";
const RC = "m3-recap";

export default [
  video("08.1", "Tổng hợp: trợ lý phúc lợi khu vực công — đề bài", [
    hook("Tổng hợp Module 3", ["5 quyết định", "theo thứ tự.", "Sai đầu, hỏng cuối"], ["Sai đầu, hỏng cuối"],
      "Bài tổng hợp Module 3: năm quyết định theo trình tự để dựng một bản triển khai có trách nhiệm. Mỗi bước đặt điều kiện cho bước sau. Bỏ mặc một quy tắc nghiệp vụ cho trained behavior ở bước một, thì không lớp nào phía sau khôi phục được.", "star", "amber"),
    story("Đề bài", "Trợ lý xét phúc lợi khu vực công",
      "Hỗ trợ cơ quan xác định điều kiện hưởng chương trình: khuyến nghị duyệt, từ chối hay chuyển tiếp. FedRAMP ở mức tác động yêu cầu; người bị từ chối phải nhận lý do cụ thể. Ca khó: hồ sơ sát ngưỡng, thiếu giấy tờ — từ chối sai là tước quyền lợi. Dữ liệu: trường người nộp đơn, hồ sơ cơ quan truy xuất lúc quyết định, đặc trưng dẫn xuất.",
      "Một trợ lý phúc lợi khu vực công hỗ trợ cơ quan xác định điều kiện hưởng chương trình, khuyến nghị phê duyệt, từ chối hay chuyển tiếp. Khung tuân thủ là FedRAMP ở mức tác động cơ quan yêu cầu, cộng quy định người bị từ chối phải nhận lý do cụ thể. Ca rủi ro cao, confidence thấp: người nộp đơn sát ngưỡng với hồ sơ chưa đầy đủ, nơi một quyết định từ chối sai sẽ tước quyền lợi của họ. Output dễ bị lệch: khuyến nghị và lý do kèm quyết định từ chối. Dữ liệu: trường người nộp đơn cung cấp, hồ sơ cơ quan truy xuất lúc quyết định, và mọi đặc trưng dẫn xuất.", "amber", "Cơ quan khu vực công"),
    flow("5 quyết định cần đưa ra", [
      ["Alignment boundary", "Trained behavior vs application layer"],
      ["Runtime controls", "Screening, authorization, kiểu kiểm tra, hướng lỗi"],
      ["Fairness & transparency", "Injection point + decision logging"],
      ["Human-review routing", "Theo stakes; vị trí đặt con người"],
      ["Control register", "Nghĩa vụ → control → owner → evidence"],
    ], "Năm quyết định theo thứ tự: alignment boundary, runtime controls, fairness và transparency, human-review routing, và control register. Dừng video và viết câu trả lời của bạn cho từng quyết định trước, rồi xem đáp án mẫu ở video tiếp theo."),
    outro(["Viết xong", "5 quyết định chưa?"], "Comment “Xong” 👇", "Bạn đã viết xong năm quyết định chưa? Comment xong rồi xem đáp án mẫu nhé."),
  ], { screen: CU }),

  video("08.2", "Đáp án mẫu: bản triển khai có trách nhiệm cho trợ lý phúc lợi", [
    hook("Tổng hợp · Đáp án", ["Một bản log", "phục vụ", "bốn bên"], ["bốn bên"],
      "Đáp án mẫu cho năm quyết định. Để ý cách mỗi lớp dựa lên lớp trước, và cách một bản decision log được dùng lại ở nhiều nơi.", "doc"),
    item(1, 5, "Đáp án mẫu", "Alignment boundary", "Trained behavior từ chối tác hại rộng nhưng chưa từng thấy quy tắc xét duyệt chương trình → quy tắc thuộc application layer.",
      "Một, alignment boundary: trained behavior từ chối các nhóm tác hại rộng, nhưng chưa từng thấy quy tắc xét duyệt của chương trình này. Vì vậy quy tắc đó thuộc application layer. Bỏ mặc nó cho training thì không control nào phía sau chạm tới được.", "brain", "purple"),
    item(2, 5, "Đáp án mẫu", "Runtime controls", "Input, output screening, tool-call authorization; model-based hay deterministic từng điểm; fail closed.",
      "Hai, runtime controls: bố trí input screening, output screening và tool-call authorization, chọn model-based hay deterministic tại từng điểm, và đặt hướng xử lý lỗi là fail closed. Vì một bộ lọc fail open sẽ để một quyết định từ chối chưa qua screening đến tay người nộp đơn.", "ban", "red"),
    item(3, 5, "Đáp án mẫu", "Fairness & transparency", "Chỉ rõ injection point có thể làm lệch; xây decision logging một lần — người nộp đơn, cơ quan, đội và register dùng chung.",
      "Ba, fairness và transparency: chỉ rõ điểm nào trong bốn injection point, gồm corpus, prompt framing, ví dụ mẫu và routing, có thể làm lệch kết quả. Xây decision logging một lần duy nhất, vì người nộp đơn, cơ quan quản lý, đội xây dựng và control register đều dùng chung nguồn này.", "eye", "blue"),
    item(4, 5, "Đáp án mẫu", "Human-review routing", "Từ chối confidence thấp, khó đảo ngược → pre-action approval. Theo stakes, không theo volume.",
      "Bốn, human-review routing: route theo confidence, reversibility và chi phí của đáp án sai. Ca từ chối confidence thấp, khó đảo ngược phải vào pre-action approval. Gắn quy tắc theo stakes chứ không theo volume, nếu không một hàng đợi vắng sẽ cho trôi qua cả quyết định từ chối rủi ro cao.", "grad", "amber"),
    item(5, 5, "Đáp án mẫu", "Control register", "Mỗi nghĩa vụ FedRAMP → control + owner + bằng chứng người thẩm định chấp nhận.",
      "Năm, control register: ánh xạ từng nghĩa vụ FedRAMP với một control, một owner, và bằng chứng mà chuyên viên thẩm định chấp nhận. Một control không có evidence artifact chỉ là lời tuyên bố bạn không chứng minh được nó đang chạy.", "doc", "green"),
    quiz("Kiểm tra nhanh", "Ca từ chối confidence thấp, khó đảo ngược nên đặt con người ở đâu?", [
      "Sampled review",
      "Pre-action approval",
      "Post-action audit",
    ], 1, "Hành động không đảo ngược phải được duyệt trước khi có hiệu lực.",
      "Ca từ chối confidence thấp, khó đảo ngược nên đặt con người ở đâu? Dừng video và chọn nhé. Đáp án là pre-action approval, vì quyết định đó khó hoàn tác và phải được duyệt trước khi có hiệu lực."),
    outro(["Bạn khớp", "đáp án mẫu", "mấy quyết định?"], "Comment điểm / 5 👇", "Câu trả lời của bạn khớp đáp án mẫu được mấy quyết định trên năm? Comment nhé."),
  ], { screen: CU }),

  video("08.3", "Thuật ngữ Module 3: 6 cặp cần nắm chắc", [
    hook("Thuật ngữ Module 3", ["Nghe quen.", "Dùng đúng", "chưa?"], ["chưa?"],
      "Sáu cặp thuật ngữ của Module 3. Dùng chính xác chúng giúp bạn nói cùng một ngôn ngữ với đội bảo mật, pháp chế và kiểm toán.", "bookmark"),
    slides("Định nghĩa ngắn", [
      ["Training-time alignment vs inference-time control", "Alignment: hành vi an toàn diện rộng từ training. Control: guardrail bạn cấu hình cho quy tắc riêng.", "brain"],
      ["Input screening vs output screening", "Input: trước model call. Output: trước khi trả người dùng — đánh giá văn bản, không đánh giá hành động.", "eye"],
      ["Tool-call authorization", "Kiểm tra deterministic trước mọi side-effecting action: allowlist, định danh, phạm vi.", "ban"],
      ["Fail open vs fail closed", "Lỗi thì cho qua vs lỗi thì chặn. Guardrail fail open chỉ có vẻ ngoài bảo vệ.", "alert"],
      ["Decision logging vs evidence artifact", "Log để tái dựng quyết định; artifact là thứ người thẩm định kiểm tra để tin control đang chạy.", "doc"],
      ["Consent fatigue vs human-in-the-loop routing", "Duyệt mọi thứ → bấm cho có. Route theo stakes → chỉ ca đáng duyệt tới người.", "grad"],
    ], "Training-time alignment là hành vi an toàn diện rộng có từ training; inference-time control là các guardrail bạn cấu hình để thực thi quy tắc riêng. Input screening chạy trước model call; output screening chạy trước khi trả người dùng, và nó đánh giá văn bản chứ không đánh giá hành động. Tool-call authorization là kiểm tra deterministic trước mọi side-effecting action. Fail open là lỗi thì cho qua, fail closed là lỗi thì chặn. Decision logging để tái dựng quyết định; evidence artifact là thứ người thẩm định kiểm tra. Và consent fatigue là hậu quả của việc duyệt mọi thứ, còn human-in-the-loop routing theo stakes là cách tránh nó.", "blue"),
    quiz("Kiểm tra nhanh", "Judge model thường được đặt ở đâu?", [
      "Tool-call authorization",
      "Output screening — đánh giá toxicity, tuân thủ chính sách",
      "Control register",
    ], 1, "Authorization nên deterministic để audit được.",
      "Judge model thường được đặt ở đâu? Dừng video và chọn nhé. Đáp án là output screening, để chấm các phẩm chất như toxicity hay tuân thủ chính sách. Authorization thì nên deterministic để audit được."),
    outro(["Cặp nào", "bạn hay nhầm?"], "Comment nhé 👇", "Trong sáu cặp này, cặp nào bạn hay nhầm nhất? Comment nhé."),
  ], { screen: GL }),

  video("08.4", "Tổng kết Module 3: 5 nguyên tắc xuyên suốt", [
    hook("Tổng kết Module 3", ["An toàn", "là một ngăn xếp,", "không phải công tắc"], ["không phải công tắc"],
      "Năm nguyên tắc xuyên suốt Module 3, AI có trách nhiệm, an toàn và rủi ro. Lưu lại để mang vào buổi thẩm định bảo mật tiếp theo.", "star", "green"),
    item(1, 5, "5 nguyên tắc", "An toàn là ngăn xếp nhiều lớp", "Training chưa từng thấy domain policy của đối tác. Lỗi nguy hiểm nhất: quy tắc không nằm ở lớp nào.",
      "Một, an toàn là ngăn xếp nhiều lớp, không phải một công tắc. Training giảm tác hại rộng nhưng chưa từng thấy domain policy, quy tắc dữ liệu hay mô hình phân quyền của đối tác. Lỗi nguy hiểm nhất là lỗi âm thầm: giả định Claude tự thực thi một quy tắc không nằm ở lớp nào.", "brain", "purple"),
    item(2, 5, "5 nguyên tắc", "3 điểm control + hướng lỗi có chủ đích", "Input, output screening và tool-call authorization trả lời câu hỏi khác nhau. Fail closed khi cho lọt gây hại.",
      "Hai, request path được bảo vệ có ba điểm control: input screening, output screening, tool-call authorization, mỗi điểm trả lời một câu hỏi khác. Hãy để control fail closed với những quyết định mà cho lọt sai gây hại.", "ban", "red"),
    item(3, 5, "5 nguyên tắc", "Fairness phải đo, không giả định", "Lệch đi vào ở corpus, framing, ví dụ, routing. Không tái dựng được thì không giải thích được.",
      "Ba, fairness và transparency phải được đo, không giả định. Kết quả bất bình đẳng đi vào ở corpus, prompt framing, ví dụ mẫu và routing. Log mọi quyết định để tái dựng được. Không tái dựng được lời giải thích, thì không cung cấp nó một cách đáng tin cậy.", "eye", "blue"),
    item(4, 5, "5 nguyên tắc", "Route theo stakes, không theo volume", "Ca high-stakes, confidence thấp tới người kèm input và lý do gắn cờ; phần còn lại cho qua.",
      "Bốn, route theo stakes, không theo volume. Gửi ca rủi ro cao, confidence thấp sang con người, kèm input và lý do gắn cờ, và cho phần còn lại đi qua. Route mọi thứ sẽ làm ngập hàng đợi cho tới khi người duyệt bấm qua mà không đọc.", "grad", "amber"),
    item(5, 5, "5 nguyên tắc", "Entry point hợp chuẩn ≠ bằng chứng", "Mỗi nghĩa vụ: control + owner + evidence artifact sống, tái thẩm định theo thời gian.",
      "Năm, entry point hợp chuẩn là điều kiện tiên quyết, còn control có bằng chứng mới là chứng cứ. Biến mỗi nghĩa vụ thành một control, một owner và một evidence artifact sống, được tái thẩm định theo thời gian.", "doc", "green"),
    recap("Module 3 · lưu lại", [
      [["brain"], "Ngăn xếp nhiều lớp", "purple"],
      [["ban"], "Fail closed", "red"],
      [["eye"], "Đo fairness", "blue"],
      [["grad"], "Route theo stakes", "amber"],
      [["doc"], "Control có evidence", "green"],
    ], "Lưu lại năm điều: an toàn là ngăn xếp nhiều lớp, guardrail fail closed, fairness phải đo, route theo stakes, và control phải có evidence."),
    outro(["Hoàn thành", "Module 3! 🎉"], "Comment “Xong M3” 👇", "Chúc mừng bạn đã hoàn thành Module 3. Module 4 sẽ chuyển sang bàn giao và vận hành: discovery, trình bày tradeoff, feedback loop và tài liệu hoá. Comment xong M3 nhé."),
  ], { screen: RC }),
];
