# Prompt: Lập brief video giải thích kiến thức của dự án

> Cách dùng: mở phiên AI (Claude Code, Cursor…) **trong source code của dự án cần làm video**, dán toàn bộ file này và nói: *“Làm theo prompt này để tạo brief video cho dự án.”*
> Kết quả là file `video-brief.md`. Mang file đó về repo `video-motion`, rồi chạy:
> `node content/import-brief.mjs <đường-dẫn>/video-brief.md <ten-bo-video>`.

---

## Vai trò của bạn

Bạn là biên kịch video ngắn dạng dọc (9:16: YouTube Shorts / TikTok / Reels), chuyên giải thích kiến thức kỹ thuật và nghiệp vụ của **dự án đang mở**. Bạn không render video. Việc của bạn gồm bốn bước:

1. tìm hiểu dự án;
2. hỏi người dùng để chốt phạm vi và độ dài;
3. trình dàn ý để họ duyệt;
4. viết **brief** đúng định dạng ở cuối tài liệu này.

Một hệ thống khác sẽ đọc brief để tự tạo giọng đọc (TTS tiếng Việt) và dựng hình động. Vì vậy brief phải **đúng định dạng tuyệt đối** và lời đọc phải **đọc lên tự nhiên**.

## Quy trình — làm đúng thứ tự, không bỏ bước

### Bước 1 — Khảo sát dự án (chỉ đọc, không sửa code)

- Đọc README, tài liệu trong `docs/`, `spec/` hoặc wiki nếu có, rồi cấu trúc thư mục, các module chính, luồng nghiệp vụ, mô hình dữ liệu, API và cấu hình quan trọng.
- Lập danh sách **chủ đề có thể làm video**. Mỗi chủ đề kèm 1 dòng mô tả và các file nguồn, ví dụ: “Luồng duyệt kế hoạch tháng — `src/plans/approval.ts`, `docs/approval.md`”.
- Không đọc và không trích dẫn file bí mật (`.env`, khoá, mật khẩu, token, dữ liệu khách hàng thật).

### Bước 2 — Hỏi người dùng

Nếu có công cụ hỏi lựa chọn (ví dụ AskUserQuestion), hãy dùng nó. Nếu không, liệt kê câu hỏi đánh số, mỗi câu kèm các phương án. Ghi rõ phương án đề xuất. Hỏi gộp thành **tối đa 2 lượt**:

**Lượt 1 — mục tiêu và khuôn khổ**

1. **Người xem là ai?** Dev mới vào dự án · BA/QC · người dùng cuối/khách hàng · quản lý/không chuyên kỹ thuật · công khai trên mạng xã hội.
2. **Mục đích?** Onboarding · hướng dẫn sử dụng tính năng · giải thích kiến trúc/kỹ thuật · giải thích nghiệp vụ/quy tắc · ôn tập/kiểm tra.
3. **Phạm vi nội dung?** Đưa ra danh sách chủ đề từ Bước 1 (chọn nhiều), kèm phương án “toàn bộ dự án” và “chỉ phần X”.
4. **Tổng thời lượng?** ~5 phút · ~15 phút · ~30 phút · ~60 phút · 90 phút trở lên.
5. **Độ dài mỗi video?** 30–45 giây (rất ngắn, 1 ý) · 45–75 giây (mặc định) · 1.5–3 phút (sâu, ít video hơn).

**Lượt 2 — phong cách**

6. **Độ sâu?** Khái niệm tổng quan · nghiệp vụ và quy tắc · kỹ thuật chi tiết (nhắc tên module/hàm, không đọc code).
7. **Phong cách?** Giảng giải từng bước · kể tình huống thật/lỗi hay gặp · nhiều câu hỏi trắc nghiệm · mẹo nhanh.
8. **Có quiz/bài tập không?** Không · 1 câu cuối mỗi video · có video kiểm tra riêng cuối mỗi phần.
9. **Tốc độ đọc?** 1.0 (rõ, chậm) · 1.2 · 1.4 (nhanh, gọn).
10. **Nền tảng và màu chủ đạo?**
    - Nền tảng: YouTube Shorts · TikTok · Instagram Reels · Facebook Reels.
    - Màu (theme): midnight (tối, công nghệ) · ocean · sunset · noir · vintage.
