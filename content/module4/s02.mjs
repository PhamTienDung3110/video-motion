// Module 4 · Section 03 — Present tradeoffs stakeholders can act on; demo design
// Rule: technical terms stay in English (screen + narration); TTS reads them in English.
import { cards, chat, check, compare, flow, hook, item, outro, quiz, quote, setSeries, slides, video } from "../lib.mjs";

setSeries("M4");
const TR = "m4-present-tradeoff-stakeholders-act";
const WO = "m4-watch-out-approval-not-informed-choice";
const EX = "m4-recommend-the-option";

export default [
  video("03.1", "Trình bày tradeoff: 4 câu hỏi", [
    hook("Tradeoff", ["Đừng tự giải", "tradeoff trước.", "Hãy giúp họ quyết"], ["Hãy giúp họ quyết"],
      "Nhiệm vụ của bạn không phải là tự giải quyết tradeoff trước cuộc họp, mà là giúp stakeholder đưa ra một informed choice, một lựa chọn có đầy đủ thông tin.", "bulb", "blue"),
    item(1, 4, "4 câu hỏi cho mỗi phương án", "What do we gain?", "Chi phí, độ phức tạp, trải nghiệm hay khả năng scale được cải thiện ở đâu.",
      "Mọi quyết định thiết kế có ý nghĩa đều kèm một tradeoff. Câu hỏi một: chúng ta được gì? Chi phí thấp hơn, đơn giản hơn, hay trải nghiệm tốt hơn.", "star", "green"),
    item(2, 4, "4 câu hỏi cho mỗi phương án", "What do we give up?", "Latency, risk, compliance burden hay công sức ban đầu tăng lên.",
      "Câu hỏi hai: chúng ta mất gì? Có thể là latency, risk, compliance burden, hoặc nhiều công sức ban đầu hơn.", "ban", "amber"),
    item(3, 4, "4 câu hỏi cho mỗi phương án", "What if we reverse it later?", "Câu hầu hết mọi người bỏ qua — và thường là câu làm đổi cục diện cuộc họp.",
      "Câu hỏi ba: nếu chọn phương án này bây giờ rồi sau phải đảo ngược thì sao? Đây là câu hầu hết mọi người bỏ qua, và thường là câu làm đổi cục diện. Nó chuyển cuộc thảo luận từ đáp án kỹ thuật nào tốt hơn sang lựa chọn kinh doanh nào tốt hơn.", "alert", "red"),
    item(4, 4, "4 câu hỏi cho mỗi phương án", "Compliance posture?", "Trong regulated environment: lựa chọn này ảnh hưởng thế nào tới tư thế tuân thủ.",
      "Câu hỏi bốn, trong regulated environment: lựa chọn này tác động thế nào tới compliance posture của chúng ta.", "grad", "purple"),
    compare("Đóng khung quyết định", ["Verdict", "Chỉ đưa kết luận: trông rõ ràng nhưng mong manh"], ["Package", "Options đã cân nhắc + criteria + recommendation + risks còn lại"],
      "Nếu chỉ trình bày kết luận, quyết định trông rõ ràng nhưng rất mong manh. Hãy trình bày một package: các option bạn đã cân nhắc, criteria dùng để so, recommendation của bạn, và các risk vẫn còn. Stakeholder không tiếp nhận kiến trúc của bạn, họ chấp nhận một quyết định mà họ phải bảo vệ trước ban lãnh đạo của chính mình.", "green"),
    outro(["Lần gần nhất", "bạn có nói", "reversal cost không?"], "Comment có / không 👇", "Lần trình bày tradeoff gần nhất, bạn có nói về reversal cost không? Comment nhé."),
  ], { screen: TR }),

  video("03.2", "Tradeoff translation map", [
    hook("Translation map", ["Từ ngôn ngữ", "kiến trúc", "sang ngôn ngữ quyết định"], ["ngôn ngữ quyết định"],
      "Technical precision là điều kiện cần, nhưng chưa đủ. Lãnh đạo không ra quyết định bằng từ vựng như logging depth hay retrieval pattern. Tradeoff translation map giúp chuyển sang ngôn ngữ họ dùng.", "palette", "purple"),
    slides("Larger context window vs retrieval over chunks", [
      ["Gain", "Thiết kế ban đầu đơn giản, toàn bộ tài liệu trong tầm nhìn.", "star"],
      ["Give up", "Chi phí mỗi call cao, phản hồi chậm hơn khi volume tăng — đánh giá prompt caching trước.", "bpm"],
      ["Reversal cost", "Làm lại kiến trúc sau khi chi phí tăng vọt, cộng tổn hại uy tín.", "alert"],
    ], "Dòng một: larger context window mỗi call, so với retrieval over chunks. Được: thiết kế ban đầu đơn giản, toàn bộ tài liệu nằm trong tầm nhìn. Mất: chi phí mỗi call cao hơn và chậm hơn khi production volume tăng. Prompt caching có thể thu hồi phần lớn chi phí input cho nội dung tĩnh như tài liệu chính sách, nên hãy đánh giá caching trước khi coi chi phí mỗi call là cố định. Reversal cost: làm lại kiến trúc sau khi chi phí tăng vọt, cộng tổn hại uy tín khi phải giải trình.", "purple"),
    slides("Hai dòng nữa", [
      ["Bớt logging lấy latency", "Nhanh hơn, nhưng giảm visibility; với regulated workload là compliance gap cần remediation.", "eye"],
      ["Single route vs multi-platform", "Đơn giản, một authentication và logging profile; nhưng có thể chặn production cutover khi phát sinh data residency.", "pin"],
    ], "Dòng hai: đánh đổi logging detail lấy latency thấp hơn. Được phản hồi nhanh hơn, mất visibility về từng lượt tương tác. Với regulated workload, đó là compliance gap tiềm tàng phải remediation. Dòng ba: một single delivery route so với multi-platform. Được độ phức tạp thấp và một authentication cùng logging profile nhất quán. Mất sự linh hoạt cho nhu cầu regional, compliance hay procurement. Reversal cost: production cutover bị trì hoãn hoặc chặn nếu một yêu cầu data residency phát sinh muộn.", "blue"),
    check("Description khi nói với stakeholder", "3 quy tắc", [
      "Mở đầu bằng business outcome",
      "Nêu limit một cách trung thực",
      "Dự liệu nhu cầu peer-proof",
    ], "Description là một trong bốn năng lực AI Fluency: cho người nghe đúng thứ họ cần, bằng thuật ngữ họ hiểu. Với stakeholder, nghĩa là: mở đầu bằng business outcome, nêu limit một cách trung thực, và dự liệu nhu cầu peer-proof, tức bằng chứng từ tổ chức tương tự.", "green"),
    outro(["Dòng nào", "trong map", "bạn hay gặp?"], "Comment nhé 👇", "Trong ba dòng của translation map, dòng nào bạn hay gặp trong dự án thật nhất? Comment nhé."),
  ], { screen: TR }),

  video("03.3", "Demo design: capability vs scenario", [
    hook("Partner Track", ["Discovery tốt.", "Demo yếu.", "Mất niềm tin"], ["Mất niềm tin"],
      "Phần này thuộc Partner Track, không nằm trong phạm vi thi Architect, nhưng rất hữu ích. Hình dung buổi discovery rất tốt, rồi phần demo trình diễn một loạt tính năng bóng bẩy nhưng chung chung. Người mua lịch sự nói: khá thú vị, nhưng chưa phải thứ chúng tôi hình dung.", "monitor", "amber"),
    compare("Hai loại demo", ["Capabilities demo", "Hệ thống làm được gì? — tạo hứng thú"], ["Scenario-specific demo", "Làm được gì với bài toán, workflow và constraint của TÔI? — tạo tin tưởng"],
      "Capabilities demo trả lời: hệ thống này làm được gì. Scenario-specific demo trả lời: nó làm được gì với bài toán, workflow và constraint của tôi. The first creates interest, only the second creates confidence. Loại đầu tạo hứng thú, chỉ loại thứ hai tạo niềm tin.", "green"),
    item(1, 4, "4 quyết định trước khi dựng demo", "Scenario selection", "Một workflow người mua nhận ra ngay: data shape quen thuộc, bước phê duyệt, edge case.",
      "Bốn quyết định trước khi dựng bất kỳ màn hình nào. Một, scenario selection: chọn một workflow người mua nhận ra ngay từ vận hành của họ, có data shape quen thuộc, bước phê duyệt và edge case. Sự quen thuộc thuyết phục hơn màn trình diễn bóng bẩy.", "pin", "blue"),
    item(2, 4, "4 quyết định trước khi dựng demo", "Limit placement", "Chủ động gọi tên một hai limit như scope boundary có chủ đích.",
      "Hai, limit placement: quyết định trước một hai giới hạn sẽ chỉ rõ, và đóng khung chúng như scope boundary có chủ đích. Người mua tự phát hiện giới hạn giữa buổi thì niềm tin sụt; bạn chủ động gọi tên thì đó là kỷ luật và trung thực.", "ban", "red"),
    item(3, 4, "4 quyết định trước khi dựng demo", "Sales team collaboration", "Cùng sales định hình narrative trước khi xây.",
      "Ba, phối hợp với sales team để định hình narrative. Họ biết người mua đã nói gì, bạn biết hệ thống làm được gì trong điều kiện production. Thiếu sales, demo trả lời câu không ai hỏi. Thiếu architect, demo dễ overpromise.", "comment", "purple"),
    item(4, 4, "4 quyết định trước khi dựng demo", "Data preparation", "Dữ liệu giống của người mua về cấu trúc và volume; regulated thì anonymized.",
      "Bốn, data preparation: dùng dữ liệu giống của người mua về cấu trúc và volume. Với người mua thuộc ngành quản lý chặt, dùng anonymized data nhưng giữ đúng constraint cấu trúc. Khi dữ liệu trông giống hệt của họ, demo tự thuyết phục.", "doc", "green"),
    outro(["Demo gần nhất", "của bạn là", "loại nào?"], "Comment nhé 👇", "Demo gần nhất của bạn là capabilities demo hay scenario-specific demo? Comment nhé."),
  ], { screen: TR }),

  video("03.4", "Limit placement, joint scoping & objections", [
    hook("Gọi tên điểm yếu", ["\"Hệ thống này", "kém ở", "điểm nào?\""], ["điểm nào?\""],
      "Hãy tưởng tượng người mua hỏi: hệ thống này xử lý kém ở điểm nào? Trả lời mơ hồ thì niềm tin tụt ngay. Trả lời rõ và có phạm vi, người mua thấy kỷ luật chứ không thấy phòng thủ.", "alert", "red"),
    check("Chuẩn bị một limit", "Tự hỏi trước buổi demo", [
      "What is the limit?",
      "Why does it exist?",
      "Điều gì xảy ra nếu use case cần vượt qua nó?",
    ], "Chuẩn bị bằng ba câu: giới hạn đó là gì, vì sao nó tồn tại, và chuyện gì xảy ra nếu use case cần vượt qua nó. Trong healthcare, financial services và public sector, a clear boundary often signals rigor, while a deflection signals risk.", "amber"),
    cards("Mang gì vào joint scoping", [
      ["doc", "Requirements & constraints", "Kết quả discovery: use case, workflow, data condition", "blue"],
      ["frame", "Candidate architecture", "Pattern ứng viên kèm tradeoff", "purple"],
      ["comment", "Open questions", "Danh sách ngắn câu cần chuyên gia sâu", "green"],
    ], "Joint scoping với đội Applied AI cũng thuộc Partner Track. Buổi scoping tốt không phải nơi tìm hiểu điều cơ bản lần đầu, mà để tinh chỉnh lựa chọn và kiểm chứng assumption. Hãy mang ba thứ: tài liệu requirement và constraint từ discovery, candidate architecture kèm tradeoff, và danh sách ngắn các câu hỏi mở cần chuyên gia."),
    slides("3 nhóm technical objection", [
      ["Capability", "Hệ thống có làm được việc đó không?", "robot"],
      ["Governance & compliance", "Có đáng tin, kiểm soát và audit được không?", "grad"],
      ["Design-choice", "Sao chọn cách này? — giải thích tradeoff + cái giá của phương án thay thế.", "bulb"],
    ], "Technical objection thường rơi vào ba nhóm. Capability: hệ thống có làm được không. Governance và compliance: có đáng tin, kiểm soát và audit được không. Design-choice: vì sao chọn cách này. Với nhóm cuối, hãy giải thích tradeoff và cái giá của phương án thay thế, dùng đúng translation structure như lúc trình bày tradeoff ban đầu.", "blue"),
    outro(["Objection nào", "bạn hay", "gặp nhất?"], "Comment nhé 👇", "Trong ba nhóm objection, bạn hay gặp nhóm nào nhất? Comment nhé."),
  ], { screen: TR }),

  video("03.5", "Watch-out: duyệt nhưng không phải informed choice", [
    hook("Watch-out", ["Cả phòng", "gật đầu.", "Đó là cái bẫy"], ["Đó là cái bẫy"],
      "Stakeholder gật đầu cuối buổi trình bày tradeoff, trông như đã hiểu trọn vẹn. Bài trình bày đầy đủ, chính xác, cả phòng thấy đồng thuận. Chính cảm giác đó là cái bẫy.", "alert", "red"),
    chat("Pre-production review", [
      ["me", "Đề xuất larger context window, giữ toàn bộ tài liệu chính sách trong mọi call."],
      ["them", "Cost per call thế nào?"],
      ["me", "Khoảng 4 cent mỗi lượt. Prompt caching có thể kéo phần input tĩnh xuống."],
      ["them", "Ổn, duyệt. Giữ cho đơn giản."],
    ], "Architect đề xuất larger context window để tài liệu chính sách luôn nằm trong mọi call, tránh dựng retrieval layer. CTO hỏi: cost per call thế nào? Architect trả lời chính xác: khoảng bốn cent mỗi lượt, và prompt caching có thể kéo phần input tĩnh xuống. CTO: ổn, duyệt, cứ giữ cho đơn giản.", "red"),
    quote("Tôi phê duyệt một hướng đi, chứ không phải một con số.", "CTO", "sáu tuần sau, nhìn hoá đơn production",
      "Sáu tuần sau, hoá đơn production về. CTO viết: I approved a direction, not a number. Không ai nói bốn cent nhân với volume của chúng ta là một khoản chi hàng tháng năm chữ số. Nếu tài liệu là tĩnh, sao không bật caching? Và nếu đã xây quanh full-context, chi phí unwinding là bao nhiêu?", "amber"),
    compare("Vấn đề cốt lõi", ["Gain + per-call cost", "Trả lời đúng câu được hỏi"], ["Gain + give up + reversal cost", "Nói rõ chuyện gì xảy ra khi gặp production volume và phải đảo ngược"],
      "Bài trình bày đã nói gain là sự đơn giản, và trả lời đúng chi phí mỗi call. Cái nó chưa bao giờ nói là reversal cost: chuyện gì xảy ra khi lựa chọn này gặp production volume, và phải đảo ngược sau khi hệ thống đã xây quanh nó. Thêm nữa, caching chỉ được nhắc, không thực sự bật. Stakeholder duyệt mà không hiểu reversal cost thì chưa phải informed choice. Luôn gọi tên đủ ba yếu tố, nhất là khi thiết kế trông đơn giản.", "green"),
    outro(["Bạn từng gặp", "false alignment", "chưa?"], "Kể nhé 👇", "Bạn đã từng gặp false alignment, tức duyệt trong phòng họp rồi rút lại sau, chưa? Kể nhé."),
  ], { screen: WO }),

  video("03.6", "Bài tập: đề xuất phương án", [
    hook("Thử ngay", ["3 phương án.", "1 đúng,", "1 thiếu một vế"], ["1 thiếu một vế"],
      "Thử ngay. Một công ty bảo hiểm cỡ trung muốn Claude soạn adjuster response cho câu hỏi của người mua bảo hiểm. Quy trình chịu quy định cấp bang kèm audit-trail obligation. Volume cao và ổn định.", "eye", "amber"),
    slides("Ba phương án", [
      ["A", "Workflow pattern + per-interaction logging. Gain: full audit trail, quality gate. Give up: chút latency. Reversal: nhỏ.", "doc"],
      ["B", "Workflow pattern bỏ logging lấy lower latency. Gain: nhanh hơn. Give up: per-interaction audit detail.", "bpm"],
      ["C", "Single augmented call, không logging, không human gate — rẻ nhất.", "ban"],
    ], "Phương án A: workflow pattern có per-interaction logging. Gain: full audit trail và quality gate trước khi gửi. Give up: một chút latency do logging. Reversal: nhỏ, logging tinh chỉnh được mà không thiết kế lại. Phương án B: workflow pattern bỏ logging để lấy latency thấp hơn. Gain: phản hồi nhanh hơn. Give up: audit detail theo từng lượt. Phương án C: một single augmented call, không logging, không human gate, chọn vì rẻ nhất.", "blue"),
    quiz("Phần 1", "Nên đề xuất phương án nào cho quy trình bảo hiểm có audit-trail obligation?", [
      "A — per-interaction logging, full audit trail",
      "B — bỏ logging lấy lower latency",
      "C — không logging, không human gate",
    ], 0, "C vi phạm trực tiếp audit-trail; B mất audit detail.",
      "Nên đề xuất phương án nào? Dừng video và chọn nhé. Đáp án là A. Phương án C vi phạm trực tiếp constraint audit trail và chất lượng. Phương án B làm mất audit detail theo từng lượt, mà đó là thứ quy trình bắt buộc phải có."),
    quiz("Phần 2", "Phần trình bày phương án B thiếu yếu tố nào?", [
      "Điều B đạt được",
      "Điều B từ bỏ",
      "Reversal cost — cái giá khôi phục logging khi thiết kế đã dựa vào latency thấp",
    ], 2, "B chỉ nêu gain và give up; vế đảo ngược vắng mặt.",
      "Phần trình bày phương án B thiếu yếu tố nào? Dừng video và chọn nhé. Đáp án là reversal cost: cái giá để khôi phục logging sau khi thiết kế đã phụ thuộc vào mức latency thấp đó. B chỉ nêu gain và give up. Trong audit-trail workflow, đây chính là thứ người thẩm định sẽ hỏi đầu tiên."),
    outro(["Bạn có", "chọn đúng", "cả hai phần?"], "Comment A–C 👇", "Bạn có chọn đúng cả hai phần không? Comment đáp án của bạn nhé."),
  ], { screen: EX }),
];
