// Module 4 · Section 06 — Entry point selection; outcome document
// Rule: technical terms stay in English (screen + narration); TTS reads them in English.
import { cards, chat, check, compare, flow, hook, item, outro, quiz, quote, setSeries, slides, video } from "../lib.mjs";

setSeries("M4");
const EP = "m4-entry-point-selection-outcome-document";
const WO = "m4-watch-out-outcome-document-measured-wrong-thing";

export default [
  video("06.1", "Entry point selection trong bức tranh production", [
    hook("Entry point", ["Không chỉ", "qua bộ lọc compliance.", "Mà chạy tốt nhất"], ["Mà chạy tốt nhất"],
      "Module trước, chọn deployment route là một bộ lọc sơ bộ về entry point và compliance. Giờ câu hỏi đổi: tuyến nào vận hành tốt nhất trên cả ba chiều latency, cost và compliance, trong một hệ thống đa nền tảng đang chạy thật.", "pin", "blue"),
    item(1, 4, "Deployment entry-point matrix", "Direct Anthropic API", "Tính năng mới nhất sớm nhất, ít hop nhất. Mặc định, trừ khi procurement hoặc residency chỉ hướng khác.",
      "Direct Anthropic API: có tính năng mới nhất sớm nhất, với fewest additional hops. Compliance là mặc định vững nhưng cần xác nhận phạm vi theo cấu hình. Dùng làm mặc định, trừ khi procurement hoặc data residency chỉ hướng khác.", "spark", "blue"),
    item(2, 4, "Deployment entry-point matrix", "AWS Bedrock", "Region-configurable, có thể trễ tính năng. Hợp đối tác chuẩn hoá trên AWS cần in-region execution.",
      "AWS Bedrock: region-configurable, có thể trễ tính năng so với direct. Phù hợp procurement trọng tâm AWS và quy định khu vực, khi được cấu hình tường minh. Chọn khi đối tác chuẩn hoá trên AWS và cần in-region execution.", "toolbox", "amber"),
    item(3, 4, "Deployment entry-point matrix", "GCP Vertex AI", "Region-configurable, có thể trễ tính năng. Hợp đối tác chuẩn hoá trên GCP, mua qua Vertex.",
      "GCP Vertex AI: cũng region-configurable và có thể trễ tính năng. Phù hợp procurement trọng tâm GCP. Chọn khi đối tác chuẩn hoá trên GCP và có lộ trình mua sắm qua Vertex.", "toolbox", "green"),
    item(4, 4, "Deployment entry-point matrix", "Microsoft Foundry", "Hosted-on-Azure chạy trong Azure của đối tác; hosted-on-Anthropic đi về hạ tầng Anthropic. Kiểm chứng residency theo từng tuyến.",
      "Microsoft Foundry: tuỳ hình thức hosting. Model hosted-on-Azure chạy inference ngay trong Azure của đối tác. Model hosted-on-Anthropic route về hạ tầng Anthropic. Verify residency and coverage per route, and do not assume from the platform name. Năng lực entry point luôn thay đổi, hãy kiểm chứng lại trên tài liệu chính thức lúc xây.", "alert", "purple"),
    outro(["Hệ thống của bạn", "đang dùng", "entry point nào?"], "Comment nhé 👇", "Hệ thống của bạn đang dùng entry point nào, và vì sao? Comment nhé."),
  ], { screen: EP }),

  video("06.2", "Multi-entry-point & entry-point-responsibility map", [
    hook("Đa nền tảng", ["Mỗi ranh giới", "entry point", "là một điểm tích hợp"], ["là một điểm tích hợp"],
      "Một bản triển khai trải trên hơn một entry point sẽ gặp một nhóm vấn đề mà hệ thống đơn điểm không bao giờ gặp.", "wrench", "amber"),
    cards("3 vấn đề cross-platform", [
      ["code", "Model identifier strings", "Khác nhau giữa các tuyến", "blue"],
      ["bell", "Feature availability", "Tuyến qua cloud provider có thể trễ", "amber"],
      ["pin", "Regional availability", "Phải cấu hình tường minh; global endpoint mặc định phá residency", "red"],
    ], "Ba vấn đề. Model identifier strings khác nhau giữa các tuyến. Feature availability trên tuyến qua cloud service provider có thể trễ so với direct API. Regional availability trên Bedrock và Vertex cần cấu hình tường minh. Defaulting to a global endpoint is the common pattern that breaks a data-residency requirement."),
    slides("Một workflow doanh nghiệp thường gặp", [
      ["API", "Back-end inference", "code"],
      ["Claude Code", "Tác vụ phụ kỹ thuật", "laptop"],
      ["Bedrock endpoint", "Luồng dữ liệu regulated", "grad"],
    ], "Ở quy mô doanh nghiệp, một workflow dùng API cho back-end inference, Claude Code cho tác vụ phụ kỹ thuật, và Bedrock endpoint cho luồng dữ liệu regulated là chuyện bình thường. Mỗi ranh giới entry point là một điểm tích hợp riêng, với authentication, logging và failure-mode profile riêng.", "blue"),
    compare("Lỗi multi-entry-point phổ biến nhất", ["Routing logic không ghi lại", "Entry point chọn cho việc này dần gánh thêm việc khác"], ["Entry-point-responsibility map", "Ghi rõ entry point nào làm tác vụ nào và vì sao — trước dòng code tích hợp đầu tiên"],
      "Lỗi phổ biến nhất: an entry point chosen for one task gradually taking on another because the routing logic was never documented. Cách phòng: một entry-point-responsibility map, ghi rõ entry point nào xử lý tác vụ nào và vì sao, có trước khi viết dòng code tích hợp đầu tiên.", "green"),
    quiz("Kiểm tra nhanh", "Mẫu cấu hình nào hay phá vỡ data residency khi dùng Bedrock hoặc Vertex?", [
      "Bật prompt caching cho tài liệu chính sách tĩnh",
      "Để mặc định global endpoint thay vì cấu hình regional tường minh",
      "Khớp model identifier string theo từng tuyến",
    ], 1, "Regional availability phải được cấu hình tường minh.",
      "Mẫu cấu hình nào hay phá vỡ data residency? Dừng video và chọn nhé. Đáp án là để mặc định global endpoint thay vì cấu hình regional availability tường minh. Đây là a default configuration that quietly breaks data residency."),
    outro(["Bạn có", "responsibility map", "chưa?"], "Comment nhé 👇", "Hệ thống đa nền tảng của bạn đã có entry-point-responsibility map chưa? Comment nhé."),
  ], { screen: EP }),

  video("06.3", "Outcome document: 6 trường", [
    hook("Outcome document", ["Làm giá trị", "rõ ràng với người", "không xây nó"], ["không xây nó"],
      "Customer outcome documentation là artifact giúp những người không tham gia xây hiểu rõ giá trị của bản triển khai.", "star", "green"),
    cards("Trường 1–3", [
      ["frame", "Use case + scope boundary", "Làm gì, và KHÔNG làm gì", "blue"],
      ["bookmark", "Metric before", "Business metric trước triển khai", "amber"],
      ["star", "Metric after", "Cùng metric, cùng định nghĩa", "green"],
    ], "Outcome document có sáu trường. Use case kèm scope boundary: làm gì và không làm gì. Metric before: business metric trước triển khai. Metric after: cùng metric đó, đo bằng cùng một định nghĩa."),
    cards("Trường 4–6", [
      ["grad", "Control in place", "Làm so sánh auditable, không phải lời khẳng định", "purple"],
      ["eye", "Measurement owner", "Ai đo tiếp sau khi dự án đóng", "red"],
      ["spark", "Reuse potential", "Pattern sang khách hàng khác (Partner Track)", "blue"],
    ], "Control in place: thứ làm phép so sánh trước sau trở nên auditable thay vì chỉ là lời khẳng định. Measurement owner: người đo tiếp sau khi dự án đóng. Và reuse potential, thuộc Partner Track: pattern chuyển sang khách hàng khác như IP."),
    compare("Cái gì làm nên outcome document?", ["Technical metrics", "Volume, latency, error rate — chứng minh hệ thống chạy"], ["Business before/after + control", "Chứng minh hệ thống đã thay đổi điều gì"],
      "The technical metrics alone do not make this document. Chính kết quả kinh doanh trước sau, cùng control làm nó auditable và ghi chú reuse, mới biến tài liệu thành tài sản dùng lại được.", "green"),
    quote("Lệch residency chặn cutover; tài liệu chỉ có chỉ số kỹ thuật không biện minh được việc mở rộng.", "Cost · Complexity · Risk", "rẻ lúc làm, cực đắt lúc sửa",
      "Chọn sai nền tảng hay viết outcome document sơ sài thì lúc làm rất rẻ, nhưng sửa lại cực đắt. Residency mismatch có thể chặn production cutover. Còn một tài liệu chỉ có chỉ số kỹ thuật thì sponsor không thể mang trình CFO, vì nó chưa từng ghi nhận giá trị kinh doanh.", "red"),
    outro(["Bạn có", "metric before", "chưa?"], "Comment nhé 👇", "Dự án của bạn đã ghi metric before trước khi triển khai chưa? Comment nhé."),
  ], { screen: EP }),

  video("06.4", "Watch-out: outcome document đo nhầm thứ", [
    hook("Watch-out", ["\"Nó chạy.", "Nhưng nó đã làm gì", "cho chúng ta?\""], ["cho chúng ta?\""],
      "Bản triển khai chạy tốt trong controlled rollout, có đủ dữ liệu. Lúc khép dự án, viết nhanh outcome document từ các chỉ số sẵn có nghe như nước đi đúng.", "alert", "red"),
    chat("Gặp CFO xin mở rộng", [
      ["me", "Bốn mươi nghìn request mỗi tháng, latency trung bình dưới 2 giây, error rate dưới 0,5%."],
      ["them", "Chừng đó chỉ cho tôi biết nó chạy. Nó đã làm được gì cho chúng ta?"],
      ["them", "Thời gian xử lý bồi thường trước là bao nhiêu, giờ là bao nhiêu?"],
    ], "Architect viết outcome document từ chỉ số dễ xuất nhất của observability stack: request volume, average latency, error rate. Sponsor mang tới CFO xin mở rộng. Bốn mươi nghìn request mỗi tháng, latency trung bình dưới hai giây, error rate dưới nửa phần trăm. CFO đáp: that tells me it runs. What did it do for us? Thời gian xử lý bồi thường trước đây bao nhiêu, bây giờ bao nhiêu? Sponsor không có gì để chỉ ra.", "red"),
    compare("Điều gì đã đổ vỡ", ["Đo hệ thống chạy tốt", "Volume, latency, error rate — có thật nhưng không phải business outcome"], ["Đo điều hệ thống đã thay đổi", "Before/after trên claim processing time + control auditable"],
      "The document measured that the system worked, but it didn't measure what it changed. Volume, latency, error rate đều có thật và đáng theo dõi, nhưng không cái nào là business outcome. Thứ lẽ ra cần là before và after trên business metric mục tiêu, ở đây là thời gian xử lý bồi thường, kèm control làm phép so sánh auditable.", "green"),
    check("Cách sửa", "Ngay từ đầu dự án", [
      "Ghi before metric trước khi triển khai",
      "Gọi tên control làm phép so sánh auditable",
      "Thêm reuse note",
    ], "Chỉ số dễ xuất hiếm khi là thứ biện minh cho chi phí. Observability cho bạn chỉ số kỹ thuật miễn phí, nhưng outcome document phục vụ một người đọc khác: sponsor phải giải trình lên cấp trên. Cách sửa: ghi before metric ngay từ đầu, gọi tên control làm phép so sánh auditable, và thêm reuse note.", "green"),
    outro(["CFO của bạn", "sẽ hỏi", "con số nào?"], "Comment nhé 👇", "Nếu CFO của bạn hỏi hệ thống AI đã làm được gì, bạn sẽ đưa con số nào? Comment nhé."),
  ], { screen: WO }),
];