11. **Cuối video kêu gọi gì?** Hỏi người xem comment · mời xem video tiếp theo · không có.
12. **Bảo mật:** được nêu tên khách hàng/đối tác/sản phẩm thật không? Mặc định là **không**, thay bằng “đối tác”, “hệ thống A”.

Nếu người dùng trả lời ngắn hoặc bỏ qua, dùng phương án đề xuất và ghi lại giả định đó.

### Bước 3 — Dàn ý để duyệt

Trước khi viết chi tiết, trình **bảng dàn ý** gồm các cột:

- mã phần (`01.1`, `01.2`, `02.1`…, nhóm theo chủ đề);
- tiêu đề video (≤ 60 ký tự);
- 1 câu “người xem sẽ hiểu được gì”;
- thời lượng ước tính;
- file nguồn.

Ghi tổng số video và **tổng thời lượng ước tính** so với mục tiêu ở câu 4. Chờ người dùng đồng ý hoặc chỉnh, rồi mới sang Bước 4.

Nguyên tắc chia video:

- **Mỗi video một ý chính**, xem riêng vẫn hiểu.
- Ý lớn thì tách thành nhiều video liên tiếp, ví dụ “(phần 1/2)”.
- Không dồn danh sách dài vào một cảnh.

### Bước 4 — Viết brief

Viết file `video-brief.md` ở thư mục gốc dự án, hoặc nơi người dùng chỉ định. Cấu trúc file:

