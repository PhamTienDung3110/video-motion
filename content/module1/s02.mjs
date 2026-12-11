// Screen 2 — Cách Claude hoạt động: 4 đặc tính kiến trúc sư phải thiết kế xoay quanh
import { cards, check, hook, item, outro, quiz, quote, slides, story, video } from "../lib.mjs";

const T = 4;
const L = "4 đặc tính của Claude";

export default [
  video("02.1", "4 đặc tính của Claude — không phải lỗi, mà là quy luật", [
    hook("Cách Claude hoạt động", ["4 đặc tính", "không phải lỗi", "mà là quy luật"], ["mà là quy luật"],
      "Trước khi quyết định Claude nên làm gì trong một giải pháp, bạn cần hiểu Claude hoạt động thế nào. Có bốn đặc tính sẽ định hình mọi quyết định thiết kế phía sau.", "brain"),
    quote("Không đặc tính nào là lỗi cần sửa. Mỗi đặc tính là một quy luật bạn phải thiết kế xoay quanh.", "Kiến trúc sư giải pháp", "như kỹ sư kết cấu hiểu vật liệu",
      "Không đặc tính nào trong số này là một lỗi cần sửa. Mỗi đặc tính là một quy luật bạn phải thiết kế xoay quanh, giống như kỹ sư kết cấu thiết kế dựa trên đặc tính của vật liệu xây dựng."),
    slides(L, [
      ["Dự đoán token kế tiếp", "Giỏi theo mẫu hình phổ biến, dễ sai ở chi tiết cụ thể.", "spark"],
      ["Tri thức", "Tin được ở chủ đề phổ biến, kém tin ở chủ đề hiếm hoặc hay thay đổi.", "brain"],
      ["Bộ nhớ làm việc", "Chỉ thấy những gì nằm trong context window — giới hạn cứng.", "doc"],
      ["Khả năng điều hướng", "Theo tốt chỉ dẫn ngắn, cụ thể; yếu với chỉ dẫn mơ hồ và tính toán chính xác.", "wrench"],
    ], "Bốn đặc tính đó là: một, dự đoán token kế tiếp. Hai, tri thức. Ba, bộ nhớ làm việc. Và bốn, khả năng điều hướng. Mỗi đặc tính là một cặp: chính thứ giúp Claude làm tốt ở tình huống này lại khiến nó thất bại ở tình huống khác.", "blue"),
    cards("Đọc mỗi đặc tính như một bộ ba", [
      ["star", "Khả năng", "Claude làm tốt ở đâu", "green"],
      ["alert", "Giới hạn", "Claude dễ thất bại ở đâu", "red"],
      ["wrench", "Giảm thiểu", "Kiến trúc sư phải làm gì", "blue"],
    ], "Hãy đọc mỗi đặc tính như một bộ ba: khả năng, giới hạn đi kèm, và biện pháp giảm thiểu mà kiến trúc sư phải áp dụng. Bạn chưa cần quyết định thiết kế nào lúc này, chỉ cần gọi đúng tên và hiểu hệ quả của từng đặc tính."),
    outro(["Đặc tính nào", "từng làm bạn 'toang'?"], "Comment 1–4 👇", "Trong bốn đặc tính này, đặc tính nào từng làm dự án của bạn gặp sự cố? Comment cho mình biết nhé."),
  ]),

  video("02.2", "Dự đoán token kế tiếp & Tri thức", [
    hook("Đặc tính 1 & 2", ["Trông rất đúng", "nhưng", "thực tế lại sai"], ["thực tế lại sai"],
      "Claude có thể viết ra một câu trông cực kỳ chính xác, nhưng thực tế lại sai. Vì sao? Câu trả lời nằm ở hai đặc tính đầu tiên.", "alert", "red"),
    item(1, T, L, "Dự đoán token kế tiếp", "Mô hình sinh văn bản bằng cách đoán token tiếp theo theo mẫu hình đã học.",
      "Đặc tính thứ nhất: dự đoán token kế tiếp. Claude sinh văn bản bằng cách đoán phần tiếp theo dựa trên các mẫu hình đã học.", "spark", "blue"),
    cards("Dự đoán token kế tiếp", [
      ["star", "Khả năng", "Tóm tắt, định dạng lại, giải thích khái niệm đã rõ ràng", "green"],
      ["alert", "Giới hạn", "Tên riêng, ngày tháng, trích dẫn, số liệu thống kê", "red"],
      ["wrench", "Giảm thiểu", "Trích dẫn nguồn, báo mức không chắc chắn, vòng lặp sinh–kiểm chứng", "blue"],
    ], "Nó làm tốt các việc theo mẫu hình phổ biến: tóm tắt, định dạng lại, giải thích khái niệm đã rõ ràng. Nhưng mọi tác vụ cần chính xác chi tiết đều rủi ro, đặc biệt là tên riêng, ngày tháng, trích dẫn và số liệu thống kê. Cách giảm thiểu: dùng trích dẫn nguồn, cơ chế báo hiệu mức độ không chắc chắn, và vòng lặp sinh rồi kiểm chứng. Tra cứu dữ kiện cụ thể thì đi qua tool call hoặc nguồn dữ liệu tin cậy."),
    item(2, T, L, "Tri thức", "Phổ biến, gần đây, nhất quán → tin được. Hiếm, ngách, tranh cãi, hay đổi → kém tin.",
      "Đặc tính thứ hai: tri thức. Claude đáng tin với chủ đề phổ biến, cập nhật gần đây và xuất hiện nhất quán trong dữ liệu huấn luyện. Còn chủ đề hiếm gặp, chuyên sâu ngách, còn tranh cãi hoặc thay đổi thường xuyên thì kém tin cậy.", "brain", "green"),
    cards("Điểm nguy hiểm của Tri thức", [
      ["comment", "Cùng một giọng tự tin", "Thông tin lỗi thời nói giống hệt sự thật đã khẳng định", "red"],
      ["wrench", "Nguồn chân lý bên ngoài", "Tìm kiếm web, RAG, tool use, MCP server", "blue"],
      ["doc", "Cấp lại dữ liệu", "Khi cần cập nhật hoặc thẩm quyền nguồn, đừng trông vào dữ liệu huấn luyện", "green"],
    ], "Điểm nguy hiểm là mô hình trình bày thông tin lỗi thời với cùng giọng tự tin như khi nói sự thật. Giải pháp: dùng tìm kiếm web, truy xuất dữ liệu, tool use hoặc MCP server để biến một hệ thống bên ngoài thành nguồn chân lý. Khi tính cập nhật hay thẩm quyền nguồn quan trọng, hãy chủ động cung cấp lại dữ liệu thay vì trông vào tri thức có sẵn của mô hình."),
    quiz("Ôn nhanh", "Rủi ro 'trông đúng nhưng sai' tập trung ở đâu?", [
      "Tóm tắt đoạn văn dài",
      "Tên riêng, ngày tháng, trích dẫn, số liệu",
      "Định dạng JSON thành bảng",
    ], 1, "Chi tiết cụ thể → đi qua tool hoặc nguồn tin cậy.",
      "Câu hỏi nhanh: rủi ro trông đúng nhưng thực tế sai tập trung ở đâu? Tóm tắt đoạn văn dài, tên riêng ngày tháng trích dẫn và số liệu, hay định dạng JSON thành bảng? Đáp án là B."),
    outro(["Bạn kiểm chứng", "số liệu AI thế nào?"], "Chia sẻ cách của bạn 👇", "Bạn thường kiểm chứng số liệu do AI đưa ra bằng cách nào? Chia sẻ ở phần bình luận nhé."),
  ]),

  video("02.3", "Bộ nhớ làm việc — 3 lỗi ở giới hạn context window", [
    hook("Đặc tính 3 · Bộ nhớ làm việc", ["Ngoài cửa sổ", "là", "không tồn tại"], ["không tồn tại"],
      "Đặc tính thứ ba: bộ nhớ làm việc. Claude chỉ thấy những gì nằm gọn trong context window. Thứ gì nằm ngoài cửa sổ đó, với mô hình, coi như không tồn tại.", "doc", "blue"),
    item(3, T, L, "Bộ nhớ làm việc", "Context window là giới hạn cứng. Hai lỗi khác nhau xảy ra ở giới hạn này — và rất dễ nhầm.",
      "Context window là một giới hạn cứng. Có hai kiểu lỗi khác nhau xảy ra tại giới hạn này, và chúng rất dễ bị nhầm lẫn với nhau.", "doc", "amber"),
    cards("3 tín hiệu ở giới hạn context window", [
      ["ban", "400 invalid_request_error", "Vượt giới hạn token → bị từ chối trước khi sinh", "amber"],
      ["ban", "413 request_too_large", "Body thô vượt giới hạn byte → bị từ chối trước khi sinh", "blue"],
      ["alert", "model_context_window_exceeded", "Prompt vừa, nhưng sinh chạm trần → dừng sớm, đầu ra bị cắt", "red"],
    ], "Kiểu thứ nhất là yêu cầu quá cỡ, bị từ chối trước khi mô hình bắt đầu sinh. Nếu vượt giới hạn token của mô hình, API trả lỗi bốn trăm, invalid request error. Nếu phần thân yêu cầu thô vượt giới hạn byte, API trả lỗi bốn trăm mười ba, request too large. Kiểu thứ hai nguy hiểm hơn: prompt vẫn vừa, nhưng quá trình sinh chạm trần cửa sổ và phải dừng sớm, trả về lý do dừng model context window exceeded, với đầu ra bị cắt cụt."),
    check("Phòng tránh & giảm thiểu", "Quản lý bộ nhớ làm việc", [
      "Kiểm tra trường usage trên mọi phản hồi",
      "Dùng API đếm token trước khi gửi",
      "Tải ngữ cảnh tăng dần, chia nhỏ tài liệu",
      "Đặt thông tin trọng yếu lên đầu",
      "Tóm tắt qua các lượt khi hội thoại dài",
    ], "Để tránh chạm giới hạn: kiểm tra trường usage trên mọi phản hồi và dùng API đếm token trước khi gửi. Về thiết kế: tải ngữ cảnh tăng dần, chia nhỏ tài liệu, đặt thông tin trọng yếu lên đầu. Với công việc kéo dài, dùng Projects để quản lý phạm vi, và tạo thói quen tóm tắt qua các lượt khi hội thoại bắt đầu dài.", "blue"),
    quiz("Ôn nhanh", "Body thô của request vượt giới hạn byte của API. Lỗi nào trả về?", [
      "400 invalid_request_error",
      "413 request_too_large",
      "model_context_window_exceeded",
    ], 1, "Giới hạn byte → 413. Giới hạn token → 400.",
      "Câu hỏi: phần thân yêu cầu thô vượt quá giới hạn byte của API. API trả về lỗi nào? Bốn trăm, bốn trăm mười ba, hay model context window exceeded? Đáp án là B: bốn trăm mười ba, request too large."),
    quiz("Ôn nhanh", "Prompt vừa, nhưng phản hồi chạm trần cửa sổ giữa chừng. Chuyện gì xảy ra?", [
      "API từ chối ngay với lỗi 400",
      "Mô hình tự tóm tắt rồi chạy tiếp",
      "Dừng sớm, đầu ra bị cắt cụt",
    ], 2, "Lý do dừng: model_context_window_exceeded.",
      "Câu tiếp: prompt vẫn vừa, nhưng phản hồi chạm trần cửa sổ giữa chừng. Điều gì xảy ra? API từ chối ngay, mô hình tự tóm tắt rồi chạy tiếp, hay dừng sớm với đầu ra bị cắt cụt? Đáp án là C."),
    outro(["Bạn từng gặp", "lỗi nào trong 3 lỗi?"], "Comment 400 / 413 / cắt cụt 👇", "Bạn từng gặp lỗi nào trong ba lỗi này? Comment cho mình biết nhé."),
  ]),

  video("02.4", "Khả năng điều hướng — đúng câu chữ, sai mục đích", [
    hook("Đặc tính 4 · Khả năng điều hướng", ["Làm đúng", "từng câu chữ", "nhưng sai mục đích"], ["sai mục đích"],
      "Đặc tính thứ tư: khả năng điều hướng. Claude có thể tuân theo đúng từng câu chữ của chỉ dẫn, nhưng lại đi chệch khỏi mục đích thực sự của bạn.", "wrench", "amber"),
    item(4, T, L, "Khả năng điều hướng", "Theo tốt chỉ dẫn ngắn, cụ thể, kiểm chứng được — định dạng rõ, giới hạn độ dài rõ, vai trò rõ.",
      "Claude làm tốt với chỉ dẫn ngắn gọn, cụ thể và kiểm chứng được: định dạng rõ ràng, giới hạn độ dài minh bạch, vai trò được xác định rõ.", "wrench", "green"),
    cards("Giới hạn của khả năng điều hướng", [
      ["comment", "Chỉ dẫn mơ hồ", "Trừu tượng, thiếu tiêu chí kiểm chứng", "red"],
      ["brain", "Suy luận quá dài", "Chuỗi bước dài dễ trôi khỏi mục tiêu", "amber"],
      ["code", "Toán & logic chính xác", "Rủi ro cao → để tính toán tất định hoặc tool đảm nhiệm", "blue"],
    ], "Giới hạn nằm ở chỉ dẫn trừu tượng hoặc mơ hồ, chuỗi suy luận dài, và các tác vụ đòi hỏi tính toán số học hay logic chính xác. Với độ chính xác số học ở mức rủi ro cao, tính toán tất định hoặc thực thi công cụ phải là nơi đảm nhiệm câu trả lời, không phải mô hình."),
    check("Giảm thiểu", "Điều hướng Claude cho chắc", [
      "System prompt rõ vai trò và ràng buộc",
      "Structured outputs cho định dạng",
      "Code execution cho logic chính xác",
      "Nêu lại mục tiêu bên cạnh chỉ dẫn",
    ], "Cách giảm thiểu: dùng system prompt, structured outputs và thực thi mã nguồn cho mọi tác vụ cần độ chính xác logic. Và khi mục đích thực sự với câu chữ chỉ dẫn có nguy cơ lệch nhau, hãy nêu rõ lại mục tiêu ngay bên cạnh chỉ dẫn.", "green"),
    quiz("Ôn nhanh", "Ai nên đảm nhiệm câu trả lời số học rủi ro cao?", [
      "Chuỗi suy luận dài trong prompt",
      "Tính toán tất định hoặc thực thi công cụ",
      "Bắt mô hình tính lại ba lần",
    ], 1, "Số liệu quan trọng → code hoặc tool, không phải mô hình.",
      "Câu hỏi nhanh: thành phần nào nên đảm nhiệm câu trả lời cho phép tính rủi ro cao? Chuỗi suy luận dài trong prompt, tính toán tất định hoặc thực thi công cụ, hay bắt mô hình tính lại ba lần? Đáp án là B."),
    outro(["Chỉ dẫn nào của bạn", "từng bị hiểu sai?"], "Kể mình nghe 👇", "Bạn từng viết chỉ dẫn nào mà AI làm đúng câu chữ nhưng sai ý chưa? Kể mình nghe nhé."),
  ]),

  video("02.5", "Từ đặc tính đến hệ quả thiết kế", [
    hook("Hệ quả thiết kế", ["Demo chạy ngon", "5 lần", "≠ hệ thống ổn định"], ["≠ hệ thống ổn định"],
      "Demo chạy trơn tru năm lần liên tiếp, có nghĩa là hệ thống ổn định không? Câu trả lời là không. Hãy nối mỗi đặc tính với hệ quả thiết kế của nó.", "eye", "red"),
    item(1, T, "Hệ quả thiết kế", "Tính bất định", "Cùng đầu vào, đầu ra có thể khác. Không thể chứng nhận một hành vi mới quan sát một lần → cần khung đánh giá.",
      "Một: tính bất định. Cùng một đầu vào có thể cho đầu ra khác nhau qua các lần chạy. Bạn không thể chứng nhận một hành vi mới chỉ quan sát một lần, và đó là lý do các khung đánh giá tồn tại.", "spark", "blue"),
    item(2, T, "Hệ quả thiết kế", "Ngữ cảnh là tài nguyên hữu hạn", "Đưa gì vào, theo thứ tự nào, lược bỏ gì — đều là quyết định thiết kế ảnh hưởng chất lượng và chi phí.",
      "Hai: ngữ cảnh là tài nguyên hữu hạn, với ngân sách token cố định. Đưa gì vào, theo thứ tự nào, lược bỏ thứ gì, đều là quyết định thiết kế ảnh hưởng trực tiếp tới chất lượng lẫn chi phí vận hành.", "doc", "green"),
    item(3, T, "Hệ quả thiết kế", "Tự tin ≠ chính xác", "Câu sai nói trôi chảy như câu đúng → con người kiểm duyệt và cơ chế xác minh là lựa chọn kiến trúc cốt lõi.",
      "Ba: sự tự tin không đồng nghĩa với tính chính xác. Claude có thể trả lời sai với giọng chắc chắn như khi đúng. Vì vậy con người kiểm duyệt và cơ chế xác minh là lựa chọn kiến trúc cốt lõi, không phải phần thêm vào sau cùng.", "eye", "amber"),
    item(4, T, "Hệ quả thiết kế", "Ranh giới tri thức & năng lực", "Chủ đề hiếm, nội bộ, hay đổi → dùng tìm kiếm, truy xuất, công cụ, MCP làm nguồn chân lý.",
      "Bốn: ranh giới tri thức và năng lực. Với chủ đề hiếm gặp, nội bộ riêng tư hoặc thay đổi nhanh, hãy dùng tìm kiếm web, truy xuất dữ liệu, công cụ và MCP để hệ thống bên ngoài làm nguồn chân lý.", "pin", "red"),
    story("Kịch bản thất bại", "Pipeline đối soát tài chính trôi lệch ở tuần thứ 2",
      "Demo chạy trơn tru 5 lần liên tiếp, đội ngũ kết luận mô hình có tính tất định. Pipeline đối soát lên production, coi mỗi đầu ra là kết quả cố định, không có lớp kiểm tra nào. Tuần thứ hai, cùng một bản sao kê xử lý lại cho ra phân loại khác. Lỗi chỉ lộ ra khi một chuyên viên tình cờ chạy lại một lô dữ liệu.",
      "Kịch bản thật: một kiến trúc sư thấy demo chạy trơn tru năm lần và kết luận mô hình có tính tất định. Đội ngũ đưa pipeline đối soát tài chính lên production, coi mỗi đầu ra là kết quả cố định, không xây lớp kiểm tra nào. Đến tuần thứ hai, cùng một bản sao kê, xử lý lại cho ra phân loại khác. Lỗi chỉ bị phát hiện khi một chuyên viên tình cờ chạy lại một lô dữ liệu.", "red"),
    quote("Một bản demo không phải là bằng chứng cho tính tất định.", "Bài học", "4 đặc tính luôn hiện hữu dù kiến trúc có thừa nhận hay không",
      "Bài học không phải là mô hình kém tin cậy. Bài học là: một bản demo không phải bằng chứng cho tính tất định, và bốn đặc tính này luôn hiện hữu, bất kể kiến trúc của bạn có thừa nhận chúng hay không."),
    cards("Bỏ qua 4 đặc tính thì sao?", [
      ["alert", "Chi phí", "Cái giá chỉ lộ ra sau khi ra mắt — lúc sửa đắt nhất", "red"],
      ["comment", "Độ phức tạp", "Gọi đúng tên vấn đề thay vì cãi nhau 'đủ tốt chưa'", "blue"],
      ["eye", "Rủi ro", "Không báo lỗi — âm thầm trôi lệch tới khi kiểm toán", "amber"],
    ], "Bỏ qua bốn đặc tính là sai lầm tốn kém nhất, vì cái giá chỉ lộ ra sau khi ra mắt, khi sửa đắt nhất và lấy lại niềm tin khó nhất. Gọi đúng tên đặc tính giúp các cuộc thảo luận thiết kế đi đúng trọng tâm. Và rủi ro lớn nhất: hệ thống không tự báo lỗi, nó âm thầm trôi lệch cho tới lúc kiểm toán hoặc người dùng phàn nàn."),
    outro(["Hệ thống của bạn", "có lớp kiểm tra chưa?"], "Comment Có / Chưa 👇", "Hệ thống AI của bạn đã có lớp kiểm tra đầu ra chưa? Comment có hoặc chưa nhé."),
  ]),

  video("02.6", "Quiz: Bạn hiểu Claude đến đâu?", [
    hook("Kiểm tra nhanh", ["5 câu hỏi", "về cách", "Claude hoạt động"], ["Claude hoạt động"],
      "Năm câu hỏi nhanh để kiểm tra bạn đã nắm bốn đặc tính của Claude chưa. Dừng video và chọn đáp án trước khi xem lời giải nhé.", "bulb", "amber"),
    quiz("Câu 1/5", "Chủ đề hay thay đổi, cần nguồn có thẩm quyền. Kiến trúc sư nên làm gì?", [
      "Tin vào tri thức của mô hình vì nó rất tự tin",
      "Dùng web, RAG, tool, MCP làm nguồn chân lý",
      "Tăng độ dài đầu ra tối đa",
    ], 1, "Hệ thống bên ngoài là nguồn chân lý, không phải mô hình.",
      "Câu một: chủ đề hay thay đổi và cần nguồn có thẩm quyền. Kiến trúc sư nên làm gì? Đáp án là B: dùng tìm kiếm web, truy xuất, công cụ hoặc MCP làm nguồn chân lý, và chủ động cung cấp lại dữ liệu."),
    quiz("Câu 2/5", "Mục đích thật và câu chữ chỉ dẫn có thể lệch nhau. Nên làm gì?", [
      "Viết chỉ dẫn trừu tượng hơn",
      "Tách thành hai lời gọi API",
      "Nêu lại mục tiêu bên cạnh chỉ dẫn",
    ], 2, "Nói rõ mục tiêu để mô hình không bám câu chữ.",
      "Câu hai: khi mục đích thật và câu chữ chỉ dẫn có nguy cơ lệch nhau, nên làm gì? Đáp án là C: nêu rõ lại mục tiêu ngay bên cạnh chỉ dẫn."),
    quiz("Câu 3/5", "Request vượt giới hạn token của mô hình. API trả về gì?", [
      "400 invalid_request_error",
      "413 request_too_large",
      "Tự cắt cụt âm thầm",
    ], 0, "Token → 400. Byte → 413.",
      "Câu ba: yêu cầu vượt giới hạn token của mô hình. API trả về gì? Đáp án là A: lỗi bốn trăm, invalid request error. Còn vượt giới hạn byte mới là bốn trăm mười ba."),
    quiz("Câu 4/5", "Demo chạy ngon 5 lần rồi trôi lệch ở production. Bài học là gì?", [
      "Mô hình không dùng được cho doanh nghiệp",
      "Demo không phải bằng chứng cho tính tất định",
      "Cần demo 10 lần thay vì 5",
    ], 1, "Bốn đặc tính luôn hiện hữu — phải thiết kế xoay quanh chúng.",
      "Câu bốn: demo chạy ngon năm lần rồi trôi lệch ở production. Bài học là gì? Đáp án là B: một bản demo không phải bằng chứng cho tính tất định."),
    quiz("Câu 5/5", "Hệ thống không thiết kế xoay quanh 4 đặc tính sẽ ra sao?", [
      "Báo lỗi nghiêm trọng ngay khi khởi động",
      "Âm thầm trôi lệch, chỉ lộ khi kiểm toán",
      "Tự chuyển sang mã tất định",
    ], 1, "Không có cảnh báo — chỉ có trôi lệch âm thầm.",
      "Câu năm: hệ thống không được thiết kế xoay quanh bốn đặc tính sẽ ra sao? Đáp án là B: nó không báo lỗi, mà âm thầm trôi lệch, chỉ bị phát hiện khi kiểm toán hoặc khi người dùng phàn nàn."),
    outro(["Bạn đúng", "mấy câu?"], "Comment điểm của bạn 👇", "Bạn trả lời đúng mấy câu trên năm? Comment điểm của bạn nhé."),
  ]),
];
