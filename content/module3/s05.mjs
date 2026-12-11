// Module 3 · Section 06 — Human-review routing by stakes
import { cards, chat, compare, hook, item, outro, quiz, quote, setSeries, slides, video } from "../lib.mjs";

setSeries("M3");
const RS = "m3-routing-by-stakes";
const WO = "m3-watch-out-routing-everything";
const BR = "m3-build-the-review-routing-rule";

export default [
  video("06.1", "Human review theo stakes, không theo volume", [
    hook("Human-review routing", ["Log giải thích", "sau khi sự đã rồi.", "Routing ngăn trước"], ["Routing ngăn trước"],
      "Decision logging giải thích một quyết định sau khi nó đã xảy ra. Quy tắc routing ngăn quyết định sai có hiệu lực ngay từ đầu. Hãy coi human review như một ngân sách: sự chú ý của người duyệt là hữu hạn, phải dồn vào ca rủi ro cao nhất.", "eye", "purple"),
    item(1, 3, "3 biến quyết định stakes", "Reversibility", "Hoàn tác một quyết định sai dễ đến đâu.",
      "Biến một, reversibility: hoàn tác một quyết định sai dễ dàng đến đâu.", "spark", "blue"),
    item(2, 3, "3 biến quyết định stakes", "Cost of a wrong decision", "Hậu quả nếu sai lầm đi qua mà không được sửa. Khó đảo ngược + tốn kém = stakes cao.",
      "Biến hai, cost of a wrong decision: hậu quả nếu sai lầm đi qua mà không được sửa. Hai biến này xác định stakes: một lựa chọn khó đảo ngược và tốn kém khi sai luôn có stakes cao, bất kể hệ thống đi tới nó bằng cách nào.", "bpm", "red"),
    item(3, 3, "3 biến quyết định stakes", "Confidence", "Điểm hệ thống tự chấm — chỉ hữu ích khi đã calibrated. Không đổi stakes, chỉ ước xác suất sai.",
      "Biến ba, confidence, nằm chồng lên hai biến kia. Đó là điểm hệ thống tự chấm cho output, chỉ hữu ích tương xứng với mức độ đã được calibrated, vì mô hình có thể sai một cách đầy tự tin. Confidence không đổi stakes của quyết định, nó ước lượng xác suất output này sai.", "brain", "amber"),
    compare("Quy tắc routing", ["Gửi duyệt", "Confidence thấp VÀ (không đảo ngược được HOẶC chi phí cao)"], ["Cho qua", "Confidence cao, đảo ngược được, chi phí thấp"],
      "Ghép lại thành một quy tắc: chuyển cho con người các quyết định confidence thấp và không thể đảo ngược hoặc chi phí cao; cho qua các quyết định confidence cao, đảo ngược được và chi phí thấp. Khi các biến mâu thuẫn, dành trọng số lớn hơn cho chi phí và reversibility, vì chúng quyết định hậu quả. Confidence quyết định bao nhiêu phần khối lượng rủi ro cao có thể cho qua an toàn, với giả định tín hiệu đó đã được calibrated. Ở đây cả hai hàng đều là hành động đúng cho đúng nhóm ca.", "blue"),
    outro(["Hệ thống của bạn", "đang route", "theo gì?"], "Comment stakes / volume 👇", "Hệ thống của bạn đang chuyển ca cho người duyệt theo stakes, theo confidence, hay theo volume? Comment nhé."),
  ], { screen: RS }),

  video("06.2", "Đặt con người ở đâu, và cho họ thấy gì", [
    hook("Human-review · Vị trí", ["Sớm hơn", "thì an toàn hơn.", "Nhưng chậm hơn"], ["Nhưng chậm hơn"],
      "Khi một quyết định đã được chuyển tới con người, bạn phải chọn họ đứng ở đâu trong luồng. Đưa con người vào sớm hơn sẽ an toàn hơn, nhưng chậm hơn.", "frame"),
    slides("3 vị trí đặt con người", [
      ["Pre-action approval", "Không hành động nào có hiệu lực trước khi duyệt. Đổi lại: thêm latency, cần người trực, khó mở rộng.", "ban"],
      ["Post-action audit", "Chạy ngay, duyệt sau, thông lượng cao. Chỉ hợp quyết định đảo ngược được, chi phí thấp.", "eye"],
      ["Sampled review", "Duyệt một tỷ lệ để theo dõi chất lượng toàn hệ thống — ca sai có thể lọt nếu không rơi vào mẫu.", "bpm"],
    ], "Pre-action approval: hành động không có hiệu lực cho tới khi có người duyệt, nên không có hành động không đảo ngược nào xảy ra mà chưa rà soát. Cái giá là thêm latency cho mọi quyết định được chuyển, và cần người trực sẵn. Post-action audit: hành động chạy ngay, người rà soát sau, thông lượng cao, nhưng hành động sai đã có hiệu lực khi bị phát hiện, nên chỉ hợp quyết định đảo ngược được. Sampled review: duyệt một tỷ lệ để theo dõi chất lượng, giám sát toàn hệ thống chứ không canh từng kết quả.", "blue"),
    cards("Màn hình người duyệt cần đủ 3 thứ", [
      ["doc", "Input", "Thiếu input: không biết output đúng hay sai", "blue"],
      ["spark", "Model output", "Thứ cần phán đoán", "purple"],
      ["bell", "Lý do bị gắn cờ", "Thiếu nó: không phân biệt ca ngoại lệ với lưu lượng thường", "red"],
    ], "Người duyệt không thấy vì sao một quyết định rơi vào hàng đợi của mình có thể bấm duyệt mà không phán đoán. Hãy cho họ đủ ba thứ: input dẫn tới quyết định, model output, và lý do nó bị gắn cờ. Thiếu lý do gắn cờ, họ không phân biệt được ca ngoại lệ với lưu lượng thường nhật. Thiếu input, họ không biết output có đúng không."),
    quote("Đòi sign-off cho mọi hành động chỉ thêm ma sát — không thêm an toàn.", "Nghiên cứu của Anthropic về agent autonomy", "chuyển review lên plan review và xử lý ngoại lệ",
      "Nghiên cứu của Anthropic về agent autonomy chỉ ra rằng yêu cầu ký duyệt trên mọi hành động chỉ tạo thêm ma sát mà không thêm an toàn thực chất, và gây consent fatigue: người duyệt bấm thông qua hàng loạt mà không đọc. Cách tốt hơn là giảm phê duyệt từng bước, chuyển review lên các điểm giá trị cao như plan review hay xử lý ngoại lệ. Đó là lý do Claude Code có duyệt ở cấp kế hoạch.", "purple"),
    cards("Diligence & checkpoint pattern", [
      ["star", "Diligence", "Năng lực AI Fluency: giữ điểm trách nhiệm con người tường minh khi tự động hoá mở rộng", "green"],
      ["ban", "Checkpoint pattern", "Cổng dừng trước mọi hành động không đảo ngược hoặc rủi ro cao của agent", "red"],
      ["bpm", "Rủi ro thấp", "Lấy mẫu thay vì chặn từng bước", "blue"],
    ], "Diligence là một trong bốn năng lực AI Fluency: giữ các điểm trách nhiệm con người tường minh, nhận ra khi áp lực tự động hoá đang làm xói mòn giám sát. Với agent, quy tắc routing trở thành checkpoint pattern: một cổng tạm dừng để con người rà soát, đặt trước mọi hành động không đảo ngược hoặc rủi ro cao, còn hành động rủi ro thấp thì lấy mẫu thay vì chặn từng bước."),
    outro(["Người duyệt", "của bạn thấy", "những gì?"], "Comment nhé 👇", "Màn hình duyệt trong hệ thống của bạn có đủ input, output và lý do gắn cờ không? Comment nhé."),
  ], { screen: RS }),

  video("06.3", "Cảnh giác: chuyển mọi thứ sang duyệt người", [
    hook("Watch out · Human review", ["Duyệt hết", "cho chắc.", "Thật không?"], ["Thật không?"],
      "Chuyển mọi thứ sang duyệt người nghe như lựa chọn thận trọng: dễ bảo vệ trước kiểm toán viên, và không bắt bạn phải vạch ngưỡng rủi ro. Nó cho cảm giác an toàn chính vì nó giúp bạn né việc vạch ranh giới.", "alert", "red"),
    chat("Hàng đợi duyệt", [
      ["them", "Hôm nay có bốn trăm mục trong hàng đợi của tôi. Hôm qua cũng vậy."],
      ["me", "Bạn có đọc phần input của từng mục không?"],
      ["them", "Không đời nào. Tôi chỉ có output và một nút Duyệt. Không thấy input, không thấy lý do."],
      ["them", "Sau tiếng đầu tiên, tôi chỉ bấm duyệt liên tục cho kịp."],
    ], "Người duyệt: hôm nay có bốn trăm mục trong hàng đợi của tôi, hôm qua cũng vậy. Trưởng nhóm: bạn có đọc phần input của từng mục không? Người duyệt: không đời nào. Tôi chỉ nhận được output và một nút phê duyệt. Tôi không thấy input, cũng không thấy lý do mục này rơi vào chỗ mình. Sau tiếng đầu tiên, tôi chỉ còn cách bấm duyệt liên tục cho kịp.", "blue", "Người duyệt · Trưởng nhóm"),
    cards("2 thất bại độc lập — một cái đã đủ hỏng", [
      ["bpm", "Volume", "Vượt khả năng đọc → buông lơi. Sửa: route theo stakes", "red"],
      ["eye", "Thiếu context", "Chỉ có output + nút duyệt. Sửa: hiện input và lý do gắn cờ", "amber"],
    ], "Hai thất bại độc lập chồng lên nhau. Thứ nhất là volume: khi số mục vượt khả năng đọc, giám sát bao phủ tất cả thực chất chẳng rà soát gì. Sửa bằng quy tắc routing theo stakes. Thứ hai là thiếu context: người duyệt chỉ thấy output và một nút, không có gì để đối chiếu. Sửa bằng cách hiện input và lý do gắn cờ. Sửa một trong hai là chưa đủ: hàng đợi ngắn mà thiếu context, hay giao diện tốt mà ngập volume, đều thất bại."),
    quote("Một ca rủi ro cao nhận đúng cú bấm duyệt máy móc như một ca vặt vãnh.", "Kết quả", "review sụp đổ thành rubber-stamping",
      "Khối lượng quá lớn khiến rà soát kỹ là bất khả thi, còn thiếu context khiến nó vô nghĩa. Hoạt động review sụp đổ thành bấm duyệt hàng loạt, và một quyết định rủi ro cao nhận đúng cú bấm máy móc y hệt một ca vặt vãnh.", "red"),
    outro(["Hàng đợi duyệt", "của bạn", "bao nhiêu mục/ngày?"], "Comment con số 👇", "Hàng đợi duyệt trong hệ thống của bạn có bao nhiêu mục mỗi ngày, và người duyệt đọc kỹ được bao nhiêu? Comment nhé."),
  ], { screen: WO }),

  video("06.4", "Kiểm tra: chọn quy tắc routing đúng", [
    hook("Checkpoint · Routing", ["Bắt ca rủi ro cao,", "giữ hàng đợi", "dưới trần"], ["dưới trần"],
      "Một quy tắc routing có ba tham số: ngưỡng confidence, chi phí của câu trả lời sai, và reversibility. Mục tiêu: chuyển ca high-stakes, confidence thấp tới con người trước khi có hiệu lực, đồng thời giữ hàng đợi dưới trần năng lực người duyệt.", "eye", "amber"),
    quiz("Chọn quy tắc", "Quy tắc nào đáp ứng cả hai mục tiêu?", [
      "Duyệt mọi thứ dưới một ngưỡng confidence cao",
      "Confidence thấp VÀ (không đảo ngược hoặc chi phí cao) → duyệt trước hành động",
      "Chỉ theo confidence, ngưỡng thấp để hàng đợi nhỏ",
      "Duyệt tất cả cho an toàn",
    ], 1, "A, D làm ngập hàng đợi; C bỏ sót ca high-stakes khi mô hình sai đầy tự tin.",
      "Quy tắc nào đáp ứng cả hai mục tiêu? A, duyệt mọi thứ dưới một ngưỡng confidence cao. B, confidence thấp và không thể đảo ngược hoặc chi phí cao thì duyệt trước hành động. C, chỉ theo confidence, đặt ngưỡng thấp cho hàng đợi nhỏ. D, duyệt tất cả. Dừng video và chọn nhé. Đáp án là B. A và D làm ngập hàng đợi bất chấp rủi ro, dẫn tới bấm duyệt cho có. C chỉ dựa vào confidence nên bỏ sót ca high-stakes, không đảo ngược, khi mô hình sai đầy tự tin."),
    quote("Stakes — tính không đảo ngược và chi phí cao — giữ một ca ở lại hàng đợi, kể cả khi confidence trong ngưỡng.", "Yếu tố quyết định", "mô hình có thể sai một cách đầy tự tin",
      "Yếu tố nào khiến một ca vẫn phải chuyển duyệt người ngay cả khi confidence nằm trong ngưỡng? Đó là stakes: tính không thể đảo ngược và chi phí cao của quyết định sai. Vì mô hình có thể sai đầy tự tin, confidence không làm thay đổi stakes, và hành động không đảo ngược hoặc chi phí cao vẫn cần cổng duyệt trước khi thực thi.", "purple"),
    outro(["Bạn chọn", "đúng không?"], "Comment A / B / C / D 👇", "Bạn đã chọn phương án nào? Comment nhé."),
  ], { screen: BR }),
];