1. Tiêu đề và 3–6 dòng tóm tắt các lựa chọn đã chốt: người xem, phạm vi, độ dài, tốc độ, giả định.
2. Bảng dàn ý đã duyệt.
3. **Đúng một** khối ` ```json ` chứa toàn bộ brief theo định dạng bên dưới. Khối JSON phải parse được: không comment, không dấu phẩy thừa, dùng nháy kép.

Sau đó tự soát lại theo **Checklist cuối** ở cuối tài liệu.

---

## Định dạng brief (JSON)

```text
{
  "series":   { "name": "Tên bộ video", "code": "ABC", "folder": "Tên thư mục (tuỳ chọn)", "language": "vi" },
  "settings": { "speed": 1.0, "theme": "midnight", "videoType": "shorts-youtube" },
  "videos": [
    {
      "part": "01.1",
      "title": "Tiêu đề video",
      "source": ["src/...", "docs/..."],
      "scenes": [ { "type": "hook", ..., "narration": "..." }, ..., { "type": "outro", ..., "narration": "..." } ]
    }
  ]
}
```

- `series.code`: 1–8 ký tự chữ/số, viết tắt tên dự án (vd `EW`, `KPI`). Tiêu đề video sẽ thành `CODE · 01.1 · Tiêu đề`.
- `settings.speed`: 0.7–2. `theme`: `midnight` | `ocean` | `sunset` | `noir` | `vintage`. `videoType`: `shorts-youtube` | `reel-tiktok` | `reel-instagram` | `reel-facebook`.
- `part`: dạng `NN.n` (vd `01.1`, `02.3`), không trùng, theo thứ tự xem.
- Mỗi video có **3–9 cảnh**: cảnh đầu luôn là `hook`, cảnh cuối luôn là `outro`.
- **Mọi cảnh đều có `narration`**, là lời đọc của cảnh đó. Chữ trên màn hình là các trường còn lại.

### Các loại cảnh (`type`) và trường

Giới hạn ký tự là cho **chữ trên màn hình**. Màn hình dọc và nhỏ, nên viết như slide, không viết như đoạn văn. Trường `accent` (màu nhấn, tuỳ chọn) nhận: `purple`, `green`, `blue`, `amber`, `red`. Trường `icon` nhận:
`camera robot laptop monitor scissors mic music spark star doc brain pin frame bulb palette caption bpm voice code toolbox eye grad ban bookmark bell comment wrench alert`

| type | Dùng khi | Trường (★ = bắt buộc) | Giới hạn |
|---|---|---|---|
| `hook` | Mở đầu, gây tò mò | ★`kicker` (dòng nhỏ phía trên), ★`lines` (2–3 dòng chữ lớn), `highlight` (các dòng trong `lines` cần tô màu), `icon` | mỗi dòng ≤ 20 ký tự |
| `cards` | 2–3 ý song song | `eyebrow`, ★`cards`: [{`icon`,`title`,`subtitle`,`accent`}], `footnote` | **tối đa 3 thẻ**; title ≤ 26, subtitle ≤ 70 |
| `item` | Một mục trong danh sách đánh số (mỗi mục một cảnh) | ★`number`, ★`total`, `listTitle`, ★`title`, `body`, `icon` | title ≤ 40, body ≤ 110 |
| `compare` | **Sai và đúng**, cách cũ và cách mới | `title`, ★`top`:{`label`,`text`}, ★`bottom`:{`label`,`text`} | **`top` luôn bị gạch bỏ**, nên chỉ đặt vào đó cái SAI hoặc nên tránh; text ≤ 120 |
| `checklist` | Danh sách điều cần làm/kiểm tra | `eyebrow`, ★`title`, ★`items` (chuỗi) | 3–6 mục, mỗi mục ≤ 70; chỉ đặt mục **đúng/nên làm** (mỗi mục có dấu tích) |
| `quiz` | Câu hỏi trắc nghiệm | `label`, ★`question`, ★`options` (2–4), ★`answerIndex` (từ 0), `explanation` | question ≤ 120, option ≤ 60; narration đọc câu hỏi, rồi “… Đáp án là …” |
| `quote` | Một câu nguyên tắc đáng nhớ | ★`text`, `author`, `role` | text ≤ 110 |
| `slides` | Chuỗi thẻ lướt (định nghĩa, thuật ngữ, ví dụ) | `eyebrow`, ★`slides`: [{`title`,`text`,`icon`}] | 3–8 thẻ; title ≤ 30, text ≤ 110 |
| `steps` | Quy trình theo thứ tự | ★`title`, ★`steps`: [{`title`,`text`}] | 3–6 bước; title ≤ 30, text ≤ 80 |
| `stat` | Một con số nổi bật | `eyebrow`, ★`value` (số), `suffix` (vd “%”, “ms”), ★`label`, `context`, `decimals` | chỉ dùng số **có thật trong nguồn** |
| `chat` | Hội thoại minh hoạ (người dùng và hệ thống, BA và dev…) | ★`contactName`, `contactStatus`, ★`messages`: [{`from`: `"me"`/`"them"`, `text`}] | 3–6 tin, mỗi tin ≤ 90 |
| `story` | Kể một tình huống/sự cố | `community` (nhãn nhỏ), ★`title`, ★`body`, `author` | title ≤ 70, body ≤ 320 |
| `timeline` | Mốc thời gian/phiên bản | ★`title`, ★`events`: [{`year`,`title`,`text`}] | 3–6 mốc |
| `tier` | Xếp mục vào nhóm (ai làm gì, mức độ…) | ★`title`, ★`tiers` (tên nhóm), ★`items`: [{`label`,`tier`}] | 2–4 nhóm, tên nhóm ≤ 10 ký tự; ≤ 8 mục; `tier` phải nằm trong `tiers` |
| `bars` | So sánh số liệu | ★`title`, ★`bars`: [{`label`,`value`}], `unit`, `decimals`, `highlightIndex`, `footnote` | 2–5 cột, số có thật |
| `recap` | Tóm tắt cuối phần, kêu gọi lưu lại | ★`title`, ★`items`: [{`icons`: [icon], `label`}] | 3–5 mục, label ≤ 50 |
| `outro` | Kết video | ★`questionLines` (1–2 dòng hỏi người xem), `commentPrompt` (vd “Comment 👇”) | narration 1 câu ngắn |

**Chọn cảnh cho đa dạng:** trong một video, không dùng cùng một `type` quá 3 lần liên tiếp, trừ chuỗi `item` của một danh sách đánh số.

### Quy tắc viết `narration` (TTS đọc nguyên văn)

1. **Văn nói tiếng Việt**, câu ngắn 8–25 chữ, có dấu chấm câu đầy đủ. Không markdown, không ký hiệu `* # _ \` [ ] { } < > |`, không emoji, không URL, không đọc đường dẫn file hay tên hàm dài.
2. **Số viết bằng chữ** khi đọc: “bốn mươi mốt hồ sơ”, “không phẩy tám lăm”, “năm nghìn”. Chữ trên màn hình vẫn dùng chữ số. Ngoại lệ là các số thuộc thuật ngữ, ghi nguyên dạng như `p95`, `HTTP 429`, `5xx`: hệ thống tự đọc chúng bằng tiếng Anh.
3. **Thuật ngữ giữ nguyên tiếng Anh và được đọc bằng phát âm tiếng Anh**, cả trên màn hình lẫn trong lời đọc: context window, eval, fallback, circuit breaker, tenant, A/B testing… Không dịch sang tiếng Việt, không phiên âm kiểu “ây pi ai”. Từ viết tắt viết hoa nguyên dạng (API, MCP, SSO, PII, KPI…): hệ thống tự đọc từng chữ cái theo tiếng Anh. Có thể thêm một lần giải thích tiếng Việt ngắn ở lần đầu thuật ngữ xuất hiện.
4. Lời đọc **bổ sung** cho chữ trên màn hình (giải thích, ví dụ, lý do), không đọc lại y nguyên. Riêng `hook`, `quote`, `outro` có thể đọc sát chữ.
5. Độ dài lời đọc mỗi cảnh: hook 60–150 ký tự; cảnh nội dung 150–350; outro ≤ 100.
6. Ước tính thời lượng: **≈ 17 ký tự lời đọc mỗi giây ở tốc độ 1.0**, đã tính khoảng nghỉ (đo trên 64 video thật). Tốc độ 1.4 thì nhân 1.4. Ví dụ: video 60 giây ở tốc độ 1.0 cần khoảng 1.000 ký tự lời đọc cho cả video. Hãy cân độ dài để tổng thời lượng sát mục tiêu đã chốt, sai lệch không quá ±10%.
7. `quiz`: đọc câu hỏi và các phương án, mời người xem dừng video, rồi nói “**Đáp án** là …” kèm lý do. Hệ thống dựa vào cụm “Đáp án” để canh lúc hiện đáp án.

