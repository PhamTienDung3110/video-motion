// Section 06 — Kiến trúc tham chiếu (screens 16–18)
import { cards, chat, compare, hook, item, outro, quiz, quote, slides, stat, tier, video } from "../lib.mjs";

const REF = "5 kiến trúc tham chiếu";

export default [
  video("06.1", "Kiến trúc tham chiếu: Agent & RAG — đúng và sai", [
    hook("Kiến trúc tham chiếu", ["Những hình mẫu", "cả ngành đã", "trả giá để học"], ["trả giá để học"],
      "Mẫu thiết kế cho bạn hình dáng tổng thể. Câu hỏi tiếp theo: cấu trúc đó đấu nối với mọi thứ xung quanh thế nào? Kiến trúc tham chiếu chính là sơ đồ đấu nối.", "frame"),
    cards("Kiến trúc tham chiếu là gì", [
      ["doc", "Tài liệu tham khảo", "Không phải bản vẽ để làm y nguyên từng nét", "blue"],
      ["bulb", "Hiểu để khái quát", "Chọn hình mẫu, chỉnh cho workload, biết khi nào cần kết hợp", "green"],
      ["frame", "Số ít mẫu đã kiểm chứng", "Hầu hết bài toán đối tác ánh xạ về vài mẫu quen thuộc", "amber"],
    ], "Kiến trúc tham chiếu là tài liệu tham khảo, không phải bản vẽ để làm y nguyên. Mỗi workload có đặc thù riêng, nên mục tiêu là hiểu đủ sâu để khái quát: chọn hình mẫu phù hợp, điều chỉnh cho workload, và nhận ra khi nào cần kết hợp nhiều mẫu. Hầu hết bài toán của đối tác ánh xạ về một số ít kiến trúc đã được kiểm chứng."),
    item(1, 5, REF, "Agent", "Mô hình tự chọn tool và thứ tự. Kiểm soát bằng giới hạn quyền tool và ngân sách số lượt. Dùng khi lộ trình không viết trước được.",
      "Mẫu một: Agent. Mô hình hướng tới mục tiêu bằng cách tự quyết gọi công cụ nào, theo thứ tự nào. Quyền tự chủ được kiểm soát bằng giới hạn những gì công cụ được làm, và ngân sách số lượt tối đa. Dùng khi lộ trình không viết trước được: điều tra codebase, tổng hợp nhiều nguồn, phân loại ca khách hàng phức tạp.", "robot", "red"),
    compare("Agent · nơi dự án hay sai", ["Sai", "Tool thay đổi trạng thái không có người duyệt, không giới hạn lượt, không đo được đã đạt mục tiêu chưa"], ["Đúng", "Giới hạn quyền tool + ngân sách số lượt + tiêu chí đạt mục tiêu"],
      "Nơi dự án hay sai: quyền tự chủ không giới hạn. Trao cho mô hình công cụ thay đổi trạng thái mà không có người rà soát, không giới hạn số lượt, và không có cách đo mục tiêu đã đạt chưa.", "green"),
    item(2, 5, REF, "RAG · Tạo sinh tăng cường truy xuất", "Kho tri thức ổn định (tài liệu sản phẩm, quy định) được chia chunk, lập chỉ mục; chunk liên quan được đưa vào ngữ cảnh.",
      "Mẫu hai: RAG, tạo sinh tăng cường truy xuất. Một kho tri thức ổn định, như tài liệu sản phẩm, tài liệu nội bộ hay văn bản quy định, được chia nhỏ và lập chỉ mục. Khi có câu hỏi, những đoạn liên quan nhất được truy xuất và đưa vào mô hình làm ngữ cảnh.", "doc", "blue"),
    compare("RAG · nơi dự án hay sai", ["Sai", "Dùng RAG cho trạng thái trực tiếp: tình trạng đơn, tồn kho, hàng đợi ticket"], ["Đúng", "RAG cho tri thức ổn định — chỉ mục chỉ là bản chụp tại lúc lập chỉ mục"],
      "Nơi dự án hay sai: dùng RAG để trả lời câu hỏi về trạng thái trực tiếp, như tình trạng đơn hàng, tồn kho, hàng đợi ticket. Chỉ mục chỉ là bản chụp tại thời điểm lập. Dữ liệu gốc đổi từ lần làm mới gần nhất thì câu trả lời sẽ sai.", "green"),
    outro(["Bạn có đang", "RAG dữ liệu “sống”?"], "Comment để cùng soi 👇", "Hệ thống của bạn có đang dùng RAG cho dữ liệu thay đổi liên tục không? Comment để cùng soi nhé."),
  ]),

  video("06.2", "Kiến trúc tham chiếu: xử lý tài liệu, phân loại ticket, coding agent", [
    hook("Kiến trúc tham chiếu · tiếp", ["Tài liệu", "Ticket", "Coding agent"], ["Coding agent"],
      "Ba kiến trúc tham chiếu còn lại: đường ống xử lý tài liệu, phân loại ticket chăm sóc khách hàng, và coding agent. Mỗi mẫu đều có nơi dự án hay sai.", "frame", "blue"),
    item(3, 5, REF, "Đường ống xử lý tài liệu → Evaluator-optimizer", "OCR, trích trường theo schema, kiểm tra hợp lệ, định tuyến ngoại lệ. Lần trích đầu ở ca biên chưa đủ tin cậy.",
      "Mẫu ba: đường ống xử lý tài liệu, thường dùng Evaluator-optimizer. Trích dữ liệu có cấu trúc từ hồ sơ bồi thường, hoá đơn, hợp đồng: OCR, trích trường theo schema, kiểm tra hợp lệ và định tuyến ngoại lệ. Dùng Evaluator-optimizer vì lần trích đầu ở ca biên chưa đủ tin cậy.", "doc", "amber"),
    compare("Xử lý tài liệu · nơi hay sai", ["Sai", "Không có luồng ngoại lệ — kết quả độ tin cậy thấp đi chung đường với tài liệu sạch"], ["Đúng", "Kết quả độ tin cậy thấp rẽ sang chốt chặn của con người"],
      "Nơi hay sai: không có luồng xử lý ngoại lệ. Kết quả trích xuất độ tin cậy thấp vẫn đi chung đường ống với tài liệu sạch, không có người chặn lại để bắt ca trích sai.", "green"),
    item(4, 5, REF, "Phân loại ticket → Routing", "Phân loại ý định rồi định tuyến: truy xuất tri thức cho câu hỏi tài liệu, API giao dịch cho trạng thái trực tiếp, người duyệt cho hành động lớn.",
      "Mẫu bốn: chăm sóc khách hàng và phân loại ticket, dùng Routing. Phân loại ý định rồi định tuyến tới đúng backend: tầng truy xuất tri thức cho câu hỏi về tài liệu, API giao dịch cho trạng thái trực tiếp như tình trạng đơn hay thay đổi tài khoản, và tầng phê duyệt của con người cho hành động hệ quả lớn.", "pin", "green"),
    cards("Phân loại ticket · 3 lỗi hay gặp", [
      ["ban", "Truy xuất cho tình trạng đơn", "Thay vì gọi API giao dịch trực tiếp", "red"],
      ["grad", "Không có đường chuyển cấp", "Không leo thang được lên nhân viên", "amber"],
      ["robot", "Agent trước khi đo Routing", "Triển khai biến thể agent khi workflow đơn giản chưa được đo", "blue"],
    ], "Ba lỗi hay gặp: dùng truy xuất cho tình trạng đơn hàng thay vì gọi API trực tiếp; không có lộ trình chuyển cấp lên nhân viên; và triển khai biến thể agent trước khi đo lường đầy đủ workflow định tuyến đơn giản hơn."),
    item(5, 5, REF, "Coding agent", "Giai đoạn 1 agentic: điều tra codebase. Giai đoạn 2 tất định: parse → plan → propose → test → review.",
      "Mẫu năm: coding agent, chia hai giai đoạn. Giai đoạn một mang tính agentic: điều tra codebase để hiểu cần đổi gì, vì lộ trình khám phá codebase lạ không viết trước được. Giai đoạn hai tất định: phân tích, lập kế hoạch, đề xuất, kiểm thử, rà soát. Subagent nhận tác vụ cô lập, đủ ngữ cảnh để làm nhưng không quá nhiều đến mất kiểm soát.", "code", "red"),
    cards("Coding agent · 3 lỗi hay gặp", [
      ["ban", "Tự sửa và commit", "Không có cổng rà soát của con người", "red"],
      ["eye", "Không đo hồi quy", "Thiếu eval theo từng ngôn ngữ / framework", "amber"],
      ["comment", "Coi như cuộc trò chuyện", "Thay vì đường ống có điểm bàn giao rõ", "blue"],
    ], "Ba lỗi hay gặp của coding agent: để agent tự sửa và commit mà không có cổng rà soát; không theo dõi tỷ lệ hồi quy trên bộ eval cho từng ngôn ngữ hay framework; và coi cả quá trình như một cuộc trò chuyện thay vì một đường ống có điểm bàn giao rõ ràng."),
    outro(["Bạn đang xây", "mẫu nào trong 5?"], "Comment 1–5 👇", "Bạn đang xây mẫu nào trong năm kiến trúc tham chiếu? Comment nhé."),
  ]),

  video("06.3", "Một mẫu hay kết hợp nhiều mẫu? Và sai lầm phổ biến nhất", [
    hook("Kết hợp kiến trúc", ["1 mẫu", "hay", "2 mẫu?"], ["2 mẫu?"],
      "Bài toán thật thường nằm ngay ranh giới giữa hai kiến trúc. Khi nào nên kết hợp, và khi nào chỉ là đang né một quyết định?", "toolbox", "amber"),
    cards("Kết hợp đôi khi là đúng", [
      ["pin", "Routing → Agent", "Một số ý định chuyển sang vòng lặp điều tra kiểu agentic", "blue"],
      ["doc", "Xử lý tài liệu → RAG", "Gặp ngoại lệ thì truy xuất văn bản chính sách", "green"],
    ], "Một workflow định tuyến có thể chuyển một số ý định sang vòng lặp điều tra kiểu agent. Một đường ống xử lý tài liệu có thể dùng RAG trên văn bản chính sách khi gặp ngoại lệ. Kết hợp nhiều mẫu đôi khi chính là câu trả lời đúng."),
    compare("Lý do tìm đến mẫu thứ hai", ["Sai", "Vì chưa rõ mình đang giải bài toán gì"], ["Đúng", "Hai phần của bài toán có cơ chế lỗi khác nhau, đáng quản lý tách biệt"],
      "Điều quan trọng là lý do. Chỉ kết hợp khi hai phần bài toán có cơ chế lỗi khác nhau và đáng để quản lý tách biệt. Nếu tìm đến mẫu thứ hai chỉ vì chưa rõ mình đang giải gì, đó là một quyết định thiết kế bạn đang trì hoãn, không phải một mẫu bạn đang áp dụng.", "green"),
    cards("Cái giá của kết hợp", [
      ["toolbox", "Gần gấp đôi bề mặt bảo trì", "Khi còn phân vân, hãy chọn một", "amber"],
      ["eye", "Mỗi kiến trúc một eval contract", "Eval tách biệt — tổng thể khoẻ vẫn có thể giấu lỗi bên dưới", "blue"],
    ], "Kết hợp hai kiến trúc làm tăng gần gấp đôi bề mặt phải bảo trì. Khi còn phân vân, hãy chọn một. Và mỗi kiến trúc mang hợp đồng đánh giá riêng: cần bộ eval tách biệt cho từng phần, vì hệ thống trông khoẻ ở tầng tổng thể vẫn có thể giấu lỗi ở một thành phần."),
    quote("Sai lầm phổ biến nhất: dùng truy xuất ở nơi đáng lẽ phải dùng tool call.", "Kiến trúc tham chiếu", "trạng thái trực tiếp ≠ tri thức",
      "Sai lầm kiến trúc tham chiếu phổ biến nhất là dùng truy xuất ở nơi đáng lẽ phải dùng tool call.", "red"),
    cards("Dấu hiệu nhận biết", [
      ["alert", "Chunk lỗi thời", "Kết quả đổi sau mỗi lần làm mới chỉ mục", "red"],
      ["ban", "Mâu thuẫn với CSDL", "Câu trả lời khác dữ liệu trong hệ thống gốc", "amber"],
      ["wrench", "Cách sửa", "Gọi thẳng hệ thống giữ trạng thái — không phải embedding tốt hơn", "green"],
    ], "Dấu hiệu: chunk lỗi thời, kết quả đổi sau mỗi lần làm mới chỉ mục, câu trả lời mâu thuẫn với cơ sở dữ liệu. Mô hình embedding tốt hơn hay làm mới thường xuyên hơn đều không sửa được. Hãy gọi thẳng hệ thống đang giữ trạng thái trực tiếp. Lỗi này tạo ra câu trả lời lỗi thời nhưng đầy tự tin, độ trễ bình thường, không báo lỗi, cho tới khi người dùng phát hiện."),
    outro(["Bạn kết hợp", "mấy mẫu?"], "Comment kiến trúc của bạn 👇", "Hệ thống của bạn đang kết hợp mấy mẫu kiến trúc? Comment nhé."),
  ]),

  video("06.4", "Cảnh giác: đơn #88412 — khi RAG trả lời trạng thái đơn hàng", [
    hook("Lưu ý · Trace thực tế", ["“Đơn đã giao”", "nhưng thực ra", "đang bị hoàn về"], ["đang bị hoàn về"],
      "Trace thực tế từ trợ lý chăm sóc khách hàng của một nhà bán lẻ điện tử. Khách hỏi về đơn hàng tám tám bốn một hai, và nhận được câu trả lời sai một cách rất tự tin.", "alert", "red"),
    cards("Chỉ mục truy xuất ra 2 chunk", [
      ["doc", "Chunk #1 · tương đồng 0.78", "“Đơn #88412 đặt 11/6, giao đi 12/6 qua chuyển phát tiêu chuẩn. Mã vận đơn AB123…”", "blue"],
      ["doc", "Chunk #2 · tương đồng 0.74", "“Đơn #88412 đang được xử lý. Dự kiến xuất kho trong 24 giờ.”", "amber"],
    ], "Chỉ mục truy xuất ra hai đoạn. Đoạn một, độ tương đồng không phẩy bảy tám: đơn đặt ngày mười một tháng sáu, giao đi ngày mười hai, mã vận đơn AB một hai ba. Đoạn hai, độ tương đồng không phẩy bảy bốn: đơn đang được xử lý, dự kiến xuất kho trong hai mươi bốn giờ."),
    chat("Trợ lý CSKH", [
      ["me", "Đơn #88412 của tôi đâu rồi?"],
      ["them", "Đơn của bạn đã được giao đi ngày 12/6 qua chuyển phát tiêu chuẩn. Mã vận đơn: AB123…"],
    ], "Và mô hình trả lời: đơn của bạn đã được giao đi ngày mười hai tháng sáu, qua chuyển phát tiêu chuẩn. Nghe rất chắc chắn.", "blue", "nhà bán lẻ điện tử"),
    quote("Thực tế: đơn đã xuất kho, bị hoàn về trạm trung chuyển vì hỏng tem nhãn, đang chờ phát lại.", "Trạng thái thật", "không nằm trong chunk nào",
      "Thực tế: đơn đã xuất kho, bị hoàn về trạm trung chuyển do hỏng tem nhãn, và đang chờ phát lại. Trạng thái này không nằm trong bất kỳ đoạn nào, vì chỉ mục chỉ ghi điều từng đúng lúc nó được viết. Trong khi đó, API của đối tác đã có sẵn công cụ lấy trạng thái đơn trực tiếp. Nó đã không được gọi.", "red"),
    slides("Điều gì đã hỏng", [
      ["Lỗi sai phạm trù", "Truy xuất đúng cho tri thức (FAQ, chính sách), sai cho trạng thái giao dịch.", "ban"],
      ["Lỗi kiến trúc dữ liệu", "Trạng thái trực tiếp bị lập chỉ mục thành văn bản — tìm trên bản chụp quá khứ thay vì hỏi hệ thống gốc.", "doc"],
      ["Tương đồng ≠ sự thật", "Điểm cao chỉ nghĩa là gần về ngữ nghĩa, không phải đúng hơn.", "eye"],
      ["Cách sửa: tool call", "Không phải chunk tốt hơn hay làm mới nhanh hơn — gọi dịch vụ tra cứu đơn hàng.", "wrench"],
    ], "Bốn điều đã hỏng. Một, lỗi sai phạm trù: truy xuất đúng cho tri thức như FAQ và chính sách, nhưng sai cho trạng thái giao dịch. Hai, đây là lỗi kiến trúc dữ liệu, không phải lỗi truy xuất: trạng thái trực tiếp bị lập chỉ mục thành văn bản. Ba, độ tương đồng không phải sự thật: điểm cao chỉ nghĩa là gần về ngữ nghĩa. Bốn, cách sửa là một tool call tới dịch vụ tra cứu đơn hàng, không phải chunk tốt hơn hay ngưỡng cao hơn.", "red"),
    compare("Nguyên tắc truy xuất", ["Truy xuất cho trạng thái trực tiếp", "Câu trả lời trôi chảy, tự tin — và sai, không có tín hiệu lỗi"], ["Đúng chỗ", "Truy xuất cho tri thức ổn định · Tool use cho trạng thái trực tiếp"],
      "Nguyên tắc: truy xuất dành cho tri thức ổn định, đúng hôm qua và vẫn đúng ngày mai. Tool use dành cho trạng thái trực tiếp, do một hệ thống quản lý và thay đổi độc lập với chỉ mục của bạn. Hai loại dữ liệu, hai kiểu truy cập, hai cơ chế.", "green"),
    quiz("Ôn nhanh", "Trạng thái thật của đơn #88412 nằm ở đâu?", [
      "Chunk #1 (0.78)",
      "Chunk #2 (0.74)",
      "Không chunk nào — chỉ có ở hệ thống gốc",
    ], 2, "Chỉ mục chỉ chứa bản chụp lỗi thời.",
      "Câu hỏi: trạng thái thật của đơn tám tám bốn một hai nằm ở đâu? Đáp án là C: không đoạn nào cả, chỉ có ở hệ thống gốc."),
    outro(["Hệ thống bạn", "có lỗi này không?"], "Comment để cùng soi 👇", "Hệ thống của bạn có chỗ nào đang truy xuất thứ lẽ ra phải gọi tool không? Comment nhé."),
  ]),

  video("06.5", "Kiểm tra: phản biện sơ đồ kiến trúc chăm sóc khách hàng", [
    hook("Kiểm tra · Phản biện sơ đồ", ["6 thành phần", "3 lỗi", "bạn thấy không?"], ["bạn thấy không?"],
      "Sơ đồ kiến trúc của một hệ thống phân loại chăm sóc khách hàng. Sáu thành phần, ba cái áp dụng sai kiến trúc tham chiếu. Dừng video và tìm thử nhé.", "eye", "amber"),
    slides("Sơ đồ · 6 thành phần", [
      ["1. Bộ phân loại ý định", "Một lời gọi Claude.", "brain"],
      ["2. Truy xuất “Chỉ mục trạng thái đơn hàng”", "Order Status Index.", "doc"],
      ["3. Truy xuất “Kho tài liệu sản phẩm”", "Product Manual Corpus.", "doc"],
      ["4. Vòng lặp agent", "Tool: hoàn tiền, huỷ đơn, cập nhật địa chỉ.", "robot"],
      ["5. (thiếu) Chuyển cấp lên nhân viên", "Không có lộ trình leo thang.", "grad"],
      ["6. Bộ soạn phản hồi", "Một lời gọi Claude.", "comment"],
    ], "Sáu thành phần: một, bộ phân loại ý định. Hai, truy xuất trên chỉ mục trạng thái đơn hàng. Ba, truy xuất trên kho tài liệu sản phẩm. Bốn, vòng lặp agent với công cụ hoàn tiền, huỷ đơn, cập nhật địa chỉ. Năm, thiếu lộ trình chuyển cấp lên nhân viên. Sáu, bộ soạn phản hồi.", "blue"),
    tier("Đáp án", ["Hợp lý", "Áp dụng sai"], [
      ["1 · Phân loại ý định", "Hợp lý"],
      ["2 · RAG trạng thái đơn", "Áp dụng sai"],
      ["3 · RAG tài liệu sản phẩm", "Hợp lý"],
      ["4 · Agent hoàn tiền/huỷ đơn", "Áp dụng sai"],
      ["5 · Thiếu chuyển cấp", "Áp dụng sai"],
      ["6 · Soạn phản hồi", "Hợp lý"],
    ], "Đáp án: hai, bốn và năm là áp dụng sai. Một, ba và sáu là thiết kế hợp lý: phân loại ý định và soạn phản hồi là thế mạnh của Claude, còn tài liệu sản phẩm là kho tri thức ổn định, đúng chỗ cho RAG.", "red"),
    item(1, 3, "3 lỗi", "#2 · RAG cho trạng thái trực tiếp", "Trạng thái đơn phải lấy qua tool call tới API giao dịch, không phải chỉ mục chụp tĩnh.",
      "Lỗi ở thành phần hai: dùng truy xuất cho trạng thái trực tiếp. Trạng thái đơn phải lấy qua tool call tới API giao dịch.", "ban", "red"),
    item(2, 3, "3 lỗi", "#4 · Agent tự chủ quá sớm", "Tool thay đổi trạng thái diện rộng, không người rà soát, chưa đo workflow định tuyến trước.",
      "Lỗi ở thành phần bốn: vòng lặp agent tự chủ với công cụ hoàn tiền, huỷ đơn, đổi địa chỉ, không có người rà soát, và triển khai khi chưa đo workflow định tuyến đơn giản hơn.", "robot", "amber"),
    item(3, 3, "3 lỗi", "#5 · Thiếu chuyển cấp lên con người", "Phân loại CSKH bắt buộc có tầng chuyển cấp và phê duyệt cho hành động lớn và ngoại lệ.",
      "Lỗi ở thành phần năm: thiếu lộ trình chuyển cấp. Hệ thống chăm sóc khách hàng bắt buộc có tầng chuyển cấp và phê duyệt của con người cho hành động hệ quả lớn và ngoại lệ.", "grad", "blue"),
    outro(["Bạn tìm đúng", "mấy/3?"], "Comment điểm của bạn 👇", "Bạn tìm đúng mấy trên ba lỗi? Comment nhé. Phần tiếp theo: thiết kế đường ống RAG."),
  ]),
];
