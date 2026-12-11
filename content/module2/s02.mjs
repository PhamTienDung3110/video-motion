// Module 2 · Section 02 — Đánh giá (Evals)
import { cards, check, compare, flow, hook, item, outro, quiz, quote, setSeries, slides, story, tier, video } from "../lib.mjs";

setSeries("M2");
const EV = "m2-evals-as-acceptance-criteria";
const WO = "m2-watch-out-wrong-eval-suite";
const SORT = "m2-sort-the-eval-types";

export default [
  video("02.1", "Viết eval trước khi viết mã: vì sao thứ tự quan trọng", [
    hook("Evals · Tiêu chí nghiệm thu", ["Xây xong", "rồi mới test?", "Ngược rồi"], ["Ngược rồi"],
      "Bạn đã có kiến trúc. Thứ bạn chưa có là sự tin chắc rằng nó đứng vững trước dữ liệu thật và người dùng không đoán trước được. Đó là việc của evals.", "eye", "red"),
    cards("Eval là gì?", [
      ["eye", "Phép kiểm thử có cấu trúc", "Kiểm tra hệ thống có trả về đầu ra đúng kỳ vọng hay không", "blue"],
      ["alert", "Bắt lỗi trước người dùng", "Chạy trước khi lên production và sau mỗi lần cập nhật mô hình", "amber"],
    ], "Eval, viết tắt của evaluation, là một phép kiểm thử có cấu trúc, kiểm tra xem hệ thống có trả về đầu ra đúng kỳ vọng và chính xác hay không. Nó cho phép bạn kiểm thử hành vi trước khi lên production, hoặc sau các lần cập nhật mô hình, để phát hiện vấn đề trước khi người dùng phát hiện hộ bạn."),
    compare("Thời điểm viết eval", ["Thói quen", "Xây xong hệ thống, nhìn thử thấy ổn, rồi mới kiểm thử như một bước QA cuối"], ["Nên làm", "Định nghĩa bộ eval ở đầu quá trình xây dựng, trước dòng mã production đầu tiên"],
      "Cách làm quen thuộc là xây xong hệ thống, nhìn thử thấy ổn, rồi mới kiểm thử ở cuối như một bước QA. Cách đó không phải lúc nào cũng tối ưu. Bộ eval thuộc về giai đoạn mở đầu, được định nghĩa trước khi viết mã production.", "green"),
    check("Viết eval trước buộc 3 điều xảy ra ngay", "Ba lợi ích của eval đi trước", [
      "Phát biểu “thành công” bằng chỉ số đo được",
      "Phơi bày giả định thiết kế khi đổi còn rẻ",
      "Có cổng đo xem đổi mô hình, prompt, truy xuất có thật sự tốt hơn",
    ], "Viết eval trước buộc ba điều vốn hay bị trì hoãn phải diễn ra ngay. Thứ nhất, phát biểu rõ thành công nghĩa là gì, bằng chỉ số đo lường được. Thứ hai, phơi bày sớm các giả định thiết kế, khi thay đổi chúng vẫn còn rẻ. Thứ ba, tạo ra một cổng kiểm soát, cho biết việc đổi mô hình, sửa prompt hay thay chiến lược truy xuất có thực sự cải thiện hệ thống một cách đo được hay không."),
    quote("Không viết được eval cho một hành vi, thì không có cách nào đáng tin để biết hành vi đó có tồn tại.", "Nguyên tắc", "mọi thay đổi khi đó đều không kiểm chứng được",
      "Thực tế, nếu bạn không thể viết eval cho một hành vi, bạn không có cách nào đáng tin để đo xem hành vi đó có tồn tại hay không. Đồng nghĩa mọi thay đổi trên hệ thống đều không thể kiểm chứng.", "blue"),
    outro(["Dự án của bạn", "viết eval", "trước hay sau?"], "Comment trước / sau 👇", "Ở dự án của bạn, eval được viết trước hay sau khi xây hệ thống? Comment trước hoặc sau nhé."),
  ], { screen: EV }),

  video("02.2", "Quy trình eval 5 giai đoạn: từ định nghĩa tác vụ đến hành động", [
    hook("Evals · Quy trình", ["5 giai đoạn", "mỗi bước", "một hiện vật"], ["một hiện vật"],
      "Một quy trình eval tốt chạy tuần tự qua năm giai đoạn. Mỗi giai đoạn tạo ra một hiện vật làm đầu vào cho giai đoạn kế tiếp.", "frame"),
    flow("Quy trình eval", [
      ["Định nghĩa tác vụ", "Đặc tả hành vi + prompt kiểm thử + tiêu chí đạt"],
      ["Tập dữ liệu chuẩn vàng", "Có nhãn, có đầu ra kỳ vọng, gồm cả ca biên"],
      ["Kiểm tra tự động", "Bản ghi đạt hoặc trượt cho từng mục"],
      ["Chấm bằng mô hình", "Điểm số kèm lập luận cho từng mục"],
      ["Diễn giải & hành động", "Điểm tổng thể, phân rã theo từng nhóm"],
    ], "Năm giai đoạn. Một: định nghĩa tác vụ, ra đặc tả hành vi, prompt kiểm thử và tiêu chí đạt. Hai: xây tập dữ liệu chuẩn vàng, có nhãn và đầu ra kỳ vọng. Ba: chạy kiểm tra tự động, ra bản ghi đạt hoặc trượt. Bốn: chấm bằng mô hình thẩm định, ra điểm kèm lập luận. Năm: diễn giải và hành động, ra điểm tổng thể phân rã theo từng nhóm."),
    item(1, 3, "Ba điểm dễ sai trong quy trình", "Định nghĩa mơ hồ → eval mơ hồ", "Mức cụ thể của đặc tả hành vi và prompt mới làm kết quả có ý nghĩa.",
      "Điểm dễ sai thứ nhất: định nghĩa tác vụ mơ hồ sẽ tạo ra eval mơ hồ. Chính mức độ cụ thể của đặc tả hành vi lẫn prompt kiểm thử mới làm cho kết quả có ý nghĩa.", "doc", "blue"),
    item(2, 3, "Ba điểm dễ sai trong quy trình", "Tập dữ liệu không đại diện", "Phải có ca biên và phản ví dụ — nếu không, điểm số vô nghĩa.",
      "Thứ hai: tập dữ liệu chuẩn vàng phải gom đúng những đầu vào hệ thống sẽ gặp, gồm cả ca biên và phản ví dụ. Nếu tập dữ liệu không mang tính đại diện, điểm số sẽ vô nghĩa.", "star", "amber"),
    item(3, 3, "Ba điểm dễ sai trong quy trình", "Chỉ nhìn điểm trung bình", "Tăng điểm trung bình nhưng tụt ở ca biên thì hệ thống không tốt hơn.",
      "Thứ ba: một thay đổi làm tăng điểm trung bình, nhưng âm thầm làm tụt chất lượng ở ca biên hoặc đầu vào đối kháng, không hề làm hệ thống tốt hơn. Vì vậy luôn phân rã điểm theo từng nhóm.", "alert", "red"),
    compare("Kiểm tra tự động vs. chấm bằng mô hình", ["Sai", "Dùng mô hình chấm cả những hành vi rạch ròi như định dạng hay schema"], ["Đúng", "Tự động cho hành vi rạch ròi; mô hình chấm cho giọng điệu, lập luận, ca biên"],
      "Giai đoạn ba và bốn chia việc rõ ràng. Kiểm tra tự động nhanh và rẻ, dùng cho hành vi rạch ròi: tuân thủ định dạng, kiểm định schema, tra cứu dữ kiện từ nguồn chuẩn. Mô hình thẩm định dùng cho hành vi cần diễn giải như giọng điệu, độ chính xác lập luận và sự phù hợp ở ca biên.", "green"),
    outro(["Bạn đang thiếu", "giai đoạn nào?"], "Comment 1–5 👇", "Quy trình eval của bạn đang thiếu giai đoạn nào trong năm giai đoạn? Comment nhé."),
  ], { screen: EV }),

  video("02.3", "Code-based, model-based hay human review?", [
    hook("Evals · 3 loại eval", ["Không phải", "hành vi nào", "cũng chấm như nhau"], ["cũng chấm như nhau"],
      "JSON hợp lệ hay không thì chỉ có một đáp án. Giọng điệu có đúng thương hiệu không thì cần phán đoán. Hai loại hành vi này cần hai loại công cụ đánh giá khác nhau.", "eye"),
    cards("3 loại eval, 3 mức chi phí", [
      ["code", "Code-based", "Hàm kiểm tra tất định · vài mili-giây · gần như miễn phí", "green"],
      ["robot", "Model-based", "Mô hình thẩm định chấm theo rubric · tốn như một lời gọi mô hình", "blue"],
      ["grad", "Human review", "Chuyên gia chấm · chậm và đắt nhất", "amber"],
    ], "Ba loại eval đánh đổi khác nhau giữa tốc độ và độ linh hoạt. Code-based eval chạy phép kiểm tra tất định trong vài mili-giây, chi phí gần như bằng không. Model-based eval dùng mô hình thẩm định để đánh giá đầu ra cần diễn giải, tốn xấp xỉ chính một lời gọi mô hình. Human review dựa vào phán đoán con người, là lựa chọn chậm nhất và đắt nhất."),
    slides("Dùng khi nào · giới hạn ở đâu", [
      ["Code-based", "Dùng cho định dạng, schema, độ dài, tra cứu chính xác. Giới hạn: không chấm được giọng điệu hay lập luận.", "code"],
      ["Model-based", "Dùng cho chất lượng phản hồi, tuân thủ chỉ dẫn, lập luận, an toàn. Giới hạn: có thể thiếu nhất quán ở ca ranh giới.", "robot"],
      ["Human review", "Dùng cho hành vi rủi ro cao hoặc mới mẻ, và để hiệu chuẩn mô hình chấm. Giới hạn: không mở rộng được nếu không lấy mẫu.", "grad"],
    ], "Code-based dùng cho mọi hành vi không mơ hồ: định dạng, đúng schema, độ dài, độ chính xác tra cứu. Nhưng nó không chấm được giọng điệu hay chất lượng lập luận. Model-based dùng cho hành vi cần diễn giải: chất lượng phản hồi, mức tuân thủ chỉ dẫn, độ chính xác lập luận, an toàn. Giới hạn là mô hình chấm có thể thiếu nhất quán ở ca ranh giới, và nếu không buộc nó sinh lập luận kèm điểm, sự thiếu nhất quán đó rất khó phát hiện. Human review dành cho hành vi rủi ro cao hoặc mới mẻ, và để hiệu chuẩn model-based eval. Nó chậm, tốn kém, và người chấm cũng có độ thiếu nhất quán riêng."),
    quiz("Kiểm tra nhanh", "Kiểm tra phản hồi luôn dưới 500 token nên dùng loại eval nào?", ["Model-based", "Code-based", "Human review"], 1,
      "Giới hạn độ dài là phép kiểm tra tất định — chạy bằng mã trong mili-giây.",
      "Kiểm tra phản hồi luôn dưới năm trăm token thì dùng loại eval nào? Model-based, code-based hay human review? Dừng video và chọn nhé. Đáp án là code-based, vì giới hạn độ dài là phép kiểm tra tất định, chạy bằng mã trong vài mili-giây, không tốn lời gọi API."),
    outro(["Team bạn đang", "dùng loại eval nào", "nhiều nhất?"], "Comment code / model / human 👇", "Team bạn đang dùng loại eval nào nhiều nhất: code, model hay human? Comment nhé."),
  ], { screen: EV }),

  video("02.4", "Bậc thang chấm điểm & hiệu chuẩn mô hình chấm", [
    hook("Evals · Bậc thang chấm điểm", ["Rẻ nhất", "mà đáng tin", "trước tiên"], ["trước tiên"],
      "Đừng chấm mọi hành vi theo cùng một kiểu. Hãy dùng phương pháp rẻ nhất mà đáng tin trước, chỉ leo lên bậc cao hơn khi hành vi đòi hỏi.", "grad"),
    flow("Bậc thang chấm điểm", [
      ["Chấm bằng mã", "Mặc định, bất cứ nơi nào hành vi cho phép"],
      ["LLM-as-judge", "Khi hành vi cần diễn giải"],
      ["Chấm thủ công", "Lựa chọn cuối cùng, cho rủi ro cao hoặc mới"],
    ], "Bậc một: chấm bằng mã, bất cứ nơi nào hành vi cho phép. Kiểm định schema, khớp chính xác, độ dài, sự hiện diện của trường, chạy trong mili-giây và không bao giờ trôi dạt. Nếu kiểm tra được bằng code thì phải dùng code. Bậc hai: LLM as judge, khi hành vi cần diễn giải. Bậc ba: chấm thủ công, là lựa chọn cuối cùng cho hành vi rủi ro cao hoặc mới mẻ."),
    check("Giữ LLM-as-judge chặt chẽ", "4 kỹ thuật bắt buộc", [
      "Rubric chi tiết",
      "Kết luận ràng buộc: một tập nhãn cố định nhỏ",
      "Hiệu chuẩn với ví dụ do người gắn nhãn",
      "Chấm bằng mô hình khác mô hình sinh đầu ra",
    ], "Khi dùng mô hình thẩm định, giữ việc chấm chặt chẽ bằng bốn kỹ thuật. Rubric chi tiết. Kết luận có ràng buộc, tức một tập nhãn cố định nhỏ thay vì thang điểm tự do. Hiệu chuẩn đối chiếu với ví dụ do người gắn nhãn. Và chấm bằng một mô hình khác với mô hình sinh đầu ra, để tránh thiên vị chính mình.", "blue"),
    story("Bước rất nhiều đội bỏ qua", "Mô hình chấm chưa hiệu chuẩn còn tệ hơn không có",
      "Bản thân LLM judge cũng là một hệ thống có thể sai. Trước khi tin kết luận của nó, hãy chạy thử trên tập đầu ra có nhãn của con người và xác nhận mức đồng thuận đủ cao. Một judge chưa hiệu chuẩn cho ra điểm số đầy tự tin nhưng kém chất lượng — và vì trông đáng tin, nó nguy hiểm hơn cả không có điểm tự động.",
      "Bước rất nhiều đội bỏ qua: hiệu chuẩn mô hình chấm. Bản thân LLM judge cũng có thể sai. Trước khi tin nó, hãy chạy thử trên tập đầu ra có nhãn của con người, và xác nhận mức đồng thuận đủ cao. Một mô hình chấm chưa hiệu chuẩn cho ra điểm số đầy tự tin nhưng kém chất lượng. Điều đó còn tệ hơn không có điểm tự động, vì nó trông rất đáng tin.", "red", "Hiệu chuẩn mô hình chấm"),
    quote("Ưu tiên số lượng hơn sự hoàn hảo.", "Nguyên tắc", "nhiều ca chấm tự động thắng một nhúm ca chấm tay",
      "Ưu tiên số lượng hơn sự hoàn hảo. Nhiều ca kiểm thử chấm tự động luôn thắng một nhúm ca chấm thủ công: độ phủ rộng và rẻ bắt được nhiều lỗi thoái lui hơn, lại chạy được trên mọi thay đổi.", "green"),
    quiz("Kiểm tra nhanh", "Vì sao nên dùng một mô hình KHÁC làm judge?", [
      "Vì cùng mô hình không trả được JSON",
      "Để tránh thiên vị chính mình",
      "Vì code-based eval cần hai mô hình",
      "Để chi phí token về 0",
    ], 1, "Mô hình có xu hướng chấm cao đầu ra của chính nó (self-preference).",
      "Vì sao nên dùng một mô hình khác làm mô hình chấm, thay vì chính mô hình vừa sinh ra đầu ra? Dừng video và chọn nhé. Đáp án là để tránh thiên vị chính mình: mô hình có xu hướng chấm cao đầu ra của chính nó."),
    outro(["Judge của bạn", "đã hiệu chuẩn chưa?"], "Comment rồi / chưa 👇", "Mô hình chấm của team bạn đã được hiệu chuẩn với nhãn của con người chưa? Comment nhé."),
  ], { screen: EV }),

  video("02.5", "Tiêu chí thành công: từ yêu cầu kinh doanh đến ngưỡng đo được", [
    hook("Evals · Tiêu chí thành công", ["“Tóm tắt", "chính xác”", "là đo cái gì?"], ["là đo cái gì?"],
      "Yêu cầu tóm tắt hồ sơ bồi thường chính xác nghe rõ ràng, nhưng chưa cho biết cần đo cái gì. Đây là cách biến nó thành tiêu chí eval.", "doc"),
    compare("Bước 1 · Xác định hành vi thật cụ thể", ["Mơ hồ", "“Tóm tắt hồ sơ bồi thường chính xác”"], ["Cụ thể", "Trích họ tên người nộp, mã hồ sơ, ngày sự cố, số tiền yêu cầu từ mỗi tài liệu"],
      "Bước một: xác định hành vi thật cụ thể. Tóm tắt hồ sơ bồi thường chính xác cần đổi thành: trích xuất họ tên người nộp, mã hồ sơ, ngày sự cố và số tiền yêu cầu bồi thường từ mỗi tài liệu.", "green"),
    cards("Bước 2 · Đặt ngưỡng đạt", [
      ["star", "100%", "Chính xác ở các trường có cấu trúc", "green"],
      ["alert", "< 2%", "Tỷ lệ ảo giác", "red"],
      ["code", "99,5%", "Phản hồi đúng schema", "blue"],
    ], "Bước hai: đặt ngưỡng đạt. Ví dụ: chính xác một trăm phần trăm ở các trường có cấu trúc, tỷ lệ ảo giác dưới hai phần trăm, và phản hồi đúng schema chín mươi chín phẩy năm phần trăm số lần. Những con số này phải xuất phát từ yêu cầu kinh doanh, không phải lấy đại kết quả mà nguyên mẫu đầu tiên tình cờ đạt được.", "blue"),
    slides("Bước 3 · Mỗi chế độ lỗi là một danh mục", [
      ["Mã hồ sơ bịa đặt", "Mô hình tạo ra mã không có trong tài liệu", "alert"],
      ["Thiếu ngày sự cố", "Trường bắt buộc bị bỏ trống", "ban"],
      ["Lấy nhầm giá trị", "Số tiền hay tên lấy từ hồ sơ khác", "scissors"],
    ], "Bước ba: xác định các chế độ lỗi. Với ví dụ trên, đầu ra không chấp nhận được gồm mã hồ sơ bịa đặt, thiếu ngày sự cố, hoặc lấy nhầm giá trị từ hồ sơ khác. Mỗi chế độ lỗi trở thành một danh mục trong tập dữ liệu eval.", "red"),
    check("Bước 4 · Đưa đầu vào đối kháng vào tập eval", "Tập chuẩn vàng phải có", [
      "Tài liệu thiếu trường",
      "Phần viết tay",
      "Định dạng bất thường",
      "Bố cục phi tiêu chuẩn",
    ], "Bước bốn: đưa đầu vào đối kháng vào tập eval. Tài liệu thiếu trường, phần viết tay, định dạng bất thường, bố cục phi tiêu chuẩn. Nếu tập dữ liệu chuẩn vàng chỉ chứa đầu vào sạch đẹp, điểm eval sẽ không dự báo được hiệu năng thật trên production.", "amber"),
    outro(["Ngưỡng của bạn", "đến từ đâu?"], "Comment nguồn ngưỡng 👇", "Ngưỡng đạt trong hệ thống của bạn đến từ yêu cầu kinh doanh, hay từ kết quả nguyên mẫu đầu tiên? Comment nhé."),
  ], { screen: EV }),

  video("02.6", "Eval là cổng kiểm soát mọi thay đổi — kể cả hội thoại nhiều lượt", [
    hook("Evals · Cổng kiểm soát", ["Mọi thay đổi", "đều phải", "qua eval"], ["qua eval"],
      "Đổi mô hình, sửa prompt, đổi chiến lược ngữ cảnh, cập nhật cấu hình truy xuất. Thay đổi nào cũng phải chạy qua bộ eval trước khi lên production.", "ban", "red"),
    cards("4 loại thay đổi phải qua cổng eval", [
      ["robot", "Đổi mô hình", "Kể cả nâng cấp cùng họ mô hình", "blue"],
      ["doc", "Sửa prompt", "Dù chỉ một câu chỉ dẫn", "amber"],
      ["brain", "Ngữ cảnh & truy xuất", "Chiến lược ngữ cảnh, cấu hình truy xuất", "green"],
    ], "Mọi thay đổi với hệ thống production, dù là đổi mô hình, chỉnh prompt, đổi chiến lược ngữ cảnh hay cập nhật cấu hình truy xuất, đều phải chạy qua bộ eval trong quá trình phát triển, trước khi đưa lên production. Đây là cách đáng tin duy nhất để biết thay đổi có làm hệ thống tốt lên hay không."),
    check("Eval đa lượt kiểm tra điều eval đơn lượt bỏ sót", "Đơn vị chấm là cả cuộc hội thoại", [
      "Giữ mạch ngữ cảnh nhất quán qua nhiều lượt",
      "Trả lời câu nối tiếp mà không bịa chi tiết",
      "Chất lượng bền vững khi hội thoại dài ra",
    ], "Bộ eval đơn lượt không cho biết hệ thống giữ phong độ ra sao xuyên suốt một cuộc hội thoại. Eval đa lượt chấm trên cả chuỗi trao đổi. Nó kiểm tra: hệ thống có giữ mạch ngữ cảnh nhất quán qua nhiều lượt không, có trả lời câu hỏi nối tiếp mà không bịa thêm chi tiết chưa từng nói không, và chất lượng có bền vững khi hội thoại dài ra không.", "blue"),
    cards("Tập dữ liệu cho eval đa lượt", [
      ["comment", "Bản ghi trọn hội thoại", "Kèm phản hồi mẫu chất lượng cao ở từng lượt", "purple"],
      ["star", "Phủ đúng thực tế", "Câu nối tiếp, chuyển chủ đề, độ dài hội thoại như production", "green"],
    ], "Vì đơn vị chấm là trọn một cuộc hội thoại, eval đa lượt cần tập dữ liệu chuẩn vàng riêng: toàn bộ bản ghi hội thoại, kèm phản hồi mẫu chất lượng cao ở từng lượt, bao phủ câu hỏi nối tiếp, chuyển chủ đề và độ dài hội thoại như trên production.", "purple"),
    outro(["Thay đổi gần nhất", "của bạn có qua", "eval không?"], "Comment có / không 👇", "Lần thay đổi gần nhất trên hệ thống của bạn có chạy qua bộ eval trước khi lên production không? Comment nhé."),
  ], { screen: EV }),

  video("02.7", "Tình huống: eval vẫn xanh, bản tóm tắt pháp lý vẫn bị cắt", [
    hook("Evals · Tình huống", ["Eval đạt 100%", "production", "vẫn lỗi"], ["vẫn lỗi"],
      "Đội sửa prompt tóm tắt, bộ eval vẫn đạt mọi bài kiểm tra. Hai ngày sau, người dùng báo bản tóm tắt bị cắt cụt. Chuyện gì đã xảy ra?", "alert", "red"),
    story("Tình huống thật", "Sửa prompt, quên sửa eval",
      "Đội sửa prompt tóm tắt tài liệu nhưng không cập nhật bộ eval đi kèm. Bộ eval vẫn vượt qua mọi bài kiểm tra bắt buộc. Hai ngày sau khi lên production, phản hồi báo các câu pháp lý nhiều mệnh đề bị cắt cụt trong bản tóm tắt.",
      "Một đội xây quy trình tóm tắt tài liệu. Họ sửa prompt tóm tắt, nhưng không cập nhật bộ eval đi kèm. Bộ eval vẫn vượt qua mọi bài kiểm tra bắt buộc. Hai ngày sau khi lên production, phản hồi thực tế báo các câu pháp lý nhiều mệnh đề bị cắt cụt trong bản tóm tắt.", "red"),
    quiz("Chẩn đoán", "Nguyên nhân gốc là gì?", [
      "Dùng code-based thay vì chấm tay",
      "Bộ eval có từ trước khi sửa prompt, đã lỗi thời",
      "Ưu tiên số lượng hơn sự hoàn hảo",
      "Dùng nhãn cố định thay vì điểm tự do",
    ], 1, "Tập eval không khớp hành vi vừa thay đổi — nó đang chấm một hệ thống không còn tồn tại.",
      "Nguyên nhân gốc là gì? Dừng video và chọn nhé. Đáp án là bộ eval có từ trước khi sửa prompt, nên đã lỗi thời. Nó không khớp với hành vi vừa thay đổi, tức là đang chấm một hệ thống không còn tồn tại."),
    cards("Chi phí · Độ phức tạp · Rủi ro", [
      ["bpm", "Chi phí", "Mỗi model-based eval là một lời gọi API — nhưng đừng vì thế mà thu nhỏ tập eval", "amber"],
      ["wrench", "Độ phức tạp", "Eval là một hệ thống song song phải bảo trì: dữ liệu, prompt judge, ngưỡng", "blue"],
      ["alert", "Rủi ro", "Eval lỗi thời tạo tự tin giả — thời điểm thoái lui nguy hiểm nhất", "red"],
    ], "Về chi phí: mỗi model-based eval là một lời gọi API, nhưng đừng để chi phí đẩy bạn thu nhỏ tập eval dưới mức bài toán cần; một thay đổi làm vỡ production đắt hơn nhiều so với vài lời gọi thêm. Về độ phức tạp: hạ tầng eval là một hệ thống song song phải bảo trì, gồm tập dữ liệu chuẩn vàng, prompt của judge và ngưỡng đạt. Về rủi ro: bộ eval lỗi thời tạo cảm giác tự tin giả. Thời điểm rủi ro thoái lui cao nhất chính là khi có eval, nhưng eval đã lỗi thời."),
    quote("Chạy eval trước mỗi thay đổi, và giữ tập eval luôn khớp với hệ thống nó đang đo.", "Bài học", "eval lỗi thời còn nguy hiểm hơn không có eval",
      "Tóm lại: chạy eval trước mỗi thay đổi, và giữ tập eval luôn cập nhật theo đúng hệ thống nó đang đo.", "green"),
    outro(["Lần cuối bạn", "cập nhật tập eval", "là khi nào?"], "Comment nhé 👇", "Lần cuối team bạn cập nhật tập dữ liệu eval là khi nào? Comment nhé."),
  ], { screen: EV }),

  video("02.8", "Cảnh giác: bộ eval đo nhầm thứ cần đo", [
    hook("Lưu ý · Evals", ["Có eval", "đạt hết", "vẫn sập"], ["vẫn sập"],
      "Bộ eval có tồn tại, đạt hết mọi lần chạy, vậy mà hệ thống vẫn lỗi sau hai tuần trên production. Đây là bản hậu kiểm sự cố.", "alert", "red"),
    story("Hậu kiểm sự cố tổng hợp", "Trợ lý rà soát hợp đồng lỗi sau 2 tuần",
      "Đội xây trợ lý rà soát hợp đồng cho một hãng dịch vụ chuyên nghiệp. Họ kiểm thử thủ công trên mười hợp đồng quen thuộc, tuyên bố sẵn sàng và đưa lên production. Hai tuần sau, sự cố thoái lui xuất hiện.",
      "Một bản hậu kiểm sự cố tổng hợp, đại diện cho mẫu hình lặp lại trong triển khai thực tế. Đội dự án xây trợ lý rà soát hợp đồng cho một hãng dịch vụ chuyên nghiệp. Họ kiểm thử thủ công trên mười bản hợp đồng mà đội nắm rõ, tuyên bố hệ thống sẵn sàng, rồi đưa lên production. Hai tuần sau, sự cố thoái lui xuất hiện.", "red"),
    cards("Hậu kiểm phát hiện", [
      ["alert", "Lỗi ở nhóm chưa từng test", "Hợp đồng có cấu trúc nghĩa vụ phi chuẩn — trích nhầm mục", "red"],
      ["star", "Eval dựng từ 10 hợp đồng quen", "Không phải mẫu đại diện cho toàn bộ hợp đồng", "amber"],
      ["doc", "Đổi prompt, eval vẫn đạt", "Vì tập chuẩn vàng vẫn phản ánh đầu ra của prompt cũ", "blue"],
    ], "Hậu kiểm phát hiện ba điều. Hệ thống lỗi trên nhóm hợp đồng chưa từng được kiểm thử, có cấu trúc điều khoản nghĩa vụ phi chuẩn, và mô hình trích xuất nghĩa vụ từ sai mục. Bộ eval có tồn tại, nhưng dựng từ chính mười hợp đồng dùng lúc phát triển, không phải mẫu đại diện. Và khi prompt thay đổi, eval vẫn đạt, chỉ vì tập dữ liệu chuẩn vàng vẫn phản ánh đầu ra kỳ vọng của prompt cũ."),
    slides("3 quyết định dẫn tới sự cố", [
      ["Dữ liệu eval từ đầu vào sẵn tiện", "Không phủ phân phối đầu vào thật → đang đo một hệ thống khác", "star"],
      ["Không cập nhật sau khi đổi prompt", "Chấm hành vi mà prompt không còn tạo ra", "doc"],
      ["Kiểm tra rải rác thay cho eval", "Chỉ xác nhận một đầu vào cụ thể, không nói gì về đầu vào chưa biết", "eye"],
    ], "Ba quyết định dẫn tới sự cố. Một: tập eval dựng từ đầu vào sẵn tiện thay vì mẫu đại diện, nên thực chất đang đo một hệ thống khác với hệ thống được phát hành. Hai: không cập nhật tập eval sau khi đổi prompt, nên eval chấm hành vi mà prompt không còn tạo ra. Ba: coi kiểm tra thủ công rải rác là giải pháp thay thế eval. Kiểm tra rải rác chỉ xác nhận một đầu vào cụ thể ra một đầu ra cụ thể, không cho biết gì về đầu vào chưa biết trước.", "red"),
    quote("Đội chỉ kiểm thử được những đầu vào họ nghĩ ra. Production sẽ phơi bày phần còn lại.", "Điều cần cảnh giác", "hai lỗi cấu hình vô hình cho đến khi lên production",
      "Vì sao sai lầm này xảy ra? Khi demo chạy ổn, nói đủ tốt rồi có vẻ hợp lý. Nhưng đội chỉ kiểm thử được những đầu vào họ nghĩ ra, còn production sẽ phơi bày phần còn lại. Tập dữ liệu không đại diện và không được cập nhật, cả hai đều vô hình cho tới khi production phơi bày khoảng trống.", "red"),
    outro(["Tập eval của bạn", "lấy từ đâu?"], "Comment nguồn dữ liệu 👇", "Tập dữ liệu eval của bạn lấy từ đầu vào thật trên production, hay từ những ví dụ đội tự nghĩ ra? Comment nhé."),
  ], { screen: WO }),

  video("02.9", "Kiểm tra: xếp 8 tác vụ vào code-based hay model-based", [
    hook("Kiểm tra · Evals", ["8 tác vụ", "code hay model?", "Tự xếp trước"], ["Tự xếp trước"],
      "Tám tác vụ đánh giá. Mỗi tác vụ cần code-based hay model-based eval? Câu hỏi then chốt: hành vi đó rạch ròi, hay cần diễn giải? Dừng video và tự xếp trước nhé.", "eye", "amber"),
    tier("Code-based hay model-based?", ["Code", "Model"], [
      ["JSON hợp lệ, đúng schema", "Code"],
      ["Lập luận chặt chẽ, đầy đủ", "Model"],
      ["Độ dài dưới 500 token", "Code"],
      ["Xử lý khiếu nại nhiều cảm xúc", "Model"],
      ["Mã hồ sơ khớp tài liệu nguồn", "Code"],
      ["Tóm tắt nắm đúng ý chính", "Model"],
      ["Đủ các mục bắt buộc", "Code"],
      ["Giọng điệu đúng thương hiệu", "Model"],
    ], "Đáp án. Code-based cho các kiểm tra rạch ròi: JSON hợp lệ và đúng schema, độ dài dưới năm trăm token, mã hồ sơ khớp giá trị trong tài liệu nguồn, và đủ các mục bắt buộc trong đầu ra. Model-based cho các hành vi cần diễn giải: lập luận chặt chẽ và đầy đủ, cách xử lý khiếu nại nhiều cảm xúc, bản tóm tắt nắm đúng ý chính, và giọng điệu đúng thương hiệu.", "blue"),
    quiz("Câu hỏi cuối", "Tác vụ nào thuộc CODE-BASED eval?", [
      "Chấm cách xử lý khiếu nại nhiều cảm xúc",
      "Xác minh đủ các mục bắt buộc trong đầu ra",
      "Đánh giá lập luận có chặt chẽ không",
      "Bản tóm tắt có nắm đúng ý chính không",
    ], 1, "Kiểm tra sự hiện diện của đề mục là kiểm tra cấu trúc tất định.",
      "Câu hỏi cuối: tác vụ nào thuộc code-based eval? Dừng video và chọn nhé. Đáp án là xác minh đủ các mục bắt buộc trong đầu ra, vì kiểm tra sự hiện diện của đề mục là kiểm tra cấu trúc tất định, chạy bằng mã."),
    outro(["Bạn xếp đúng", "mấy trên 8?"], "Comment điểm 👇", "Bạn xếp đúng mấy trên tám tác vụ? Comment điểm của bạn nhé."),
  ], { screen: SORT }),
];
