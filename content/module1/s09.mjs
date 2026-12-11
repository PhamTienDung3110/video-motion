// Section 09 — Prompt như một phần kiến trúc (screens 24–27)
import { cards, check, compare, flow, hook, item, outro, quiz, quote, slides, story, tier, video } from "../lib.mjs";

const TECH = "3 kỹ thuật prompt";
const CACHE = "4 cơ chế caching";

export default [
  video("09.1", "System prompt doanh nghiệp & template an toàn", [
    hook("Prompt là kiến trúc", ["Prompt không phải", "một câu bạn gõ", "mà là một tài sản"], ["mà là một tài sản"],
      "Ở quy mô doanh nghiệp, prompt không phải một câu bạn gõ ra, mà là một tài sản bạn thiết kế: system prompt, template tái sử dụng, và hàng rào bảo vệ giữ cả hai an toàn, nhất quán.", "doc", "purple"),
    cards("Hai loại tạo tác khác nhau", [
      ["comment", "Prompt dùng một lần", "Viết cho một cuộc trò chuyện", "blue"],
      ["frame", "System prompt doanh nghiệp", "Hàng trăm request/ngày phụ thuộc — mơ hồ bị nhân lên mỗi request", "amber"],
    ],
      "Một system prompt cho cuộc trò chuyện dùng một lần, và một system prompt mà hàng trăm yêu cầu mỗi ngày phụ thuộc vào, là hai loại tạo tác hoàn toàn khác. Khi tái sử dụng ở quy mô lớn, sự mơ hồ là một khiếm khuyết bị nhân lên qua từng yêu cầu.", "green"),
    cards("System prompt có cấu trúc", [
      ["frame", "Vai trò & phạm vi", "Tuyên bố mạch lạc mô hình là ai, làm gì", "blue"],
      ["ban", "Ràng buộc", "Điều tuyệt đối không làm · điều luôn phải làm", "red"],
      ["doc", "Hợp đồng đầu ra", "Hình dạng phản hồi bắt buộc", "green"],
    ], "Phiên bản doanh nghiệp có cấu trúc rõ ràng: tuyên bố vai trò và phạm vi, các ràng buộc mô hình phải giữ, gồm điều tuyệt đối không làm và điều luôn phải làm, và một hợp đồng đầu ra chỉ rõ hình dạng phản hồi bắt buộc."),
    cards("Template = ô tham số + khung giàn cố định", [
      ["wrench", "Ô tham số hoá", "Phần thay đổi theo từng yêu cầu", "amber"],
      ["frame", "Khung giàn cố định", "Mang theo đảm bảo nhất quán và an toàn", "blue"],
      ["star", "An toàn là mặc định", "Điền ô không thể gỡ ràng buộc — tự thừa kế guardrail", "green"],
    ], "Template là system prompt có các ô tham số hoá, đặt trong một khung giàn cố định. Khung cố định mang các đảm bảo nhất quán và an toàn, sao cho điền vào một ô không thể vô tình gỡ một ràng buộc. Template tốt biến con đường an toàn thành mặc định: người dùng chỉ đưa nội dung biến thiên và tự động thừa kế hàng rào bảo vệ."),
    outro(["System prompt của bạn", "có hợp đồng đầu ra?"], "Comment Có / Chưa 👇", "System prompt của bạn đã có hợp đồng đầu ra rõ ràng chưa? Comment nhé."),
  ]),

  video("09.2", "Mô tả (Description) & chẩn đoán prompt đặc tả thiếu", [
    hook("Năng lực Mô tả", ["Chỗ prompt", "im lặng", "mô hình sẽ ứng biến"], ["mô hình sẽ ứng biến"],
      "Mô tả là một trong bốn năng lực AI Fluency: kỷ luật nói cho mô hình biết chính xác bạn muốn gì. Nó là ranh giới giữa prompt chạy được lúc demo và prompt đứng vững trên production.", "comment", "blue"),
    check("Prompt mô tả tốt phải gọi tên", "Mô tả rõ 3 thứ", [
      "Phạm vi: cái gì trong, cái gì ngoài giới hạn",
      "Định dạng: hợp đồng đầu ra chính xác",
      "Ràng buộc: quy tắc không bao giờ được vi phạm",
    ], "Một prompt mô tả tốt gọi tên rõ ba thứ: phạm vi, những gì nằm trong và ngoài giới hạn. Định dạng, hợp đồng đầu ra chính xác. Và ràng buộc, những quy tắc tuyệt đối không được vi phạm.", "blue"),
    quote("Đặc tả thiếu là khoảng trống mô hình tự lấp bằng giả định riêng — mỗi lần một khác.", "Lỗi then chốt", "và đó là tính bất định bạn không muốn",
      "Đặc tả thiếu là khoảng trống mà mô hình tự lấp bằng giả định của riêng nó, mỗi lần một khác. Đây là lỗi then chốt cần đề phòng.", "red"),
    flow("Chẩn đoán khoảng trống", [
      ["Liệt kê mọi yêu cầu với đầu ra", "Đầu ra phải đáp ứng những gì?"],
      ["Prompt đã nói rõ chưa?", "Hay chỉ hy vọng mô hình tự hiểu"],
      ["Biến ngầm hiểu thành tường minh", "Nhắc lại mục tiêu, gọi tên định dạng, đóng khung ràng buộc"],
    ], "Kỹ năng của kiến trúc sư là đọc prompt để tìm những gì nó chưa nói. Với mỗi yêu cầu mà đầu ra phải đáp ứng, hỏi xem prompt đã nêu rõ hay chỉ hy vọng mô hình tự hiểu. Cách sửa là biến điều ngầm hiểu thành tường minh: nhắc lại mục tiêu, gọi tên định dạng, đóng khung ràng buộc.", "green"),
    cards("Chi phí · Độ phức tạp · Rủi ro", [
      ["alert", "Chi phí", "Prompt mơ hồ trả giá ở mọi request phải sửa, chạy lại, dọn dẹp", "red"],
      ["frame", "Độ phức tạp", "Template gom phức tạp vào một chỗ để rà soát và quản trị", "blue"],
      ["ban", "Rủi ro", "Guardrail đặc tả thiếu tệ hơn không có — vỏ kiểm soát không thực chất", "amber"],
    ], "Prompt mơ hồ trả giá ở mọi yêu cầu phải sửa, chạy lại, hay con người dọn dẹp. Template gom độ phức tạp vào một chỗ để rà soát và quản trị. Và một hàng rào bảo vệ đặc tả thiếu còn tệ hơn không có, vì nó tạo vẻ ngoài kiểm soát mà không có thực chất. Ràng buộc mà mô hình âm thầm lách qua được thì không phải ràng buộc."),
    outro(["Prompt của bạn", "im lặng ở đâu?"], "Comment khoảng trống bạn tìm ra 👇", "Thử đọc lại prompt của bạn: nó đang im lặng ở chỗ nào? Comment nhé."),
  ]),

  video("09.3", "Zero-shot, Few-shot hay Chain-of-thought?", [
    hook("Kỹ thuật prompt", ["Chọn kỹ thuật", "theo độ phức tạp", "không theo thói quen"], ["không theo thói quen"],
      "Khi prompt đã được thiết kế để tái sử dụng, câu hỏi tiếp theo là dùng kỹ thuật nào bên trong. Kỹ thuật chọn theo độ phức tạp của tác vụ, không theo thói quen.", "bulb", "amber"),
    item(1, 3, TECH, "Zero-shot", "Chỉ chỉ dẫn, không ví dụ. Hợp tác vụ đặc tả rõ, mô hình đã làm ổn định. Là mặc định nên thử đầu tiên.",
      "Một: zero-shot, chỉ có chỉ dẫn, không kèm ví dụ. Hợp với tác vụ đặc tả rõ mà mô hình đã làm ổn định. Đây là mặc định nên thử đầu tiên.", "spark", "green"),
    item(2, 3, TECH, "Few-shot", "Vài ví dụ đầu vào/đầu ra trong prompt. Hợp khi định dạng hoặc phán đoán dễ minh hoạ hơn là mô tả.",
      "Hai: few-shot, đưa vài ví dụ đầu vào và đầu ra vào prompt. Hợp khi định dạng hoặc phán đoán mong muốn dễ minh hoạ hơn là mô tả bằng lời.", "doc", "blue"),
    item(3, 3, TECH, "Chain-of-thought", "Yêu cầu suy luận từng bước trước khi trả lời. Hợp suy luận nhiều bước, logic số học, khi lộ trình quyết định đáp án.",
      "Ba: chain of thought, yêu cầu mô hình suy luận từng bước trước khi trả lời. Hợp với suy luận nhiều bước, logic dạng số học, hoặc khi lộ trình suy luận quyết định đáp án.", "brain", "amber"),
    quote("Bắt đầu zero-shot. Chỉ thêm ví dụ khi cần. Chỉ thêm suy luận khi cấu trúc tác vụ đòi hỏi.", "Lộ trình tăng bậc", "mỗi bậc đều thêm token và độ trễ",
      "Lộ trình tăng bậc phải có chủ đích: bắt đầu zero-shot, chỉ thêm ví dụ nếu tác vụ thật sự cần, chỉ thêm suy luận tường minh nếu cấu trúc đòi hỏi. Mỗi bậc đều thêm token và độ trễ, nên chọn kỹ thuật nhẹ nhất đủ đáp ứng."),
    cards("Hai điều dễ bỏ sót", [
      ["brain", "Prompt không “chạy giống nhau” mọi mô hình", "Cặp prompt–mô hình mới là thứ lên production → chặn bằng eval", "blue"],
      ["eye", "Thiên lệch cài vào prompt", "Câu dẫn dắt, ví dụ lệch một phía, giả định sẵn", "red"],
    ], "Hai điều dễ bỏ sót. Một: cùng một prompt không hành xử giống nhau qua các bậc mô hình. Mô hình mạnh hơn có thể cần ít ví dụ hơn. Prompt tinh chỉnh cho mô hình này chỉ là điểm khởi đầu cho mô hình khác, nên mỗi lần đổi mô hình phải qua eval. Hai: thiên lệch. Câu chữ dẫn dắt, bộ ví dụ chỉ minh hoạ một kiểu tình huống, giả định cài sẵn, đều lái đầu ra. Hãy diễn đạt trung lập và cân bằng ví dụ."),
    cards("Chi phí · Độ phức tạp · Rủi ro", [
      ["alert", "Chi phí", "Chain-of-thought khi không cần = thuế định kỳ trên mọi lời gọi", "red"],
      ["wrench", "Độ phức tạp", "Ví dụ few-shot phải bảo trì — ví dụ cũ âm thầm lái sai", "blue"],
      ["eye", "Rủi ro", "Thiên lệch vô hình ở từng đầu ra, chỉ lộ khi tổng hợp", "amber"],
    ], "Kỹ thuật nặng tốn token và độ trễ trên mọi lời gọi, dùng chain of thought khi không cần là một khoản thuế định kỳ. Ví dụ few-shot là nội dung phải bảo trì, ví dụ lỗi thời sẽ âm thầm lái sai. Và thiên lệch gần như vô hình ở từng đầu ra, chỉ lộ ra khi tổng hợp số liệu."),
    outro(["Bạn hay lạm dụng", "kỹ thuật nào?"], "Comment nhé 👇", "Bạn hay lạm dụng kỹ thuật nào nhất: few-shot hay chain of thought? Comment nhé."),
  ]),

  video("09.4", "Kiểm tra: chọn kỹ thuật prompt cho 4 tác vụ", [
    hook("Kiểm tra · Ma trận kỹ thuật", ["4 tác vụ", "zero, few", "hay chain-of-thought?"], ["hay chain-of-thought?"],
      "Bốn tác vụ, ba kỹ thuật. Chọn kỹ thuật nhẹ nhất đủ đáp ứng cho từng tác vụ. Dừng video và tự chọn trước nhé.", "bulb", "amber"),
    slides("4 tác vụ", [
      ["1. Phân loại ticket", "Vào 5 danh mục chuẩn: thanh toán, kỹ thuật, đổi trả, tài khoản, chung.", "pin"],
      ["2. Trích trường hoá đơn", "Ngày, nhà cung cấp, số tiền — từ hoá đơn bố cục rất đa dạng.", "doc"],
      ["3. Điều khoản hợp đồng", "Có phát sinh trách nhiệm dưới 3 điều kiện tương tác nhau không?", "brain"],
      ["4. Tóm tắt mô tả sản phẩm", "Đoạn 400 từ thành 2 câu.", "scissors"],
    ], "Tác vụ một: phân loại ticket vào năm danh mục chuẩn. Hai: trích ngày, nhà cung cấp, số tiền từ hoá đơn có bố cục rất đa dạng. Ba: xác định điều khoản hợp đồng có phát sinh trách nhiệm dưới ba điều kiện tương tác nhau không. Bốn: tóm tắt mô tả sản phẩm bốn trăm từ thành hai câu.", "blue"),
    tier("Đáp án", ["Zero-shot", "Few-shot", "Chain-of-thought"], [
      ["1 · Phân loại 5 nhãn", "Zero-shot"], ["2 · Trích hoá đơn đa dạng", "Few-shot"], ["3 · 3 điều kiện pháp lý", "Chain-of-thought"], ["4 · Tóm tắt 2 câu", "Zero-shot"],
    ], "Đáp án. Phân loại năm nhãn chuẩn: zero-shot, vì đặc tả rõ và mô hình đã làm ổn định. Trích hoá đơn đa dạng: few-shot, vì đầu ra mong muốn dễ minh hoạ qua vài ví dụ hơn là mô tả. Ba điều kiện pháp lý tương tác: chain of thought, vì lộ trình logic quyết định kết luận. Tóm tắt hai câu: zero-shot, không cần tốn thêm token cho ví dụ hay suy luận.", "green"),
    outro(["Bạn chọn đúng", "mấy/4?"], "Comment điểm của bạn 👇", "Bạn chọn đúng mấy trên bốn tác vụ? Comment nhé."),
  ]),

  video("09.5", "Prompt caching: vì sao cache không bao giờ hit?", [
    hook("Prompt caching", ["Bật cache", "mà hoá đơn", "không giảm?"], ["không giảm?"],
      "Một đội đưa prompt phân tích tái sử dụng lên production, bật caching, nhưng không thấy tiết kiệm đồng nào. Vì sao?", "alert", "red"),
    story("Một bộ cache không bao giờ hit", "Nội dung động đứng trước khối chỉ dẫn cố định",
      "Đội đặt tài liệu cần phân tích (thay đổi mỗi request) ở đầu prompt, trước khối chỉ dẫn cố định lớn. Cache khớp theo tiền tố ổn định — nội dung động đứng đầu khiến tiền tố đổi ở mọi request, nên cache không bao giờ hit. Cách sửa: cố định trước, động sau.",
      "Nguyên nhân nằm ở thứ tự. Họ đặt tài liệu cần phân tích, thứ thay đổi mỗi yêu cầu, ở đầu prompt, trước khối chỉ dẫn cố định lớn. Cache khớp theo một tiền tố ổn định, nên nội dung động đứng đầu làm tiền tố đổi ở mọi yêu cầu, và cache không bao giờ hit. Cách sửa: nội dung cố định trước, nội dung động sau.", "red", "Đội phân tích"),
    item(1, 4, CACHE, "Điểm ngắt cache", "Đánh dấu ranh giới giữa phần cố định (cache được) và phần biến thiên. Giữ phần cố định thật sự cố định.",
      "Bốn cơ chế cần thiết kế xoay quanh. Một: điểm ngắt cache. Đánh dấu ranh giới giữa phần cố định có thể cache và phần biến thiên, và giữ phần cố định thật sự cố định.", "bookmark", "blue"),
    item(2, 4, CACHE, "Thứ tự nội dung", "Luôn tĩnh trước động: khối chỉ dẫn lớn đứng đầu, nội dung từng request sau điểm ngắt.",
      "Hai: thứ tự nội dung. Luôn đặt tĩnh trước động: khối chỉ dẫn lớn không đổi đứng đầu, nội dung riêng từng yêu cầu đặt sau điểm ngắt.", "frame", "green"),
    item(3, 4, CACHE, "Chọn thời gian sống (TTL)", "Gắn với tần suất nội dung cố định thay đổi và tần suất gọi prompt.",
      "Ba: chọn thời gian sống của cache. Gắn với tần suất phần cố định thay đổi và tần suất gọi prompt. Prompt gọi liên tục hưởng lợi từ cache sống lâu. Prompt hiếm khi gọi có thể không bao giờ bù lại chi phí ghi.", "bpm", "amber"),
    item(4, 4, CACHE, "Khi không đáng cache", "Ghi cache có phí riêng. Gọi thưa hoặc phần cố định nhỏ → có thể tốn hơn khoản tiết kiệm.",
      "Bốn: khi chi phí ghi cache không đáng. Ghi cache có phí riêng. Nếu prompt gọi thưa hoặc phần cố định nhỏ, caching có thể tốn hơn khoản tiết kiệm. Caching là quyết định thiết kế, không phải chế độ bật ở mọi nơi.", "ban", "red"),
    outro(["Prompt của bạn", "tĩnh trước hay động trước?"], "Comment nhé 👇", "Prompt của bạn đang đặt nội dung tĩnh trước hay động trước? Kiểm tra thử rồi comment nhé."),
  ]),

  video("09.6", "Thư viện prompt hay Skill?", [
    hook("Tái sử dụng prompt", ["Copy prompt", "qua nhiều nhóm", "= nhiều phiên bản trôi dạt"], ["= nhiều phiên bản trôi dạt"],
      "Làm sao cho cả đội chia sẻ và quản trị được prompt tái sử dụng? Có hai cách: thư viện prompt mô-đun, và Skill.", "bookmark", "green"),
    cards("Hai cách tái sử dụng", [
      ["toolbox", "Thư viện prompt mô-đun", "Mảnh prompt và template dùng chung, kỹ sư tự lắp trong code", "blue"],
      ["bookmark", "Skill", "SKILL.md đóng gói chỉ dẫn + script tuỳ chọn + phiên bản — một tạo tác được quản trị", "green"],
    ], "Thư viện prompt mô-đun là tập hợp dùng chung gồm các mảnh prompt và template, kỹ sư tự lắp ghép trong mã nguồn. Skill là đơn vị chính quy hơn, có phiên bản và tự chứa: một tệp SKILL chấm em đi đóng gói chỉ dẫn, script tuỳ chọn và phiên bản, để cả quy trình di chuyển như một tạo tác được quản trị."),
    slides("Thư viện prompt hay Skill?", [
      ["Tính lặp lại", "Thư viện: lắp ghép, tinh chỉnh mỗi lần dùng · Skill: quy trình ổn định, chạy giống nhau mọi lần.", "spark"],
      ["Phân phối", "Thư viện: trong một codebase hay một nhóm · Skill: qua nhiều nhóm, nhiều sản phẩm.", "pin"],
      ["Quản trị", "Thư viện: nhẹ, kỹ sư tự quản · Skill: phiên bản, phê duyệt, hoàn tác có sẵn.", "frame"],
    ], "Ba tiêu chí. Tính lặp lại: prompt lắp ghép và tinh chỉnh mỗi lần thì nghiêng về thư viện, quy trình ổn định chạy giống nhau thì nghiêng về Skill. Phân phối: trong một codebase thì thư viện, qua nhiều nhóm và sản phẩm thì Skill. Quản trị: nhẹ nhàng thì thư viện, cần phiên bản, phê duyệt, hoàn tác thì Skill.", "blue"),
    cards("Chi phí · Độ phức tạp · Rủi ro", [
      ["alert", "Chi phí", "Cache hit thì giảm mạnh, miss thì tăng — mô hình hoá trước khi áp dụng", "red"],
      ["bookmark", "Độ phức tạp", "Skill gom quy trình vào một đơn vị có phiên bản, hoàn tác được", "blue"],
      ["eye", "Rủi ro", "Prompt sao chép không quản trị → nhiều bản hơi khác, hành vi khác âm thầm", "amber"],
    ], "Caching giảm chi phí khi hit và tăng khi miss, nên hãy mô hình hoá tần suất gọi và kích thước tiền tố trước. Skill gom quy trình vào một đơn vị có phiên bản để rà soát và hoàn tác. Và rủi ro: prompt sao chép qua nhiều nhóm không quản trị sẽ trôi dạt thành nhiều phiên bản hơi khác nhau. Tái sử dụng có phiên bản chính là cơ chế kiểm soát."),
    outro(["Team bạn đã", "dùng Skill chưa?"], "Comment Có / Chưa 👇", "Team bạn đã đóng gói prompt thành Skill chưa? Comment nhé."),
  ]),

  video("09.7", "Bài tập: thiết kế tài sản prompt tái sử dụng", [
    hook("Bài tập thiết kế", ["Hàng trăm lần mỗi ngày", "cùng một thao tác", "thiết kế thế nào?"], ["thiết kế thế nào?"],
      "Bài tập: bộ phận hỗ trợ của đối tác làm cùng một thao tác hàng trăm lần mỗi ngày. Hãy thiết kế tài sản prompt tái sử dụng cho nó.", "doc", "amber"),
    story("Đề bài", "Bản nháp phản hồi hỗ trợ khách hàng",
      "Đầu vào: ticket của khách + phần liên quan trong sổ tay sản phẩm. Đầu ra: bản nháp phản hồi đúng giọng điệu đối tác, trích dẫn đúng mục sổ tay, tuyệt đối không hứa hoàn tiền hay mốc thời gian chưa được duyệt. Quyết định: (1) điểm ngắt cache, (2) cách thực thi guardrail, (3) template hay Skill.",
      "Từ ticket của khách và phần liên quan trong sổ tay sản phẩm, tạo bản nháp phản hồi đúng giọng điệu, trích dẫn đúng mục sổ tay, và tuyệt đối không hứa hoàn tiền hay mốc thời gian chưa được duyệt. Ba quyết định: điểm ngắt cache đặt ở đâu, thực thi hàng rào không hứa hẹn thế nào, và đóng gói thành template hay Skill. Dừng video và tự trả lời trước nhé.", "blue", "Đề bài"),
    item(1, 3, "Đáp án mẫu", "Điểm ngắt cache", "Vai trò, giọng điệu, hợp đồng đầu ra, guardrail lên đầu làm tiền tố ổn định; ticket + mục sổ tay đặt sau.",
      "Một: điểm ngắt cache. Đặt vai trò, quy tắc giọng điệu, hợp đồng đầu ra và hàng rào không hứa hẹn lên đầu làm tiền tố ổn định. Ticket và mục sổ tay là phần duy nhất thay đổi, đặt sau. Ở quy mô hàng trăm lời gọi mỗi ngày, tiền tố ổn định chính là nơi tạo ra khoản tiết kiệm.", "bookmark", "blue"),
    item(2, 3, "Đáp án mẫu", "Guardrail trong hợp đồng đầu ra", "Nhúng thành ràng buộc cấu trúc của định dạng — không chỉ là một câu trong phần vai trò.",
      "Hai: thực thi hàng rào bảo vệ. Nhúng thẳng vào hợp đồng đầu ra như một ràng buộc cấu trúc mà định dạng bắt buộc phải có. Một câu trong phần vai trò có thể bị trôi dạt bỏ qua. Ràng buộc nằm trong hợp đồng đầu ra định hình chính cấu trúc phản hồi.", "ban", "red"),
    item(3, 3, "Đáp án mẫu", "Đóng gói: Skill có phiên bản", "Quy trình ổn định, chạy hàng trăm lần mỗi ngày, cần phiên bản và hoàn tác.",
      "Ba: đóng gói thành một Skill có phiên bản. Quy trình ổn định, chạy giống hệt nhau hàng trăm lần mỗi ngày, và cần phiên bản lẫn hoàn tác. Template dán tay mà mỗi nhân viên tự giữ sẽ không có quản trị tập trung và trôi dạt theo thời gian.", "star", "green"),
    outro(["Bạn trả lời", "khác ở đâu?"], "Comment thiết kế của bạn 👇", "Thiết kế của bạn khác đáp án mẫu ở đâu? Comment nhé. Phần tiếp: điểm truy cập và quản trị."),
  ]),
];
