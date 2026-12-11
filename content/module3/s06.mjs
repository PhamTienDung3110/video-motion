// Module 3 · Section 07 — Compliance obligation → control → owner → evidence
import { cards, compare, flow, hook, item, outro, quiz, quote, setSeries, slides, story, video } from "../lib.mjs";

setSeries("M3");
const CO = "m3-compliance-obligation-to-control";
const WO = "m3-watch-out-entry-point-selection";
const JC = "m3-justify-the-control-choice";

export default [
  video("07.1", "Từ compliance obligation đến control có bằng chứng", [
    hook("Compliance control register", ["Chọn đúng", "entry point", "chưa phải bằng chứng"], ["chưa phải bằng chứng"],
      "Lớp tuân thủ ở Module 2 dùng HIPAA, GDPR, FedRAMP như bộ lọc sơ bộ, để chọn tuyến triển khai và entry point. Bước tiếp theo hẹp và khó hơn: mỗi nghĩa vụ còn lại phải thành một control có owner. Người thẩm định sẽ hỏi: ai sở hữu control đó, và bằng chứng nào cho thấy nó đang chạy?", "doc", "purple"),
    flow("Mỗi nghĩa vụ thành 3 thứ bạn sở hữu", [
      ["Technical control", "Control cụ thể đạt được kết quả quy định đòi hỏi"],
      ["Owner", "Một người chịu trách nhiệm có tên"],
      ["Evidence artifact", "Hiện vật chứng tỏ control đang chạy — hay bị bỏ sót nhất"],
    ], "GDPR, HIPAA hay FedRAMP quy định kết quả cần đạt, không quy định cách triển khai. Chúng nêu điều gì phải đúng, và để phần control kỹ thuật cho bạn. Mỗi nghĩa vụ trở thành ba thứ bạn sở hữu: một technical control đạt được kết quả đó, một owner chịu trách nhiệm, và một evidence artifact chứng tỏ nó đang hoạt động. Evidence artifact là thứ người thẩm định kiểm tra, và cũng là thứ hay bị bỏ sót nhất."),
    item(1, 4, "Obligation → control → evidence → owner", "HIPAA · dữ liệu y tế", "Gói Enterprise sẵn sàng HIPAA hoặc first-party API dưới BAA đã ký. Bằng chứng: BAA + màn hình bật HIPAA. Owner: Security lead.",
      "HIPAA: chỉ dùng gói Enterprise sẵn sàng HIPAA, hoặc first-party API dưới một BAA đã ký, bật chế độ tuân thủ HIPAA, chỉ dùng tính năng đủ điều kiện. Bằng chứng: bản BAA đã ký, màn hình cài đặt hiển thị đã bật HIPAA, kèm danh sách tính năng đủ điều kiện. Owner: Security lead.", "doc", "green"),
    item(2, 4, "Obligation → control → evidence → owner", "FedRAMP · workload chính phủ", "Tuyến được cấp phép đúng mức tác động. Bằng chứng: hồ sơ cấp phép + xác nhận workload chạy hoàn toàn trên tuyến. Owner: Platform owner.",
      "FedRAMP: triển khai qua tuyến được cấp phép có tài liệu, đúng mức tác động yêu cầu, không dùng entry point chưa cấp phép. Bằng chứng: hồ sơ cấp phép của tuyến, và xác nhận workload chạy hoàn toàn trên tuyến đó. Owner: Platform owner.", "ban", "red"),
    item(3, 4, "Obligation → control → evidence → owner", "Data residency", "Xử lý, lưu trữ trong vùng duyệt — kiểm cả log, cache, monitoring, retention. Bằng chứng: data-flow record. Owner: Data owner.",
      "Data residency: cấu hình xử lý và lưu trữ trong vùng được phê duyệt, và kiểm chứng log, cache, monitoring, retention cũng nằm gọn trong ranh giới đó. Bằng chứng: cấu hình residency và data-flow record cho thấy mọi bản sao đang nằm ở đâu. Owner: Data owner.", "pin", "blue"),
    item(4, 4, "Obligation → control → evidence → owner", "Transparency · tái dựng quyết định", "Decision logging từ phần fairness, giữ và truy vấn được. Bằng chứng: một quyết định tái dựng từ log thật. Owner: Architect.",
      "Transparency, xuyên mọi khung pháp lý: quyết định phải tái dựng được theo yêu cầu. Control là decision logging đã xây ở phần fairness, được lưu giữ và truy vấn được. Bằng chứng: một mẫu tái dựng một quyết định từ log thật đang chạy. Owner: Architect.", "eye", "purple"),
    outro(["Control nào", "của bạn chưa có", "evidence artifact?"], "Comment nhé 👇", "Trong hệ thống của bạn, control nào đang có trên giấy nhưng chưa có evidence artifact? Comment nhé."),
  ], { screen: CO }),

  video("07.2", "Bằng chứng người thẩm định chấp nhận — và training use vs retention", [
    hook("Compliance · Evidence", ["Một control", "không chứng minh được", "= không chạy"], ["= không chạy"],
      "Một control mà không ai chứng minh được nó đang chạy thì không khác gì một control không hoạt động.", "alert", "amber"),
    compare("Người thẩm định chấp nhận gì?", ["Không chấp nhận", "Tài liệu thiết kế nêu tên control, không owner, không bằng chứng"], ["Chấp nhận", "Thoả thuận đã ký · màn hình cấu hình · hồ sơ cấp phép · kết quả truy vấn log"],
      "Chuyên viên bảo mật và pháp chế chấp nhận bằng chứng cho thấy control đang chạy thực: một thoả thuận đã ký, một màn hình cấu hình, một hồ sơ cấp phép, hoặc kết quả một truy vấn log. Họ không chấp nhận một tài liệu thiết kế chỉ nêu tên control mà không có owner và không có bằng chứng.", "green"),
    compare("Hai tuyên bố tách biệt", ["Gộp làm một", "“Dữ liệu không dùng để train, nên không bị lưu.”"], ["Tách riêng", "Training use: có thể mặc định không. Retention: vẫn có thể lưu cho logging, chống lạm dụng, pháp lý, audit"],
      "Đừng gộp training use và retention thành cùng một tuyên bố. Dữ liệu có thể mặc định không được dùng để huấn luyện mô hình, nhưng vẫn được lưu giữ hoặc giám sát cho mục đích logging, phòng chống lạm dụng, tuân thủ pháp lý hoặc audit, tuỳ cấu hình.", "blue"),
    cards("Cost · Complexity · Risk", [
      ["bpm", "Cost", "Bằng chứng là việc liên tục: config trôi, artifact lỗi thời → thẩm định lại định kỳ", "amber"],
      ["toolbox", "Complexity", "Trải qua bảo mật, pháp chế, nền tảng — phải thống nhất ai nắm phần nào", "blue"],
      ["alert", "Risk", "Control không owner, không evidence: vô hình lúc audit, lộ ra ở chỗ đắt nhất", "red"],
    ], "Cost: tạo và duy trì bằng chứng là việc liên tục, vì cấu hình sẽ trôi và artifact sẽ lỗi thời, nên register phải được thẩm định lại theo chu kỳ. Complexity: mỗi nghĩa vụ một control, một owner, một artifact sống, trải qua bảo mật, pháp chế và nền tảng. Risk: control ghi trong thiết kế mà không owner, không bằng chứng sẽ vô hình lúc audit. Nó có thể ngừng chạy mà không ai chịu trách nhiệm, và lỗ hổng lộ ra lúc thẩm định, nơi đắt nhất để phát hiện."),
    outro(["Register của bạn", "được thẩm định lại", "bao lâu một lần?"], "Comment nhé 👇", "Compliance register của bạn được thẩm định lại bao lâu một lần? Comment nhé."),
  ], { screen: CO }),

  video("07.3", "Cảnh giác: chọn đúng entry point, tưởng đã xong tuân thủ", [
    hook("Watch out · Compliance", ["Đúng tuyến", "lúc thiết kế.", "Sai trên production"], ["Sai trên production"],
      "Vượt qua bộ lọc ràng buộc và chứng minh được tuân thủ là hai chuyện khác nhau. Chọn được tuyến sống sót qua HIPAA hay GDPR cho kết quả thấy ngay. Còn bằng chứng là thứ phải xây, gắn owner và giữ cho nó sống. Khoảnh khắc trông như vạch đích và lúc kiểm toán viên tới thường cách nhau nhiều tháng.", "alert", "red"),
    story("Tình huống", "Data residency đúng trên giấy",
      "Đội chọn tuyến hợp chuẩn, ánh xạ nghĩa vụ một lần trong tài liệu thiết kế. Không owner, không log chứng minh. Vài tháng sau, một thay đổi cấu hình logging bắt đầu ghi metadata của request sang kho ở vùng thứ hai. Không ai phát hiện — cho tới kỳ audit.",
      "Một đội chọn được tuyến triển khai hợp chuẩn cho workload thuộc ngành quản lý chặt, và coi như tuân thủ đã xong. Họ ánh xạ nghĩa vụ sang control đúng một lần, trong một tài liệu thiết kế. Không control nào có owner, không có log nào chứng tỏ control đang chạy. Trên giấy, data residency hoàn toàn đúng: phần xử lý được ghim vào vùng phê duyệt. Vài tháng sau, một cấu hình logging thay đổi và bắt đầu ghi metadata của request sang một kho ở vùng thứ hai. Không gì phát hiện ra, vì không ai sở hữu control đó, và không có artifact nào theo dõi dữ liệu đáp xuống đâu.", "red", "Tình huống minh hoạ"),
    quote("Tuyến hợp chuẩn là điều kiện tiên quyết — không phải bằng chứng.", "Vì sao gãy", "mỗi nghĩa vụ cần control + owner + evidence artifact sống",
      "Khi người thẩm định yêu cầu bằng chứng dữ liệu vẫn nằm trong vùng, đội chỉ có tài liệu thiết kế thay vì data-flow record. Vượt qua bộ lọc sơ bộ đã bị nhầm thành thiết lập được sự tuân thủ. Tuyến hợp chuẩn là điều kiện tiên quyết, không phải bằng chứng. Mỗi nghĩa vụ cần một control, một owner và một evidence artifact sống, được tái thẩm định khi bản triển khai thay đổi.", "red"),
    outro(["Bạn biết", "log của mình", "đang nằm ở vùng nào?"], "Comment nhé 👇", "Bạn có chắc log, cache và monitoring của hệ thống đang nằm ở vùng nào không? Comment nhé."),
  ], { screen: WO }),

  video("07.4", "Kiểm tra: bảo vệ lựa chọn control cho nghĩa vụ HIPAA", [
    hook("Checkpoint · Compliance", ["Đúng control", "+ đúng lý do", "mới qua"], ["mới qua"],
      "Nghĩa vụ: dữ liệu sức khoẻ được bảo vệ phải được xử lý theo một thoả thuận chính thức, tức HIPAA. Chọn control chứng minh được nó, và lý do chịu lực khiến người thẩm định chấp nhận control đó làm bằng chứng. Phải đúng cả hai.", "eye", "amber"),
    quiz("Chọn control + lý do", "Phương án nào đúng cả control lẫn lý do?", [
      "Gói HIPAA-ready / first-party API dưới BAA đã ký — vì BAA + cấu hình đã bật là hiện vật kiểm tra được",
      "Gói HIPAA-ready dưới BAA — vì mô hình được chỉ dẫn xử lý dữ liệu y tế cẩn thận",
      "Model-based content filter cho thuật ngữ y tế — vì bắt dữ liệu nhạy cảm lúc chạy",
    ], 0, "B đúng control nhưng sai lý do: chỉ dẫn mô hình không phải bằng chứng. C không đáp ứng yêu cầu BAA.",
      "Phương án nào đúng cả control lẫn lý do? Dừng video và chọn nhé. Đáp án là A: gói sẵn sàng HIPAA hoặc first-party API dưới một BAA đã ký, vì thoả thuận đã ký cùng cấu hình đã bật chính là hiện vật người thẩm định kiểm tra được. B đúng control nhưng sai lý do, vì chỉ dẫn mô hình cẩn thận không phải bằng chứng kiểm tra được. C chỉ là bộ lọc nội dung, không đáp ứng yêu cầu thoả thuận BAA."),
    outro(["Bạn có bị", "bẫy ở phương án B?"], "Comment A / B / C 👇", "Bạn đã chọn phương án nào? Comment nhé."),
  ], { screen: JC }),
];
