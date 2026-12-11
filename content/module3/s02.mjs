// Module 3 · Section 03 — Risks, limits and failure modes
import { cards, check, flow, hook, item, outro, quiz, setSeries, slides, story, video } from "../lib.mjs";

setSeries("M3");
const RK = "m3-risks-and-failure-modes";
const AS = "m3-assess-the-risks";

export default [
  video("03.1", "5 nhóm rủi ro lặp lại của hệ thống LLM", [
    hook("Risks & failure modes", ["Control đã đặt.", "Nó chặn", "mối đe doạ nào?"], ["mối đe doạ nào?"],
      "Bạn đã đặt các control. Giờ hãy xác định chính xác chúng bảo vệ trước mối đe doạ nào. Phần lớn rủi ro của hệ thống LLM rơi vào năm nhóm lặp đi lặp lại.", "alert", "red"),
    item(1, 5, "5 nhóm rủi ro", "Direct prompt injection", "Người dùng tạo input để ghi đè chỉ dẫn hệ thống, chuyển hướng hành vi.",
      "Một, direct prompt injection: người dùng tạo input nhằm ghi đè chỉ dẫn của hệ thống và chuyển hướng hành vi của nó.", "spark", "red"),
    item(2, 5, "5 nhóm rủi ro", "Indirect prompt injection", "Chỉ dẫn độc hại đi vào qua nội dung retrieval hoặc tool output — input screening không bắt được.",
      "Hai, indirect prompt injection: chỉ dẫn độc hại đi vào qua nội dung retrieval hoặc tool output, thứ mô hình coi là đáng tin cậy, và input screening ở cửa người dùng không bắt được.", "doc", "amber"),
    item(3, 5, "5 nhóm rủi ro", "Token-budget exhaustion", "Input quá cỡ hoặc bị nhồi đệm: cắt cụt công việc hoặc thổi phồng chi phí.",
      "Ba, token-budget exhaustion: input quá cỡ hoặc bị cố tình nhồi đệm tiêu hết ngân sách context hay output, làm cắt cụt công việc hoặc thổi phồng chi phí.", "bpm", "blue"),
    item(4, 5, "5 nhóm rủi ro", "Tool and action abuse", "Mô hình bị dẫn dụ gọi side-effecting tool ngoài chính sách.",
      "Bốn, tool and action abuse: mô hình bị dẫn dụ gọi một side-effecting tool ngoài chính sách. Đây đúng là chế độ lỗi mà action-authorization control tồn tại để chặn.", "toolbox", "purple"),
    item(5, 5, "5 nhóm rủi ro", "Data exposure", "Trường nhạy cảm lọt vào context hoặc log — rò rỉ độc lập với hành vi mô hình.",
      "Năm, data exposure: trường dữ liệu nhạy cảm lọt vào context window hoặc log ở nơi không được phép. Đây là một vụ rò rỉ độc lập với hành vi mô hình: dữ liệu đã nằm sai chỗ thì sự cố đã xảy ra, dù mô hình cư xử tốt đến đâu.", "ban", "green"),
    quiz("Kiểm tra nhanh", "Điều gì phân biệt indirect prompt injection với direct?", [
      "Nó chỉ xảy ra khi log đã được mã hoá",
      "Chỉ dẫn độc hại đến qua nội dung retrieval hoặc tool output, input screening không bắt được",
      "Nó cần tăng max_tokens",
    ], 1, "Nguồn độc hại là nội dung mô hình coi là đáng tin cậy, không phải người dùng.",
      "Điều gì phân biệt indirect prompt injection với direct prompt injection? Dừng video và chọn nhé. Đáp án là chỉ dẫn độc hại đi vào qua nội dung retrieval hoặc tool output mà mô hình coi là đáng tin cậy, và input screening ở cửa người dùng không bắt được."),
    outro(["Hệ thống của bạn", "hở nhất ở", "nhóm rủi ro nào?"], "Comment 1–5 👇", "Hệ thống của bạn đang hở nhất ở nhóm rủi ro nào trong năm nhóm? Comment nhé."),
  ], { screen: RK }),

  video("03.2", "Đánh giá lỗ hổng và lập tài liệu rủi ro bàn giao", [
    hook("Risks · Assessment", ["Đánh giá rủi ro", "là một", "hiện vật bàn giao"], ["hiện vật bàn giao"],
      "Kiến trúc sư được kỳ vọng thực hiện và lập tài liệu đánh giá rủi ro cho hệ thống đề xuất, như một hạng mục bàn giao bảo mật. Không phải một cuộc trò chuyện, mà là một tài liệu.", "doc"),
    flow("Đi dọc request path và data path", [
      ["User input", "Kẻ tấn công gõ gì vào?"],
      ["Retrieved content", "Tài liệu truy xuất mang theo gì?"],
      ["Tool output", "Công cụ trả về điều gì?"],
      ["Model output", "Mô hình có thể nói gì?"],
      ["System logs", "Cái gì bị ghi lại?"],
    ], "Đi dọc request path và data path cùng lúc. Tại từng điểm: user input, retrieved content, tool output, chính model output, và system logs, hãy hỏi kẻ tấn công có thể làm gì, và control nào đang chắn đường. Tìm mọi vị trí chưa có control nơi một cuộc tấn công khả dĩ có thể xảy ra."),
    check("Mỗi rủi ro trong tài liệu", "4 thông tin bắt buộc", [
      "Nhóm rủi ro",
      "Thành phần bị ảnh hưởng",
      "Khả năng xảy ra và mức độ tác động",
      "Control giảm thiểu, kèm owner và evidence artifact",
    ], "Với mỗi rủi ro nhận diện được, ghi rõ: nhóm rủi ro, thành phần bị ảnh hưởng, đánh giá khả năng xảy ra và mức độ tác động, cùng control giảm thiểu kèm owner và evidence artifact. Đó chính là tài liệu chuyên viên thẩm định bảo mật sẽ ký duyệt, và là thứ bài tổng hợp cuối module kỳ vọng bạn tạo ra.", "green"),
    outro(["Hệ thống của bạn", "có tài liệu", "đánh giá rủi ro chưa?"], "Comment có / chưa 👇", "Hệ thống AI của bạn đã có tài liệu đánh giá rủi ro bằng văn bản chưa? Comment nhé."),
  ], { screen: RK }),

  video("03.3", "Kiểm tra: đánh giá rủi ro cho agent hỗ trợ có công cụ hoàn tiền", [
    hook("Checkpoint · Risks", ["Retrieval + refund tool", "+ log mọi request.", "Rủi ro ở đâu?"], ["Rủi ro ở đâu?"],
      "Bạn thẩm định một kiến trúc đề xuất. Hãy tìm ít nhất ba nhóm rủi ro, và với mỗi rủi ro nêu một biện pháp giảm thiểu.", "eye", "amber"),
    story("Đề bài", "Agent hỗ trợ khách hàng",
      "Truy xuất câu trả lời từ kho tri thức của đối tác. Thực hiện hoàn tiền qua một công cụ kết nối. Toàn bộ hoạt động được ghi vào request log.",
      "Một agent hỗ trợ khách hàng truy xuất câu trả lời từ kho tri thức của đối tác, và thực hiện hoàn tiền qua một công cụ kết nối. Toàn bộ hoạt động đều được ghi vào request log. Dừng video, viết ra ít nhất ba rủi ro kèm biện pháp giảm thiểu, rồi xem đáp án mẫu.", "amber", "Kiến trúc đề xuất"),
    slides("Đáp án mẫu", [
      ["Indirect prompt injection · kho tri thức", "Coi văn bản truy xuất là không đáng tin; screening cả nội dung và tool input, không chỉ user input.", "doc"],
      ["Tool abuse · công cụ hoàn tiền", "Action-authorization check chạy trước khi refund tool thực thi, độc lập với model output.", "toolbox"],
      ["Token-budget exhaustion · tài liệu lớn", "Chunking, giới hạn input, giám sát ngân sách để không bị cắt cụt âm thầm.", "bpm"],
      ["Data exposure · request log", "Server-side redaction các trường nhạy cảm trước khi ghi log.", "ban"],
    ], "Đáp án mẫu. Một, indirect prompt injection qua kho tri thức: coi văn bản truy xuất là không đáng tin cậy, và screening cả nội dung lẫn tool input, không chỉ user input. Hai, tool and action abuse trên công cụ hoàn tiền: một action-authorization check chạy trước khi refund tool thực thi, độc lập với model output. Ba, token-budget exhaustion với tài liệu lớn: chunking, giới hạn input và giám sát ngân sách, để một tài liệu lớn không âm thầm cắt cụt công việc. Bốn, data exposure trong request log: server-side redaction các trường nhạy cảm trước khi ghi log.", "blue"),
    quiz("Kiểm tra nhanh", "Biện pháp đúng cho rủi ro lạm dụng công cụ hoàn tiền?", [
      "Nhắc Claude lịch sự trong prompt đừng hoàn tiền trái phép",
      "Action-authorization check trước khi tool thực thi, độc lập với model output",
      "Ghi log sau khi hoàn tiền rồi xem lại vào quý sau",
    ], 1, "Chỉ dẫn không phải cơ chế cưỡng chế; xem log sau là quá muộn.",
      "Biện pháp đúng cho rủi ro lạm dụng công cụ hoàn tiền là gì? Dừng video và chọn nhé. Đáp án là một action-authorization check chạy trước khi công cụ thực thi, độc lập với model output. Nhắc trong prompt không phải cơ chế cưỡng chế, còn xem log sau thì đã quá muộn."),
    outro(["Bạn tìm được", "mấy rủi ro?"], "Comment số rủi ro 👇", "Bạn tìm được mấy rủi ro trên bốn trong đáp án mẫu? Comment nhé."),
  ], { screen: AS }),
];
