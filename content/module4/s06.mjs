// Module 4 · Section 07 — Cumulative exercise, glossary, recap
// Rule: technical terms stay in English (screen + narration); TTS reads them in English.
import { cards, check, compare, flow, hook, outro, quiz, recap, setSeries, slides, video } from "../lib.mjs";

setSeries("M4");
const CU = "m4-cumulative-regulated-multi-platform-deployment";
const GL = "m4-glossary";
const RC = "m4-recap";

export default [
  video("07.1", "Tổng hợp: mạng lưới y tế đa nền tảng — đề bài", [
    hook("Bài tập tổng hợp", ["2 bang.", "2 cloud.", "7 quyết định"], ["7 quyết định"],
      "Bài tập tổng hợp của Module 4. Một mạng lưới y tế khu vực có health-privacy obligation đang triển khai clinical documentation assistant trên hai nền tảng cloud. Architect ban đầu sắp bàn giao, còn CFO đang đòi bằng chứng giá trị kinh doanh.", "grad", "purple"),
    slides("Đề bài", [
      ["Quy trình", "Điều dưỡng dictation; trợ lý soạn structured clinical note.", "mic"],
      ["Cổng bắt buộc", "Licensed clinician duyệt mọi note trước khi vào hồ sơ.", "eye"],
      ["Nghĩa vụ", "Health-privacy + audit trail + data residency, xuyên hai bang.", "grad"],
      ["Bối cảnh", "Đối tác chuẩn hoá trên AWS; tuần thứ tư sau ra mắt.", "pin"],
    ], "Đề bài. Mạng lưới vận hành xuyên hai bang. Điều dưỡng dictation tương tác với bệnh nhân, trợ lý soạn structured clinical note. Một licensed clinician phải duyệt mọi note trước khi vào hồ sơ. Bản triển khai mang health-privacy obligation, kèm audit trail và data residency. Đối tác chuẩn hoá trên AWS, và hiện là tuần thứ tư sau ra mắt.", "blue"),
    flow("Quyết định 1–4", [
      ["1 · Discovery", "Must-prove constraint lớn nhất"],
      ["2 · Tradeoff", "Cắt logging lấy latency — đủ 3 yếu tố"],
      ["3 · Feedback loop", "Dòng governance cho audit theo lịch"],
      ["4 · Documentation", "Decision row chịu lực + rejected alternative"],
    ], "Bảy quyết định đi đúng vòng đời. Một, discovery: must-prove constraint nào định hình kiến trúc nhiều nhất. Hai, tradeoff: cắt logging lấy latency, đóng khung đủ ba yếu tố. Ba, feedback loop: một dòng governance table cho đợt audit theo lịch. Bốn, documentation: decision row nào chịu lực, đi kèm rejected alternative nào."),
    flow("Quyết định 5–7", [
      ["5 · Entry point", "Primary và secondary"],
      ["6 · Outcome document", "Before/after + auditable control"],
      ["7 · Phase gate", "Cổng đã thoả chưa?"],
    ], "Năm, entry point chính và phụ. Sáu, outcome document: before và after cùng auditable control. Bảy, phase gate đã thoả chưa. Dừng video, tự trả lời trước khi xem đáp án mẫu."),
    outro(["Bạn đã có", "đủ 7 câu trả lời", "chưa?"], "Comment nhé 👇", "Dừng lại và viết bảy câu trả lời của bạn trước. Video tiếp theo là đáp án mẫu. Comment quyết định bạn thấy khó nhất nhé."),
  ], { screen: CU }),

  video("07.2", "Đáp án mẫu: discovery → feedback loop", [
    hook("Đáp án mẫu · 1–4", ["Constraint,", "tradeoff, loop,", "decision log"], ["decision log"],
      "Đáp án mẫu cho bốn quyết định đầu tiên.", "bulb", "green"),
    compare("1 · Discovery", ["Latency là constraint lớn nhất", "Tối ưu tốc độ trước, tính compliance sau"], ["Must-prove: health-privacy + audit trail", "Mỗi note do model tạo, đã được clinician duyệt, có auditable record truy về đúng lượt tương tác"],
      "Quyết định một. Must-prove constraint là health-privacy obligation kèm audit trail. Dòng requirement: mọi note do model tạo và đã được licensed clinician review phải có một auditable record, truy về đúng lượt tương tác. Assumption cần ghi: xác nhận phạm vi với compliance trước khi thiết kế.", "green"),
    slides("2 · Tradeoff: cắt logging lấy latency", [
      ["Gain", "Phản hồi nhanh hơn, workflow của clinician mượt hơn.", "star"],
      ["Give up", "Per-interaction audit detail mà nghĩa vụ bắt buộc.", "ban"],
      ["Reversal cost", "Thiết kế lại interaction layer; mọi khoảng trống là compliance exposure phải công bố và khắc phục.", "alert"],
    ], "Quyết định hai. Gain: phản hồi nhanh hơn, workflow của clinician mượt hơn. Give up: per-interaction audit detail, thứ nghĩa vụ bắt buộc phải có. Reversal cost: khi hệ thống đã xây quanh mức latency đó, khôi phục logging đòi thiết kế lại interaction layer, và mọi khoảng trống thời gian là compliance exposure phải disclosed and remediated.", "amber"),
    flow("3 · Một dòng governance table", [
      ["Signal", "Periodic output audit theo chuẩn tài liệu health-privacy"],
      ["Trigger", "Theo lịch hàng quý — chạy bất kể eval score hay error rate"],
      ["Owner", "Compliance lead"],
      ["Action", "Stakeholder review + hồ sơ audit nộp compliance officer"],
    ], "Quyết định ba. Signal: periodic output audit theo chuẩn tài liệu health-privacy. Trigger: theo lịch hàng quý, fires regardless of eval scores or error rates. Owner: compliance lead. Action: review cùng stakeholder, kèm hồ sơ audit nộp cho compliance officer."),
    compare("4 · Decision row chịu lực", ["Global Bedrock endpoint", "Rejected alternative: cấu hình đơn giản hơn"], ["Explicit in-region execution qua Bedrock", "Tradeoff: setup đơn giản vs data-residency compliance"],
      "Quyết định bốn. Decision row: context strategy là explicit in-region execution qua Bedrock, không dùng global endpoint. Rejected alternative: global Bedrock endpoint cho cấu hình đơn giản hơn. Nếu thiếu dòng này, người kế nhiệm gặp sự cố hiệu năng sẽ quay về cấu hình global và làm vỡ data residency, giống hệt postmortem dịch vụ tài chính.", "green"),
    outro(["Bạn trả lời", "đúng mấy", "trên bốn?"], "Comment điểm 👇", "Bốn quyết định đầu, bạn trả lời khớp đáp án mẫu được mấy câu? Comment nhé."),
  ], { screen: CU }),

  video("07.3", "Đáp án mẫu: entry point → phase gate", [
    hook("Đáp án mẫu · 5–7", ["Route,", "outcome,", "gate"], ["gate"],
      "Đáp án mẫu cho ba quyết định cuối.", "bulb", "green"),
    cards("5 · Entry point", [
      ["grad", "Primary: AWS Bedrock", "Explicit in-region execution; kiểm chứng HIPAA BAA", "blue"],
      ["spark", "Secondary: Direct API", "Back-end không regulated, cần tính năng mới", "purple"],
      ["wrench", "Configuration step", "Đặt region parameter tường minh trong Bedrock client", "amber"],
    ], "Quyết định năm. Primary: AWS Bedrock, cấu hình explicit in-region execution, vì đối tác chuẩn hoá trên AWS và data residency chi phối. Kiểm chứng HIPAA BAA hoặc yêu cầu data sovereignty được cấu hình đó đáp ứng. Secondary: direct API cho tác vụ back-end không regulated, nơi tính năng mới quan trọng. Bước cấu hình: set the region parameter explicitly in the Bedrock client, đừng dựa vào default endpoint resolution."),
    check("6 · Outcome document", "Ba thành phần", [
      "Before: thời gian trung bình từ dictation tới note được clinician duyệt",
      "After: cùng metric, cùng định nghĩa đo",
      "Auditable control: clinician-authorization log có timestamp",
    ], "Quyết định sáu. Before metric: thời gian trung bình từ lúc điều dưỡng dictation tới khi note được clinician duyệt, đo baseline trước triển khai. After metric: đúng chỉ số đó, cùng định nghĩa đo. Auditable control: clinician-authorization log, mỗi note có bản ghi phê duyệt gắn timestamp, nối clinician, note và lượt tương tác.", "green"),
    quiz("7 · Phase gate", "Ở tuần thứ tư, outcome document đã đủ làm cổng cho quyết định mở rộng của CFO chưa?", [
      "Rồi, bốn tuần dữ liệu latency và volume là đủ",
      "Chưa: after metric cần đủ thời gian chạy; chỉ định owner, xác nhận log, hẹn mốc",
      "Rồi, vì Bedrock đã cấu hình in-region",
    ], 1, "The gate is not yet satisfied at week four.",
      "Quyết định bảy. Outcome document đã đủ làm cổng cho quyết định mở rộng chưa? Dừng video và chọn nhé. Đáp án là chưa. Before metric đã có từ baseline, nhưng after metric cần đủ thời gian chạy thật sau triển khai. Hành động đúng: chỉ định measurement owner, xác nhận control đang ghi log đúng, và lên lịch hoàn thiện ở một mốc sau ra mắt."),
    outro(["Bạn có", "trả lời \"chưa\"", "ở câu bảy?"], "Comment nhé 👇", "Ở câu bảy, bạn có trả lời là chưa không? Comment nhé."),
  ], { screen: CU }),

  video("07.4", "Thuật ngữ Module 4: 6 cặp cần nắm chắc", [
    hook("Thuật ngữ Module 4", ["Nghe quen.", "Dùng đúng", "chưa?"], ["chưa?"],
      "Sáu cặp thuật ngữ của Module 4. Dùng chính xác chúng giúp bạn nói cùng ngôn ngữ với stakeholder, compliance và đội tiếp quản.", "bookmark"),
    slides("Định nghĩa ngắn", [
      ["Requirement vs assumption", "Requirement truy về lời stakeholder; assumption là điều thiết kế coi là đúng mà chưa ai nói.", "comment"],
      ["Translation vs translation table", "Translation: hỏi đến khi preference thành constraint testable. Table: một dòng mỗi phát hiện.", "doc"],
      ["Tradeoff framing vs reversal cost", "Gain, give up, reversal cost; reversal cost là vế hay thiếu nhất.", "bulb"],
      ["Feedback loop vs governance table", "Loop: signals → triage → decide → act → review. Table: signal, trigger, owner, action — có trước launch.", "bell"],
      ["Decision log vs control register", "Decision log: quyết định + rejected alternatives + tradeoff. Register: obligation → control → owner → evidence.", "bookmark"],
      ["Entry-point-responsibility map vs outcome document", "Map: entry point nào làm việc gì, vì sao. Outcome: before/after + auditable control.", "star"],
    ], "Requirement truy về điều stakeholder thật sự nói; assumption là điều thiết kế coi là đúng mà chưa ai nói, và assumption không nguồn gốc là nguy hiểm nhất. Translation là hỏi tiếp tới khi preference thành constraint testable và bounded; translation table là đầu ra, một dòng mỗi phát hiện. Tradeoff framing gồm gain, give up và reversal cost; reversal cost là vế hay thiếu nhất. Feedback loop là chuỗi signals, triage, decide, act, review; governance table là bảng signal, trigger, owner, action, phải có trước launch. Decision log ghi quyết định, rejected alternatives và tradeoff; control register ánh xạ obligation tới control, owner và evidence. Entry-point-responsibility map ghi entry point nào làm việc gì và vì sao; outcome document là before và after kèm auditable control.", "blue"),
    quiz("Kiểm tra nhanh", "Loại assumption nào nguy hiểm nhất?", [
      "Assumption đã gắn nhãn kèm owner xác nhận",
      "Assumption không có nguồn gốc, lồng vào như sự thật",
      "Assumption đã được stakeholder xác nhận",
    ], 1, "Không ai nhớ mình từng quyết định nó.",
      "Loại assumption nào nguy hiểm nhất? Dừng video và chọn nhé. Đáp án là assumption không có nguồn gốc, lồng vào tài liệu như sự thật. Không ai nhớ mình đã từng quyết định nó, nên cũng không ai kiểm lại."),
    outro(["Cặp nào", "bạn hay nhầm?"], "Comment nhé 👇", "Trong sáu cặp này, cặp nào bạn hay nhầm nhất? Comment nhé."),
  ], { screen: GL }),

  video("07.5", "Tổng kết Module 4: 5 nguyên tắc xuyên suốt", [
    hook("Module 4 · Recap", ["5 nguyên tắc", "từ discovery", "tới outcome"], ["tới outcome"],
      "Tổng kết Module 4 bằng năm nguyên tắc xuyên suốt vòng đời một engagement.", "star", "purple"),
    slides("5 nguyên tắc", [
      ["Structured discovery", "Bốn nhóm câu hỏi; dịch mọi preference thành constraint.", "mic"],
      ["Tradeoffs & GTM", "Đủ ba yếu tố gồm reversal cost; demo theo kịch bản thật (Partner Track).", "bulb"],
      ["Feedback loop & SLA", "Signal → trigger → action → owner; ngưỡng có nguồn; review theo lịch.", "bell"],
      ["Documentation", "Quyết định + rejected alternatives + tradeoff, viết khi còn nhớ.", "doc"],
      ["Entry point & outcome", "Responsibility map; before metric + auditable control + reuse note.", "star"],
    ], "Một, structured discovery: chạy bốn nhóm câu hỏi và dịch mọi preference thành constraint. Hai, tradeoff: trình bày đủ ba yếu tố gồm reversal cost, và ở Partner Track, demo theo kịch bản thật với limit nêu sớm. Ba, feedback loop và SLA: decision layer map signal tới trigger, action và owner, ngưỡng SLA có nguồn hữu hình, checkpoint regulated chạy theo lịch. Bốn, documentation: ghi quyết định, rejected alternatives và tradeoff khi còn nhớ. Năm, entry point và outcome: chọn tuyến theo latency, compliance, cost với responsibility map, và ghi before metric, auditable control, reuse note.", "purple"),
    recap("Module 4 · lưu lại", [
      [["mic"], "Preference → constraint", "blue"],
      [["bulb"], "Nói reversal cost", "amber"],
      [["bell"], "Signal có owner", "red"],
      [["doc"], "Ghi tại sao", "purple"],
      [["star"], "Đo business outcome", "green"],
    ], "Lưu lại năm điều: dịch preference thành constraint, luôn nói reversal cost, mỗi signal có owner, ghi lại tại sao, và đo business outcome. Module tiếp theo nói về team enablement và operational productivity."),
    outro(["Nguyên tắc nào", "bạn sẽ áp dụng", "đầu tiên?"], "Comment 1–5 👇", "Trong năm nguyên tắc này, bạn sẽ áp dụng nguyên tắc nào vào dự án đầu tiên? Comment nhé."),
  ], { screen: RC }),
];
