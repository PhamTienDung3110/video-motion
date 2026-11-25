import { staticFile } from "remotion";
import { LAYOUT } from "../theme/tokens";
import type { ReelProjectConfig } from "../types/schema";
import {
  GENERATED_SCENE_DURATIONS,
  GENERATED_WORD_CAPTIONS,
} from "./generatedAwsS3Audio";

/**
 * CHUYÊN ĐỀ 01: AMAZON S3 & AMAZON S3 GLACIER (OBJECT STORAGE · AWS 2026)
 * Bản nhịp chậm rãi, dễ tiêu hóa (13 cảnh, tách riêng các dịch vụ để dễ nhớ thuật ngữ).
 */
const BASE_AWS_S3_CONFIG: ReelProjectConfig = {
  id: "aws-s3-chuyen-de-01",
  platform: "facebook",
  captionSafeMode: "reel-safe",
  fps: LAYOUT.fps,
  transitionFrames: LAYOUT.transitionFrames,
  scenes: [
    // 1. HOOK
    {
      id: "01-hook",
      type: "hook-player",
      durationSec: 6.0,
      accent: "green",
      centerIcon: "s3-bucket",
      headlineTop: "Ôn thi AWS?",
      headlineBottom: "Nắm trọn S3!",
      chips: [
        { label: "Standard?", accent: "green" },
        { label: "Glacier?", accent: "blue" },
        { label: "Object Lock?", accent: "amber" },
      ],
      narration:
        "Ôn thi AWS mà vẫn hay nhầm giữa các lớp lưu trữ S3? Cùng mình đi chậm từng phần để nắm chắc toàn bộ kiến thức 2026 nhé!",
    },

    // 2. CORE SPECS
    {
      id: "02-core-specs",
      type: "showcase-zoom",
      durationSec: 11.0,
      accent: "green",
      stepNumber: "01",
      eyebrow: "CỐT LÕI AMAZON S3",
      title: "Bền 11 số 9 · Tối đa 5 TB",
      windowUrl: "AWS Docs · Amazon S3 Core Specs (2026)",
      content: {
        kind: "pipeline-flow",
        title: "Region-level Object Storage · tự động sao lưu ≥ 3 AZs",
        steps: [
          {
            num: "1",
            label: "Durability",
            sub: "99.999999999%",
            tags: [
              { text: "11 số 9", accent: "green" },
              { text: "Không giới hạn", accent: "blue" },
              { text: "0 B – 5 TB", accent: "purple" },
            ],
          },
          {
            num: "2",
            label: "Upload",
            sub: "tối ưu tải tệp lớn",
            tags: [
              { text: "PUT tối đa 5 GB", accent: "amber" },
              { text: "Multipart > 100 MB", accent: "blue" },
              { text: "Bắt buộc > 5 GB", accent: "red" },
            ],
          },
          {
            num: "3",
            label: "Consistency",
            sub: "mặc định miễn phí",
            tags: [
              { text: "Strong Read-After-Write", accent: "green" },
              { text: "PUT / DELETE / LIST", accent: "purple" },
            ],
          },
        ],
      },
      footer: {
        kind: "countup",
        from: 1,
        to: 11,
        decimals: 0,
        suffix: "",
        icon: "star",
        label: "số 9 độ bền · Tối đa 5 TB",
        statAccent: "amber",
      },
      narration:
        "Đầu tiên là thông số cốt lõi. Amazon S3 lưu trữ đối tượng không giới hạn với độ bền mười một số chín. Mỗi tệp tối đa năm terabyte; nếu lớn hơn năm gigabyte thì bắt buộc dùng Multipart Upload để chia nhỏ tải lên song song. Mọi thao tác ghi hay xóa đều có tính nhất quán mạnh ngay lập tức.",
    },

    // 3. STORAGE CLASSES OVERVIEW
    {
      id: "03-tiers-overview",
      type: "classification",
      durationSec: 10.0,
      accent: "purple",
      eyebrow: "LỚP LƯU TRỮ S3",
      titleTop: "Nóng, ngẫu nhiên",
      titleBottom: "hay lưu lạnh?",
      slots: [
        { icon: "spark", accent: "amber" },
        { icon: "frame", accent: "green" },
        { icon: "brain", accent: "purple" },
        { icon: "doc", accent: "blue" },
        { icon: "toolbox", accent: "blue" },
        { icon: "pin", accent: "blue" },
      ],
      legends: [
        { icon: "spark", label: "Nóng · Express / Standard", accent: "green" },
        { icon: "brain", label: "Ngẫu nhiên · Intelligent", accent: "purple" },
        { icon: "toolbox", label: "Lạnh · IA & Glacier", accent: "blue" },
      ],
      footnote: "* Dùng S3 Lifecycle tự động chuyển bậc để tối ưu chi phí",
      narration:
        "Để dễ nhớ, hãy chia S3 thành ba nhóm chính. Dữ liệu đọc thường xuyên chọn Express hoặc Standard. Dữ liệu truy cập thất thường chọn Intelligent-Tiering. Còn dữ liệu cũ ít dùng thì đẩy dần sang nhóm IA và Glacier.",
    },

    // 4. HOT & INTELLIGENT-TIERING
    {
      id: "04-intelligent-tiering",
      type: "showcase-zoom",
      durationSec: 10.5,
      accent: "purple",
      stepNumber: "02",
      eyebrow: "TRUY CẬP THẤT THƯỜNG",
      title: "S3 Intelligent-Tiering",
      windowUrl: "AWS S3 · Hot & Infrequent Classes",
      content: {
        kind: "markdown-table",
        heading: "Nhóm truy xuất ngay lập tức (mili-giây)",
        columns: ["Storage Class", "Hiệu năng / AZ", "Khi nào chọn?"],
        highlightRowIndex: 1,
        rows: [
          [
            "Express One Zone",
            "1 chữ số ms · 1 AZ",
            "Nhanh gấp ~10x, dành cho AI/ML cần độ trễ cực thấp",
          ],
          [
            "Intelligent-Tiering",
            "≥ 3 AZ · 0 phí đọc",
            "Mẫu truy cập ngẫu nhiên / không đoán trước được",
          ],
          [
            "Standard-IA",
            "Mili-giây · ≥ 3 AZ",
            "Ít đọc nhưng cần lấy ngay, lưu tối thiểu 30 ngày",
          ],
          [
            "One Zone-IA",
            "Mili-giây · 1 AZ",
            "Rẻ hơn 20%, chỉ dùng cho dữ liệu tạo lại được",
          ],
        ],
      },
      footer: {
        kind: "badges",
        items: [
          { icon: "brain", label: "Tự chuyển tầng", accent: "purple" },
          { icon: "star", label: "Không phí truy xuất", accent: "green" },
          { icon: "doc", label: "Giám sát ≥ 128 KB", accent: "blue" },
        ],
      },
      narration:
        "Một từ khóa cực hay gặp trong đề thi là truy cập ngẫu nhiên, không đoán trước được. Khi đó, hãy chọn ngay S3 Intelligent-Tiering. Nó tự động đẩy tệp giữa tầng nóng và lạnh mà hoàn toàn không tính phí truy xuất.",
    },

    // 5. GLACIER ARCHIVE TIERS
    {
      id: "05-glacier-tiers",
      type: "showcase-zoom",
      durationSec: 12.0,
      accent: "blue",
      stepNumber: "03",
      eyebrow: "LƯU TRỮ DÀI HẠN",
      title: "3 tầng S3 Glacier",
      windowUrl: "AWS S3 · Glacier Archive Comparison",
      content: {
        kind: "markdown-table",
        heading: "Phân biệt 3 lớp lưu trữ lạnh S3 Glacier",
        columns: ["Lớp Glacier", "Thời gian lấy", "Lưu tối thiểu & Đặc điểm"],
        highlightRowIndex: 0,
        rows: [
          [
            "Glacier Instant",
            "Ngay lập tức (ms)",
            "90 ngày · Đọc 1 quý/lần (hồ sơ y tế, ảnh báo chí)",
          ],
          [
            "Glacier Flexible",
            "1–5p · 3–5h · 5–12h",
            "90 ngày · Có gói Expedited lấy gấp dưới 5 phút",
          ],
          [
            "Deep Archive",
            "12 giờ · 48 giờ",
            "180 ngày · RẺ NHẤT (lưu 7–10 năm, không Expedited)",
          ],
        ],
      },
      footer: {
        kind: "badges",
        items: [
          { icon: "spark", label: "Instant: vài ms", accent: "blue" },
          { icon: "bulb", label: "Flexible: 1–5 phút", accent: "purple" },
          { icon: "star", label: "Deep Archive: rẻ nhất", accent: "green" },
        ],
      },
      narration:
        "Sang nhóm lưu trữ lạnh Glacier, hãy nhớ đúng ba mức thời gian chờ. Cần đọc ngay trong vài mili-giây như hồ sơ y tế thì chọn Glacier Instant. Cần khôi phục gấp từ một đến năm phút thì chọn Glacier Flexible. Còn rẻ nhất để lưu bảy đến mười năm, chờ được mười hai tiếng, là Deep Archive.",
    },

    // 6. SECURITY & ENCRYPTION
    {
      id: "06-encryption",
      type: "showcase-zoom",
      durationSec: 12.0,
      accent: "green",
      stepNumber: "04",
      eyebrow: "BẢO MẬT & MÃ HÓA",
      title: "SSE-S3, KMS hay CSE?",
      windowUrl: "AWS S3 · Encryption & Access Control",
      content: {
        kind: "markdown-table",
        heading: "Mã hóa dữ liệu trên Amazon S3 (2026)",
        columns: ["Cơ chế", "Quản lý khóa", "Điểm ăn tiền trong đề thi"],
        highlightRowIndex: 1,
        rows: [
          [
            "SSE-S3",
            "AWS quản lý 100%",
            "Bật MẶC ĐỊNH miễn phí cho mọi bucket và object mới",
          ],
          [
            "SSE-KMS",
            "AWS KMS (CMK)",
            "Kiểm toán CloudTrail + bật Bucket Keys giảm 99% phí",
          ],
          [
            "SSE-C / CSE",
            "Khách hàng giữ khóa",
            "Gửi khóa qua HTTPS hoặc tự mã hóa trước khi tải lên",
          ],
          [
            "Access Points",
            "Policy theo Prefix",
            "Tách quyền gọn cho Data Lake, tránh quá giới hạn 20 KB",
          ],
        ],
      },
      footer: {
        kind: "badges",
        items: [
          { icon: "doc", label: "Mặc định SSE-S3", accent: "blue" },
          { icon: "star", label: "Bucket Keys -99%", accent: "green" },
          { icon: "ban", label: "Block Public Access", accent: "red" },
        ],
      },
      narration:
        "Về bảo mật, S3 hiện đã tự động mã hóa mặc định bằng SSE-S3 hoàn toàn miễn phí. Nếu công ty cần nhật ký kiểm toán khóa trên CloudTrail, hãy dùng SSE-KMS. Mẹo nhỏ tiết kiệm tiền: nhớ bật S3 Bucket Keys để giảm tới chín mươi chín phần trăm phí gọi API.",
    },

    // 7. DATA PROTECTION — Versioning + MFA Delete vs Object Lock
    {
      id: "07-protection",
      type: "info-cards",
      durationSec: 11.5,
      accent: "amber",
      eyebrow: "05 — CHỐNG XÓA & BẤT BIẾN WORM",
      cards: [
        {
          icon: "toolbox",
          title: "Versioning + MFA Delete",
          subtitle:
            "Chống xóa nhầm · Xóa thường chỉ gắn Delete Marker\nXóa vĩnh viễn bắt buộc nhập mã xác thực MFA",
          accent: "green",
        },
        {
          icon: "alert",
          title: "Object Lock · Compliance",
          subtitle:
            "Ghi một lần không thể sửa xóa (WORM)\nKHÔNG MỘT AI kể cả tài khoản Root xóa được",
          accent: "amber",
        },
      ],
      footnote: "Khóa vô thời hạn phục vụ điều tra pháp lý → dùng Legal Hold",
      narration:
        "Tiếp theo là hai cơ chế chống mất dữ liệu hay bị hỏi nhất. Để chống nhân viên xóa nhầm, bật Versioning lưu nhiều phiên bản kèm MFA Delete. Còn nếu luật quy định không một ai, kể cả tài khoản Root, được phép xóa tệp trong nhiều năm? Đáp án chắc chắn là S3 Object Lock chế độ Compliance.",
    },

    // 8. SHARING & ACCELERATION (Tách riêng để dễ load kiến thức!)
    {
      id: "08-sharing-accel",
      type: "info-cards",
      durationSec: 11.5,
      accent: "blue",
      eyebrow: "06 — TẢI LÊN & CHIA SẺ NHANH",
      cards: [
        {
          icon: "pin",
          title: "S3 Presigned URL",
          subtitle:
            "Đường dẫn có hạn dùng (tối đa 7 ngày)\nCho user tải tệp trực tiếp lên S3, không nghẽn EC2/Lambda",
          accent: "green",
        },
        {
          icon: "spark",
          title: "Transfer Acceleration",
          subtitle:
            "Đẩy tệp qua trạm AWS Edge Locations gần nhất\nTăng tốc upload dữ liệu nặng xuyên lục địa",
          accent: "blue",
        },
      ],
      footnote: "Kết hợp Multipart Upload + Byte-Range Fetches để tối đa băng thông",
      narration:
        "Khi người dùng cần tải tệp dung lượng lớn lên hệ thống mà không muốn làm nghẽn máy chủ, hãy tạo S3 Presigned URL, tức là một đường dẫn tạm thời cho tải thẳng vào bucket. Còn nếu người dùng ở khắp các châu lục cần upload nhanh về một bucket duy nhất, hãy bật S3 Transfer Acceleration.",
    },

    // 9. REPLICATION (Tách riêng để nhấn mạnh Batch Replication!)
    {
      id: "09-replication",
      type: "showcase-zoom",
      durationSec: 11.0,
      accent: "purple",
      stepNumber: "07",
      eyebrow: "SAO CHÉP DỮ LIỆU",
      title: "CRR, SRR & Batch Copy",
      windowUrl: "AWS S3 · Cross & Same-Region Replication",
      content: {
        kind: "pipeline-flow",
        title: "Quy tắc sao chép tự động (bắt buộc bật Versioning 2 đầu)",
        steps: [
          {
            num: "1",
            label: "CRR / SRR",
            sub: "tự động sao chép",
            tags: [
              { text: "CRR: khác Region", accent: "blue" },
              { text: "SRR: cùng Region", accent: "green" },
              { text: "Mặc định chỉ copy tệp MỚI", accent: "amber" },
            ],
          },
          {
            num: "2",
            label: "Tệp cũ có sẵn",
            sub: "câu bẫy hay gặp!",
            tags: [
              { text: "S3 Batch Replication", accent: "purple" },
              { text: "Sao chép dữ liệu đã tồn tại", accent: "green" },
            ],
          },
          {
            num: "3",
            label: "Cam kết tốc độ",
            sub: "yêu cầu SLA chặt",
            tags: [
              { text: "S3 RTC · 99.99% trong 15 phút", accent: "blue" },
            ],
          },
        ],
      },
      footer: {
        kind: "badges",
        items: [
          { icon: "wrench", label: "Bắt buộc Versioning", accent: "amber" },
          { icon: "brain", label: "Tệp cũ → Batch Replication", accent: "purple" },
        ],
      },
      narration:
        "Về sao chép dữ liệu giữa các Region, bạn dùng Cross-Region Replication và nhớ phải bật Versioning ở cả hai đầu. Điểm cực dễ nhầm: Replication mặc định chỉ sao chép tệp mới tải lên. Muốn chép cả hàng triệu tệp cũ đã nằm sẵn trong bucket, bạn phải chạy thêm S3 Batch Replication.",
    },

    // 10. POLICY & 2026 UPDATES
    {
      id: "10-policy-updates",
      type: "terminal",
      durationSec: 11.5,
      accent: "green",
      eyebrow: "CẬP NHẬT AWS 2026",
      titleTop: "Ép buộc HTTPS",
      titleBottom: "& thay S3 Select",
      terminalTitle: "S3 Bucket Policy · AWS 2026",
      commandText:
        'Effect: "Deny",\nCondition: {\n  "Bool": { "aws:SecureTransport": "false" }\n}\n# S3 Select ngừng mở mới → dùng Athena!',
      footnote:
        "Giới hạn nội bộ tổ chức: aws:PrincipalOrgID · Đối tác tự trả phí mạng: Requester Pays",
      narration:
        "Có hai chi tiết cập nhật quan trọng cho năm 2026. Một là muốn ép buộc mã hóa đường truyền HTTPS, hãy viết Bucket Policy từ chối khi điều kiện SecureTransport bằng false. Hai là Amazon S3 Select đã ngừng mở cho khách mới, nên truy vấn SQL trực tiếp trên S3 giờ dùng Amazon Athena.",
    },

    // 11. EXAM TRAPS
    {
      id: "11-exam-traps",
      type: "warning-stamp",
      durationSec: 13.0,
      accent: "red",
      eyebrow: "2 BẪY ĐỀ THI DỄ RỚT NHẤT",
      doCard: {
        icon: "grad",
        title: "Web tĩnh HTTPS → CloudFront + OAC",
      },
      dontCard: {
        icon: "ban",
        title: "Đẩy tệp 10 KB sang IA / Glacier\n(Bị tính 128 KB → đắt gấp 12 lần!)",
      },
      stampText: "TRÁNH BẪY AWS",
      footnote:
        "S3 Static Website chỉ hỗ trợ HTTP · Nhớ dọn Incomplete Multipart Uploads bằng Lifecycle",
      narration:
        "Cuối cùng, nhớ tránh hai cái bẫy kinh điển sau. Bẫy thứ nhất: tính năng web tĩnh trên S3 chỉ hỗ trợ HTTP. Muốn có chứng chỉ HTTPS và tên miền riêng, bắt buộc phải đặt CloudFront đứng phía trước. Bẫy thứ hai: đừng đẩy hàng triệu tệp nhỏ mười kilobyte sang IA hay Glacier, vì AWS luôn tính phí tối thiểu một trăm hai mươi tám kilobyte mỗi tệp, đắt gấp mười hai lần.",
    },

    // 12. RECAP SAVE
    {
      id: "12-recap",
      type: "recap-save",
      durationSec: 6.5,
      accent: "purple",
      title: "Lưu lại ôn thi",
      items: [
        {
          icons: ["star"],
          label: "11 số 9 · Multipart > 5 GB · Intelligent",
          accent: "green",
        },
        {
          icons: ["brain"],
          label: "SSE-KMS Bucket Keys · Object Lock",
          accent: "purple",
        },
        {
          icons: ["wrench"],
          label: "Presigned URL · Batch Replication · Athena",
          accent: "blue",
        },
      ],
      footerUrl: "AWS SAA-C03 · Chuyên đề 01: Amazon S3 (2026)",
      narration:
        "Lưu ngay video này lại để lúc ôn thi AWS SAA-C03 xem lại cho thật chắc kiến thức S3 nhé!",
    },

    // 13. CTA OUTRO
    {
      id: "13-cta",
      type: "cta-outro",
      durationSec: 6.5,
      accent: "purple",
      hideCaptions: true,
      questionLines: ["Bạn muốn tóm tắt tiếp", "chuyên đề AWS nào?"],
      commentPrompt: "Bình luận EC2, VPC hay IAM nhé",
      narration:
        "Theo dõi trang và bình luận chuyên đề tiếp theo bạn muốn mình làm chậm rãi kiểu này: EC2, VPC hay IAM nhé!",
    },
  ],
};

export const AWS_S3_REEL_CONFIG: ReelProjectConfig = {
  ...BASE_AWS_S3_CONFIG,
  audio: {
    voiceoverSrc: staticFile("audio/aws-s3-voiceover.mp3"),
    voiceoverVolume: 1,
    bgmSrc: staticFile("audio/aws-s3-bgm.mp3"),
    bgmVolume: 0.22,
    bgmFadeOutSec: 2,
  },
  wordCaptions: GENERATED_WORD_CAPTIONS,
  scenes: BASE_AWS_S3_CONFIG.scenes.map((scene) => ({
    ...scene,
    durationSec: GENERATED_SCENE_DURATIONS[scene.id] ?? scene.durationSec,
  })),
};