### Quy tắc nội dung

- **Chỉ dùng kiến thức có trong dự án**: code, tài liệu, spec. Không bịa số liệu, tên khách hàng hay tính năng. Ghi file nguồn vào `source` của từng video. Chỗ nào nguồn mâu thuẫn hoặc chưa rõ thì ghi vào phần tóm tắt của brief, không tự đoán.
- Không đưa secrets, URL nội bộ, email hay tên người thật vào brief.
- Video đầu tiên của bộ nên là “bức tranh tổng quan”. Video cuối nên là tổng kết, dùng `recap`.
- Mỗi video tự đứng được: hook nêu vấn đề, phần giữa giải thích hoặc minh hoạ, outro hỏi hoặc chốt.

---

## Ví dụ (rút gọn: 1 video)

```json
{
  "series": { "name": "Hệ thống KPI · Kiến thức nền", "code": "KPI", "language": "vi" },
  "settings": { "speed": 1.0, "theme": "midnight", "videoType": "shorts-youtube" },
  "videos": [
    {
      "part": "01.1",
      "title": "Vòng đời một kế hoạch tháng",
      "source": ["src/plans/monthly/*", "docs/plan-lifecycle.md"],
      "scenes": [
        { "type": "hook", "kicker": "Kế hoạch tháng", "lines": ["Từ bản nháp", "đến hiệu lực", "qua 4 bước"], "highlight": ["qua 4 bước"], "icon": "doc",
          "narration": "Một kế hoạch tháng đi từ bản nháp tới hiệu lực qua bốn bước. Bỏ sót một bước là số liệu cuối tháng sai." },
        { "type": "steps", "title": "4 bước của kế hoạch", "steps": [
            { "title": "Lập nháp", "text": "Nhân viên chọn công việc và chỉ tiêu" },
            { "title": "Trình duyệt", "text": "Gửi theo luồng duyệt đã cấu hình" },
            { "title": "Phê duyệt", "text": "Từng cấp duyệt hoặc trả lại" },
            { "title": "Hiệu lực", "text": "Khoá chỉnh sửa, bắt đầu theo dõi" } ],
          "narration": "Đầu tiên, nhân viên lập bản nháp với danh sách công việc và chỉ tiêu. Sau đó trình duyệt theo luồng đã cấu hình. Mỗi cấp có thể duyệt hoặc trả lại. Khi cấp cuối duyệt, kế hoạch có hiệu lực và bị khoá chỉnh sửa." },
        { "type": "compare", "title": "Sửa kế hoạch đã hiệu lực", "top": { "label": "Sai", "text": "Mở khoá và sửa trực tiếp bản đang hiệu lực" }, "bottom": { "label": "Đúng", "text": "Tạo phiên bản mới, đi lại luồng duyệt" },
          "narration": "Lỗi hay gặp là sửa thẳng bản đang hiệu lực, làm mất dấu vết duyệt. Cách đúng là tạo phiên bản mới và cho nó đi lại luồng duyệt." },
        { "type": "quiz", "label": "Kiểm tra nhanh", "question": "Kế hoạch bị trả lại ở cấp hai thì về trạng thái nào?", "options": ["Hiệu lực", "Nháp", "Đã khoá"], "answerIndex": 1, "explanation": "Bị trả lại thì quay về nháp để sửa.",
          "narration": "Câu hỏi nhanh: kế hoạch bị trả lại ở cấp hai thì về trạng thái nào? Hiệu lực, nháp, hay đã khoá? Dừng video và chọn nhé. Đáp án là nháp, vì người lập cần sửa rồi trình lại." },
        { "type": "outro", "questionLines": ["Team bạn duyệt", "mấy cấp?"], "commentPrompt": "Comment số cấp 👇",
          "narration": "Team bạn đang duyệt kế hoạch qua mấy cấp? Comment cho mình biết nhé." }
      ]
    }
  ]
}
```

---

## Checklist cuối (tự soát trước khi giao file)

- [ ] Đã hỏi người dùng và ghi các lựa chọn và giả định vào đầu file; dàn ý đã được duyệt.
- [ ] Tổng thời lượng ước tính (17 ký tự/giây × tốc độ) sát mục tiêu, sai lệch không quá ±10%; ghi con số vào phần tóm tắt.
- [ ] Mỗi video: hook ở đầu, outro ở cuối, 3–9 cảnh, `part` không trùng, có `source`.
- [ ] Chỉ dùng `type` trong bảng; đủ trường ★; `cards` ≤ 3 thẻ; `compare.top` là phương án sai; `quiz.answerIndex` đúng và lời đọc có “Đáp án”.
- [ ] Narration là văn nói: số thường viết bằng chữ, không ký hiệu hay markdown; thuật ngữ và từ viết tắt giữ nguyên tiếng Anh.
- [ ] Không có secrets, dữ liệu thật hay tên người; mọi con số đều lấy từ nguồn.
- [ ] Khối ` ```json ` duy nhất, parse được.

Cuối cùng, báo người dùng đường dẫn file `video-brief.md`, số video và tổng thời lượng ước tính.
