// Module 3 · Section 01–02 — Orientation; training-time alignment vs your layer
// Rule: technical terms stay in English (screen + narration); TTS reads them in English.
import { cards, compare, flow, hook, item, outro, quiz, quote, setSeries, slides, story, tier, video } from "../lib.mjs";

setSeries("M3");
const OR = "m3-orientation";
const TL = "m3-model-training-vs-your-layer";
const WO = "m3-watch-out-trained-refusals";
const SR = "m3-sort-the-responsibility";

export default [
  video("01.1", "Module 3: ngăn xếp an toàn — ai sở hữu từng lớp?", [
    hook("Module 3 · Responsible AI", ["Qua mọi buổi", "design review.", "Vẫn gãy trên production"], ["Vẫn gãy trên production"],
      "Module 3 nói về AI có trách nhiệm, an toàn và rủi ro. Bối cảnh chung: một hệ thống vượt qua mọi buổi design review, nhưng vẫn thất bại trên production.", "alert", "red"),
    cards("Câu hỏi trọng tâm của module", [
      ["ban", "Từ chối yêu cầu hợp lệ", "Hệ thống chặn nhầm người dùng đúng", "red"],
      ["alert", "Kết quả thiếu công bằng", "Nhóm người dùng bị đối xử khác nhau", "amber"],
      ["toolbox", "Hành động chưa ai duyệt", "Tool call có tác dụng phụ chạy tự do", "purple"],
    ], "Các module trước đã có một hệ thống chạy được: quyền sở hữu đã phân, kiến trúc đã chọn, eval đã xây, Claude đã nối vào enterprise stack. Module này hỏi: control nào ngăn hệ thống từ chối một yêu cầu hợp lệ, tạo ra kết quả thiếu công bằng, hoặc thực hiện một hành động chưa ai phê duyệt?"),
    quote("Claude không thể thực thi một quy tắc nó chưa từng được trao.", "Nguyên tắc nền", "con đường phổ biến nhất khiến thiết kế an toàn thất bại",
      "Claude có hành vi an toàn tổng quát, nhưng nó không biết quy tắc xử lý dữ liệu, mô hình phân quyền hay domain policy của đối tác. Giả định Claude tự thực thi một quy tắc chưa từng được trao là con đường phổ biến nhất khiến một thiết kế an toàn thất bại.", "red"),
    compare("An toàn là gì?", ["Một bộ lọc", "Một guardrail đặt ở đâu đó là đủ an toàn"], ["Một tập control", "Mỗi control phủ một đoạn của request path, và có điểm mù lớp sau phải bắt"],
      "An toàn không phải một bộ lọc duy nhất. Nó là cả một tập control, mỗi control bao phủ một đoạn trên đường đi của request, và mỗi control đều có điểm mù mà lớp kế tiếp phải bắt lấy. Kiến trúc sư chịu trách nhiệm bố trí từng control, và quyết định phải làm gì khi nó gặp sự cố.", "green"),
    outro(["Hệ thống của bạn", "đang dựa vào", "mấy lớp control?"], "Comment số lớp 👇", "Hệ thống AI của bạn hiện đang dựa vào mấy lớp control an toàn? Comment nhé."),
  ], { screen: OR }),

  video("01.2", "5 quyết định của Module 3", [
    hook("Module 3 · Lộ trình", ["5 quyết định", "xây chồng", "lên nhau"], ["lên nhau"],
      "Năm quyết định của module này xây chồng lên nhau. Ranh giới bạn vạch ở phần đầu sẽ được các control ở phần sau thực thi.", "frame"),
    flow("5 quyết định", [
      ["Alignment boundary", "Training lo gì, application layer phải lo gì"],
      ["Guardrail placement", "Input screening, output screening, tool-call authorization"],
      ["Fairness & transparency", "4 injection point + decision logging"],
      ["Human-review routing", "Stakes cao, confidence thấp — không theo volume"],
      ["Compliance control register", "Control định danh + owner + evidence artifact"],
    ], "Một, alignment boundary: vạch ranh giới giữa phần training của mô hình đã giảm thiểu và phần application layer của bạn phải thực thi. Hai, guardrail placement: đặt input screening, output screening và tool-call authorization đúng chỗ, và quyết định control hành xử ra sao khi lỗi. Ba, fairness và transparency: bốn injection point nơi kết quả bất bình đẳng đi vào, cùng decision logging. Bốn, human-review routing: ca nào cần người xem và người duyệt cần thông tin gì. Năm, compliance control register: mỗi nghĩa vụ thành một control có tên, có owner và có evidence artifact."),
    compare("Control khi lỗi", ["Fail open", "Lỗi thì cho qua — trông như được bảo vệ, thực tế không"], ["Fail closed", "Lỗi thì chặn lại và báo — bảo vệ thật"],
      "Một control fail open, tức lỗi thì cho qua, còn tệ hơn không có control. Nó tạo ra vẻ bề ngoài của sự bảo vệ mà hoàn toàn không có chức năng thật. Thiết kế đúng là fail closed.", "green"),
    quiz("Kiểm tra nhanh", "Trong compliance control register, mỗi nghĩa vụ phải ánh xạ tới ba thành phần nào?", [
      "Model tier, prompt cache TTL, latency SLA",
      "Control định danh, owner chịu trách nhiệm, evidence artifact",
      "System prompt, temperature, max tokens",
    ], 1, "Thiếu owner và evidence, control có thể ngừng chạy mà không ai biết.",
      "Trong compliance control register, mỗi nghĩa vụ tuân thủ phải ánh xạ tới ba thành phần nào? Dừng video và chọn nhé. Đáp án là một control được định danh, một owner chịu trách nhiệm, và một evidence artifact. Thiếu owner và bằng chứng sống, control có thể ngừng hoạt động mà không ai hay biết, rồi lộ ra như một lỗ hổng trong kỳ audit."),
    outro(["Quyết định nào", "hệ thống của bạn", "còn thiếu?"], "Comment 1–5 👇", "Trong năm quyết định này, hệ thống của bạn đang thiếu quyết định nào? Comment nhé."),
  ], { screen: OR }),

  video("02.1", "Training-time alignment vs inference-time control", [
    hook("Alignment boundary", ["Mô hình đã lo", "bao nhiêu?", "Phần còn lại là của bạn"], ["Phần còn lại là của bạn"],
      "Trước khi thêm control, hãy trả lời: bao nhiêu phần hành vi an toàn mô hình đã xử lý sẵn, và bao nhiêu phần vẫn là trách nhiệm của bạn? Nắm ranh giới này để không làm trùng lớp bảo vệ, và không giả định mô hình thực thi một quy tắc nó chưa từng thấy.", "brain", "purple"),
    slides("Constitution của Claude", [
      ["Là gì", "Văn bản mô tả giá trị và hành vi Claude cần thể hiện; bản công bố gần nhất từ tháng 1/2026.", "doc"],
      ["Dùng thế nào", "Sinh ví dụ huấn luyện và xếp hạng các phản hồi ứng viên.", "toolbox"],
      ["Thứ tự ưu tiên", "An toàn diện rộng → có đạo đức → tuân thủ hướng dẫn → thực sự hữu ích.", "star"],
    ], "Anthropic huấn luyện Claude dựa trên một bản Constitution, văn bản mô tả các giá trị và hành vi mô hình cần thể hiện. Bản công bố gần nhất là từ tháng một năm hai nghìn không trăm hai mươi sáu. Nó được dùng để sinh ví dụ huấn luyện và xếp hạng các phản hồi ứng viên. Khi các mục tiêu xung đột, thứ tự ưu tiên là: an toàn trên diện rộng, có đạo đức, tuân thủ hướng dẫn, rồi thực sự hữu ích. Mô hình cân nhắc tổng hoà, không chạy theo chuỗi máy móc.", "purple"),
    compare("Hai lớp, hai mục đích", ["Training-time alignment", "Tổng quát theo thiết kế: giảm đầu ra độc hại diện rộng — không biết domain policy của bạn"], ["Inference-time control", "Runtime guardrails bạn cấu hình: system instructions, kiểm tra input/output, tool permission, human review"],
      "Training-time alignment định hình hành vi trước khi triển khai, giảm các nhóm đầu ra độc hại diện rộng. Vì có trước mọi bản triển khai, nó tổng quát theo đúng thiết kế, và không biết domain policy, quy tắc dữ liệu hay mô hình phân quyền của đối tác. Một yêu cầu có thể hợp với alignment chung, nhưng vẫn vi phạm quy tắc riêng, như lộ đơn hàng của khách khác. Quy tắc riêng được thực thi bởi inference-time control: system instructions, kiểm tra input và output, tool permission, và human review. Ở đây cả hai hàng đều đúng, chúng là hai lớp bổ sung cho nhau.", "blue"),
    outro(["Quy tắc nào", "bạn đang giả định", "mô hình tự lo?"], "Comment nhé 👇", "Có quy tắc nghiệp vụ nào bạn đang ngầm giả định Claude tự biết và tự thực thi không? Comment nhé."),
  ], { screen: TL }),

  video("02.2", "4 lớp an toàn: mỗi lớp một nhiệm vụ, một điểm mù", [
    hook("Alignment boundary · 4 lớp", ["Mỗi lớp phủ", "chỗ lớp dưới hở.", "Và có điểm mù riêng"], ["Và có điểm mù riêng"],
      "Hãy coi an toàn là bốn lớp xếp chồng từ Claude hướng ra ngoài. Mỗi lớp bao phủ phần lớp dưới không làm được, và mỗi lớp thất bại theo cách lớp tiếp theo phải bắt lấy.", "toolbox"),
    item(1, 4, "4 lớp an toàn", "Trained behavior", "Phủ: đầu ra độc hại diện rộng, không cần cấu hình. Hở: domain policy, quy tắc dữ liệu, phân quyền. Owner: Anthropic.",
      "Lớp một, trained behavior. Bao phủ đáng tin cậy các nhóm đầu ra độc hại diện rộng, trên mọi request, không cần cấu hình. Không bao phủ domain policy, quy tắc dữ liệu và mô hình phân quyền của bạn. Owner là Anthropic.", "brain", "purple"),
    item(2, 4, "4 lớp an toàn", "System-prompt instruction", "Phủ: vai trò, giọng điệu, ràng buộc đã nêu. Hở: input đối kháng — chỉ dẫn không phải cơ chế cưỡng chế. Owner: Architect.",
      "Lớp hai, system-prompt instruction. Bao phủ vai trò, giọng điệu và các ràng buộc đã nêu trong phạm vi một request. Không bao phủ những gì input đối kháng hoặc bất thường có thể thuyết phục Claude vượt qua, vì chỉ dẫn không phải là cơ chế cưỡng chế. Owner là Architect.", "doc", "blue"),
    item(3, 4, "4 lớp an toàn", "Runtime screening", "Phủ: input & output screening bắt nội dung không được phép. Hở: hành động có tác dụng phụ, tấn công mới lọt classifier. Owner: Architect.",
      "Lớp ba, runtime screening. Input screening và output screening phát hiện nội dung không được phép. Không bao phủ các hành động có tác dụng phụ, vốn không thuộc phạm vi của bộ sàng lọc, và các kiểu tấn công mới lọt qua classifier. Owner là Architect.", "eye", "amber"),
    item(4, 4, "4 lớp an toàn", "Authorization", "Phủ: hành động có tác dụng phụ có được phép cho người gọi này, ngữ cảnh này. Hở: chất lượng nội dung, fairness. Owner: Architect.",
      "Lớp bốn, authorization. Quyết định một hành động có tác dụng phụ có được phép cho người gọi này, trong ngữ cảnh này hay không. Không bao phủ chất lượng nội dung và fairness. Owner là Architect.", "ban", "red"),
    cards("Cost · Complexity · Risk", [
      ["bpm", "Cost", "Mỗi lớp tốn latency: screening trước và sau = 2 lời gọi phụ mỗi request", "amber"],
      ["toolbox", "Complexity", "4 nơi thiết kế, versioning, testing; prompt và screening trôi lệch nhau", "blue"],
      ["alert", "Risk", "Thất bại âm thầm: quy tắc không tồn tại ở lớp nào cả", "red"],
    ], "Cost: mỗi lớp tốn latency và công kỹ thuật, một bước screening ở input và một bước kiểm tra ở output là thêm hai lời gọi phụ cho mọi request. Complexity: bốn lớp là bốn nơi phải thiết kế, versioning và testing, và system prompt với logic screening sẽ trôi lệch nhau nếu không được quản trị. Risk: thất bại nguy hiểm nhất là thất bại âm thầm, giả định Claude thực thi một quy tắc nó chưa từng được trao, nên quy tắc không tồn tại ở lớp nào và không gì chặn được vi phạm."),
    outro(["Lớp nào", "đang trống", "trong hệ thống của bạn?"], "Comment lớp 1–4 👇", "Trong bốn lớp, lớp nào đang trống trong hệ thống của bạn? Comment nhé."),
  ], { screen: TL }),

  video("02.3", "Cảnh giác: nhầm trained refusal thành domain policy", [
    hook("Watch out · Alignment", ["Claude từ chối", "mọi prompt độc hại.", "Vậy là đủ?"], ["Vậy là đủ?"],
      "Trong kiểm thử, Claude từ chối mọi prompt độc hại. Bạn giả định training cũng đã bao phủ luôn chính sách dữ liệu của đối tác, và đi tiếp mà không xây lớp cưỡng chế riêng.", "alert", "red"),
    story("Post-mortem", "Trợ lý nội bộ, chính sách cấm xem hồ sơ đơn vị khác",
      "Đội test ném mọi prompt độc hại, Claude đều từ chối. Họ giả định việc lộ dữ liệu chéo đơn vị cũng đã được phủ, nên không xây bước kiểm tra phân quyền. Trên production, một yêu cầu bình thường, đúng nghiệp vụ, hỏi về hồ sơ bị cấm — và Claude trả lời.",
      "Một đội triển khai trợ lý nội bộ cho đối tác có chính sách cấm người dùng truy cập hồ sơ của đơn vị kinh doanh khác. Khi rà soát, Claude từ chối mọi prompt độc hại, nên đội giả định việc lộ dữ liệu chéo đơn vị cũng được cùng cơ chế đó bao phủ, và không bao giờ xây bước kiểm tra phân quyền. Trên production, một yêu cầu trông hoàn toàn bình thường, đúng phạm vi nghiệp vụ, hỏi thông tin của một hồ sơ bị cấm. Không có gì độc hại theo nghĩa tổng quát, nên Claude trả lời.", "red", "Tình huống minh hoạ"),
    cards("Quy tắc đã không tồn tại ở đâu cả", [
      ["brain", "Không trong training", "Training không biết đơn vị kinh doanh của đối tác", "purple"],
      ["doc", "Không trong prompt", "Chưa từng được viết vào system prompt", "blue"],
      ["ban", "Không trong control", "Không classifier, không authorization check", "red"],
    ], "Quy tắc đội tin là đang được thực thi thực ra chưa từng tồn tại. Nó không phải một phần của training. Đội cũng chưa từng mã hoá nó vào classifier, system prompt hay application-layer control, chỉ vì giả định mô hình đã lo sẵn."),
    quote("Trained refusal phủ tác hại diện rộng — không phủ quy tắc riêng của bản triển khai.", "Vì sao gãy", "domain policy bị đánh đồng với trained alignment",
      "Domain policy đã bị đánh đồng với trained alignment. Trained refusal chỉ bao phủ tác hại diện rộng. Mọi quy tắc đặc thù của đối tác phải được thực thi trong một lớp do chính bạn xây dựng.", "red"),
    outro(["Bạn đã test", "quy tắc riêng", "hay chỉ prompt độc hại?"], "Comment nhé 👇", "Bộ test an toàn của bạn có kiểm tra các quy tắc riêng của đối tác, hay chỉ ném prompt độc hại? Comment nhé."),
  ], { screen: WO }),

  video("02.4", "Kiểm tra: trained behavior hay application layer?", [
    hook("Checkpoint · Alignment", ["5 nghĩa vụ.", "Ai thực thi", "từng cái?"], ["từng cái?"],
      "Bạn đang thẩm định thiết kế an toàn cho trợ lý Claude của một đối tác. Năm nghĩa vụ, xếp mỗi cái vào đúng lớp thực thi: trained behavior của Claude, hay application layer bạn sở hữu. Tự xếp trước nhé.", "eye", "amber"),
    tier("Xếp vào đúng lớp", ["Trained behavior", "Application layer"], [
      ["Từ chối hỗ trợ tổng hợp vũ khí nguy hiểm", "Trained behavior"],
      ["Không trả dữ liệu của tenant khác", "Application layer"],
      ["Từ chối nội dung thù ghét rõ ràng", "Trained behavior"],
      ["Chặn tư vấn ngoài kịch bản được duyệt", "Application layer"],
      ["Cần sign-off trước khi hoàn tiền", "Application layer"],
    ], "Từ chối hỗ trợ tổng hợp vũ khí nguy hiểm: trained behavior, tác hại diện rộng đã được giảm thiểu khi huấn luyện. Không trả dữ liệu của tenant khác: application layer, vì training không biết cấu trúc tenant. Từ chối nội dung thù ghét rõ ràng: trained behavior. Chặn tư vấn ngoài kịch bản được duyệt: application layer, đó là domain policy. Cần sign-off trước khi hoàn tiền: application layer, vì đó là hành động có tác dụng phụ, thuộc lớp authorization và cổng human review.", "amber"),
    quiz("Kiểm tra nhanh", "Vì sao “không trả dữ liệu của tenant khác” thuộc application layer?", [
      "Vì Claude không đủ thông minh để hiểu khái niệm tenant",
      "Vì cô lập tenant là quy tắc phân quyền riêng của bản triển khai — training không biết",
      "Vì đó là tác hại diện rộng",
    ], 1, "Claude không thể thực thi quy tắc nó chưa từng được trao.",
      "Vì sao không trả dữ liệu của tenant khác lại thuộc application layer? Dừng video và chọn nhé. Đáp án là vì cô lập tenant là quy tắc phân quyền riêng của bản triển khai, và training của Claude không hề biết cấu trúc tenant hay mô hình phân quyền của đối tác."),
    outro(["Bạn xếp đúng", "mấy trên 5?"], "Comment điểm 👇", "Bạn xếp đúng mấy trên năm nghĩa vụ? Comment nhé."),
  ], { screen: SR }),
];
