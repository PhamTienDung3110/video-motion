// Module 4 · Section 04 — Feedback loop & SLA; governance table
// Rule: technical terms stay in English (screen + narration); TTS reads them in English.
import { cards, check, compare, flow, hook, item, outro, quiz, quote, setSeries, slides, stat, tier, video } from "../lib.mjs";

setSeries("M4");
const FL = "m4-feedback-loop-and-sla";
const WO = "m4-watch-out-observability-replaced-feedback-loop";
const EX = "m4-triage-the-production-signals";

export default [
  video("04.1", "Feedback loop: lớp quyết định trên observability", [
    hook("Drift", ["Không gì sập.", "Chất lượng", "mòn dần"], ["mòn dần"],
      "Một trợ lý chăm sóc khách hàng ra mắt rất tốt. Theo thời gian, hành vi sử dụng đổi, prompt kiểu mới xuất hiện, câu hỏi phức tạp hơn. Không có gì sập đổ đột ngột, và chính điều đó làm drift khó phát hiện. Quality erodes gradually rather than all at once.", "bpm", "amber"),
    compare("Observability vs feedback loop", ["Observability là đủ", "Có latency, error rate, eval score, usage pattern trên dashboard"], ["Feedback loop ở trên observability", "Lớp phán đoán: tín hiệu nào quan trọng, ai làm gì"],
      "Observability cho bạn nguyên liệu thô: latency, error rate, eval score, usage pattern. Nhưng một tín hiệu chưa phải quyết định. Một spike có thể chỉ là noise, một tín hiệu khác lại chỉ ra vấn đề thật. Feedback loop là decision layer nằm phía trên observability.", "green"),
    flow("5 bước của feedback loop", [
      ["Signals", "Hệ thống đang cho thấy điều gì?"],
      ["Triage", "Gì cần xử lý ngay, gì chờ được?"],
      ["Decide", "Engineering sửa, stakeholder review, hay không làm gì?"],
      ["Act", "Remediation, guardrail update hay escalation?"],
      ["Review", "Phản ứng có hiệu quả không, có cần chỉnh rule?"],
    ], "Feedback loop trả lời năm câu. Signals: hệ thống đang cho thấy gì. Triage: gì cần xử lý ngay, gì có thể chờ. Decide: cần đội kỹ thuật sửa, cần stakeholder review, hay không cần làm gì. Act: remediation, guardrail update hay escalation. Review: phản ứng đó có hiệu quả không, và rule có cần chỉnh không."),
    quote("Cảm biến báo tàu nào trễ. Vẫn phải có người quyết định làm gì.", "Phòng điều độ nhà ga", "measurable khác manageable",
      "Hình dung phòng điều độ nhà ga. Cảm biến báo đoàn tàu nào trễ, nhưng vẫn phải có người quyết định trễ đó nhỏ hay lớn, có báo hành khách không, có đổi lịch không. Chính lớp phán đoán đó biến hệ thống từ measurable thành manageable.", "blue"),
    outro(["Ai trong team", "quyết định", "tín hiệu nào quan trọng?"], "Comment nhé 👇", "Trong team bạn, ai là người quyết định tín hiệu nào đáng quan tâm? Hay chưa ai cả? Comment nhé."),
  ], { screen: FL }),

  video("04.2", "SLA: 3 điều và ngưỡng có nguồn gốc", [
    hook("SLA", ["Ngưỡng", "không bao giờ", "được tuỳ tiện"], ["được tuỳ tiện"],
      "Khi feedback loop xác định một vấn đề là quan trọng, SLA định nghĩa điều gì xảy ra khi nó vượt ranh giới.", "bell", "blue"),
    check("Một SLA gọi tên", "3 điều", [
      "What are we measuring?",
      "What counts as a breach?",
      "What happens when a breach occurs?",
    ], "SLA là một cam kết làm rõ ba điều: chúng ta đo cái gì, cái gì được tính là breach, và chuyện gì xảy ra khi breach xảy ra.", "blue"),
    cards("Ngưỡng phải truy về nguồn hữu hình", [
      ["bpm", "Latency", "Kỳ vọng trải nghiệm người dùng đã xác định", "blue"],
      ["bell", "Availability", "Mức độ sống còn với doanh nghiệp", "purple"],
      ["star", "Quality", "Eval results và acceptance criteria", "green"],
    ], "Threshold không bao giờ được tuỳ tiện. Latency phản ánh kỳ vọng trải nghiệm người dùng đã xác định từ trước. Availability phản ánh mức độ sống còn của bản triển khai với doanh nghiệp. Quality phản ánh eval results và acceptance criteria. Nếu con số không gắn được với một trong ba nguồn này, rất có thể đó chỉ là mục tiêu ai đó chọn vì nghe hợp lý."),
    stat("Kỳ vọng dễ vỡ nhất: Cost", "10–100", "×", "Production volume so với pilot", "Một hai bậc độ lớn",
      "Kỳ vọng hay bị phá vỡ nhất sau ra mắt là cost. Production volume thường lớn hơn pilot từ một tới hai bậc độ lớn, tức mười tới một trăm lần. Một mức chi phí trông không đáng kể lúc POC thành khoản chi hàng tháng năm chữ số ở quy mô thật.", "red"),
    check("Đón đầu trước hoá đơn đầu tiên", "Đưa cho stakeholder", [
      "Consumption forecast ở production volume",
      "Spend control: caching, model tiering, budget alerts",
      "Câu chuyện model tiering",
    ], "Hãy đón đầu: đưa cho stakeholder consumption forecast ở production volume, định vị spend control như caching, model tiering và budget alerts, cùng câu chuyện model tiering, tất cả trước hoá đơn đầu tiên.", "green"),
    outro(["SLA của bạn", "có truy được", "về nguồn không?"], "Comment nhé 👇", "Các ngưỡng SLA hệ thống bạn đang dùng có truy được về nguồn nào không? Comment nhé."),
  ], { screen: FL }),

  video("04.3", "Governance table & review theo lịch", [
    hook("Regulated", ["Có những review", "phải chạy", "dù không có sự cố"], ["dù không có sự cố"],
      "Observability ghi lại chuyện đã xảy ra, feedback loop quyết định làm gì với nó. Nhưng trong regulated deployment, some reviews must happen even when nothing has gone wrong.", "grad", "purple"),
    flow("Một dòng governance table", [
      ["Signal", "Tín hiệu: eval drift, cost, data residency…"],
      ["Trigger", "Ngưỡng hoặc lịch định kỳ"],
      ["Owner", "Người chịu trách nhiệm phản hồi"],
      ["Action", "Hành động bắt buộc + regulatory checkpoint"],
    ], "Hãy xây một governance table ánh xạ mỗi signal tới trigger, owner, hành động của architect, và bất kỳ regulatory checkpoint nào. Một quy trình y tế có nghĩa vụ tài liệu hoá có thể yêu cầu audit đầu ra theo lịch, kể cả khi mọi chỉ số đều xanh. Những dòng đó phải tồn tại trước ngày launch. Đây là cơ chế biến chính sách thành vận hành thường nhật."),
    compare("Rủi ro lớn nhất", ["Checkpoint chưa nối trigger", "Vi phạm tiêu chuẩn kéo dài hàng tuần tới khi review định kỳ bắt được"], ["Checkpoint có trigger, owner", "Review theo lịch và theo ngưỡng đều có dòng trong bảng trước launch"],
      "Kiểu thất bại lớn nhất là a compliance checkpoint that was never wired to a trigger. Một vi phạm tiêu chuẩn đã văn bản hoá kéo dài hàng tuần trước khi một đợt review định kỳ phát hiện. Feedback loop tốn công duy trì, nhưng vẫn rẻ hơn phát hiện suy giảm ở buổi review quý, khi mọi dashboard đều xanh.", "green"),
    quiz("Kiểm tra nhanh", "Vì sao regulated deployment cần review chạy theo lịch, không chỉ theo ngưỡng?", [
      "Vì review chỉ chạy sau khi hệ thống sập hoàn toàn",
      "Vì một số review bắt buộc dù không có sự cố; checkpoint không nối trigger thì vi phạm kéo dài hàng tuần",
      "Vì dashboard observability tự cấp phê duyệt pháp lý",
    ], 1, "Review theo lịch là nghĩa vụ, không phụ thuộc chỉ số.",
      "Vì sao regulated deployment cần review chạy theo lịch? Dừng video và chọn nhé. Đáp án là phương án hai. Một số review là nghĩa vụ bắt buộc kể cả khi không có sự cố. Nếu compliance checkpoint không được nối với trigger, vi phạm có thể kéo dài hàng tuần trước khi bị phát hiện."),
    outro(["Bảng của bạn", "có dòng", "chạy theo lịch chưa?"], "Comment nhé 👇", "Governance table của bạn đã có dòng nào chạy theo lịch, không chờ ngưỡng chưa? Comment nhé."),
  ], { screen: FL }),

  video("04.4", "Watch-out: observability thay luôn feedback loop", [
    hook("Watch-out", ["Dashboard chạy.", "Alert đủ.", "Không ai quyết"], ["Không ai quyết"],
      "Architect đã xây xong một observability stack bài bản: dashboard chạy thật, alert cấu hình xong, dữ liệu đổ về liên tục. Rất dễ kết luận phần phản hồi với stakeholder cũng đã được bao phủ.", "alert", "red"),
    flow("90 ngày alert log", [
      ["Tuần 1–3", "Eval ở baseline, latency và cost nominal. Launch review tuần 1"],
      ["Tuần 4–7", "Eval score giảm dần, error rate đi ngang → không hard alert nào. Không có review"],
      ["Tuần 8–12", "Stakeholder: đầu ra \"less useful lately\". Quarterly review tuần 12 mới phát hiện"],
    ], "Đặt alert log chín mươi ngày cạnh lịch review với stakeholder. Tuần một tới ba: eval score ở baseline, latency và cost bình thường, có launch review tuần một. Tuần bốn tới bảy: eval score trôi xuống từng tuần, nhưng error rate đi ngang nên không có hard alert nào. Không có buổi review nào. Tuần tám tới mười hai: stakeholder phàn nàn đầu ra less useful lately, và tới quarterly review tuần mười hai vấn đề mới lộ ra."),
    stat("Phát hiện muộn", "7", "tuần", "Muộn hơn so với thiết kế", "Quality-drift trigger lẽ ra kích hoạt ở tuần 5",
      "Một quality-drift trigger lẽ ra đã escalate lên architect review ở tuần năm, rồi chuyển sang stakeholder review khi chẩn đoán xác nhận có drift. Feedback loop theo thiết kế đã bắt được vấn đề sớm hơn bảy tuần.", "red"),
    compare("Monitoring ≠ feedback loop", ["Dashboard", "Thu thập và hiển thị signal"], ["Feedback loop", "Map mỗi signal tới trigger, owner và required action — cả slow drift lẫn hard failure"],
      "Mọi tín hiệu đều đã có sẵn. Thứ còn thiếu là decision layer: không có governance rule nào map một slow quality drift tới review trigger. A dashboard collects and displays signals. A feedback loop maps each signal to a trigger, an owner, and a required action. Cách sửa: governance table phủ cả slow drift lẫn hard failure.", "green"),
    outro(["Hệ thống của bạn", "có trigger cho", "slow drift không?"], "Comment nhé 👇", "Hệ thống của bạn có trigger nào bắt được slow drift, hay chỉ có alert cho hard failure? Comment nhé."),
  ], { screen: WO }),

  video("04.5", "Bài tập: triage production signals", [
    hook("Thử ngay", ["9 tín hiệu.", "4 thùng.", "Bạn xếp sao?"], ["Bạn xếp sao?"],
      "Thử ngay. Chín tín hiệu từ một bản triển khai production. Xếp mỗi tín hiệu vào một trong bốn nhóm: internal monitoring, architect review, stakeholder review, hoặc noise. Dừng video và tự xếp trước nhé.", "eye", "amber"),
    tier("Monitoring & noise", ["Internal monitoring", "Noise"], [
      ["p99 latency +40ms, vẫn trong budget", "Internal monitoring"],
      ["Token tăng theo đợt traffic mùa vụ đã biết", "Internal monitoring"],
      ["Malformed request từ client có lỗi đã biết", "Noise"],
      ["Batch job 2 giờ sáng retry một lần rồi thành công", "Noise"],
    ], "Đáp án phần một. p99 latency nhích lên bốn mươi mili giây nhưng vẫn trong budget: internal monitoring. Token tăng cùng đợt traffic mùa vụ đã biết: internal monitoring. Một malformed request từ client có lỗi đã biết: noise. Batch job lúc hai giờ sáng retry một lần rồi thành công: noise.", "blue"),
    tier("Cần review", ["Architect review", "Stakeholder review"], [
      ["Eval score giảm ba tuần liên tiếp", "Architect review"],
      ["Prompt template mới phát hành, error rate đi ngang", "Architect review"],
      ["Cost mỗi lượt vượt budget threshold đã thống nhất", "Stakeholder review"],
      ["Đến hạn xác nhận data residency theo lịch", "Stakeholder review"],
      ["Đến hạn quarterly output audit", "Stakeholder review"],
    ], "Phần hai. Eval score giảm ba tuần liên tiếp: architect review. Prompt template mới vừa phát hành mà error rate đi ngang: architect review, vì error rate không nói gì về chất lượng. Cost mỗi lượt vượt budget threshold đã thống nhất: stakeholder review. Đến hạn xác nhận data residency theo lịch: stakeholder review. Đến hạn quarterly output audit: stakeholder review.", "amber"),
    quote("Tín hiệu có làm đổi một quyết định thuộc trách nhiệm của ai đó không?", "Phép thử ranh giới", "không thì là monitoring hoặc noise",
      "Lỗi hay gặp nằm ở ranh giới giữa tín hiệu chỉ cần theo dõi và tín hiệu cần escalate. Hãy hỏi: tín hiệu này có làm thay đổi một quyết định thuộc trách nhiệm của ai đó không? Nếu không, nó thuộc monitoring hoặc noise.", "green"),
    outro(["Bạn xếp đúng", "mấy trên", "chín tín hiệu?"], "Comment điểm 👇", "Bạn xếp đúng mấy trên chín tín hiệu? Comment điểm của bạn nhé."),
  ], { screen: EX }),
];
