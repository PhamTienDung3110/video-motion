// Module 2 · Section 01 — Định hướng (m2-orientation)
import { hook, item, outro, quiz, slides, cards, setSeries, video } from "../lib.mjs";

setSeries("M2");
const SCR = "m2-orientation";
const T = 5;

export default [
  video("01.1", "Module 2: từ nguyên mẫu đến hệ thống production", [
    hook("Claude Architect · Module 2", ["Demo chạy được", "chưa phải", "production"], ["production"],
      "Module 1 cho bạn các quyết định kiến trúc. Module 2 trả lời câu hỏi khó hơn: làm sao biến một nguyên mẫu đang chạy thành một hệ thống production đáng tin cậy.", "spark"),
    slides("5 công cụ của Module 2", [
      ["Evals", "Cổng kiểm soát chất lượng — trước khi xây dựng", "eye"],
      ["Từ POC lên production", "Mô hình chi phí và độ tin cậy — trước khi triển khai", "wrench"],
      ["Ước lượng & khả thi", "Khung thẩm định tính khả thi — trước khi cam kết", "bpm"],
      ["Tích hợp doanh nghiệp", "Kiến trúc vượt qua vòng thẩm định bảo mật", "toolbox"],
      ["A/B & quan sát", "Phương pháp biết chắc một thay đổi có thật sự hiệu quả", "frame"],
    ], "Module này trang bị năm công cụ tách một nguyên mẫu khỏi một hệ thống production. Một: evals, cổng kiểm soát chất lượng ngay trước khi xây dựng. Hai: mô hình chi phí và độ tin cậy trước khi triển khai. Ba: khung thẩm định tính khả thi trước khi cam kết với đối tác. Bốn: kiến trúc tích hợp vượt qua vòng thẩm định bảo mật. Và năm: phương pháp thử nghiệm, để biết chắc một thay đổi có thật sự hiệu quả hay không."),
    cards("Trước khi bắt đầu", [
      ["grad", "Xây tiếp từ Module 1", "Giả định bạn đã nắm mẫu kiến trúc, kiến trúc tham chiếu, mô hình và ngữ cảnh", "purple"],
      ["wrench", "Đi thẳng vào kỹ thuật cụ thể", "Bỏ qua phần nhập môn, tập trung vào quyết định production", "blue"],
    ], "Module này giả định bạn đã có nền tảng hệ thống vững và xây tiếp trực tiếp từ Module 1. Nó bỏ qua các khái niệm nhập môn, để đi sâu vào những quyết định tách biệt một nguyên mẫu với một hệ thống production thật."),
    quiz("Kiểm tra nhanh", "Nên xác định tiêu chí thành công và xây bộ eval khi nào?", [
      "Sau 90 ngày chạy production",
      "Trước dòng mã production đầu tiên",
      "Khi chuyển từ Sonnet sang Opus",
      "Sau vòng thẩm định bảo mật",
    ], 1, "Eval là cổng kiểm soát cho mọi thay đổi — nên phải có trước khi viết mã production.",
      "Câu hỏi nhanh: nên xác định tiêu chí thành công và xây bộ eval vào lúc nào? Sau chín mươi ngày chạy thật, trước dòng mã production đầu tiên, khi đổi mô hình, hay sau thẩm định bảo mật? Dừng video và chọn nhé. Đáp án là trước dòng mã production đầu tiên, và sau đó dùng eval làm cổng kiểm soát cho mọi thay đổi."),
    outro(["Dự án của bạn", "đang kẹt ở", "bước nào?"], "Comment 1–5 👇", "Trong năm công cụ này, dự án của bạn đang thiếu cái nào nhất? Comment số từ một đến năm nhé."),
  ], { screen: SCR }),

  video("01.2", "Học xong Module 2 bạn làm được gì?", [
    hook("Mục tiêu Module 2", ["5 năng lực", "đưa Claude", "lên production"], ["lên production"],
      "Học xong Module 2, bạn sẽ có năm năng lực cụ thể để đưa một giải pháp Claude lên production. Cùng điểm qua từng năng lực.", "grad"),
    item(1, T, "Sau Module 2, bạn sẽ", "Xây eval trước khi viết mã", "Phân biệt eval bằng mô hình và bằng mã; dùng eval làm cổng cho mọi thay đổi.",
      "Một: xác định tiêu chí thành công và xây bộ eval trước khi viết dòng mã production đầu tiên. Bạn sẽ phân biệt được đánh giá dựa trên mô hình với đánh giá dựa trên mã, chọn các giai đoạn trong quy trình eval, và dùng eval làm cổng kiểm soát cho mọi thay đổi.", "eye", "blue"),
    item(2, T, "Sau Module 2, bạn sẽ", "Đi trọn bảng kiểm POC lên production", "Chi phí, độ trễ, retry, fallback, circuit breaker, chế độ lỗi và cách giảm thiểu.",
      "Hai: đi trọn bảng kiểm từ POC lên production. Ánh xạ chi phí và độ trễ vào ngân sách, chỉ rõ các mẫu độ tin cậy như retry, fallback, circuit breaker, gọi tên các chế độ lỗi của kiến trúc đã chọn kèm biện pháp giảm thiểu, kể cả cách làm cho agent nhiều bước đạt độ tin cậy production.", "wrench", "green"),
    item(3, T, "Sau Module 2, bạn sẽ", "Ước lượng quy mô và tính khả thi", "Lưu lượng lời gọi, token, chi phí; khả thi kỹ thuật theo 4 đặc tính; phạm vi có điều kiện biên.",
      "Ba: xây bài toán ứng dụng bằng cách ước lượng lưu lượng lời gọi, lượng token và chi phí. Đánh giá tính khả thi kỹ thuật dựa trên bốn đặc tính của Claude, và chuyển bài toán kinh doanh thành một phạm vi giải pháp rõ ràng, có điều kiện biên tường minh.", "bpm", "amber"),
    item(4, T, "Sau Module 2, bạn sẽ", "Kiến trúc tích hợp doanh nghiệp", "Tuân thủ, BAA, lưu trú dữ liệu, SSO/OAuth, phân quyền, quan sát — đúng điểm tích hợp.",
      "Bốn: kiến trúc một triển khai Claude sẵn sàng cho doanh nghiệp. Quy định mẫu tích hợp cho tuân thủ ngành, phạm vi bê ây ây, lưu trú dữ liệu, định danh qua ét ét ô hoặc OAuth, phân quyền, xử lý dữ liệu và đo đạc khả năng quan sát. Và đặt đúng API, SDK, MCP hay Claude Code tại từng điểm tích hợp.", "toolbox", "purple"),
    item(5, T, "Sau Module 2, bạn sẽ", "Thiết kế và đọc đúng thử nghiệm A/B", "Giả thuyết, chỉ số, kích thước mẫu — và không suy diễn quá mức từ kết quả.",
      "Năm: lập kế hoạch và diễn giải một thử nghiệm A/B trên hệ thống Claude đang chạy thật. Đặt giả thuyết, chọn chỉ số đo, ước lượng kích thước mẫu cần thiết, và đọc kết quả mà không suy diễn quá mức.", "frame", "red"),
    outro(["Năng lực nào", "bạn cần nhất?"], "Comment số 1–5 👇", "Trong năm năng lực này, bạn cần năng lực nào nhất cho dự án hiện tại? Comment cho mình biết nhé."),
  ], { screen: SCR }),
];
