// Module 4 · Section 01–02 — Orientation; discovery as structured elicitation
// Rule: technical terms stay in English (screen + narration); TTS reads them in English.
import { cards, check, compare, flow, hook, item, outro, quiz, quote, setSeries, slides, story, chat, video } from "../lib.mjs";

setSeries("M4");
const OR = "m4-orientation";
const DC = "m4-discovery-call-structured-elicitation";
const WO = "m4-watch-out-turned-into-design-session";
const EX = "m4-find-the-undocumented-assumption";

export default [
  video("01.1", "Module 4: từ discovery tới iteration", [
    hook("Module 4 · Delivery", ["Thiết kế đúng", "chưa đủ.", "Phải giao được"], ["Phải giao được"],
      "Module 4 nói về việc đưa một giải pháp Claude từ buổi họp đầu tiên tới production, rồi giữ nó tốt dần lên. Thiết kế đúng thôi chưa đủ, bạn phải giao được và chứng minh được giá trị.", "spark", "blue"),
    flow("Vòng đời một engagement", [
      ["Discovery", "Biến preference của stakeholder thành constraint có ghi chép"],
      ["Design", "Trình bày tradeoff để stakeholder thật sự lựa chọn"],
      ["Handoff", "Documentation đủ để người khác sửa hệ thống an toàn"],
      ["Monitoring", "Feedback loop: signal, trigger, owner, action"],
      ["Iteration", "Outcome document đo đúng business metric"],
    ], "Năm chủ đề của module đi theo đúng vòng đời một engagement. Discovery: biến preference của stakeholder thành constraint có ghi chép. Design: trình bày tradeoff để stakeholder thật sự lựa chọn. Handoff: documentation đủ để người khác sửa hệ thống an toàn. Monitoring: một feedback loop có signal, trigger, owner và action. Iteration: một outcome document đo đúng business metric."),
    compare("Discovery kết thúc khi nào?", ["Khi đã có design sketch", "Phác xong kiến trúc là coi như hiểu bài toán"], ["Khi requirement đã testable và bounded", "Mỗi preference đã được dịch thành constraint kiểm thử được"],
      "Lỗi hay gặp nhất là buổi discovery kết thúc bằng một bản design sketch trước khi việc chuyển dịch hoàn tất. Discovery chỉ xong khi mỗi requirement đã testable và bounded, tức kiểm thử được và có biên rõ ràng.", "green"),
    outro(["Dự án gần nhất", "của bạn hụt", "ở giai đoạn nào?"], "Comment giai đoạn 👇", "Dự án AI gần nhất của bạn hụt hơi ở giai đoạn nào trong năm giai đoạn này? Comment nhé."),
  ], { screen: OR }),

  video("01.2", "5 quyết định của Module 4", [
    hook("Module 4 · Lộ trình", ["Mỗi giai đoạn", "để lại", "một artifact"], ["một artifact"],
      "Mỗi giai đoạn trong module này để lại một artifact cụ thể. Giai đoạn sau dựa vào artifact của giai đoạn trước.", "frame"),
    slides("Ba artifact đầu tiên", [
      ["Translation table", "Phát biểu stakeholder → implied constraint → architectural decision → assumption.", "doc"],
      ["Tradeoff presentation", "Được gì, mất gì, và chi phí đảo ngược (reversal cost) — vế thứ ba hay bị thiếu.", "bulb"],
      ["Governance table", "Signal → trigger → owner → action; có cả review chạy theo lịch, không chỉ theo ngưỡng.", "bell"],
    ], "Ba artifact đầu tiên. Translation table từ discovery: phát biểu của stakeholder, implied constraint, architectural decision và assumption. Tradeoff presentation: mỗi lựa chọn được gì, mất gì, và tốn bao nhiêu để đảo ngược. Vế thứ ba, reversal cost, gần như luôn bị thiếu. Governance table của feedback loop: signal, trigger, owner, action. Trong ngành bị quản lý chặt, một số review chạy theo lịch chứ không chờ ngưỡng, và các dòng đó phải có trước ngày launch.", "blue"),
    slides("Hai artifact cuối", [
      ["Decision record", "Quyết định + phương án bị loại + lý do. Sơ đồ chỉ nói hệ thống LÀ gì.", "bookmark"],
      ["Outcome document", "Before/after trên business metric mục tiêu, có auditable control. Volume, latency chỉ chứng minh hệ thống chạy.", "star"],
    ], "Hai artifact cuối. Decision record ghi quyết định, phương án đã bị loại và lý do. Phép thử: một architect giỏi nhưng không có mặt trong phòng, đọc xong có sửa hệ thống an toàn được không? Một sơ đồ chỉ nói hệ thống là gì, không nói vì sao. Và outcome document: so sánh before và after trên business metric mục tiêu, có auditable control đi kèm. Volume, latency hay error rate chỉ chứng minh hệ thống đang chạy, chưa chứng minh nó tạo ra giá trị.", "purple"),
    quiz("Kiểm tra nhanh", "Vế nào thường bị thiếu nhất khi trình bày một tradeoff cho stakeholder?", [
      "Lựa chọn đó được gì",
      "Lựa chọn đó mất gì",
      "Chi phí đảo ngược lựa chọn (reversal cost)",
    ], 2, "Được gì và mất gì thường có; reversal cost hầu như luôn vắng.",
      "Vế nào thường bị thiếu nhất khi trình bày một tradeoff? Dừng video và chọn nhé. Đáp án là chi phí đảo ngược, reversal cost. Được gì, mất gì thì ai cũng nói, nhưng stakeholder ít khi được biết nếu sau này đổi ý thì tốn bao nhiêu."),
    outro(["Artifact nào", "team bạn", "hay bỏ qua?"], "Comment nhé 👇", "Trong năm artifact này, team bạn hay bỏ qua cái nào nhất? Comment nhé."),
  ], { screen: OR }),

  video("02.1", "Discovery là structured elicitation", [
    hook("Discovery", ["Không phải", "một cuộc", "trò chuyện tự do"], ["trò chuyện tự do"],
      "Một buổi discovery là hoạt động structured elicitation, khai thác yêu cầu có cấu trúc. Nó không phải một cuộc trò chuyện tự do.", "mic", "blue"),
    flow("Bộ lọc ba bước", [
      ["Listen", "Nghe mục tiêu kinh doanh và hàm ý sau từng từ"],
      ["Translate", "Dịch thành requirements, assumptions, unresolved constraints"],
      ["Write down", "Ghi lại trước khi cuộc họp chuyển chủ đề"],
    ], "Buổi discovery vận hành như bộ lọc ba bước. Listen: nghe mục tiêu kinh doanh bằng ngôn ngữ đời thường, và chú ý hàm ý phía sau. Stakeholder thường mô tả outcome mong muốn, không nêu constraint. Translate: dịch điều đó thành requirements, assumptions và unresolved constraints, để thấy thiết kế phải hỗ trợ gì, gì còn cần xác nhận, gì có thể chặn giải pháp về sau. Write down: ghi lại trước khi cuộc trao đổi chuyển sang chủ đề khác."),
    compare("Thiếu bộ lọc thì sao?", ["Thiết kế theo trí nhớ", "Design thừa hưởng assumption của riêng architect"], ["Thiết kế theo bản ghi", "Mỗi assumption hiện rõ và có người xác nhận"],
      "Thiếu bộ lọc này, thiết kế sẽ mặc nhiên thừa hưởng assumption của riêng bạn. Sự lệch pha chỉ lộ ra rất lâu sau, khi đổi hướng đã chậm hơn, khó hơn và tốn kém hơn nhiều.", "green"),
    outro(["Bạn có ghi lại", "ngay trong", "buổi họp không?"], "Comment có / không 👇", "Bạn có ghi translation ngay trong buổi họp, hay để về nhà mới viết? Comment nhé."),
  ], { screen: DC }),

  video("02.2", "Dịch chữ 'seamless' thành constraint", [
    hook("Translation", ["Preference", "nằm trên bề mặt.", "Constraint ở bên dưới"], ["Constraint ở bên dưới"],
      "Kỹ năng quan trọng nhất trong discovery là translation. Stakeholder nói bằng preference, nhưng quyết định thiết kế dựa trên constraint.", "bulb", "amber"),
    chat("Stakeholder", [
      ["them", "Chúng tôi muốn trải nghiệm này thật seamless."],
      ["me", "Điều gì sẽ khiến nó KHÔNG seamless?"],
      ["them", "Chờ quá 2 giây. Phải nhập lại thông tin đã có. Thấy thông báo lỗi kỹ thuật."],
    ], "Stakeholder nói: chúng tôi muốn trải nghiệm thật seamless. Nếu bạn ghi nguyên chữ seamless làm requirement, bạn chưa thiết kế được gì. Câu hỏi tiếp theo mới là công việc thật: điều gì sẽ khiến nó không seamless? Câu trả lời lộ ra constraint ẩn: không được chờ quá một hai giây, không phải nhập lại thông tin có sẵn ở upstream, ngoại lệ phải âm thầm chuyển sang human reviewer thay vì hiện lỗi kỹ thuật.", "amber"),
    cards("'Seamless' thành 4 requirement", [
      ["bell", "Latency target", "Ví dụ p95 dưới hai giây", "blue"],
      ["wrench", "Integration requirement", "Không nhập lại dữ liệu upstream", "purple"],
      ["alert", "Handoff rule + safe failure path", "Ngoại lệ sang người, không lộ system internals", "red"],
    ], "Cuộc trao đổi đó biến seamless thành requirement mà kiến trúc phải hỗ trợ: latency target, integration requirement, handoff rule và safe failure path. Stakeholder gọi tên outcome bằng ngôn ngữ kinh doanh, bạn biến nó thành thứ hệ thống có thể xây và đo được."),
    check("Từ khoá cần đào sâu", "Khi nghe những từ này, hãy hỏi tiếp", [
      "Seamless, easy, fast, simple, intuitive",
      "Điều gì phá vỡ trải nghiệm này?",
      "Người dùng không bao giờ được nhận thấy điều gì?",
      "Điều gì vẫn phải đúng khi có sự cố?",
    ], "Mỗi khi stakeholder dùng từ cảm nhận như seamless, easy, fast, simple hay intuitive, hãy coi đó là tín hiệu cần đào sâu. Hỏi điều gì phá vỡ trải nghiệm, điều gì người dùng không bao giờ được thấy, điều gì diễn ra sau hậu trường, và điều gì vẫn phải đúng khi có sự cố. Chỉ một constraint testable và bounded mới là thứ thiết kế dựa vào được.", "amber"),
    outro(["Từ cảm nhận nào", "stakeholder của bạn", "hay dùng nhất?"], "Comment từ đó 👇", "Stakeholder của bạn hay dùng từ cảm nhận nào nhất? Seamless, fast hay simple? Comment nhé."),
  ], { screen: DC }),

  video("02.3", "4 câu hỏi biến discovery thành requirements", [
    hook("4 nhóm câu hỏi", ["Ép phát biểu mơ hồ", "vào", "4 cái khuôn"], ["4 cái khuôn"],
      "Discovery hiệu quả nhất khi bạn ép mỗi phát biểu mơ hồ của stakeholder vào bốn nhóm câu hỏi.", "comment"),
    item(1, 4, "4 nhóm câu hỏi", "What the system must do", "Năng lực diễn đạt bằng business outcome, không phải feature. Tách phần Claude làm khỏi phần của hệ thống cũ hoặc con người.",
      "Nhóm một: hệ thống phải làm gì. Đây là năng lực, diễn đạt bằng business outcome thay vì feature. Cũng là nơi bạn tách phần việc Claude đảm nhiệm khỏi phần việc ở lại với hệ thống hiện có hoặc con người.", "toolbox", "blue"),
    item(2, 4, "4 nhóm câu hỏi", "What the system must not do", "Boundary, hành động bị cấm, ca bắt buộc route to a human. Stakeholder hiếm khi tự nói — phải hỏi.",
      "Nhóm hai: hệ thống không được làm gì. Đây là boundary, hành động bị cấm, và các ca bắt buộc route to a human. Stakeholder hiếm khi tự nêu, nên bạn phải chủ động hỏi thẳng.", "ban", "red"),
    item(3, 4, "4 nhóm câu hỏi", "What must the system cost", "Latency target, per-interaction cost ceiling, volume forecast — theo đại lượng stakeholder kiểm soát.",
      "Nhóm ba: chi phí phải ở mức nào. Đây là ràng buộc ngân sách, theo các đại lượng stakeholder kiểm soát: latency target, trần chi phí mỗi lượt tương tác, và volume forecast. Chúng trở thành design constraint tối quan trọng.", "bpm", "amber"),
    item(4, 4, "4 nhóm câu hỏi", "What the system must prove", "Evidence rằng hệ thống tạo giá trị. Ở regulated workflow, proof obligation là một phần requirement.",
      "Nhóm bốn: hệ thống phải chứng minh điều gì. Đây là evidence cho thấy bản triển khai tạo ra giá trị thực. Trong regulated workflow, proof obligation là một phần của bộ requirement. Phát hiện chúng ngay trong discovery rẻ hơn rất nhiều so với khi vào legal review nhiều tuần sau.", "grad", "green"),
    quiz("Kiểm tra nhanh", "Nhóm câu hỏi nào stakeholder hiếm khi tự nêu, nên architect phải chủ động hỏi?", [
      "Màu sắc giao diện stakeholder yêu thích",
      "What the system must not do — boundary, hành động cấm, ca phải chuyển người",
      "Điểm benchmark LLM nào đang cao nhất",
    ], 1, "Boundary và ca route to a human hiếm khi được nói ra nếu không hỏi.",
      "Nhóm câu hỏi nào stakeholder hiếm khi tự nêu? Dừng video và chọn nhé. Đáp án là what the system must not do: boundary, hành động bị cấm và các ca phải chuyển cho người. Nếu bạn không hỏi thẳng, chúng thường chỉ xuất hiện ở vòng compliance review."),
    outro(["Nhóm nào", "bạn hay", "quên hỏi?"], "Comment 1–4 👇", "Trong bốn nhóm này, bạn hay quên hỏi nhóm nào nhất? Comment nhé."),
  ], { screen: DC }),

  video("02.4", "Translation table: đầu ra của discovery", [
    hook("Translation table", ["Một dòng", "cho mỗi", "phát hiện"], ["phát hiện"],
      "Đầu ra của discovery là một translation table. Mỗi phát hiện trở thành một dòng.", "doc", "purple"),
    flow("4 cột của một dòng", [
      ["Stakeholder statement", "Nguyên văn điều họ đã nói"],
      ["Implied constraint", "Ràng buộc ẩn bên dưới"],
      ["Required architectural decision", "Quyết định kiến trúc mà ràng buộc đó đặt ra"],
      ["Assumption to document", "Điều còn phải xác nhận, và ai xác nhận"],
    ], "Mỗi dòng có bốn cột. Stakeholder statement, nguyên văn điều họ nói. Implied constraint, ràng buộc ẩn. Required architectural decision, quyết định kiến trúc mà ràng buộc đó đặt ra. Và assumption, điều bạn ghi lại khi ràng buộc chưa được xác nhận. Một dòng cho mỗi phát hiện giữ nguyên mạch lập luận khi chuyển từ discovery sang design, và luôn giữ assumption ở chỗ dễ thấy nhất."),
    compare("\"Nó chỉ cần đọc form rồi route đi thôi\"", ["Claude vừa extract vừa route", "Gộp logic routing vào cùng một prompt"], ["Claude extracts, the system routes", "Routing là deterministic business rule, nằm trong rule engine; xác nhận ai sở hữu"],
      "Ví dụ: nó chỉ cần đọc form rồi route đi thôi. Implied constraint: routing có thể là một deterministic business rule. Quyết định: giữ routing trong rule engine. Claude extracts, the system routes. Assumption cần ghi: logic routing do bên ngoài mô hình sở hữu, và phải xác nhận owner.", "green"),
    slides("Hai dòng nữa", [
      ["\"Bác sĩ sẽ xem lại đầu ra mà\"", "Licensed clinician phải duyệt → human-in-the-loop authorization là mandatory checkpoint. Xác nhận thẩm quyền và thời điểm.", "eye"],
      ["\"Chúng tôi ở ngành y, cẩn thận dữ liệu\"", "Có proof obligation theo health-privacy regime → audit trail và data-handling evidence từ ngày đầu.", "alert"],
    ], "Hai dòng nữa. Câu: dù sao bác sĩ cũng sẽ xem lại đầu ra. Constraint: một licensed clinician phải duyệt trước khi đầu ra vào hồ sơ. Quyết định: human-in-the-loop authorization là mandatory checkpoint. Assumption: cần xác nhận thẩm quyền và thời điểm duyệt. Câu: chúng tôi ở ngành y, hãy cẩn thận với dữ liệu. Constraint: proof obligation theo health-privacy regime. Quyết định: audit trail và data-handling evidence là yêu cầu cốt lõi ngay từ ngày đầu, và xác nhận phạm vi với compliance.", "purple"),
    quote("Thất bại đắt giá là unstated constraint sống sót qua pilot rồi thành production review blocker.", "Cost · Complexity · Risk", "đúng lúc đổi thiết kế đắt nhất",
      "Một buổi discovery đủ dài để tìm đúng constraint luôn rẻ hơn thiết kế lại sau khi constraint ẩn trồi lên ở legal hay compliance review. Thất bại đắt giá nhất là một unstated constraint sống sót qua pilot, rồi trở thành production review blocker, đúng lúc thay đổi thiết kế tốn kém nhất.", "red"),
    outro(["Bạn có", "translation table", "chưa?"], "Comment nhé 👇", "Dự án hiện tại của bạn có translation table chưa, hay assumption vẫn nằm trong đầu? Comment nhé."),
  ], { screen: DC }),

  video("02.5", "Watch-out: discovery biến thành design session", [
    hook("Watch-out", ["Phác thảo", "càng hay,", "câu hỏi càng dừng"], ["câu hỏi càng dừng"],
      "Một architect giỏi bắt đầu hình thành giải pháp ngay giữa buổi gọi. Phác thảo tạo cảm giác năng suất, stakeholder thấy vui. Đó chính là lúc các câu hỏi dừng lại.", "alert", "red"),
    chat("Bệnh viện khu vực", [
      ["them", "Điều dưỡng mất quá nhiều thời gian. Muốn Claude soạn clinical note từ dictation."],
      ["me", "Một clean augmented pattern. Tuần sau có prototype."],
      ["them", "Có bước xem lại đâu đó, nhưng chỉ là quick check thôi."],
      ["me", "Chắc chắn, thêm một bước review. Tôi bắt tay thiết kế luôn."],
    ], "Một mạng lưới bệnh viện muốn Claude soạn clinical note từ dictation của điều dưỡng. Architect nghe hai câu đã đề xuất một clean augmented pattern, hứa tuần sau có prototype. Stakeholder nhắc có bước xem lại, chỉ là quick check. Architect đáp: chắc chắn, thêm một bước review, rồi bắt tay thiết kế luôn.", "red"),
    cards("3 constraint lộ ra ở compliance review", [
      ["eye", "Quick check = cổng bắt buộc", "Licensed clinician duyệt trước khi vào hồ sơ", "red"],
      ["alert", "PHI trong dictation", "Đi qua context window thiếu cơ chế xử lý bắt buộc", "amber"],
      ["pin", "Hai bang, hai luật", "Record-retention rules khác nhau; thiết kế single-region bỏ qua", "purple"],
    ], "Hai tuần sau, compliance review phát hiện ba constraint. Quick check thực ra là cổng bắt buộc: một licensed clinician phải duyệt mọi đầu ra trước khi vào hồ sơ bệnh nhân. Dictation chứa PHI, đã đi qua context window mà không có cơ chế xử lý quy trình yêu cầu. Và mạng lưới trải qua hai bang với record-retention rules khác nhau, trong khi thiết kế single-region chưa tính tới. Không cái nào khó tìm, mỗi cái đều lộ ra nếu hỏi nhóm must-prove và must-not-do."),
    check("Kỷ luật bảo vệ", "Trước khi đề xuất bất cứ điều gì", [
      "Hoàn tất đủ four-category question set",
      "Coi mỗi câu \"it's just a review\" là constraint cần truy tới cùng",
      "Sketch tự tin khiến stakeholder ngừng cung cấp thông tin",
    ], "Bản phác thảo nghe có lý, và chính sự có lý đó làm nó nguy hiểm. Stakeholder nghe kiến trúc trình bày tự tin sẽ mặc định architect đã đủ thông tin. Nước đi bảo vệ bạn rất nhàm chán: hoàn tất trọn bộ four-category question set trước khi đề xuất bất cứ điều gì, và coi mỗi câu it's just a review là một constraint cần truy tới cùng.", "green"),
    outro(["Bạn từng", "phác thảo", "quá sớm chưa?"], "Kể nhé 👇", "Bạn đã bao giờ phác thảo giải pháp quá sớm rồi phải làm lại chưa? Kể nhé."),
  ], { screen: WO }),

  video("02.6", "Bài tập: tìm assumption chưa ghi nhận", [
    hook("Thử ngay", ["4 requirement.", "1 cái", "không ai nói ra"], ["không ai nói ra"],
      "Thử ngay. Đây là bốn requirement một architect viết ra sau buổi discovery. Ba mục truy vết được về lời stakeholder, một mục là assumption architect tự thêm vào.", "eye", "amber"),
    slides("Requirements document", [
      ["1", "Claude soạn email khách hàng, một người thật gửi đi.", "doc"],
      ["2", "Phản hồi nằm trong two-second perceived budget.", "bpm"],
      ["3", "Hoàn tiền vượt ngưỡng route tới human approver.", "eye"],
      ["4", "Conversation transcripts được retain sáu mươi ngày cho analytics.", "bookmark"],
    ], "Requirement một: Claude soạn email khách hàng, nhưng một người thật gửi đi. Hai: phản hồi nằm trong two-second perceived budget. Ba: hoàn tiền vượt ngưỡng được route tới human approver. Bốn: conversation transcripts được retain sáu mươi ngày cho analytics. Còn stakeholder đã nói ba câu: bất cứ thứ gì lớn đều cần người sign off; soạn thảo câu trả lời nhưng chúng tôi tự gửi; và nó phải mang lại cảm giác instant.", "blue"),
    quiz("Bài tập", "Mục nào là undocumented assumption, không có phát biểu stakeholder nào hậu thuẫn?", [
      "Mục 1 — soạn email, con người gửi",
      "Mục 2 — two-second latency budget",
      "Mục 4 — retain transcript sáu mươi ngày",
    ], 2, "Không ai nói về retention; đây là must-prove constraint có hệ quả compliance.",
      "Mục nào là undocumented assumption? Dừng video và chọn nhé. Đáp án là mục bốn. Mục một truy về câu chúng tôi tự gửi, mục hai về câu cảm giác instant, mục ba về câu cần người sign off. Không ai nói gì về thời hạn retention. Mà retention trong customer-data workflow là must-prove constraint có hệ quả compliance. Cách đúng: hỏi thẳng câu retention trong nhóm must-prove rồi ghi câu trả lời, hoặc gắn nhãn mục bốn là assumption, kèm owner để xác nhận."),
    outro(["Requirement nào", "của bạn là", "assumption trá hình?"], "Comment nhé 👇", "Trong tài liệu requirement của bạn, có mục nào thực ra là assumption trá hình không? Comment nhé."),
  ], { screen: EX }),
];
