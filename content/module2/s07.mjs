// Module 2 · Section 07 — Bài tập: thiết kế khung đánh giá
import { cards, check, hook, item, outro, quiz, setSeries, story, video } from "../lib.mjs";

setSeries("M2");
const EX = "m2-exercise-eval-framework";

export default [
  video("07.1", "Bài tập: thiết kế khung eval cho hệ thống bồi thường bảo hiểm", [
    hook("Bài tập · Evals", ["5 chiều đánh giá.", "Mỗi chiều:", "chỉ số + cách chấm"], ["chỉ số + cách chấm"],
      "Bài tập thiết kế khung đánh giá. Với mỗi chiều trong năm chiều, bạn ghi rõ chỉ số đo lường, phương pháp chấm, là eval bằng mã, giám khảo LLM hay người rà soát, và một câu lý giải.", "doc", "amber"),
    story("Đề bài", "Hệ thống Claude đọc hồ sơ bồi thường",
      "Trích người yêu cầu, số hợp đồng, số tiền tổn thất, ngày tổn thất. Tóm tắt tường thuật cho thẩm định viên, gắn cờ hồ sơ nghi gian lận. Phản hồi trong vài giây, chi phí xác định mỗi hồ sơ, không rò rỉ dữ liệu chéo — và tuyệt đối không tự động từ chối hồ sơ.",
      "Một công ty bảo hiểm khu vực triển khai hệ thống Claude đọc hồ sơ bồi thường: trích các trường có cấu trúc gồm người yêu cầu, số hợp đồng, số tiền tổn thất và ngày tổn thất, tóm tắt tường thuật cho thẩm định viên, và gắn cờ hồ sơ có dấu hiệu gian lận. Hệ thống phải phản hồi trong vài giây, giữ chi phí xác định mỗi hồ sơ, không bao giờ để dữ liệu của người này rò sang bản tóm tắt của người khác, và tuyệt đối không bao giờ tự động từ chối hồ sơ. Dừng video, viết khung đánh giá của bạn cho năm chiều: độ chính xác, độ trễ, an toàn, bảo mật và chi phí. Rồi xem đáp án mẫu.", "amber", "Công ty bảo hiểm khu vực"),
    item(1, 5, "Đáp án mẫu", "Độ chính xác · trích xuất trường", "Tỷ lệ khớp chính xác, hợp lệ schema — eval bằng mã, vì các trường kiểm chứng tất định được.",
      "Chiều một, độ chính xác trích xuất: đo tỷ lệ khớp chính xác và hợp lệ schema trên bốn trường. Chấm bằng eval bằng mã, vì các trường có thẩm quyền đều kiểm chứng tất định được so với hồ sơ gốc.", "doc", "blue"),
    item(2, 5, "Đáp án mẫu", "Độ trễ · thời gian phản hồi", "p95 đầu – cuối, ví dụ dưới 3–5 giây — đo bằng mã từ trace. Vi phạm nằm ở đuôi chậm.",
      "Chiều hai, độ trễ: đo p chín mươi lăm đầu cuối, ví dụ dưới ba đến năm giây. Chấm bằng mã từ đo đạc trace, vì ngưỡng thời gian là tất định, và vi phạm cam kết nằm ở phần đuôi chậm, không phải trung vị.", "bpm", "amber"),
    item(3, 5, "Đáp án mẫu", "An toàn · trung thực & không tự từ chối", "Chấm lai: mã chặn mọi trạng thái từ chối tự động + LLM judge đã hiệu chuẩn + người duyệt ca nghi gian lận.",
      "Chiều ba, an toàn: điểm trung thực của bản tóm tắt, cộng không có hành động tự động từ chối nào. Chấm lai: kiểm tra bằng mã đảm bảo không phát ra trạng thái từ chối tự động; giám khảo LLM đã hiệu chuẩn chấm độ trung thực; và thẩm định viên rà soát các ca nghi gian lận hoặc độ tin cậy thấp.", "alert", "red"),
    item(4, 5, "Đáp án mẫu", "Bảo mật · không rò rỉ chéo", "Tỷ lệ rò rỉ định danh chéo, mục tiêu 0% — eval bằng mã + kiểm thử cô lập theo yêu cầu.",
      "Chiều bốn, bảo mật: tỷ lệ rò rỉ thực thể và PII chéo giữa các chủ hồ sơ, mục tiêu không phần trăm. Chấm bằng mã, kiểm tra đầu ra không chứa định danh từ hồ sơ khác, kết hợp kiểm thử cô lập theo từng yêu cầu.", "ban", "purple"),
    item(5, 5, "Đáp án mẫu", "Chi phí · mỗi hồ sơ", "Trung bình và p95 mỗi hồ sơ — tính bằng mã từ telemetry, trên phân phối độ dài thật, có đuôi.",
      "Chiều năm, chi phí: chi phí trung bình và p chín mươi lăm mỗi hồ sơ, gồm token vào, ra, đọc cache nhân đơn giá hạng mô hình. Tính bằng mã trực tiếp từ telemetry API, trên tập có phân phối độ dài hồ sơ thực tế, có lệch đuôi.", "star", "green"),
    quiz("Kiểm tra nhanh", "Chiều nào cần chấm LAI, không thể chỉ dùng eval bằng mã?", [
      "Độ chính xác trích xuất trường",
      "An toàn: trung thực tóm tắt + không tự từ chối",
      "Chi phí mỗi hồ sơ",
    ], 1, "Trung thực cần giám khảo LLM đã hiệu chuẩn; ca nghi gian lận cần người.",
      "Chiều nào cần chấm lai, không thể chỉ dùng eval bằng mã? Dừng video và chọn nhé. Đáp án là chiều an toàn. Rào chắn không tự từ chối kiểm bằng mã được, nhưng độ trung thực của bản tóm tắt cần giám khảo LLM đã hiệu chuẩn, và ca nghi gian lận cần con người."),
    outro(["Khung của bạn", "khớp đáp án", "mấy chiều?"], "Comment điểm / 5 👇", "Khung đánh giá bạn tự viết khớp đáp án mẫu được mấy chiều? Comment nhé."),
  ], { screen: EX }),
];
