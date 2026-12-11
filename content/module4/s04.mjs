// Module 4 · Section 05 — Documentation for handoff and audit
// Rule: technical terms stay in English (screen + narration); TTS reads them in English.
import { cards, check, compare, flow, hook, item, outro, quiz, quote, setSeries, slides, tier, video } from "../lib.mjs";

setSeries("M4");
const DO = "m4-documentation-for-handoff-and-audit";
const WO = "m4-watch-out-rationale-lived-in-architects-head";
const EX = "m4-place-the-documentation-artifacts";

export default [
  video("05.1", "Documentation phục vụ 3 người đọc", [
    hook("Documentation", ["Feedback loop", "giữ hệ thống khoẻ.", "Tài liệu giữ nó sau khi bạn đi"], ["sau khi bạn đi"],
      "Feedback loop giữ hệ thống khoẻ trong lúc bạn vận hành nó. Documentation mới là thứ giữ hệ thống chạy trơn tru sau khi bạn rời đi.", "doc", "purple"),
    cards("3 nhóm người đọc", [
      ["wrench", "Handoff recipient", "Kỹ sư tiếp quản thứ họ chưa từng xây", "blue"],
      ["grad", "Compliance reviewer", "Tìm bằng chứng control đang chạy, có owner", "amber"],
      ["bookmark", "Returning architect", "Chính bạn, nhiều tháng sau", "green"],
    ], "Tài liệu kiến trúc phục vụ ba nhóm người đọc. Handoff recipient, kỹ sư tiếp quản một bản triển khai họ chưa từng tham gia xây. Compliance reviewer, đến sau và tìm bằng chứng một control cụ thể đang chạy và có người chịu trách nhiệm. Và returning architect, có khi chính là bạn, quay lại nhiều tháng sau. Chỉ phục vụ một nhóm là chưa đầy đủ."),
    item(1, 3, "Mỗi người đọc cần gì", "Handoff recipient: rejected alternatives", "Quyết định + phương án bị loại + lý do loại. Thiếu chúng, người kế nhiệm đảo ngược quyết định đúng vì lý do sai.",
      "Với handoff recipient, tài liệu phải ghi quyết định đã đưa ra, các rejected alternatives và lý do loại từng cái. Thiếu phương án bị loại, người không có mặt trong phòng sẽ đảo ngược một quyết định đúng vì lý do sai, hoặc bảo vệ một quyết định sai vì không biết nó giải quyết tradeoff nào.", "wrench", "blue"),
    item(2, 3, "Mỗi người đọc cần gì", "Compliance reviewer: evidence, không phải assertion", "Obligation → technical control → owner → evidence artifact.",
      "Với compliance reviewer, evidence quan trọng hơn assertion. Tài liệu phải chứa từng regulatory obligation, technical control đáp ứng nó, owner của control, và evidence artifact chứng minh control đang thật sự chạy. Đó chính là control register.", "grad", "amber"),
    item(3, 3, "Mỗi người đọc cần gì", "Returning architect: tự tra cứu được", "Quyết định có ngày; assumption gắn nhãn assumption; open item có owner.",
      "Với returning architect, tài liệu phải tự đứng vững, không cần họp tóm tắt lại. Quyết định có ghi ngày. Assumptions are explicitly labeled as assumptions rather than embedded as facts. Các open item có owner.", "bookmark", "green"),
    outro(["Tài liệu của bạn", "đang phục vụ", "mấy người đọc?"], "Comment 1–3 👇", "Tài liệu dự án hiện tại của bạn đang phục vụ được mấy trong ba nhóm người đọc? Comment nhé."),
  ], { screen: DO }),

  video("05.2", "Documentation completeness checklist", [
    hook("Phép thử", ["Người không", "có mặt trong phòng", "sửa an toàn được không?"], ["sửa an toàn được không?"],
      "Phép thử độ đầy đủ: một architect có năng lực nhưng không có mặt trong phòng, đọc xong tài liệu, có thực hiện được một thay đổi an toàn không?", "eye", "blue"),
    tier("6 trường và người đọc chính", ["Handoff", "Handoff + returning", "Compliance", "Cả ba"], [
      ["Decision, kèm ngày chốt", "Cả ba"],
      ["Rejected alternatives", "Handoff"],
      ["Tradeoff named: gains, costs, reversal", "Handoff + returning"],
      ["Owner", "Compliance"],
      ["Evidence artifact", "Compliance"],
      ["Audit-ready status", "Compliance"],
    ], "Sáu trường trong completeness checklist. Decision, kèm ngày chốt: phục vụ cả ba người đọc. Rejected alternatives: handoff recipient. Tradeoff named, gồm gains, costs và reversal: handoff recipient và returning architect. Owner: compliance reviewer, và cả handoff recipient. Evidence artifact, thứ chứng minh control đang thật sự chạy: compliance reviewer. Audit-ready status, bằng chứng đã cập nhật và đủ điều kiện thẩm định chưa: compliance reviewer.", "purple"),
    compare("Kỷ luật cốt lõi", ["Ghi CÁI GÌ", "Sơ đồ, danh sách component — đủ với người trong cuộc"], ["Ghi TẠI SAO", "Rationale + assumption gắn nhãn assumption"],
      "Kỷ luật ở đây là ghi lại tại sao, không chỉ cái gì, và gắn nhãn assumption đúng là assumption. Điều này rất dễ bỏ qua vì mạch lập luận nghe hiển nhiên với chính người đã trải qua. Viết rationale lúc thiết kế tốn thời gian, nhưng tái dựng nó từ chuỗi email về sau thì đắt hơn nhiều.", "green"),
    quote("Người kế nhiệm đảo ngược một load-bearing decision vì rationale chưa từng được viết ra.", "Thất bại đắt giá", "vô tình mở lại vi phạm đã được giải quyết",
      "Thất bại đắt giá nhất là a successor who reverses a load-bearing decision because the rationale was never documented. Họ vô tình đưa trở lại một vi phạm constraint mà thiết kế ban đầu đã giải quyết.", "red"),
    outro(["Trường nào", "bạn hay", "bỏ trống?"], "Comment nhé 👇", "Trong sáu trường này, trường nào tài liệu của bạn hay bỏ trống nhất? Comment nhé."),
  ], { screen: DO }),

  video("05.3", "Watch-out: rationale chỉ nằm trong đầu architect", [
    hook("Watch-out", ["Đã thuộc lòng", "thì viết ra", "làm gì?"], ["làm gì?"],
      "Architect có mặt ở mọi quyết định nắm hết lập luận phía sau. Viết ra có vẻ thừa khi bạn đã thuộc lòng, và luôn có việc gấp hơn. That is exactly how the rationale leaves with the person.", "alert", "red"),
    flow("Postmortem: dịch vụ tài chính", [
      ["Launch", "Context strategy có chủ đích giữ dữ liệu in-region. Tài liệu: một sơ đồ"],
      ["Handoff", "Architect rời đi tuần 12. Chỉ có sơ đồ, không rejected alternative, không rationale"],
      ["Change", "Người thay thế gặp vấn đề hiệu năng, đổi context strategy"],
      ["Failure", "Mẫu xử lý dữ liệu mới phá vỡ data-residency rule"],
    ], "Một dự án dịch vụ tài chính cỡ trung. Lúc launch, architect thiết kế một context strategy có chủ đích để giữ dữ liệu quản lý chặt ở in-region. Tài liệu chỉ có một sơ đồ kiến trúc. Tuần mười hai, architect rời đi, không buổi thiết kế nào được ghi lại. Người thay thế gặp sự cố hiệu năng và đổi context strategy để sửa. Kết quả: một mẫu xử lý dữ liệu phá vỡ data-residency rule. Lý do thiết kế cũ tránh mẫu đó chỉ tồn tại trong đầu người đã đi."),
    compare("Sơ đồ nói gì?", ["What the system is", "Hệ thống LÀ gì — người thay thế vẫn hành động hợp lý"], ["Why it was that way", "Lựa chọn cũ là load-bearing cho compliance"],
      "Người thay thế hoàn toàn có năng lực và hành động hợp lý với thông tin họ có. The diagram told them what the system was, not why it was that way. Context strategy cũ là lựa chọn load-bearing cho data residency. Một thiết kế thiếu rationale là một thiết kế không thể thay đổi an toàn. Ghi lại quyết định, phương án bị loại và tradeoff đã giải quyết. Không viết ra, nó rời đi cùng bạn.", "green"),
    outro(["Quyết định nào", "chỉ có trong đầu", "bạn lúc này?"], "Comment nhé 👇", "Có quyết định quan trọng nào trong dự án hiện tại mà lý do chỉ nằm trong đầu bạn không? Comment nhé."),
  ], { screen: WO }),

  video("05.4", "Bài tập: đặt documentation artifact", [
    hook("Thử ngay", ["2 trục.", "4 ô.", "6 artifact"], ["6 artifact"],
      "Thử ngay. Một trục chạy từ phục vụ handoff recipient tới phục vụ compliance reviewer. Trục kia chạy từ documents intention, ý định thiết kế, tới documents evidence, bằng chứng. Đặt sáu artifact vào bốn ô. Dừng video và tự đặt trước nhé.", "frame", "amber"),
    check("Hai câu hỏi cho mỗi thẻ", "Trước khi đặt", [
      "Ai dựa vào nó nhiều nhất: handoff recipient hay compliance reviewer?",
      "Nó thể hiện điều định xây (intention) hay chứng minh điều đã làm (evidence)?",
    ], "Với mỗi thẻ, hỏi hai câu. Ai dựa vào nó nhiều nhất, handoff recipient hay compliance reviewer? Và nó thể hiện điều bạn định xây, tức intention, hay chứng minh điều bạn đã làm, tức evidence?", "blue"),
    tier("Đáp án", ["Handoff · Intention", "Compliance · Intention", "Handoff · Evidence", "Compliance · Evidence"], [
      ["Architecture diagram", "Handoff · Intention"],
      ["Decision log with rationale", "Handoff · Intention"],
      ["Assumption register", "Compliance · Intention"],
      ["Deployment runbook", "Handoff · Evidence"],
      ["Control register with evidence links", "Compliance · Evidence"],
      ["Test-result summary", "Compliance · Evidence"],
    ], "Đáp án. Architecture diagram và decision log with rationale: handoff, intention. Assumption register: compliance, intention. Deployment runbook: handoff, evidence. Control register with evidence links và test-result summary: compliance, evidence.", "amber"),
    quiz("Kiểm tra nhanh", "Vì sao rejected alternatives quan trọng với người nhận bàn giao?", [
      "Vì chúng làm tài liệu dày hơn cho auditor",
      "Thiếu chúng, người kế nhiệm có thể đảo ngược quyết định đúng vì lý do sai",
      "Vì chúng thay thế được control register",
    ], 1, "Rejected alternatives cho biết quyết định giải quyết tradeoff nào.",
      "Vì sao rejected alternatives quan trọng với người nhận bàn giao? Dừng video và chọn nhé. Đáp án là phương án hai. Thiếu phương án bị loại và lý do loại, người kế nhiệm có thể đảo ngược quyết định đúng vì lý do sai, hoặc bảo vệ quyết định sai vì không biết nó giải quyết tradeoff nào."),
    outro(["Bạn đặt đúng", "mấy trên", "sáu thẻ?"], "Comment điểm 👇", "Bạn đặt đúng mấy trên sáu artifact? Comment điểm nhé."),
  ], { screen: EX }),
];
